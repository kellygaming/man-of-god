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

export type ProductLine = 'MOG' | 'WOG' | 'CIELOIS';
export type ProductCategory = 'Pull' | 'T-shirt' | 'Top';

export interface ProductColor {
  name: string;
  /** Fond CSS de la pastille : une couleur, ou un dégradé pour un bicolore. */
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
  /** Vues suivantes : dos, porté, autre coloris. La carte devient défilante. */
  views?: { src: string; alt: string }[];
}

const COLORS = {
  black: { name: 'Noir', hex: '#111111' },
  grey: { name: 'Gris', hex: '#8a8a8a' },
  white: { name: 'Blanc', hex: '#f4f2ee' },
  pink: { name: 'Rose', hex: '#eda9c4' },
  red: { name: 'Rouge', hex: '#b5121f' },
  whiteRed: { name: 'Blanc et rouge', hex: 'linear-gradient(135deg, #f4f2ee 50%, #b5121f 50%)' },
  beige: { name: 'Beige', hex: '#c9bcab' },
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
    slug: 'pull-woman-of-god',
    name: 'Pull WOMAN OF GOD',
    line: 'WOG',
    category: 'Pull',
    priceXof: 15000,
    detail: 'Col rond, coupe ample',
    colors: [COLORS.white],
    sizes: SIZES,
    image: '/products/noel/pull-woman-of-god-blanc.webp',
    alt: 'Pull blanc à col rond WOMAN OF GOD, tenu de face',
  },
  {
    slug: 'tshirt-mog-galates',
    name: 'T-shirt MOG Galates 5:1',
    line: 'MOG',
    category: 'T-shirt',
    priceXof: 8000,
    detail: 'Logo MOG devant, chaîne brisée et « FREE » au dos',
    colors: [COLORS.white, COLORS.black, COLORS.beige, COLORS.red],
    sizes: SIZES,
    image: '/products/noel/tshirt-mog-galates.webp',
    alt: 'T-shirts MOG blanc et noir vus de face, et beige vu de dos avec la chaîne brisée',
    views: [
      { src: '/products/noel/tshirt-mog-galates-rouge.webp', alt: 'T-shirt MOG rouge de face et de dos sur portant, et logo MOG en gros plan sur le blanc' },
    ],
  },
  {
    slug: 'tshirt-wog-galates',
    name: 'T-shirt WOG Galates 5:1',
    line: 'WOG',
    category: 'T-shirt',
    priceXof: 8000,
    detail: 'Logo WOG devant, chaîne brisée et « FREE » au dos',
    colors: [COLORS.white],
    sizes: SIZES,
    image: '/products/noel/tshirt-wog-galates.webp',
    alt: 'T-shirt blanc WOG porté de face, et son dos avec la chaîne brisée',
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
    slug: 'tshirt-delave-woman-of-god-gris',
    name: 'T-shirt délavé gris WOMAN OF GOD',
    line: 'WOG',
    category: 'T-shirt',
    priceXof: 8000,
    detail: 'Les trois croix du Calvaire au dos',
    colors: [COLORS.stone],
    sizes: SIZES,
    image: '/products/noel/tshirt-delave-woman-of-god-gris.webp',
    alt: 'T-shirt délavé gris WOMAN OF GOD porté de face, et le motif des trois croix au dos',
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
    name: 'T-shirt CIELOIS',
    line: 'CIELOIS',
    category: 'T-shirt',
    priceXof: 8000,
    detail: 'Au dos : dessin au trait — Éphésiens 2:19',
    colors: [COLORS.white],
    sizes: SIZES,
    image: '/products/noel/tshirt-cielos.webp',
    alt: 'T-shirt blanc CIELOIS, vu de face et de dos',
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
    views: [
      { src: '/products/noel/tshirt-man-of-god-devant.webp', alt: 'T-shirt blanc MAN OF GOD porté, vu de face' },
    ],
  },
  {
    slug: 'tshirt-man-of-god-galates',
    name: 'T-shirt MAN OF GOD Galates 5:1',
    line: 'MOG',
    category: 'T-shirt',
    priceXof: 8000,
    detail: 'Au dos : chaîne brisée et inscription « FREE »',
    colors: [COLORS.white],
    sizes: SIZES,
    image: '/products/noel/tshirt-man-of-god-galates.webp',
    alt: 'T-shirt blanc MAN OF GOD avec marquage rouge devant et chaîne brisée au dos',
    views: [
      { src: '/products/noel/tshirt-man-of-god-galates-devant.webp', alt: 'T-shirt MAN OF GOD Galates 5:1 porté, vu de face' },
      { src: '/products/noel/tshirt-man-of-god-galates-dos.webp', alt: 'T-shirt MAN OF GOD Galates 5:1 porté, vu de dos' },
    ],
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
    slug: 'top-wog-rouge-bandes',
    name: 'Top WOG rouge à bandes',
    line: 'WOG',
    category: 'Top',
    priceXof: 6000,
    detail: 'Manches longues, bandes blanches sur les bras',
    colors: [COLORS.red],
    sizes: SIZES,
    image: '/products/noel/top-wog-rouge-bandes.webp',
    alt: 'Top ajusté rouge WOG à manches longues et bandes blanches',
  },
  {
    slug: 'top-wog-raglan',
    name: 'Top WOG raglan',
    line: 'WOG',
    category: 'Top',
    priceXof: 6000,
    detail: 'Manches longues rouges, buste blanc',
    colors: [COLORS.whiteRed],
    sizes: SIZES,
    image: '/products/noel/top-wog-raglan.webp',
    alt: 'Top WOG à buste blanc et manches raglan rouges, sur cintre',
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
