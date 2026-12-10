# 项目架构（PROJECT-ARCHITECTURE）

版本：2026-12-09

## 技术栈

- Astro 7（静态输出 `output: 'static'`，`build.format: 'directory'`，`trailingSlash: 'always'`）
- TypeScript（strict）+ Markdown 内容集合（`src/content.config.ts`，zod 校验）
- 原生 CSS（`src/styles/global.css`），无 UI 框架；前端 JS 只有站内搜索一段内联脚本
- 部署目标：Cloudflare Pages（构建命令 `npm run build`，输出目录 `dist`）

## 目录

```
src/
  content.config.ts      内容集合定义（posts、wiki）
  content/posts/         研究文章（Markdown，15 篇）
  content/wiki/          知识百科（Markdown，12 篇）
  data/site.ts           站点信息、作者、导航、17 个栏目定义
  data/brands.ts         16 个品牌档案 + 18 个索引品牌 + 计算工具
  data/faq.json          58 个常见问题
  lib/content.ts         文章读取、URL 与日期工具
  lib/schema.ts          JSON-LD（WebSite / Organization / Person / Article / FAQPage / ItemList）
  layouts/Base.astro     全站框架（头部、导航、公告、面包屑、侧边栏、页脚、SEO 标签）
  components/            Sidebar（12 模块）、Disclosure、Tables、LatencyFigure、PostList、AuthorCard、SimplePage
  pages/                 路由（见下）
public/
  images/speedtest/      6 张节点延迟截图（webp）
  robots.txt  favicon.svg  _headers  {IndexNow 密钥}.txt
scripts/
  site-check.mjs         30 项构建后检查
  indexnow.mjs           IndexNow 增量提交
docs/                    15 份项目文档
```

## 路由

| 路径 | 文件 | 说明 |
|---|---|---|
| `/` | pages/index.astro | 首页，30 个模块 |
| `/{栏目}/` | pages/[category]/index.astro | 17 个栏目页，含栏目专属数据表 |
| `/{栏目}/{slug}/` | pages/[category]/[slug].astro | 文章页，URL 由 frontmatter `category` 决定 |
| `/brands/`、`/brands/{slug}/` | pages/brands/ | 品牌目录与 16 个品牌档案 |
| `/wiki/`、`/wiki/{slug}/` | pages/wiki/ | 知识百科 |
| `/faq/` | pages/faq.astro | 58 个问题，FAQPage 结构化数据 |
| `/archive/{yyyy}/{mm}/` | pages/archive/[year]/[month]/ | 只为有文章的月份生成 |
| `/author/kelvin/` | pages/author/kelvin.astro | 作者页（ProfilePage）；旧地址 /author/kevin/ 由 public/_redirects 301 |
| `/about/` 等 9 个规范页 | pages/*.astro | 关于、编辑规范、方法、来源、披露、纠错、联系、隐私、更新记录 |
| `/search/` | pages/search.astro | 站内搜索（noindex） |
| `/search-index.json` | pages/search-index.json.ts | 搜索索引 |
| `/sitemap.xml` | pages/sitemap.xml.ts | 只收录可索引页，lastmod 取内容真实日期 |
| `/404.html` | pages/404.astro | Cloudflare Pages 自动使用 |

## 常用命令

```
npm install
npm run dev          本地开发
npm run build        构建到 dist/
npm run check:site   构建后执行 30 项检查（失败时退出码 1）
npm run indexnow -- --dry-run   列出待提交 URL
```

## 新增内容的流程

1. 文章：在 `src/content/posts/` 新建 Markdown，填写 frontmatter（title、seoTitle、description、category、publishedAt、updatedAt、brands、summary、faq）。
2. 品牌价格变化：修改 `src/data/brands.ts` 对应字段，同时更新 `verifiedAt` 和 `/updates/` 页面。
3. `npm run build && npm run check:site` 全部通过后再部署。
4. 部署后执行 `npm run indexnow`。
