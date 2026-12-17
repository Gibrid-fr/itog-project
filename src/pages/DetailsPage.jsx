import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { fetchProductById } from "../api/client";
import { useCart } from "../context/CartContext";
import { formatRub } from "../utils/formatters";
import { Loader, ErrorState } from "../components/StatusView/StatusView";
import ProductImage from "../components/ProductImage";
import styles from "./DetailsPage.module.css";

export default function DetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    fetchProductById(id, { signal: controller.signal })
      .then((data) => {
        setProduct(data);
        setStatus("success");
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message);
        setStatus("error");
      });
    return () => controller.abort();
  }, [id]);

  if (status === "loading") return <Loader />;
  if (status === "error") return <ErrorState message={error} />;

  // Кнопка «Назад»: возврат с сохранением контекста (если пришли из списка)
  function goBack() {
    if (location.state?.from) navigate(location.state.from);
    else navigate(-1);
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
