import { readOrder } from '@/data/checkout';
import { createInvoice, paydunyaConfigured } from '@/lib/paydunya';

/** Crée la facture PayDunya. Le prix est recalculé ici depuis le catalogue. */
export async function POST(request: Request) {
  if (!paydunyaConfigured()) {
    return Response.json({ error: 'Paiement en ligne indisponible.' }, { status: 503 });
  }
  const data = await request.formData().catch(() => null);
  const order = data && readOrder(data);
  if (!order) return Response.json({ error: 'Commande invalide.' }, { status: 400 });

  try {
    const { origin } = new URL(request.url);
    const url = await createInvoice(order, origin, String(data.get('article')));
    return Response.json({ url });
  } catch (error) {
    console.error('[paiement] création', error instanceof Error ? error.message : error);
    return Response.json({ error: 'Le paiement en ligne ne répond pas.' }, { status: 502 });
  }
}
