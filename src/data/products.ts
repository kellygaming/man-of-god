/**
 * Catalogue AURA BRAND.
 *
 * Les visuels sont les photos de la marque, détourées et posées sur une planche
 * de fond commune : la grille tient comme une seule série sans qu'aucun vêtement
 * n'ait été redessiné. Ils vivent dans `public/products/noel/`, nommés d'après le slug.
 *
 * Les visuels complémentaires dérivés sont livrés en WebP local.
 *
 * `image: null` marque une pièce sans aucun visuel : la carte affiche alors un
 * cadre « visuel à venir » et reste commandable.
 */

export type ProductLine = 'MOG' | 'WOG' | 'CIELOS';
export type ProductCategory = 'Pull' | 'T-shirt' | 'Top';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  slug: string;
  name: string;
  line: ProductLine;
  category: ProductCategory;
  /** Prix unitaire en francs CFA. */
  priceXof: number;
  /** Détail du vêtement : visuel au dos, ou particularité de la coupe. */
  detail: string;
  colors: ProductColor[];
  sizes: string[];
  /** Chemin du visuel, ou `null` tant que la photo n'est pas composée. */
  image: string | null;
  /** Texte alternatif de l'image, pour les lecteurs d'écran. */
  alt: string;
}

const COLORS = {
  black: { name: 'Noir', hex: '#111111' },
  grey: { name: 'Gris', hex: '#8a8a8a' },
  white: { name: 'Blanc', hex: '#f4f2ee' },
  pink: { name: 'Rose', hex: '#eda9c4' },
  taupe: { name: 'Taupe délavé', hex: '#a08a76' },
  stone: { name: 'Gris délavé', hex: '#b3b1ad' },
} as const satisfies Record<string, ProductColor>;

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

/**
 * Offre en vigueur sur les tops, annoncée sur la boutique et reprise dans le
 * message de commande.
 */
export const TOP_BUNDLE = {
  quantity: 2,
  priceXof: 11000,
} as const;

