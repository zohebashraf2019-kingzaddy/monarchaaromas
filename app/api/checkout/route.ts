import { randomUUID } from 'crypto';
import { NextResponse } from 'next/server';
import { FREE_SHIPPING_MIN, SIZES, getFragrance, type Size } from '@/lib/catalog';
import { SHIPPING_FLAT, findPromo } from '@/lib/promos';

/**
 * Creates a Square-hosted checkout (Payment Link) for the bag.
 * Square handles cards, Apple Pay, Google Pay, Cash App Pay, receipts and the order in the Square Dashboard.
 *
 * Env (server only — never exposed to the browser):
 *   SQUARE_ACCESS_TOKEN, SQUARE_LOCATION_ID, SQUARE_ENVIRONMENT=production|sandbox
 * Without a token the route answers { demo: true } and the site shows a demonstration confirmation.
 */

interface Body {
  lines: { slug: string; sizeId: Size['id']; qty: number }[];
  email?: string;
  name?: string;
  fulfillment: 'ship' | 'pickup';
  promo?: string | null;
  note?: string;
}

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
  if (!Array.isArray(body.lines) || body.lines.length === 0 || body.lines.length > 50) {
    return NextResponse.json({ error: 'Your bag is empty' }, { status: 400 });
  }

  // Re-price everything on the server from the catalog — never trust client prices.
  const items: { name: string; qty: number; cents: number }[] = [];
  for (const l of body.lines) {
    const f = getFragrance(String(l.slug));
    const size = SIZES.find((s) => s.id === l.sizeId);
    const qty = Math.floor(Number(l.qty));
    if (!f || !size || !(qty >= 1 && qty <= 20)) return NextResponse.json({ error: 'Invalid item in bag' }, { status: 400 });
    items.push({ name: `Inspired by ${f.inspiredBy} — ${size.label} ${size.format}`, qty, cents: size.price * 100 });
  }
  const subtotal = items.reduce((n, i) => n + (i.cents * i.qty) / 100, 0);
  const promo = findPromo(body.promo, subtotal);
  const shipping = body.fulfillment === 'pickup' || subtotal >= FREE_SHIPPING_MIN || promo?.type === 'shipping' ? 0 : SHIPPING_FLAT;

  const token = process.env.SQUARE_ACCESS_TOKEN;
  const locationId = process.env.SQUARE_LOCATION_ID;
  if (!token || !locationId) {
    const discount = promo?.type === 'percent' ? Math.round(subtotal * promo.value) / 100 : 0;
    return NextResponse.json({
      demo: true,
      orderNumber: `MA-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      total: Math.round((subtotal - discount + shipping) * 100) / 100,
    });
  }

  const base = process.env.SQUARE_ENVIRONMENT === 'sandbox' ? 'https://connect.squareupsandbox.com' : 'https://connect.squareup.com';
  const origin = new URL(req.url).origin;
  const payload = {
    idempotency_key: randomUUID(),
    order: {
      location_id: locationId,
      line_items: items.map((i) => ({ name: i.name, quantity: String(i.qty), base_price_money: { amount: i.cents, currency: 'USD' } })),
      discounts: promo?.type === 'percent' ? [{ name: promo.code, percentage: String(promo.value), scope: 'ORDER' }] : undefined,
    },
    checkout_options: {
      ask_for_shipping_address: body.fulfillment === 'ship',
      shipping_fee: shipping > 0 ? { name: 'Shipping', charge: { amount: shipping * 100, currency: 'USD' } } : undefined,
      redirect_url: `${origin}/checkout?status=success`,
      merchant_support_email: 'MonarchaAromas775@gmail.com',
      accepted_payment_methods: { apple_pay: true, google_pay: true, cash_app_pay: true },
    },
    pre_populated_data: body.email ? { buyer_email: String(body.email).slice(0, 254) } : undefined,
    payment_note: [body.fulfillment === 'pickup' ? 'STORE PICKUP — Vista, Sparks NV' : 'SHIP', body.name ? `Name: ${String(body.name).slice(0, 80)}` : '', body.note ? `Note: ${String(body.note).slice(0, 300)}` : ''].filter(Boolean).join(' · '),
  };

  try {
    const r = await fetch(`${base}/v2/online-checkout/payment-links`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'Square-Version': '2025-01-23' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });
    const data = (await r.json()) as { payment_link?: { url?: string }; errors?: { detail?: string }[] };
    if (!r.ok || !data.payment_link?.url) {
      console.error('Square checkout error', data.errors);
      return NextResponse.json({ error: 'Checkout is temporarily unavailable. Please try again or order on our Square store.' }, { status: 502 });
    }
    return NextResponse.json({ url: data.payment_link.url });
  } catch (e) {
    console.error('Square checkout exception', e);
    return NextResponse.json({ error: 'Checkout is temporarily unavailable.' }, { status: 502 });
  }
}
