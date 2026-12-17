import styles from "./StatusView.module.css";

export function Loader() {
  return <output className={styles.view}>⏳ Загрузка...</output>;
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className={styles.view}>
      <p role="alert">❌ {message}</p>
      {onRetry && <button onClick={onRetry} className={styles.retry}>Повторить</button>}
    </div>
  );
}

export function EmptyState({ message = "Ничего не найдено" }) {
  return <output className={styles.view}>{message}</output>;
}
