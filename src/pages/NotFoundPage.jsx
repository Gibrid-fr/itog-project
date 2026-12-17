import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

export default function NotFoundPage() {
  return (
    <section className={styles.page}>
      <h2>404</h2>
      <p>Страница не найдена</p>
      <Link to="/">← На главную</Link>
    </section>
  );
}
