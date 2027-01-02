// Honest checkout for The E Network hub (1.1.2 placeholder-to-real).
// The cart and order record are real and persisted on device. Payment is
// NOT: no payment provider is connected, so an order can only reach
// "awaiting_external_payment", then be cancelled by the buyer or expire.
// There is deliberately no transition to a paid/fulfilled state in this
// build; claiming one would be a fake payment success. When a real
// provider (Play Billing or a web checkout) is connected, its verified
// confirmation is what may add that transition. Pure functions only,
// unit-tested in scripts/check-progression.cjs.

export type CatalogItem = {
  id: string;
  name: string;
  priceCents: number;
  wasCents: number;
  note: string;
};

// Launch prices as shown on the Pro screen; 15 percent off the was price.
export const CATALOG: CatalogItem[] = [
  { id: 'pro-monthly', name: 'E Network Pro; monthly', priceCents: 849, wasCents: 999, note: 'Full playbooks, watchlist alerts, idea archive, E School buffs and Discord roles.' },
  { id: 'pro-yearly', name: 'E Network Pro; yearly', priceCents: 8415, wasCents: 9900, note: 'A year of Pro at the launch price.' },
  { id: 'founding-builder', name: 'Founding Builder pass; one-time', priceCents: 12665, wasCents: 14900, note: 'Supply 100 passes. Presale draft terms; delivery dates and refund terms publish before any sale opens.' },
  { id: 'season-pass', name: 'E School season pass', priceCents: 1274, wasCents: 1499, note: 'Season content for Galactic Odyssey and ESC.' },
  { id: 'card-pack', name: 'E School card pack', priceCents: 424, wasCents: 499, note: 'A Galactic Odyssey card pack. E Points packs in game stay free of real money.' },
  { id: 'cosmetics', name: 'E School cosmetics', priceCents: 254, wasCents: 299, note: 'Cosmetic only; never pay-to-win.' },
  { id: 'tournament-entry', name: 'Tournament entry', priceCents: 849, wasCents: 999, note: 'Entry when tournaments open with the backend.' },
  { id: 'course-starter', name: 'Discipline and Markets Starter course', priceCents: 4165, wasCents: 4900, note: 'Education only; no guaranteed returns, no personalized financial advice.' },
  { id: 'builder-cohort', name: 'Builder Cohort; live sessions', priceCents: 16915, wasCents: 19900, note: 'Education only; no guaranteed returns.' },
  { id: 'sponsor-mention', name: 'Sponsor slot; briefing mention, monthly', priceCents: 21250, wasCents: 25000, note: 'Sponsors are labelled as sponsors; placement never buys a recommendation.' },
  { id: 'sponsor-app', name: 'Sponsor slot; app placement, monthly', priceCents: 42500, wasCents: 50000, note: 'Sponsors are labelled as sponsors.' },
  { id: 'sponsor-presenting', name: 'Sponsor slot; presenting partner, monthly', priceCents: 85000, wasCents: 100000, note: 'Sponsors are labelled as sponsors.' },
];

export const catalogById = (id: string): CatalogItem | undefined => CATALOG.find((i) => i.id === id);
export const MAX_QTY = 10;
export const ORDER_EXPIRY_DAYS = 7;

export type Cart = Record<string, number>;

export function setCartQty(cart: Cart, itemId: string, qty: number): Cart {
  if (!catalogById(itemId)) return cart;
  const clamped = Math.max(0, Math.min(MAX_QTY, Math.floor(qty)));
  const next = { ...cart };
  if (clamped === 0) delete next[itemId];
  else next[itemId] = clamped;
  return next;
}

export const addToCart = (cart: Cart, itemId: string): Cart => setCartQty(cart, itemId, (cart[itemId] ?? 0) + 1);

export type CartLine = { item: CatalogItem; qty: number; lineTotalCents: number };

export function cartLines(cart: Cart): CartLine[] {
  return CATALOG.filter((item) => (cart[item.id] ?? 0) > 0).map((item) => ({
    item,
    qty: cart[item.id],
    lineTotalCents: item.priceCents * cart[item.id],
  }));
}

export const cartTotalCents = (cart: Cart): number => cartLines(cart).reduce((s, l) => s + l.lineTotalCents, 0);
export const cartCount = (cart: Cart): number => cartLines(cart).reduce((s, l) => s + l.qty, 0);

export function formatUsd(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

// --- Order record state machine ---
// awaiting_external_payment -> cancelled (buyer) | expired (7 days unpaid)
// No paid state exists until a real payment provider confirms externally.
export type OrderStatus = 'awaiting_external_payment' | 'cancelled' | 'expired';

export type OrderLine = { id: string; name: string; unitPriceCents: number; qty: number; lineTotalCents: number };
export type OrderEvent = { at: string; event: string; note: string };

export type Order = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  currency: 'USD';
  items: OrderLine[];
  totalCents: number;
  payment: { state: 'external_not_started'; provider: null; note: string };
  history: OrderEvent[];
};

