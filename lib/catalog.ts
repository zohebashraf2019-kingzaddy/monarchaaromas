/**
 * Monarcha Aromas — centralized fragrance catalog.
 *
 * VERIFIED (from monarchaaromas.square.site, Dec 2026):
 *  - 45 products, names, categories, product artwork, Square product URLs
 *  - Sizes & prices: 10ML Roller $10 · 30ML Roller $25 · 50ML Spray $45
 *  - Free shipping on orders over $50 (where available) · Store pickup: Vista, Sparks NV
 *  - Popularity order (Square "Popularity" sort) used for "Most Loved"
 *
 * OWNER TO CONFIRM:
 *  - `moods` are a starting map drawn from each product's ingredient artwork,
 *    used by the Scent Finder. They are NOT published as official scent notes.
 *  - Althair & Blue Talisman (NEW) are not on the Square store yet.
 */

export type Collection = 'women' | 'men' | 'unisex';
export type Mood = 'floral' | 'fresh' | 'sweet' | 'woody' | 'warm' | 'bold';
export type EnvId = 'rose' | 'ocean' | 'vanilla' | 'forest' | 'midnight' | 'amber';

export interface Size {
  id: '10ml' | '30ml' | '50ml';
  label: string;
  format: string;
  price: number;
}

export interface Fragrance {
  slug: string;
  /** Display name, e.g. "Gucci Bloom" — shown with an "Inspired by" label */
  inspiredBy: string;
  /** Name exactly as listed on Square */
  squareName: string;
  collection: Collection;
  moods: Mood[];
  env: EnvId;
  image: string | null;
  squarePath: string | null;
  isNew?: boolean;
  popularity?: number;
}

export const SQUARE_STORE = 'https://monarchaaromas.square.site';

export const SIZES: Size[] = [
  { id: '10ml', label: '10 ml', format: 'Roller', price: 10 },
  { id: '30ml', label: '30 ml', format: 'Roller', price: 25 },
  { id: '50ml', label: '50 ml', format: 'Spray', price: 45 },
];

export const FREE_SHIPPING_MIN = 50;

export const BUSINESS = {
  name: 'Monarcha Aromas',
  tagline: 'Smell expensive. Spend less.',
  description: 'Premium inspired fragrance oils — Women • Men • Unisex. Reno / Sparks, Nevada, with shipping available.',
  email: 'MonarchaAromas775@gmail.com',
  city: 'Reno / Sparks, NV',
  pickup: 'Vista, Sparks, NV',
  instagram: 'https://www.instagram.com/monarchaaromas',
  facebook: 'https://www.facebook.com/p/Monarcha-Aromas-61594909396955/',
  tiktok: 'https://www.tiktok.com/@monarcha.aromas',
  square: SQUARE_STORE,
};

export const DISCLAIMER =
  'Our fragrance oils are inspired by popular designer scents and are not affiliated with or endorsed by the original brands.';

type Row = [slug: string, inspiredBy: string, squareName: string, c: Collection, moods: Mood[], env: EnvId, squarePath: string | null, pop?: number];

