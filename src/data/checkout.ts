import type { Product } from './products';
import { PRODUCTS, TOP_BUNDLE, formatPrice } from './products';
import { SITE } from './site';

export const CHRISTMAS_TEE_PRICE = 7000;

export function currentPrice(product: Product) {
  return product.category === 'T-shirt' ? CHRISTMAS_TEE_PRICE : product.priceXof;
}

export function checkoutLink(product?: Product) {
  return product ? `/commander?article=${encodeURIComponent(product.slug)}` : '/commander';
}

export const contactLink = `https://wa.me/${SITE.whatsapp}`;

/** Commande validée. Sert au message WhatsApp comme au paiement en ligne. */
export interface Order {
  article: string;
  taille: string;
  couleur: string;
  quantite: number;
  /** Total des articles en FCFA, hors livraison. */
  total: number;
  nom: string;
  telephone: string;
  ville: string;
  quartier: string;
  adresse: string;
  note: string;
}

/** Longueurs maximales, reprises par les champs du formulaire. */
export const FIELD_LIMITS = {
  nom: 100, telephone: 24, ville: 80, quartier: 100, adresse: 180, note: 240,
} as const;

export function orderTotal(product: Product, quantity: number) {
  const unit = currentPrice(product);
  if (product.category !== 'Top') return unit * quantity;
  const bundles = Math.floor(quantity / TOP_BUNDLE.quantity);
  return bundles * TOP_BUNDLE.priceXof + (quantity % TOP_BUNDLE.quantity) * unit;
}

/**
 * Lit et valide le formulaire. Exécutée dans le navigateur et sur le serveur :
 * le total vient toujours du catalogue, jamais du client.
 */
export function readOrder(data: FormData): Order | null {
  const field = (name: string) => String(data.get(name) ?? '').trim().replace(/\s+/g, ' ');
  const product = PRODUCTS.find((p) => p.slug === field('article'));
  const quantity = Number(field('quantite'));
  if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 20 ||
      !product.sizes.includes(field('taille')) ||
      !product.colors.some(({ name }) => name === field('couleur')) ||
      !['nom', 'telephone', 'ville', 'quartier', 'adresse'].every(field) ||
      Object.entries(FIELD_LIMITS).some(([name, max]) => field(name).length > max) ||
      field('telephone').replace(/\D/g, '').length < 8) return null;
  return {
    article: product.name,
    taille: field('taille'),
    couleur: field('couleur'),
    quantite: quantity,
    total: orderTotal(product, quantity),
    nom: field('nom'),
    telephone: field('telephone'),
    ville: field('ville'),
    quartier: field('quartier'),
    adresse: field('adresse'),
    note: field('note'),
  };
}

/** Détail de la commande, commun à WhatsApp et à l'alerte vendeur. */
export function orderLines(order: Order) {
  return [
    `Article : ${order.article}`,
    `Taille : ${order.taille} | Couleur : ${order.couleur} | Quantité : ${order.quantite}`,
    `Total articles : ${formatPrice(order.total)}`,
    '',
    `Nom : ${order.nom}`,
    `Téléphone : ${order.telephone}`,
    `Ville : ${order.ville}`,
    `Quartier : ${order.quartier}`,
    `Adresse ou repère : ${order.adresse}`,
    ...(order.note ? [`Précisions : ${order.note}`] : []),
  ];
}

const whatsappLink = (lines: string[]) =>
  `${contactLink}?text=${encodeURIComponent(lines.join('\n'))}`;

export function orderDraft(order: Order) {
  return whatsappLink([
    'Bonjour AURA BRAND, je souhaite commander :',
    ...orderLines(order),
    '',
    'Merci de me confirmer la disponibilité, les frais de livraison et le paiement.',
  ]);
}

export function paidOrderDraft(order: Order, reference: string) {
  return whatsappLink([
    'Bonjour AURA BRAND, je viens de payer ma commande en ligne :',
    `Référence PayDunya : ${reference}`,
    ...orderLines(order),
    '',
    'Merci de me confirmer la livraison.',
  ]);
}
