export const DISCOUNT_PERCENT = 5;
export const VAT_PERCENT = 20;
const DISCOUNT_THRESHOLD = 50_000;

export function calculateTotals(cart) {
  // Расчёт в копейках, с округлением скидки и НДС отдельно.
  const subtotal = cart.reduce((sum, item) =>
    sum + Math.round(item.price * 100) * item.quantity, 0);
  const discount = subtotal > DISCOUNT_THRESHOLD * 100
    ? Math.round(subtotal * DISCOUNT_PERCENT / 100)
    : 0;
  const afterDiscount = subtotal - discount;
  const vat = Math.round(afterDiscount * VAT_PERCENT / 100);
  return {
    subtotal: subtotal / 100,
    discount: discount / 100,
    vat: vat / 100,
    total: (afterDiscount + vat) / 100,
  };
}
