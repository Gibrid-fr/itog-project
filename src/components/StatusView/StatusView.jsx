import styles from "./StatusView.module.css";

export function Loader() {
  return <div className={styles.view}>⏳ Загрузка...</div>;
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className={styles.view}>
      <p>❌ {message}</p>
      {onRetry && <button onClick={onRetry} className={styles.retry}>Повторить</button>}
    </div>
  );
}

export function EmptyState({ message = "Ничего не найдено" }) {
  return <div className={styles.view}>{message}</div>;
}