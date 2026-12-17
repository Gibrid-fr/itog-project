import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div style={{ textAlign: "center", padding: "60px 16px" }}>
      <h1 style={{ fontSize: 64, margin: 0 }}>404</h1>
      <p>Страница не найдена</p>
      <Link to="/" style={{ color: "#3b82f6" }}>← На главную</Link>
    </div>
  );
}