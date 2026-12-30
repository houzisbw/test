import { Link } from "react-router-dom";

import styles from "./index.module.css";

const STACK = ["React 18", "TypeScript 5", "Vite 5", "React Router 6", "ESLint + Prettier"];

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <h1 className={styles.title}>官网项目</h1>
        <p className={styles.subtitle}>前端初始工程已就绪，从这里开始构建官网页面。</p>
      </section>
      <section className={styles.card}>
        <h2 className={styles.cardTitle}>技术栈</h2>
        <ul className={styles.list}>
          {STACK.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className={styles.card}>
        <h2 className={styles.cardTitle}>路由示例</h2>
        <p className={styles.text}>
          当前页面路径为 <code>/</code>，访问未定义路径将渲染 404 页面：
          <Link className={styles.link} to="/a-route-that-does-not-exist">
            打开一个不存在的路由
          </Link>
        </p>
      </section>
    </main>
  );
}
