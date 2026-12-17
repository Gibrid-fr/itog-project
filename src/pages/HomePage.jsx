import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchProducts, getCategories } from "../api/client";
import { useDebounce } from "../hooks/useDebounce";
import { useRequest } from "../hooks/useRequest";
import { validatePriceRange } from "../utils/validators";
import ProductCard from "../components/ProductCard/ProductCard";
import FilterBar from "../components/FilterBar/FilterBar";
import { Loader, ErrorState, EmptyState } from "../components/StatusView/StatusView";
import styles from "./HomePage.module.css";

const categories = getCategories();

function loadProducts(search, { signal }) {
  return fetchProducts({ search, signal });
}

export default function HomePage() {
  const [params, setParams] = useSearchParams();
  const search = params.get("q") ?? "";
  const category = params.get("category") ?? "";
  const priceFrom = params.get("min") ?? "";
  const priceTo = params.get("max") ?? "";
  const inStockOnly = params.get("stock") === "1";

  function updateFilter(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  const debouncedSearch = useDebounce(search, 300);
  const { status, data, error, retry } = useRequest(
    loadProducts, search === debouncedSearch ? debouncedSearch : null
  );
  const priceError = validatePriceRange(priceFrom, priceTo);
  const filtered = useMemo(() => {
    const from = priceFrom === "" ? 0 : Number(priceFrom);
    const to = priceTo === "" ? Infinity : Number(priceTo);
    return (data ?? []).filter((product) => {
      if (category && product.category !== category) return false;
      if (!priceError && (product.price < from || product.price > to)) return false;
      return !inStockOnly || product.inStock;
    });
  }, [data, category, priceFrom, priceTo, priceError, inStockOnly]);

  return (
    <div className={styles.grid}>
      <FilterBar
        search={search} onSearch={(v) => updateFilter("q", v)}
        category={category} onCategory={(v) => updateFilter("category", v)} categories={categories}
        priceFrom={priceFrom} onPriceFrom={(v) => updateFilter("min", v)}
        priceTo={priceTo} onPriceTo={(v) => updateFilter("max", v)}
        inStockOnly={inStockOnly} onInStockOnly={(v) => updateFilter("stock", v ? "1" : "")}
        priceError={priceError}
      />
      <section className={styles.list} aria-labelledby="catalog-title">
        <h2 id="catalog-title" className={styles.heading}>Каталог товаров</h2>
        {status === "idle" && <output>Ожидание ввода…</output>}
        {status === "loading" && <Loader />}
        {status === "error" && <ErrorState message={error} onRetry={retry} />}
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