const ROWS: Row[] = [
  // ── Women (21)
  ['bloom', 'Gucci Bloom', 'Bloom by Gucci Type', 'women', ['floral'], 'vanilla', 'bloom-by-gucci-type/E3YI2OMJCQBSPJSBUSKY7MN3', 5],
  ['libre', 'Libre by YSL', 'Libre by YSL Type', 'women', ['floral', 'warm'], 'midnight', 'libre-by-ysl-type/ACXQESAQF7GTARFKI6MAI2RT', 39],
  ['my-way', 'My Way by Armani', 'My Way by Armani Type', 'women', ['floral', 'fresh'], 'vanilla', 'my-way-by-armani-type/4LPVLQDQ5G6232FJ3ZPH4Z73', 44],
  ['pink-pu-y', 'Pink Pu**y', 'Pink Pu**y Type', 'women', ['floral', 'sweet'], 'rose', 'pink-pu-y-type/ISWPKBSW3SMJ4Y4W5ZLX3EMJ', 3],
  ['mademoiselle', 'Chanel Mademoiselle', 'Mademoiselle by Chanel Type', 'women', ['floral'], 'rose', 'mademoiselle-by-chanel-type/NOUKTAYL54QXD2RCJBSD4I5N', 26],
  ['chanel-chance', 'Chanel Chance', 'Chanel Chance Type', 'women', ['floral', 'fresh'], 'rose', 'chanel-chance-type/LVBV5ZQ7ZGRRBXWEZMFRI74I', 28],
  ['chanel-no-5', 'Chanel No. 5', 'Chanel No. 5 Type', 'women', ['floral'], 'vanilla', 'chanel-no-5-type/WNAS2FNOW5CQDHJIVSLLMUST', 4],
  ['burberry-goddess', 'Burberry Goddess', 'Burberry Goddess Type', 'women', ['sweet', 'warm'], 'vanilla', 'burberry-goddess-type/4VPRB5FKSXSIU4VCRLALE7DZ', 9],
  ['dream-catcher', 'Dream Catcher by LV', 'Dream Catcher by LV Type', 'women', ['floral', 'sweet'], 'rose', 'dream-catcher-by-lv-type/J3CXHICPK2GE7RX5LNG6IEXF', 31],
  ['rose-des-vents', 'Rose Des Vents by LV', 'Rose Des Vents by LV Type', 'women', ['floral'], 'rose', 'rose-des-vents-by-lv-type/VPXIIRWFBEAXHWDHUB4GKHUA', 14],
  ['cosmic-cloud', 'Cosmic Cloud by LV', 'Cosmic Cloud by LV Type', 'women', ['sweet', 'floral'], 'vanilla', 'cosmic-cloud-by-lv-type/FP2AIVMRVP3H56L7D6KDNEPG', 33],
  ['donna-born-in-roma', 'Donna Born in Roma', 'Donna Born in Roma Type', 'women', ['sweet', 'floral'], 'midnight', 'donna-born-in-roma-type/NUOA33QNXTEC3OQB45FUSYZF', 25],
  ['valentino', 'Valentino', 'Valentino Type', 'women', ['floral', 'warm'], 'rose', 'valentino-type/LO6ZPH7T7UUJVF4ZN2MSJD2O', 29],
  ['bright-crystals', 'Versace Bright Crystals', 'Bright Crystals by Versace Type', 'women', ['fresh', 'floral'], 'rose', 'bright-crystals-by-versace-type/WAPNBRYEOLGI3YBHPPTDB57I', 13],
  ['yum-boujee-marshmallow', 'Yum Boujee Marshmallow', 'Yum Boujee Marshmallow', 'women', ['sweet'], 'vanilla', 'yum-boujee-marshmallow/QJ3J4RJNGQN7E4QKK3PWVEAL', 19],
  ['perfect', 'Perfect by Marc Jacobs', 'Perfect by Marc Jacobs Type', 'women', ['sweet', 'fresh'], 'vanilla', 'perfect-by-marc-jacobs-type/GHM7ZSQ644R6TQBYILCZGUSK', 7],
  ['good-girl', 'Good Girl by Carolina Herrera', 'Good Girl by Carolina Herrara Type', 'women', ['sweet', 'bold'], 'midnight', 'good-girl-by-carolina-herrara-type/CY6Z5OOTFJFZTUV26IYKIX6C', 34],
  ['black-opium', 'Black Opium by YSL', 'Black Opium by YSL Type', 'women', ['sweet', 'bold'], 'midnight', 'black-opium-by-ysl-type/K3ATNVZYDS2PXAV22GS7XNEP', 30],
  ['prada-paradoxe', 'Prada Paradoxe', 'Prada Paradoxe Type', 'women', ['floral', 'warm'], 'amber', 'prada-paradoxe-type/CNR5OG7HFAB2M2DBQVCGIGW3', 35],
  ['la-vie-est-belle', 'La Vie Est Belle by Lancôme', 'La Vie Est Belle by Lancome Type', 'women', ['sweet', 'floral'], 'vanilla', 'la-vie-est-belle-by-lancome-type/XXBKLHP4474HWUU3EG6NJCGJ', 11],
  ['delina', 'Parfums de Marly Delina', 'Parfum De Marley, Delina Type', 'women', ['floral', 'sweet'], 'rose', 'parfum-de-marley-delina-type/M7IXPUFFCIPJWPH77M53RZXH', 27],
  // ── Men (17)
  ['bad-boy', 'Bad Boy by Carolina Herrera', 'Bad Boy by Carolina Herrera type', 'men', ['warm', 'bold'], 'amber', 'bad-boy-by-carolina-herrera-type/B7DA5XDCMD5EUSBIGY4QRA6U', 36],
  ['balenciaga', 'Balenciaga', 'Balenciaga Type', 'men', ['woody'], 'forest', 'balenciaga-type/FQTV6CE3F7SQXK34MTLTA7WL', 32],
  ['y-by-ysl', 'Y by YSL', 'Y by YSL Type', 'men', ['fresh', 'woody'], 'forest', 'y-by-ysl-type/DT6T5H7NJ7TJQCD5MHMPFLGH', 6],
  ['myself', 'Myself by YSL', 'MYSELF by YSL Type', 'men', ['fresh', 'woody'], 'midnight', 'myself-by-ysl-type/6MA7JZ3PL7XBKNZFLFB536PT', 42],
  ['creed-aventus', 'Creed Aventus', 'Creed Aventus Type', 'men', ['fresh', 'bold'], 'forest', 'creed-aventus-type/5VCMIAY6J4OH6IB5FT2I7JO7', 43],
  ['bleu-de-chanel', 'Bleu de Chanel', 'Bleu de Chanel Type', 'men', ['fresh', 'woody'], 'ocean', 'bleu-de-chanel-type/7ZR445AF2FD3YNKULBTHZ2KY', 8],
  ['dior-sauvage', 'Dior Sauvage', 'Dior Sauvage Type', 'men', ['fresh', 'bold'], 'ocean', 'dior-sauvage-type/PS6GMPBPK2JCE3KGEJHGZXQK', 22],
  ['dior-homme', 'Dior Homme', 'Dior Homme Type', 'men', ['woody', 'bold'], 'midnight', 'dior-homme-type/4CQIBGYYFHSL75AFCOL52NDX', 45],
  ['imagination', 'Imagination by LV', 'Imagination by LV Type', 'men', ['fresh', 'warm'], 'amber', 'imagination-by-lv-type/DKNRORQ4BI3NDYEIOBMFNZUS', 1],
  ['ombre-nomade', 'Ombre Nomade by LV', 'Ombre Nomade by LV Type', 'men', ['woody', 'bold'], 'amber', 'ombre-nomade-by-lv-type/PHFOICJ7YENYXYTBIK7ZVY7B', 23],
  ['lv-lovers', 'LV Lovers by LV', 'LV Lovers by LV Type', 'men', ['fresh', 'woody'], 'forest', 'lv-lovers-by-lv-type/WZP5WVL3GRKNSN7E5EKLQOXF', 12],
  ['hermes-terre', 'Hermès Terre', 'Hermes Terre Type', 'men', ['woody', 'fresh'], 'forest', 'hermes-terre-type/EDVHJG5FQA5J2LUAF7K3NKXB', 10],
  ['stronger-with-you', 'Stronger With You by Armani', 'Stronger With You by Armani Type', 'men', ['sweet', 'warm'], 'amber', 'stronger-with-you-by-armani-type/ASR5K53EIALIQMKWAMOZSW36', 38],
  ['invictus', 'Invictus by Paco Rabanne', 'Invictus by Paco Rabanne Type', 'men', ['fresh'], 'ocean', 'invictus-by-paco-rabanne-type/T4JNDMLRJXJFQM3V4Y7KUNLH', 16],
  ['gucci-black', 'Gucci Black', 'Gucci Black Type', 'men', ['bold', 'warm'], 'amber', 'gucci-black-type/RCCOXBEN6WVNKD4NMQOY2I4Z', 17],
  ['althair', 'Parfums de Marly Althair', 'Parfums De Marly, Althair', 'men', [], 'amber', null],
  ['blue-talisman', 'Ex Nihilo Blue Talisman', 'Ex Nihilo, Blue Talisman', 'men', [], 'ocean', null],
  // ── Unisex (9)
  ['baccarat-rouge-540', 'Baccarat Rouge 540 Extrait', 'Baccarat Rouge 540 Extrait Type', 'unisex', ['warm', 'bold'], 'amber', 'baccarat-rouge-540-extrait-type/YV3MGX3KZBFJMVCWZLNM3IQ7', 2],
  ['santal-33', 'Santal 33', 'Santal 33 Type', 'unisex', ['woody'], 'forest', 'santal-33-type/A3BDDGSYRYKUAKCMBIIJLP4E', 40],
  ['lost-cherry', 'Lost Cherry by Tom Ford', 'Lost Cherry by Tom Ford Type', 'unisex', ['sweet', 'bold'], 'rose', 'lost-cherry-by-tom-ford-type/QHB5BN5GF5QFX3VXSFZBJQQZ', 20],
  ['bond-no-9-new-york', 'Bond No. 9 NY Nights', 'Bond No. 9 New York Type', 'unisex', ['floral', 'warm'], 'amber', 'bond-no-9-new-york-type/B43ZNF2LEQ77XEDRQCKGDMOG', 37],
  ['jo-malone-wood-sage-sea-salt', 'Jo Malone Wood Sage & Sea Salt', 'Jo Malone Wood Sage & Sea Salt Type', 'unisex', ['fresh', 'woody'], 'ocean', 'jo-malone-wood-sage-sea-salt-type/737H4ZZI4BGWZ7OYQQD7JG4H', 41],
  ['jo-malone-earl-grey-cucumber', 'Jo Malone Earl Grey & Cucumber', 'Jo Malone Earl Grey & Cucumber Type', 'unisex', ['fresh'], 'ocean', 'jo-malone-earl-grey-cucumber-type/V26RWYCUSZXW4NGYVBTNPDD7', 15],
  ['symphony', 'Symphony by LV', 'Symphony by LV', 'unisex', ['floral', 'fresh'], 'ocean', 'symphony-by-lv/KJIFGJNWINO3JKEPQVJMUFVQ', 29.5],
  ['california-dream', 'California Dream by LV', 'California Dream by LV Type', 'unisex', ['fresh', 'warm'], 'amber', 'california-dream-by-lv-type/QX66PPYX7V2X7Z2UM5Z26LKO', 18],
  ['yum-pistachio-gelato', 'Yum Pistachio Gelato', 'Yum Pistachio Gelato Type', 'unisex', ['sweet'], 'vanilla', 'yum-pistachio-gelato-type/Q5J42EOSUBGEFSZYR33ZYU6B', 21],
];

