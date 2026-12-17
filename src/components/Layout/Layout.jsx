import { NavLink, Outlet } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import styles from "./Layout.module.css";

export default function Layout() {
  const { cart } = useCart();
  const count = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <h1 className={styles.logo}>TechShop</h1>
        <nav className={styles.nav}>
          <NavLink to="/" className={({ isActive }) => (isActive ? styles.active : "")}>
            Каталог
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => (isActive ? styles.active : "")}>
            Корзина ({count})
          </NavLink>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>© 2026 TechShop</footer>
    </div>
  );
}