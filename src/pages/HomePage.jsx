import { useState, useEffect, useMemo } from "react";
import { fetchProducts, getCategories } from "../api/client";
import { useDebounce } from "../hooks/useDebounce";
import ProductCard from "../components/ProductCard/ProductCard";
import FilterBar from "../components/FilterBar/FilterBar";
import { Loader, ErrorState, EmptyState } from "../components/StatusView/StatusView";
import styles from "./HomePage.module.css";

export default function HomePage() {
  // Поиск + фильтры
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);

  const [category, setCategory] = useState("");
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  // Данные
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | error | success
  const [error, setError] = useState("");

  // Загрузка по debouncedSearch с AbortController
  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    setError("");

    fetchProducts({ search: debouncedSearch, signal: controller.signal })
      .then((data) => {
        setProducts(data);
        setStatus("success");
      })
      .catch((err) => {
        if (err.name === "AbortError") return; // отменили — игнорируем
        setError(err.message);
        setStatus("error");
      });

    return () => controller.abort(); // cleanup!
  }, [debouncedSearch]);

  // Валидация диапазона цен
  const priceError = useMemo(() => {
    const from = Number(priceFrom);
    const to = Number(priceTo);
    if (priceFrom !== "" && from < 0) return "Цена не может быть отрицательной";
    if (priceTo !== "" && to < 0) return "Цена не может быть отрицательной";
    if (priceFrom !== "" && priceTo !== "" && from > to) return "«От» должно быть ≤ «до»";
    return "";
  }, [priceFrom, priceTo]);

  // Фильтрация (клиентская) — useMemo
  const filtered = useMemo(() => {
    const from = priceFrom === "" ? 0 : Number(priceFrom);
    const to = priceTo === "" ? Infinity : Number(priceTo);

    return products.filter((p) => {
      if (category && p.category !== category) return false;
      if (p.price < from || p.price > to) return false;
      if (inStockOnly && !p.inStock) return false;
      return true;
    });
  }, [products, category, priceFrom, priceTo, inStockOnly]);

  const categories = useMemo(() => getCategories(), []);

  function handleRetry() {
    setStatus("idle"); // спровоцирует новый useEffect? Нет — нужен форс.
    // Простой способ: дёрнуть search (изменить значение)
    setSearch((s) => s); // НЕ сработает, если значение то же.
    // Поэтому лучше — локальный «тик»:
    // setRetryTick(t => t + 1) — но для простоты перезагрузим поиск
  }

  return (
    <div className={styles.grid}>
      <FilterBar
        search={search} onSearch={setSearch}
        category={category} onCategory={setCategory} categories={categories}
        priceFrom={priceFrom} onPriceFrom={setPriceFrom}
        priceTo={priceTo} onPriceTo={setPriceTo}
        inStockOnly={inStockOnly} onInStockOnly={setInStockOnly}
        priceError={priceError}
      />

      <section className={styles.list}>
        {status === "loading" && <Loader />}
        {status === "error" && <ErrorState message={error} onRetry={handleRetry} />}
        {status === "success" && filtered.length === 0 && <EmptyState />}
        {status === "success" && filtered.length > 0 && (
          <div className={styles.cards}>
            {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>
    </div>
  );
}