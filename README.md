# 官网项目 · 前端初始工程

基于 **React 18 + TypeScript + Vite** 的前端初始工程，集成 ESLint + Prettier 代码规范与 React Router 路由骨架，作为官网后续开发的基线。

## 技术栈

| 项 | 选择 |
| --- | --- |
| 框架 | React 18 |
| 语言 | TypeScript 5（strict 模式） |
| 构建 | Vite 5 + @vitejs/plugin-react |
| 路由 | react-router-dom 6（BrowserRouter） |
| 规范 | ESLint 8 + Prettier 3（eslint-config-prettier 消除冲突） |

## 目录结构

```
test/
├── public/                  # 静态资源（favicon 等）
├── src/
│   ├── main.tsx             # 入口：挂载 BrowserRouter
│   ├── App.tsx              # 路由表定义（/ → Home，* → NotFound）
│   ├── pages/
│   │   ├── Home/            # 首页占位（CSS Modules）
│   │   └── NotFound/        # 404 占位页
│   ├── components/          # 公共组件目录
│   ├── styles/
│   │   └── global.css       # 全局样式重置与基础变量
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json / tsconfig.node.json
├── vite.config.ts           # alias: @ → src
├── .eslintrc.cjs
├── .prettierrc.json
└── .gitignore
```

## 快速开始

```bash
npm install       # 安装依赖
npm run dev       # 启动开发服务器
```

## 常用命令

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动 Vite 开发服务器 |
| `npm run build` | 类型检查（tsc）并打包产出 `dist/` |
| `npm run lint` | ESLint 检查 `src` 下 TS/TSX（0 warning 容忍） |
| `npm run format` | Prettier 格式化 `src` 下代码 |
| `npm run preview` | 本地预览构建产物 |

## 路由

- `/` → 首页占位组件 `src/pages/Home`
- 其他任意路径 → 404 占位组件 `src/pages/NotFound`

## 路径别名

`@` 指向 `src/`，已在 `vite.config.ts` 与 `tsconfig.json` 中同步配置，例如：

```ts
import Home from "@/pages/Home";
```
