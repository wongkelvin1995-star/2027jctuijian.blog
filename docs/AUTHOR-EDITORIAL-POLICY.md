# 作者与编辑规范（AUTHOR-EDITORIAL-POLICY）

版本：2026-12-10　依据：`Kelvin-Author-Profile.md` v3.1.0（作者资料唯一来源，内部文件，不放入网站目录）
对应页面：/author/kelvin/、/about/、/contact/、/editorial-policy/、/affiliate-disclosure/、/corrections/

## 1. 作者信息（站内使用范围）

| 项目 | 站内处理 |
|---|---|
| 署名 | Kelvin（凯文）；正文再次提到时写 Kelvin |
| 身份 | 机场网络编辑爱好者（身份说法，不是职业头衔） |
| 站内角色 | 作者与内容编辑 |
| 作者页 | `/author/kelvin/`；旧地址 `/author/kevin/` 经 `public/_redirects` 301 跳转 |
| 人称 | 不使用“他/她”，一律写 Kelvin 或“作者” |
| 头像 | `kelvin-avatar.png`（460×460）放入 `public/images/author/` 后自动显示：卡片与侧栏 96×96，作者页 160×160，alt“作者 Kelvin（凯文）的头像”。**文件尚未提供** |
| 联系方式 | 只有邮箱 wongkelvin1995@gmail.com；显示在作者页“联系我”、联系页、作者卡片与侧栏的“联系作者”链接；**不写入结构化数据** |
| 社交账号 / GitHub | 不公开（已从全站与结构化数据中移除） |
| 资历 | 不写年龄、性别、职业头衔、从业年限、履历、学历、证书、荣誉 |
| 测试资料 | 暂无；不使用“实测”等说法 |

## 2. 作者介绍的使用位置（按本站主题改写，避免与其他博客雷同）

| 版本 | 位置 | 来源字段 |
|---|---|---|
| 极简版 | 备用 | `SITE.author.bioMinimal` |
| 侧栏版 | 侧边栏“关于作者” | `SITE.author.bioSidebar` |
| 简短版 | 文章底部作者卡片、Person.description | `SITE.author.bioShort` |
| 完整版 | /author/kelvin/ 正文（第一人称） | `src/pages/author/kelvin.astro` |

本站版本的差异点：侧重“年度资料整理”“把分散资料整理成可对照的档案”“资料冲突原样公开”，不新增任何作者事实。

## 3. 商业关系披露（与个人介绍分开）

- 个人介绍文字不含商业内容；作者卡片与侧栏另起一行：“商业关系：Kelvin 运营机场品牌灵动云。查看披露说明”（链接到 `/author/kelvin/#disclosure`）。
- 作者页与关于页各有独立的“商业关系披露”小节。
- 推荐、排行、对比类页面开头使用披露框；灵动云条目标注 **“2027首推 · 作者运营”**：
  - “2027首推”对应网站标题“2027机场推荐”，表示编辑推荐顺序第一位（站长安排，非测试结论）；
  - “作者运营”保留利益关系说明，两者始终同时出现；鼠标悬停显示“灵动云由本站作者 Kelvin（凯文）运营”。
- 推广链接 `rel="sponsored nofollow noopener"`。

## 4. 结构化数据

- Person：`@id` `/author/kelvin/#person`，name Kelvin，alternateName 凯文，url，description，knowsAbout（机场服务、网络加速技术、互联网连接体验、机场套餐价格分析、网络节点与线路、IP 质量），有头像文件时输出 image。
- 不输出 jobTitle、sameAs、email、worksFor 等（检查第 22 项自动核对）。
- 作者页：ProfilePage + Person + WebSite + BreadcrumbList；dateCreated 2026-12-09，dateModified 2026-12-10。
- 文章：Article，author 与 editor 指向 Person，publisher 指向网站 Organization（不同节点）。

## 5. 写作规则

1. 每个数字写明来源与资料状态；品牌宣称写成“品牌方称……”。
2. 不使用禁用措辞（见内容原创性审核）。
3. 日期真实；`updatedAt` 只在内容实质变化时修改，页面、结构化数据、sitemap 三处一致。
4. AI 可协助起草与整理，内容由 Kelvin 审阅定稿并负责（已写入 /editorial-policy/）。
5. 公开页面不列出其他博客的域名。

## 6. 更正流程

读者通过邮箱或 /corrections/ 提交 → 核实来源 → 修改内容并注明更正日期 → 记录到 /updates/。
