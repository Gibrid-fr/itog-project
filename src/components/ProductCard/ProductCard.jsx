import { Link, useLocation } from "react-router-dom";
import { formatRub } from "../../utils/formatters";
import ProductImage from "../ProductImage";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  const { pathname, search } = useLocation();
  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}`} state={{ from: pathname + search }} className={styles.link}>
        <ProductImage product={product} className={styles.image} />
        <div className={styles.body}>
          <h3 className={styles.title}>{product.title}</h3>
          <p className={styles.price}>{formatRub(product.price)}</p>
          <p className={styles.stock}>
            {product.inStock ? "✅ В наличии" : "❌ Нет в наличии"}
          </p>
        </div>
      </Link>
    </article>
  );
}
