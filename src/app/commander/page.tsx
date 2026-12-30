import type { Metadata } from 'next';
import Link from 'next/link';
import { paydunyaConfigured } from '@/lib/paydunya';
import CheckoutForm from './CheckoutForm';

export const metadata: Metadata = { title: 'Commander' };

export default async function CheckoutPage({ searchParams }: {
  searchParams: Promise<{ article?: string; paiement?: string }>;
}) {
  const { article, paiement } = await searchParams;
  return (
    <main className="section">
      <div className="container" style={{ maxWidth: 700 }}>
        <Link href="/boutique">← Retour à la boutique</Link>
        <p className="eyebrow" style={{ marginTop: 28 }}>AURA BRAND</p>
        <h1>Votre commande</h1>
        {paiement === 'annule' && (
          <p role="status">Paiement annulé. Vous pouvez reprendre votre commande.</p>
        )}
        <CheckoutForm article={article} onlinePayment={paydunyaConfigured()} />
      </div>
    </main>
  );
}
