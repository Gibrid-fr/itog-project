import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { formatRub } from "../utils/formatters";
import styles from "./CartPage.module.css";

const DISCOUNT_THRESHOLD = 50000; // скидка при сумме > 50 000 ₽
const DISCOUNT_PERCENT = 5;
const VAT_RATE = 0.22;

export default function CartPage() {
  const { cart, changeQty, removeItem, clearCart } = useCart();

  // Мемоизированные расчёты
  const totals = useMemo(() => {
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const discount = subtotal > DISCOUNT_THRESHOLD ? subtotal * (DISCOUNT_PERCENT / 100) : 0;
    const afterDiscount = subtotal - discount;
    const vat = afterDiscount * VAT_RATE;
    const total = afterDiscount + vat;
    return { subtotal, discount, afterDiscount, vat, total };
  }, [cart]);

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
              <button onClick={() => changeQty(item.productId, -1)}>−</button>
              <span>{item.quantity}</span>
              <button onClick={() => changeQty(item.productId, +1)}>+</button>
            </div>
            <span className={styles.sum}>{formatRub(item.price * item.quantity)}</span>
            <button onClick={() => removeItem(item.productId)} className={styles.remove}>×</button>
          </li>
        ))}
      </ul>

      <div className={styles.totals}>
        <Row label="Сумма без скидки" value={formatRub(totals.subtotal)} />
        {totals.discount > 0 && (
          <Row label={`Скидка ${DISCOUNT_PERCENT}%`} value={"− " + formatRub(totals.discount)} className={styles.discount} />
        )}
        <Row label="НДС 22%" value={"+ " + formatRub(totals.vat)} />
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