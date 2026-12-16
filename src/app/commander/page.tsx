import type { Metadata } from 'next';
import Link from 'next/link';
import CheckoutForm from './CheckoutForm';

export const metadata: Metadata = { title: 'Commander' };

export default async function CheckoutPage({ searchParams }: {
  searchParams: Promise<{ article?: string }>;
}) {
  const { article } = await searchParams;
  return (
    <main className="section">
      <div className="container" style={{ maxWidth: 700 }}>
        <Link href="/boutique">← Retour à la boutique</Link>
        <p className="eyebrow" style={{ marginTop: 28 }}>AURA BRAND</p>
        <h1>Votre commande</h1>
        <CheckoutForm article={article} />
      </div>
    </main>
  );
}
