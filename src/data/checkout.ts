import type { Product } from './products';
import { formatPrice } from './products';
import { SITE } from './site';

export const CHRISTMAS_TEE_PRICE = 7000;

export function currentPrice(product: Product) {
  return product.category === 'T-shirt' ? CHRISTMAS_TEE_PRICE : product.priceXof;
}

export function checkoutLink(product?: Product) {
  return product ? `/commander?article=${encodeURIComponent(product.slug)}` : '/commander';
}

export const contactLink = `https://wa.me/${SITE.whatsapp}`;

export function orderDraft(product: Product, data: FormData) {
  const field = (name: string) => String(data.get(name) ?? '').trim().replace(/\s+/g, ' ');
  const quantity = Number(field('quantite'));
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20 ||
      !product.sizes.includes(field('taille')) ||
      !product.colors.some(({ name }) => name === field('couleur')) ||
      !['nom', 'telephone', 'ville', 'quartier', 'adresse'].every(field) ||
      field('telephone').replace(/\D/g, '').length < 8) return null;
  const lines = [
    'Bonjour AURA BRAND, je souhaite commander :',
    `Article : ${product.name}`,
    `Taille : ${field('taille')} | Couleur : ${field('couleur')} | Quantité : ${quantity}`,
    `Prix unitaire : ${formatPrice(currentPrice(product))}`,
    ...(product.category === 'Top' && quantity >= 2 ? ['Offre tops : à confirmer selon les pièces choisies.'] : []),
    '',
    `Nom : ${field('nom')}`,
    `Téléphone : ${field('telephone')}`,
    `Ville : ${field('ville')}`,
    `Quartier : ${field('quartier')}`,
    `Adresse ou repère : ${field('adresse')}`,
    ...(field('note') ? [`Précisions : ${field('note')}`] : []),
    '',
    'Merci de me confirmer la disponibilité, les frais de livraison et le paiement.',
  ];
  return `${contactLink}?text=${encodeURIComponent(lines.join('\n'))}`;
}
