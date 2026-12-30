import { orderLines } from '@/data/checkout';
import { readInvoice } from '@/lib/paydunya';

/** Jeton de facture, que PayDunya poste un formulaire aplati ou du JSON. */
async function tokenFrom(request: Request) {
  if (request.headers.get('content-type')?.includes('json')) {
    const body = await request.json();
    return String(body?.data?.invoice?.token ?? body?.token ?? '');
  }
  const form = await request.formData();
  return String(form.get('data[invoice][token]') ?? form.get('token') ?? '');
}

/** Alerte Telegram du vendeur, facultative. */
async function notifySeller(text: string) {
  const bot = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chat = process.env.TELEGRAM_CHAT_ID?.trim();
  if (!bot || !chat) return;
  const response = await fetch(`https://api.telegram.org/bot${bot}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chat, text }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Telegram HTTP ${response.status}`);
}

/**
 * Notification PayDunya. Son contenu n'est jamais cru : la facture est relue.
 * Une notification rejouée peut répéter l'alerte, la référence l'identifie.
 */
export async function POST(request: Request) {
  const token = (await tokenFrom(request).catch(() => '')).trim();
  try {
    const invoice = await readInvoice(token);
    if (!invoice) return Response.json({ error: 'Facture inconnue.' }, { status: 400 });
    if (invoice.status === 'paid') {
      console.log('[paiement] payé', token, invoice.order.total);
      await notifySeller(
        ['✅ Commande payée — AURA BRAND', `Référence : ${token}`, ...orderLines(invoice.order)].join('\n'),
      );
    }
    return Response.json({ received: true });
  } catch (error) {
    console.error('[paiement] ipn', error instanceof Error ? error.message : error);
    return Response.json({ error: 'Vérification impossible.' }, { status: 502 });
  }
}