export const FRAGRANCES: Fragrance[] = ROWS.map(([slug, inspiredBy, squareName, collection, moods, env, squarePath, popularity]) => ({
  slug,
  inspiredBy,
  squareName,
  collection,
  moods,
  env,
  squarePath,
  image: squarePath ? `/images/products/${slug}.jpg` : null,
  isNew: squarePath === null,
  popularity,
}));

export const COLLECTION_LABEL: Record<Collection, string> = { women: 'Women', men: 'Men', unisex: 'Unisex' };
export const COLLECTION_TITLE: Record<Collection, string> = { women: 'For Her', men: 'For Him', unisex: 'For Everyone' };

export const MOOD_LABEL: Record<Mood, string> = {
  floral: 'Floral & Romantic',
  fresh: 'Fresh & Clean',
  sweet: 'Sweet & Gourmand',
  woody: 'Woody & Earthy',
  warm: 'Warm & Spicy',
  bold: 'Bold & Sophisticated',
};

export function getFragrance(slug: string): Fragrance | undefined {
  return FRAGRANCES.find((f) => f.slug === slug);
}

export function squareUrl(f: Fragrance): string {
  return f.squarePath ? `${SQUARE_STORE}/product/${f.squarePath}` : SQUARE_STORE;
}

export function byCollection(c: Collection): Fragrance[] {
  return FRAGRANCES.filter((f) => f.collection === c);
}

export function mostLoved(n = 8): Fragrance[] {
  return FRAGRANCES.filter((f) => f.popularity !== undefined)
    .sort((a, b) => (a.popularity ?? 99) - (b.popularity ?? 99))
    .slice(0, n);
}

export function newArrivals(): Fragrance[] {
  return FRAGRANCES.filter((f) => f.isNew);
}

export function related(f: Fragrance, n = 4): Fragrance[] {
  const score = (o: Fragrance) =>
    (o.collection === f.collection ? 1 : 0) + o.moods.filter((m) => f.moods.includes(m)).length * 2 + (o.env === f.env ? 1 : 0);
  return FRAGRANCES.filter((o) => o.slug !== f.slug)
    .sort((a, b) => score(b) - score(a) || (a.popularity ?? 99) - (b.popularity ?? 99))
    .slice(0, n);
}

export const money = (n: number) => `$${n.toFixed(2)}`;
