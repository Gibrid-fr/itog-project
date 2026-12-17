import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { calculateTotals, DISCOUNT_PERCENT, VAT_PERCENT } from "../utils/calculations";
import { formatRub } from "../utils/formatters";
import styles from "./CartPage.module.css";

export default function CartPage() {
  const { cart, changeQty, removeItem, clearCart } = useCart();

  const totals = useMemo(() => calculateTotals(cart), [cart]);

  if (cart.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Корзина пуста</p>
        <Link to="/" className={styles.link}>Перейти в каталог</Link>
      </div>
    );
  }

  return (
    <div className={styles.cart}>
      <h2>Корзина</h2>
      <ul className={styles.list}>
        {cart.map((item) => (
          <li key={item.productId} className={styles.item}>
            <span className={styles.title}>{item.title}</span>
            <div className={styles.qty}>
              <button aria-label={`Уменьшить количество «${item.title}»`} onClick={() => changeQty(item.productId, -1)}>−</button>
              <span>{item.quantity}</span>
              <button aria-label={`Увеличить количество «${item.title}»`} onClick={() => changeQty(item.productId, +1)}>+</button>
            </div>
            <span className={styles.sum}>{formatRub(item.price * item.quantity)}</span>
            <button aria-label={`Удалить «${item.title}»`} onClick={() => removeItem(item.productId)} className={styles.remove}>×</button>
          </li>
        ))}
      </ul>

      <div className={styles.totals} aria-live="polite">
        <Row label="Сумма без скидки" value={formatRub(totals.subtotal)} />
        {totals.discount > 0 && (
          <Row label={`Скидка ${DISCOUNT_PERCENT}%`} value={"− " + formatRub(totals.discount)} className={styles.discount} />
        )}
        <Row label={`НДС ${VAT_PERCENT}%`} value={"+ " + formatRub(totals.vat)} />
        <Row label="Итого" value={formatRub(totals.total)} className={styles.grand} />
      </div>

      <div className={styles.actions}>
        <button onClick={clearCart} className={styles.clear}>Очистить</button>
        <Link to="/checkout" className={styles.checkout}>Оформить заказ</Link>
      </div>
    </div>
  );
}

function Row({ label, value, className = "" }) {
  return (
    <div className={`${styles.row} ${className}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
