import Link from 'next/link';
import { SITE } from '@/data/site';
import styles from './sections.module.css';

export default function Order() {
  return (
    <section className="section" id="commander">
      <div className={`container ${styles.contact}`}>
        <p className="eyebrow">Commandes</p>
        <h2>
          Une pièce vous plaît&nbsp;?
        </h2>
        <p>
          Écrivez-nous sur WhatsApp ou appelez directement. Nous confirmons la taille, la couleur et
          la livraison dans la foulée. Paiement à la livraison à {SITE.city}.
        </p>
        <div className={styles.actions}>
          <Link className="button button--solid" href="/commander">
            Préparer ma commande
          </Link>
          <a className="button" href={`tel:${SITE.phone}`}>
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
