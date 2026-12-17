import styles from "./FilterBar.module.css";

const categoryNames = { audio: "Аудио", peripherals: "Периферия", displays: "Мониторы" };

export default function FilterBar({
  search, onSearch,
  category, onCategory, categories,
  priceFrom, onPriceFrom,
  priceTo, onPriceTo,
  inStockOnly, onInStockOnly,
  priceError,
}) {
  return (
    <aside className={styles.bar} aria-label="Фильтры каталога">
      <label className={styles.field}>
        <span>Поиск</span>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Название товара..."
        />
      </label>

      <label className={styles.field}>
        <span>Категория</span>
        <select value={category} onChange={(e) => onCategory(e.target.value)}>
          <option value="">Все</option>
          {categories.map((c) => <option key={c} value={c}>{categoryNames[c] ?? c}</option>)}
        </select>
      </label>

      <div className={styles.priceRow}>
        <label className={styles.field}>
          <span>Цена от</span>
          <input
            type="number"
            value={priceFrom}
            aria-invalid={Boolean(priceError)}
            aria-describedby={priceError ? "price-error" : undefined}
            onChange={(e) => onPriceFrom(e.target.value)}
            min="0"
          />
        </label>
        <label className={styles.field}>
          <span>до</span>
          <input
            type="number"
            value={priceTo}
            aria-invalid={Boolean(priceError)}
            aria-describedby={priceError ? "price-error" : undefined}
            onChange={(e) => onPriceTo(e.target.value)}
            min="0"
          />
        </label>
      </div>
      {priceError && <p id="price-error" role="alert" className={styles.error}>{priceError}</p>}

      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => onInStockOnly(e.target.checked)}
        />
        <span>Только в наличии</span>
      </label>
    </aside>
  );
}
