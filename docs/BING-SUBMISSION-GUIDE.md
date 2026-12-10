# Bing 提交指南（BING-SUBMISSION-GUIDE）

**提交只是通知搜索引擎，不代表已收录，也不代表会有排名。**

## 1. 部署（Cloudflare Pages）

1. Pages → 创建项目 → 连接仓库或直接上传 `dist/`。
2. 构建命令 `npm run build`，输出目录 `dist`，Node 版本 ≥ 22。
3. 绑定自定义域名 `2027jctuijian.blog` 与 `www.2027jctuijian.blog`。
4. 设置 www → 根域 301（Rules → Redirect Rules 或 Bulk Redirects，保留路径）。
5. 打开 `https://2027jctuijian.blog/robots.txt`、`/sitemap.xml`、`/9238a6acfc34d5cae1e93b8f71b4c5f1.txt` 确认可访问。

## 2. Bing Webmaster Tools（需 Kelvin 本人操作）

1. 登录 https://www.bing.com/webmasters ，添加站点 `https://2027jctuijian.blog/`。
2. 验证方式任选：
   - 从 Google Search Console 导入；或
   - DNS：在 Cloudflare DNS 添加 Bing 给出的 CNAME 记录；或
   - Meta 标签：把 `<meta name="msvalidate.01" content="…">` 发给开发者加入 Base.astro。
3. Sitemaps → 提交 `https://2027jctuijian.blog/sitemap.xml`。
4. URL 检查：抽查首页、/ranking/、一个品牌页，查看是否能正常抓取。
5. 后续每周查看：抓取错误、已编入索引页数、搜索表现。

## 3. IndexNow

- 密钥：`9238a6acfc34d5cae1e93b8f71b4c5f1`，文件 `public/9238a6acfc34d5cae1e93b8f71b4c5f1.txt`。
- 首次上线：
  ```
  npm run build
  npm run indexnow -- --dry-run
  npm run indexnow
  ```
- 之后每次更新内容并部署后执行 `npm run indexnow`：脚本只提交 lastmod 变化或新增的 URL（去重），失败自动重试 3 次，结果写入 `.indexnow/submit-log.jsonl`，状态记录在 `.indexnow/state.json`。
- 脚本会先在线读取密钥文件，网站未部署时自动停止，不会误提交。
- HTTP 200/202 只表示通知已送达。

> 说明：作者资料中曾提到“不要自行生成 IndexNow 密钥”。本次按用户指令生成了密钥文件与脚本，但**尚未提交任何 URL**。若 Kelvin 已有密钥，替换 public 下的 txt 文件即可（文件名与内容均为密钥）。

## 4. 不做的事

- 不重复提交未变化的 URL。
- 不使用第三方“快速收录”服务。
- 不在站内或文档中声称“已收录”。