export const PAYMENT_BLOCKED_NOTE =
  'Payment is external and not connected yet; nothing was charged. This order record holds your cart at launch prices until a real checkout (Play Billing or web) opens, or you cancel it.';

export function createOrder(cart: Cart, now: string = new Date().toISOString(), seq: number = 1): { ok: true; order: Order } | { ok: false; error: string } {
  const lines = cartLines(cart);
  if (!lines.length) return { ok: false, error: 'Your cart is empty; add an item before placing an order record.' };
  const day = now.slice(0, 10).replace(/-/g, '');
  const order: Order = {
    id: `EN-${day}-${String(seq).padStart(4, '0')}`,
    createdAt: now,
    status: 'awaiting_external_payment',
    currency: 'USD',
    items: lines.map((l) => ({ id: l.item.id, name: l.item.name, unitPriceCents: l.item.priceCents, qty: l.qty, lineTotalCents: l.lineTotalCents })),
    totalCents: lines.reduce((s, l) => s + l.lineTotalCents, 0),
    payment: { state: 'external_not_started', provider: null, note: PAYMENT_BLOCKED_NOTE },
    history: [{ at: now, event: 'order_created', note: 'Order record created on device. No payment taken; checkout provider not connected.' }],
  };
  return { ok: true, order };
}

export type OrderAction = 'cancel' | 'expire';

export function transitionOrder(order: Order, action: string, now: string = new Date().toISOString()): { ok: true; order: Order } | { ok: false; error: string } {
  if (action !== 'cancel' && action !== 'expire') {
    return { ok: false, error: 'Payment cannot be completed or confirmed inside this app; no provider is connected, so no order can be marked paid here.' };
  }
  if (order.status !== 'awaiting_external_payment') {
    return { ok: false, error: `Order ${order.id} is already ${order.status}; it cannot change state.` };
  }
  const status: OrderStatus = action === 'cancel' ? 'cancelled' : 'expired';
  return {
    ok: true,
    order: {
      ...order,
      status,
      history: [...order.history, { at: now, event: status, note: action === 'cancel' ? 'Cancelled by buyer before payment; nothing was charged.' : `Expired unpaid after ${ORDER_EXPIRY_DAYS} days; nothing was charged.` }],
    },
  };
}

export function expireStaleOrders(orders: Order[], now: string = new Date().toISOString()): Order[] {
  const cutoff = Date.parse(now) - ORDER_EXPIRY_DAYS * 24 * 60 * 60 * 1000;
  return orders.map((o) => {
    if (o.status === 'awaiting_external_payment' && Date.parse(o.createdAt) < cutoff) {
      const r = transitionOrder(o, 'expire', now);
      return r.ok ? r.order : o;
    }
    return o;
  });
}

export type CommerceState = { cart: Cart; orders: Order[] };
export const emptyCommerce = (): CommerceState => ({ cart: {}, orders: [] });

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}

// Sanitize persisted commerce state; unknown items and malformed orders drop
// out rather than crashing the Pro screen.
export function normalizeCommerce(raw: unknown): CommerceState {
  if (!isPlainObject(raw)) return emptyCommerce();
  let cart: Cart = {};
  if (isPlainObject(raw.cart)) {
    for (const [id, qty] of Object.entries(raw.cart)) {
      if (typeof qty === 'number') cart = setCartQty(cart, id, qty);
    }
  }
  const orders: Order[] = [];
  if (Array.isArray(raw.orders)) {
    for (const entry of raw.orders) {
      if (!isPlainObject(entry)) continue;
      if (typeof entry.id !== 'string' || typeof entry.createdAt !== 'string' || !Array.isArray(entry.items)) continue;
      if (entry.status !== 'awaiting_external_payment' && entry.status !== 'cancelled' && entry.status !== 'expired') continue;
      const items: OrderLine[] = [];
      for (const line of entry.items) {
        if (!isPlainObject(line)) continue;
        if (typeof line.id !== 'string' || typeof line.name !== 'string') continue;
        if (typeof line.unitPriceCents !== 'number' || typeof line.qty !== 'number') continue;
        items.push({ id: line.id, name: line.name, unitPriceCents: line.unitPriceCents, qty: line.qty, lineTotalCents: line.unitPriceCents * line.qty });
      }
      if (!items.length) continue;
      orders.push({
        id: entry.id,
        createdAt: entry.createdAt,
        status: entry.status,
        currency: 'USD',
        items,
        totalCents: items.reduce((s, l) => s + l.lineTotalCents, 0),
        payment: { state: 'external_not_started', provider: null, note: PAYMENT_BLOCKED_NOTE },
        history: Array.isArray(entry.history)
          ? entry.history.filter(isPlainObject).map((h) => ({ at: String(h.at ?? ''), event: String(h.event ?? ''), note: String(h.note ?? '') }))
          : [],
      });
    }
  }
  return { cart, orders };
}

/** Shareable order packet: the manual external-payment route. Sending this
 * text to The E Network business contact requests an official invoice; it is
 * not a payment, receipt, or fulfilment claim. */
