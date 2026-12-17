import { useRequest } from "../hooks/useRequest";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { fetchProductById } from "../api/client";
import { useCart } from "../hooks/useCart";
import { formatRub } from "../utils/formatters";
import { Loader, ErrorState } from "../components/StatusView/StatusView";
import ProductImage from "../components/ProductImage";
import styles from "./DetailsPage.module.css";

export default function DetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useCart();

  const { data: product, status, error, retry } = useRequest(fetchProductById, id);

  function goBack() {
    navigate(location.state?.from ?? "/", { replace: true });
  }

  if (status === "loading") return <Loader />;
  if (status === "error") {
    return (
      <>
        <button onClick={goBack} className={styles.back}>← Назад</button>
        <ErrorState message={error} onRetry={retry} />
      </>
    );
  }

  return (
    <article className={styles.details}>
      <button onClick={goBack} className={styles.back}>← Назад</button>
      <ProductImage product={product} className={styles.image} />
      <div>
        <h2>{product.title}</h2>
        <p className={styles.price}>{formatRub(product.price)}</p>
        <p>{product.description}</p>
        <p className={styles.stock}>{product.inStock ? "✅ В наличии" : "❌ Нет в наличии"}</p>
        <button
          className={styles.buy}
          disabled={!product.inStock}
          onClick={() => addToCart(product)}
        >
          {product.inStock ? "В корзину" : "Нет в наличии"}
        </button>
      </div>
    </article>
  );
}
