export interface Promo {
  code: string;
  label: string;
  type: 'percent' | 'shipping';
  value: number;
  /** optional minimum subtotal in USD */
  min?: number;
  /** optional ISO expiry date */
  expires?: string;
}

/**
 * Suggested launch codes — PENDING OWNER APPROVAL.
 * Edit amounts, minimums and expiry dates here; the cart and the Square checkout route both read this list.
 */
export const PROMOS: Promo[] = [
  { code: 'WELCOME10', label: '10% off your first purchase', type: 'percent', value: 10 },
  { code: 'MONARCHA15', label: '15% off promotional orders', type: 'percent', value: 15, min: 40 },
  { code: 'AROMAS10', label: '10% off eligible products', type: 'percent', value: 10 },
  { code: 'FREESHIP', label: 'Free shipping', type: 'shipping', value: 0 },
];

/** Flat shipping under the free-shipping threshold — owner to confirm. */
export const SHIPPING_FLAT = 6;

export function findPromo(code: string | null | undefined, subtotal: number): Promo | null {
  if (!code) return null;
  const p = PROMOS.find((x) => x.code === code.trim().toUpperCase());
  if (!p) return null;
  if (p.min && subtotal < p.min) return null;
  if (p.expires && new Date(p.expires).getTime() < Date.now()) return null;
  return p;
}