export function orderShareText(order: Order): string {
  const lines = order.items.map((l) => `- ${l.name} x${l.qty}; ${formatUsd(l.lineTotalCents)}`).join('\n');
  return [
    `E Network order record ${order.id}; created ${order.createdAt}`,
    lines,
    `Total ${formatUsd(order.totalCents)} USD; status ${order.status.replace(/_/g, ' ')}`,
    'No payment was taken in the app. Please reply with an official invoice and delivery terms before I pay anything.',
    'Business contact on file: mediaetcetera6@gmail.com',
  ].join('\n');
}

// Lane 4p: spoken labels for the Pro tab. Repeated visual buttons
// (Add to cart, One more, Remove) must name their item, price and
// quantity out loud, and empty cart/orders state the honest next
// step. Pure; payment truth unchanged, nothing charges.
export const CART_EMPTY_TITLE = 'Cart is empty';
export const CART_EMPTY_DETAIL = 'Add from the catalog above. The cart persists on this device between visits; no payment is taken in this build.';
export const ORDERS_EMPTY_TITLE = 'No order records yet';
export const ORDERS_EMPTY_DETAIL = `Placing one holds your cart at launch prices with no charge; it expires unpaid after ${ORDER_EXPIRY_DAYS} days or when you cancel it.`;

export function catalogAddAccessibilityLabel(item: CatalogItem, inCart: number): string {
  return inCart > 0
    ? `Add another ${item.name} to cart; ${inCart} already in cart at ${formatUsd(item.priceCents)} each; no payment taken`
    : `Add ${item.name} to cart at ${formatUsd(item.priceCents)}; was ${formatUsd(item.wasCents)}; no payment taken`;
}

export function cartQtyAccessibilityLabel(line: CartLine, action: 'more' | 'less' | 'remove'): string {
  const verb = action === 'more' ? 'Add one more' : action === 'less' ? 'Remove one' : 'Remove all';
  return `${verb}; ${line.item.name}; ${line.qty} in cart, line total ${formatUsd(line.lineTotalCents)}`;
}

export function orderAccessibilityLabel(order: Order): string {
  return `Order ${order.id}, created ${order.createdAt.slice(0, 10)}, total ${formatUsd(order.totalCents)}, status ${order.status.replace(/_/g, ' ')}; nothing was charged`;
}

// Lane 4ab: clear-cart and refresh-expiry readiness, pure reads
// mirroring the Pro handlers; destructive clear speaks one-tap exact.
export interface CommerceReadiness { state: 'ready' | 'incomplete'; verb: string; subject: string; detail: string; label: string; }
const commerceLabel = (verb: string, subject: string, state: 'ready' | 'incomplete', detail: string): string =>
  state === 'ready' ? `${verb} ${subject}; ${detail}` : `${subject} not ready yet; ${detail}; tap explains what is missing`;
export function clearCartReadiness(cart: Cart, orderCount: number): CommerceReadiness {
  const lines = cartLines(cart);
  const verb = 'Clear'; const subject = 'cart';
  if (!lines.length) {
    const detail = 'the cart is already empty; tapping now clears nothing and order history is untouched';
    return { state: 'incomplete', verb, subject, detail, label: commerceLabel(verb, subject, 'incomplete', detail) };
  }
  const count = cartCount(cart);
  const detail = `destructive and immediate on this one tap, with no confirmation step; removes ${count} item${count === 1 ? '' : 's'} across ${lines.length} line${lines.length === 1 ? '' : 's'} (${lines.map((l) => `${l.item.name} x${l.qty}`).join(', ')}) totaling ${formatUsd(cartTotalCents(cart))} at launch prices, saved cart on this device empties; order history (${orderCount} record${orderCount === 1 ? '' : 's'}) is untouched, no payment was taken and nothing is charged`;
  return { state: 'ready', verb, subject, detail, label: commerceLabel(verb, subject, 'ready', detail) };
}
export function refreshOrderExpiryReadiness(orders: Order[], now: string = new Date().toISOString()): CommerceReadiness {
  const verb = 'Refresh'; const subject = 'order expiry';
  const next = expireStaleOrders(orders, now);
  const expiring = next.filter((o, i) => o.status === 'expired' && orders[i].status === 'awaiting_external_payment');
  const awaiting = orders.filter((o) => o.status === 'awaiting_external_payment').length;
  const detail = expiring.length
    ? `expires ${expiring.length} unpaid order record${expiring.length === 1 ? '' : 's'} older than ${ORDER_EXPIRY_DAYS} days (${expiring.map((o) => o.id).join(', ')}), of ${awaiting} awaiting external payment and ${orders.length} total on this device; expired records stay in order history, cancelled and already-expired records are untouched, no payment is taken`
    : `no unpaid order record is older than ${ORDER_EXPIRY_DAYS} days at this read, so nothing expires: ${awaiting} awaiting external payment of ${orders.length} total on this device stay exactly as they are, cancelled and expired records untouched, no payment is taken; the refreshed state is saved on this device`;
  return { state: 'ready', verb, subject, detail, label: commerceLabel(verb, subject, 'ready', detail) };
}
