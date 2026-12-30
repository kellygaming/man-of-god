import type { Metadata } from 'next';
import Link from 'next/link';
import { contactLink, paidOrderDraft } from '@/data/checkout';
import { formatPrice } from '@/data/products';
import { readInvoice } from '@/lib/paydunya';
import styles from '../checkout.module.css';

export const metadata: Metadata = {
  title: 'Votre paiement',
  robots: { index: false },
  // L'adresse porte le jeton de la facture : elle ne doit pas fuiter.
  referrer: 'no-referrer',
};

const MESSAGES = {
  paid: {
    title: 'Paiement reçu',
    text: 'Merci ! Envoyez-nous votre commande sur WhatsApp pour convenir de la livraison.',
  },
  pending: {
    title: 'Paiement en cours',
    text: 'Votre opérateur n’a pas encore confirmé. Cette page se met à jour toute seule, ne payez pas une seconde fois.',
  },
  failed: {
    title: 'Paiement non abouti',
    text: 'Le paiement a été annulé ou refusé. Vous pouvez réessayer ou commander par WhatsApp.',
  },
  unknown: {
    title: 'Paiement à vérifier',
    text: 'Nous n’arrivons pas à lire ce paiement. Si vous avez été débité, ne payez pas de nouveau et écrivez-nous.',
  },
};

export default async function PaymentResultPage({ searchParams }: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const { token } = await searchParams;
  const reference = typeof token === 'string' ? token : '';
  const invoice = await readInvoice(reference).catch((error) => {
    console.error('[paiement] résultat', error instanceof Error ? error.message : error);
    return null;
  });
  const status = invoice?.status ?? 'unknown';
  const { title, text } = MESSAGES[status];

  return (
    <main className="section">
      {status === 'pending' && <meta httpEquiv="refresh" content="8" />}
      <div className="container" style={{ maxWidth: 700 }}>
        <p className="eyebrow">AURA BRAND</p>
        <h1 style={{ marginTop: 14 }}>{title}</h1>
        <div className={styles.form}>
          <p className={styles.lead}>{text}</p>
          {invoice && (
            <dl className={styles.summary}>
              <div><dt>Article</dt><dd>{invoice.order.quantite} × {invoice.order.article}</dd></div>
              <div><dt>Taille et couleur</dt><dd>{invoice.order.taille}, {invoice.order.couleur}</dd></div>
              <div><dt>Montant</dt><dd>{formatPrice(invoice.order.total)}</dd></div>
              <div><dt>Référence</dt><dd>{reference}</dd></div>
            </dl>
          )}
          <div className={styles.actions}>
            {status === 'failed' && (
              <Link className="button button--solid" href="/commander">Réessayer</Link>
            )}
            <a
              className={status === 'paid' ? 'button button--solid' : 'button'}
              href={status === 'paid' ? paidOrderDraft(invoice!.order, reference) : contactLink}
            >
              {status === 'paid' ? 'Envoyer sur WhatsApp' : 'Écrire sur WhatsApp'}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
