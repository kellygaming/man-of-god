import 'server-only';
import type { Order } from '@/data/checkout';
import { SITE } from '@/data/site';

/**
 * PayDunya, paiement Mobile Money (Côte d’Ivoire). Même principe que sur KoraTopup :
 * ni le retour du client ni la notification (IPN) ne font foi. On n'en retient
 * que le jeton, puis on relit la facture chez PayDunya avec nos clés.
 *
 * Le site n'a pas de base de données : la commande voyage dans `custom_data`.
 */
const base = () =>
  process.env.PAYDUNYA_MODE === 'test'
    ? 'https://app.paydunya.com/sandbox-api/v1'
    : 'https://app.paydunya.com/api/v1';

/** Marque nos factures : le compte PayDunya peut servir à d'autres sites. */
const SOURCE = 'aura-brand';
const TOKEN = /^[A-Za-z0-9_-]{6,100}$/;

function headers() {
  // Une clé collée dans Vercel garde parfois un espace ou des guillemets.
  const key = (name: string) => (process.env[name] ?? '').trim().replace(/^["']|["']$/g, '');
  const master = key('PAYDUNYA_MASTER_KEY');
  const secret = key('PAYDUNYA_PRIVATE_KEY');
  const token = key('PAYDUNYA_TOKEN');
  if (!master || !secret || !token) return null;
  return {
    'Content-Type': 'application/json',
    'PAYDUNYA-MASTER-KEY': master,
    'PAYDUNYA-PRIVATE-KEY': secret,
    'PAYDUNYA-TOKEN': token,
  };
}

/** Sans les trois clés, le site ne propose que la commande WhatsApp. */
export const paydunyaConfigured = () => headers() !== null;

async function call(path: string, body?: unknown) {
  const auth = headers();
  if (!auth) throw new Error('PayDunya non configuré');
  const response = await fetch(base() + path, {
    method: body ? 'POST' : 'GET',
    headers: auth,
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
    signal: AbortSignal.timeout(15000),
  });
  const data = await response.json().catch(() => ({}));
  if (data.response_code !== '00') {
    const reason = String(data.response_text ?? data.message ?? '').slice(0, 200);
    throw new Error(`PayDunya HTTP ${response.status} : ${reason}`);
  }
  return data;
}

/** Crée la facture et renvoie l'adresse de la page de paiement. */
export async function createInvoice(order: Order, origin: string, slug: string) {
  const data = await call('/checkout-invoice/create', {
    invoice: {
      total_amount: order.total,
      description: `${order.quantite} × ${order.article}, ${order.taille}, ${order.couleur}`,
      customer: { name: order.nom, phone: order.telephone },
    },
    store: { name: SITE.name, website_url: origin },
    custom_data: { source: SOURCE, ...order },
    actions: {
      return_url: `${origin}/commander/resultat`,
      cancel_url: `${origin}/commander?article=${encodeURIComponent(slug)}&paiement=annule`,
      callback_url: `${origin}/api/paiement/ipn`,
    },
  });
  const url = String(data.response_text ?? '');
  if (!url.startsWith('https://')) throw new Error('PayDunya : adresse de paiement absente');
  return url;
}

export interface Invoice {
  status: 'paid' | 'pending' | 'failed';
  order: Order;
}

/** Relit une facture. `null` si le jeton est invalide ou n'est pas de ce site. */
export async function readInvoice(token: string): Promise<Invoice | null> {
  if (!TOKEN.test(token)) return null;
  const data = await call(`/checkout-invoice/confirm/${token}`);
  const custom = data.custom_data ?? {};
  if (custom.source !== SOURCE) return null;

  const text = (name: string) => String(custom[name] ?? '');
  const status = String(data.status ?? '').toLowerCase();
  return {
    status:
      status === 'completed' ? 'paid'
      : status === 'cancelled' || status === 'failed' ? 'failed'
      : 'pending',
    order: {
      article: text('article'),
      taille: text('taille'),
      couleur: text('couleur'),
      quantite: Number(custom.quantite),
      // Le montant réellement facturé, pas celui recopié dans custom_data.
      total: Number(data.invoice?.total_amount),
      nom: text('nom'),
      telephone: text('telephone'),
      ville: text('ville'),
      quartier: text('quartier'),
      adresse: text('adresse'),
      note: text('note'),
    },
  };
}
