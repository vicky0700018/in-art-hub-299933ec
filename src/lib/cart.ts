export type CartLine = { key: string; productId: string; size: string; variant: string; qty: number };

export const lineKey = (productId: string, size: string, variant: string) => `${productId}|${size}|${variant}`;

export function addLine(cart: CartLine[], productId: string, size: string, variant: string, qty: number): CartLine[] {
  const key = lineKey(productId, size, variant);
  const existing = cart.find((l) => l.key === key);
  if (existing) return cart.map((l) => (l.key === key ? { ...l, qty: l.qty + qty } : l));
  return [...cart, { key, productId, size, variant, qty }];
}

export function setQty(cart: CartLine[], key: string, qty: number): CartLine[] {
  if (qty <= 0) return cart.filter((l) => l.key !== key);
  return cart.map((l) => (l.key === key ? { ...l, qty } : l));
}

export function subtotal(cart: CartLine[], priceOf: (productId: string) => number): number {
  return cart.reduce((s, l) => s + priceOf(l.productId) * l.qty, 0);
}
