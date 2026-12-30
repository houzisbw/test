import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        textAlign: "center",
        padding: 24,
      }}
    >
      <h1 style={{ fontSize: "3rem", color: "var(--color-primary)" }}>404</h1>
      <p style={{ color: "var(--color-text-secondary)" }}>页面不存在或已被移除。</p>
      <Link to="/">返回首页</Link>
    </main>
  );
}