export const PRODUCTS: Product[] = [
  {
    slug: 'pull-man-of-god',
    name: 'Pull MAN OF GOD',
    line: 'MOG',
    category: 'Pull',
    priceXof: 15000,
    detail: 'Motif de crucifix au dos',
    colors: [COLORS.black, COLORS.grey, COLORS.white],
    sizes: SIZES,
    image: '/products/noel/pull-man-of-god.webp',
    alt: 'Pull à capuche gris MAN OF GOD, présenté de face et de dos',
  },
  {
    slug: 'tshirt-delave-man-of-god',
    name: 'T-shirt délavé MAN OF GOD',
    line: 'MOG',
    category: 'T-shirt',
    priceXof: 8000,
    detail: 'Au dos : « De Christ, par Christ, pour Christ » — Romains 11:36',
    colors: [COLORS.taupe],
    sizes: SIZES,
    image: '/products/noel/tshirt-delave-man-of-god.webp',
    alt: 'T-shirt oversize délavé taupe MAN OF GOD, vu de face et de dos',
  },
  {
    slug: 'tshirt-delave-man-of-god-gris',
    name: 'T-shirt délavé gris MAN OF GOD',
    line: 'MOG',
    category: 'T-shirt',
    priceXof: 8000,
    detail: 'Les trois croix du Calvaire au dos',
    colors: [COLORS.stone],
    sizes: SIZES,
    image: '/products/noel/tshirt-delave-man-of-god-gris.webp',
    alt: 'T-shirt délavé gris MAN OF GOD de face et de dos, motif des trois croix',
  },
  {
    slug: 'tshirt-delave-woman-of-god',
    name: 'T-shirt délavé WOMAN OF GOD',
    line: 'WOG',
    category: 'T-shirt',
    priceXof: 8000,
    detail: 'Au dos : « De Christ, par Christ, pour Christ » — Romains 11:36',
    colors: [COLORS.taupe],
    sizes: SIZES,
    image: '/products/noel/tshirt-delave-woman-of-god.webp',
    alt: 'T-shirt délavé taupe WOMAN OF GOD, vu de face et de dos',
  },
  {
    slug: 'tshirt-manches-longues-woman-of-god',
    name: 'T-shirt manches longues WOMAN OF GOD',
    line: 'WOG',
    category: 'T-shirt',
    priceXof: 8000,
    detail: 'À l’avant : le berger et l’agneau',
    colors: [COLORS.white],
    sizes: SIZES,
    image: '/products/noel/tshirt-manches-longues-woman-of-god.webp',
    alt: 'T-shirt blanc à manches longues WOMAN OF GOD, motif du berger portant l’agneau sur le devant',
  },
  {
    slug: 'tshirt-cielos',
    name: 'T-shirt CIELOS',
    line: 'CIELOS',
    category: 'T-shirt',
    priceXof: 8000,
    detail: 'Au dos : dessin au trait — Éphésiens 2:19',
    colors: [COLORS.white],
    sizes: SIZES,
    image: '/products/noel/tshirt-cielos.webp',
    alt: 'T-shirt blanc CIELOS, vu de face et de dos',
  },
  {
    slug: 'tshirt-man-of-god',
    name: 'T-shirt MAN OF GOD',
    line: 'MOG',
    category: 'T-shirt',
    priceXof: 8000,
    detail: 'Les trois croix du Calvaire au dos',
    colors: [COLORS.white],
    sizes: SIZES,
    image: '/products/noel/tshirt-man-of-god.webp',
    alt: 'Dos du t-shirt oversize blanc MAN OF GOD, motif des trois croix',
  },
  {
    slug: 'tshirt-man-of-god-galates',
    name: 'T-shirt MAN OF GOD Galates 5:1',
    line: 'MOG',
    category: 'T-shirt',
    priceXof: 8000,
    detail: 'Au dos : menottes ouvertes et inscription « FREE »',
    colors: [COLORS.white],
    sizes: SIZES,
    image: '/products/noel/tshirt-man-of-god-galates.webp',
    alt: 'T-shirt blanc MAN OF GOD avec marquage rouge devant et menottes ouvertes au dos',
  },
  {
    slug: 'tshirt-woman-of-god',
    name: 'T-shirt WOMAN OF GOD',
    line: 'WOG',
    category: 'T-shirt',
    priceXof: 8000,
    detail: 'Au dos : le berger et l’agneau',
    colors: [COLORS.white],
    sizes: SIZES,
    image: '/products/noel/tshirt-woman-of-god.webp',
    alt: 'T-shirt blanc WOMAN OF GOD avec un dessin du berger et de l’agneau au dos',
  },
  {
    slug: 'top-woman-of-god-manches-courtes',
    name: 'Top WOMAN OF GOD manches courtes',
    line: 'WOG',
    category: 'Top',
    priceXof: 6000,
    detail: 'Coupe ajustée, maille côtelée',
    colors: [COLORS.black, COLORS.white],
    sizes: SIZES,
    image: '/products/noel/top-woman-of-god-manches-courtes.webp',
    alt: 'Top ajusté WOMAN OF GOD à manches courtes, en noir et en blanc',
  },
  {
    slug: 'top-woman-of-god-manches-longues',
    name: 'Top WOMAN OF GOD manches longues',
    line: 'WOG',
    category: 'Top',
    priceXof: 6000,
    detail: 'Coupe ajustée, maille côtelée',
    colors: [COLORS.black, COLORS.pink, COLORS.white],
    sizes: SIZES,
    image: '/products/noel/top-woman-of-god-manches-longues.webp',
    alt: 'Top ajusté WOMAN OF GOD à manches longues, en blanc, rose et noir',
  },
];

/** Ordre d'affichage des filtres de catégorie. */
export const CATEGORIES: ProductCategory[] = ['Pull', 'T-shirt', 'Top'];

/** Prix formaté avec des espaces insécables : « 15 000 FCFA » ne se coupe pas. */
export function formatPrice(priceXof: number) {
  return `${priceXof.toLocaleString('fr-FR').replace(/\s/g, ' ')} FCFA`;
}
