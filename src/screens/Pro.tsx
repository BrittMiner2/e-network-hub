// Pro tab (Lane 4g): lazy-loaded from App.tsx; moved verbatim.
import React, { useMemo, useState } from 'react';
import { Share, Text, View } from 'react-native';
import { loadNamedJson, writeNamedJson } from '../storage';
import { CATALOG, CommerceState, normalizeCommerce, addToCart, setCartQty, cartLines, cartTotalCents, cartCount, formatUsd, createOrder, transitionOrder, expireStaleOrders, PAYMENT_BLOCKED_NOTE, orderShareText, CART_EMPTY_TITLE, CART_EMPTY_DETAIL, ORDERS_EMPTY_TITLE, ORDERS_EMPTY_DETAIL, catalogAddAccessibilityLabel, cartQtyAccessibilityLabel, orderAccessibilityLabel, clearCartReadiness, refreshOrderExpiryReadiness, ORDER_EXPIRY_DAYS } from '../commerce';
import { EmptyState } from '../design/components';
import { RECOMMENDED_BADGE } from '../erainbow';
import { Card, Row, Btn, styles, GOLD, EMERALD, CYAN, MAGENTA, MUTED } from './shared';

const COMMERCE_FILE = 'e-network-commerce.json';

// Honest checkout: the cart and order records are real and persisted on
// this device; payment is external and not connected, so orders wait in
// "awaiting external payment" and can be cancelled or expire. Nothing here
// can mark an order paid, because no provider has confirmed a payment.
export default function Pro() {
  const [commerce, setCommerce] = useState<CommerceState>(() => {
    const loaded = normalizeCommerce(loadNamedJson(COMMERCE_FILE));
    return { cart: loaded.cart, orders: expireStaleOrders(loaded.orders) };
  });
  const [note, setNote] = useState('Cart and order records are real and saved on this device. Payment is not connected yet; placing an order record charges nothing.');
  const update = (next: CommerceState) => { setCommerce(next); writeNamedJson(COMMERCE_FILE, next); };
  const lines = useMemo(() => cartLines(commerce.cart), [commerce.cart]);
  const total = useMemo(() => cartTotalCents(commerce.cart), [commerce.cart]);
  const count = useMemo(() => cartCount(commerce.cart), [commerce.cart]);
  const placeOrder = () => {
    const r = createOrder(commerce.cart, new Date().toISOString(), commerce.orders.length + 1);
    if (!r.ok) { setNote(r.error); return; }
    update({ cart: {}, orders: [r.order, ...commerce.orders] });
    setNote(`Order record ${r.order.id} created for ${formatUsd(r.order.totalCents)}; status awaiting external payment. ${PAYMENT_BLOCKED_NOTE}`);
  };
  const expireOrder = (id: string) => {
    const order = commerce.orders.find((o) => o.id === id);
    if (!order) return;
    const r = transitionOrder(order, 'expire');
    if (!r.ok) { setNote(r.error); return; }
    update({ ...commerce, orders: commerce.orders.map((o) => (o.id === id ? r.order : o)) });
    setNote(`Order ${id} expired unpaid by your action; nothing was charged. The record stays in your order history below.`);
  };
  const refreshExpiry = () => {
    const next = expireStaleOrders(commerce.orders);
    update({ ...commerce, orders: next });
    setNote(`Order expiry refreshed; unpaid records older than ${ORDER_EXPIRY_DAYS} days are expired, everything else is untouched. No payment was taken.`);
  };
  const cancelOrder = (id: string) => {
    const order = commerce.orders.find((o) => o.id === id);
    if (!order) return;
    const r = transitionOrder(order, 'cancel');
    if (!r.ok) { setNote(r.error); return; }
    update({ ...commerce, orders: commerce.orders.map((o) => (o.id === id ? r.order : o)) });
    setNote(`Order ${id} cancelled before payment; nothing was charged. The record stays in your order history below.`);
  };
  return (
    <View>
      <Text style={styles.hero}>E NETWORK PRO</Text>
      <Text style={styles.tagline}>Free for growth; Pro for the full consecration.</Text>
      <Text style={styles.note} accessibilityLiveRegion="polite">Launch prices shown with was and now; no payment is taken in this build, so no price is charged or locked beyond an order record {ORDER_EXPIRY_DAYS}-day expiry. {note}</Text>
      <Card title="FREE" accent={EMERALD}>
        <Row left="Public briefings and posts" right="$0" />
        <Text style={styles.note}>The open door; discipline witnessed in public, every day.</Text>
      </Card>
      <Card title="CATALOG; LAUNCH PRICES" accent={GOLD} anchor="pro-catalog">
        {CATALOG.map((item) => (
          <View key={item.id} style={styles.block}>
            <Row left={item.name} right={`was ${formatUsd(item.wasCents)}, now ${formatUsd(item.priceCents)}`} color={GOLD} />
            <Text style={styles.note}>{item.note}</Text>
            <Btn label={(commerce.cart[item.id] ?? 0) > 0 ? `Add another; ${commerce.cart[item.id]} in cart` : 'Add to cart'} accessibilityLabel={catalogAddAccessibilityLabel(item, commerce.cart[item.id] ?? 0)} color={EMERALD} onPress={() => { update({ ...commerce, cart: addToCart(commerce.cart, item.id) }); setNote(`${item.name} in cart at ${formatUsd(item.priceCents)}. Cart is saved on this device; no payment taken.`); }} />
          </View>
        ))}
        <Text style={styles.note}>E School is the division making Galactic Odyssey and ESC, a fun, unique and original twist on RuneScape. ENET stays in-game only pending counsel and deployment; no cash-out is promised.</Text>
      </Card>
      <Card title="CART; SAVED ON THIS DEVICE" accent={CYAN}>
        {lines.length ? lines.map((line) => (
          <View key={line.item.id} style={styles.block}>
            <Row left={`${line.item.name} x${line.qty}`} right={formatUsd(line.lineTotalCents)} color={CYAN} />
            <View style={styles.btnRow}>
              <Btn label="One more" accessibilityLabel={cartQtyAccessibilityLabel(line, 'more')} color={EMERALD} onPress={() => update({ ...commerce, cart: setCartQty(commerce.cart, line.item.id, line.qty + 1) })} />
              <Btn label="One less" accessibilityLabel={cartQtyAccessibilityLabel(line, 'less')} color={GOLD} onPress={() => update({ ...commerce, cart: setCartQty(commerce.cart, line.item.id, line.qty - 1) })} />
              <Btn label="Remove" accessibilityLabel={cartQtyAccessibilityLabel(line, 'remove')} color={MAGENTA} onPress={() => update({ ...commerce, cart: setCartQty(commerce.cart, line.item.id, 0) })} />
            </View>
          </View>
        )) : <EmptyState title={CART_EMPTY_TITLE} detail={CART_EMPTY_DETAIL} accent={CYAN} />}
        <Row left={`Total; ${count} item${count === 1 ? '' : 's'}`} right={formatUsd(total)} color={GOLD} />
        <Text style={styles.note}>{PAYMENT_BLOCKED_NOTE}</Text>
        <Row left={RECOMMENDED_BADGE} right="speculation credits arrive with real checkout; none earned yet" color={MAGENTA} />
        <Btn label="Place order record; no payment taken" accessibilityLabel={lines.length ? `Place order record for ${count} item${count === 1 ? '' : 's'}, total ${formatUsd(total)}; no payment taken, awaiting external payment` : 'Place order record; cart is empty, add an item first; no payment taken'} color={GOLD} onPress={placeOrder} />
        {lines.length ? <Btn label="Clear cart" accessibilityLabel={clearCartReadiness(commerce.cart, commerce.orders.length).label} color={MUTED} onPress={() => { update({ ...commerce, cart: {} }); setNote('Cart cleared; order history below is untouched.'); }} /> : null}
      </Card>
      <Card title="ORDER HISTORY; THIS DEVICE" accent={MAGENTA}>
        {commerce.orders.length ? commerce.orders.map((order) => (
          <View key={order.id} style={styles.block}>
            <Row left={`${order.id}; ${order.createdAt.slice(0, 10)}`} right={`${formatUsd(order.totalCents)}; ${order.status.replace(/_/g, ' ')}`} color={order.status === 'awaiting_external_payment' ? GOLD : MUTED} accessibilityLabel={orderAccessibilityLabel(order)} />
            {order.items.map((line) => (
              <Row key={`${order.id}-${line.id}`} left={`${line.name} x${line.qty}`} right={formatUsd(line.lineTotalCents)} color={MUTED} />
            ))}
            <Text style={styles.note}>{order.history[order.history.length - 1]?.note}</Text>
            <Btn label={`Share order ${order.id}; request official invoice`} accessibilityLabel={`Share order ${order.id} packet to request an official invoice; not a payment or receipt, nothing was charged`} color={CYAN} onPress={() => Share.share({ title: `E Network order ${order.id}`, message: orderShareText(order) }).then(() => setNote(`Order ${order.id} packet shared. That requests an official invoice; it is not a payment or receipt, and nothing was charged.`)).catch(() => setNote('Share sheet did not open; the order record stays on this device and nothing was charged.'))} />
            {order.status === 'awaiting_external_payment' ? (
              <View style={styles.btnRow}>
                <Btn label={`Cancel order ${order.id}`} accessibilityLabel={`Cancel order ${order.id} before payment; nothing was charged`} color={MAGENTA} onPress={() => cancelOrder(order.id)} />
                <Btn label={`Expire order ${order.id} unpaid`} accessibilityLabel={`Expire order ${order.id} unpaid now; nothing was charged`} color={MUTED} onPress={() => expireOrder(order.id)} />
              </View>
            ) : null}
          </View>
        )) : <EmptyState title={ORDERS_EMPTY_TITLE} detail={ORDERS_EMPTY_DETAIL} accent={MAGENTA} />}
      </Card>
      <Btn label="Refresh order expiry" accessibilityLabel={refreshOrderExpiryReadiness(commerce.orders).label} color={CYAN} onPress={refreshExpiry} />
      <Card title="DISCLOSURES" accent={EMERALD}>
        <Text style={styles.line}>No affiliate links are in this build; any future commission link will be labelled where it appears.</Text>
        <Text style={styles.line}>Education only; nothing here guarantees income, profit or investment returns.</Text>
        <Text style={styles.line}>Business contact; mediaetcetera6@gmail.com</Text>
      </Card>
    </View>
  );
}
