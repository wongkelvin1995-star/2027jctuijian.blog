// 站点自动检查（2027 年度改版规格）（读取 dist/ 构建结果）
// 用法：npm run build && npm run check:site
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const DIST = join(process.cwd(), 'dist');
const SITE = 'https://2027jctuijian.blog';
const TODAY = new Date().toISOString().slice(0, 10);
const BANNED = ['实测', '亲测', '长期使用', '独立评测', '客观中立', '第三方推荐', '资深', '权威', '专家', '最快', '永不掉线', '绝不封号'];
const PRIVATE_EMAIL = 'wongkelvin1995@gmail.com';

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(DIST);
const html = files.filter((f) => f.endsWith('.html')).map((f) => {
  const rel = '/' + relative(DIST, f).split(sep).join('/');
  const url = rel === '/404.html' ? '/404/' : rel.replace(/index\.html$/, '');
  return { file: rel, url, src: readFileSync(f, 'utf8') };
});
const fileSet = new Set(files.map((f) => '/' + relative(DIST, f).split(sep).join('/')));
const sitemap = existsSync(join(DIST, 'sitemap.xml')) ? readFileSync(join(DIST, 'sitemap.xml'), 'utf8') : '';
const smEntries = [...sitemap.matchAll(/<loc>(.*?)<\/loc><lastmod>(.*?)<\/lastmod>/g)].map((m) => ({ url: m[1].replace(SITE, ''), lastmod: m[2] }));
const smUrls = new Set(smEntries.map((e) => e.url));

const one = (s, re) => (s.match(re) || [])[1];
const text = (s) => s.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
const pages = html.map((p) => ({
  ...p,
  title: one(p.src, /<title>([\s\S]*?)<\/title>/),
  desc: one(p.src, /<meta name="description" content="([^"]*)"/),
  canonical: one(p.src, /<link rel="canonical" href="([^"]*)"/),
  noindex: /<meta name="robots" content="noindex/.test(p.src),
  h1s: (p.src.match(/<h1[\s>]/g) || []).length,
  main: one(p.src, /<main[^>]*>([\s\S]*?)<\/main>/) || '',
  jsonld: [...p.src.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]),
}));
const indexable = pages.filter((p) => !p.noindex);

const results = [];
const check = (no, name, issues, level = 'error') => results.push({ no, name, issues, level });
const dupes = (key) => {
  const m = new Map();
  indexable.forEach((p) => p[key] && m.set(p[key], [...(m.get(p[key]) || []), p.url]));
  return [...m].filter(([, v]) => v.length > 1).map(([k, v]) => `${k} → ${v.join(', ')}`);
};
const len = (s) => [...(s || '')].length;

check(1, '每页都有 <title>', pages.filter((p) => !p.title).map((p) => p.url));
check(2, 'title 不重复', dupes('title'));
check(3, 'title 长度 10–60 字符', indexable.filter((p) => len(p.title) < 10 || len(p.title) > 60).map((p) => `${p.url}（${len(p.title)}）`), 'warn');
check(4, '每页都有 meta description', pages.filter((p) => !p.desc).map((p) => p.url));
check(5, 'description 不重复', dupes('desc'));
check(6, 'description 长度 40–160 字符', indexable.filter((p) => len(p.desc) < 40 || len(p.desc) > 160).map((p) => `${p.url}（${len(p.desc)}）`), 'warn');
check(7, '每页恰好一个 H1', pages.filter((p) => p.h1s !== 1).map((p) => `${p.url}（${p.h1s}）`));
check(8, '可索引页 canonical 正确且以 / 结尾', indexable.filter((p) => p.canonical !== SITE + p.url).map((p) => `${p.url} → ${p.canonical}`));
check(9, 'noindex 页面不在 sitemap', pages.filter((p) => p.noindex && smUrls.has(p.url)).map((p) => p.url));
check(10, '所有可索引页面都在 sitemap', indexable.filter((p) => !smUrls.has(p.url)).map((p) => p.url));
check(11, 'sitemap URL 均存在且 lastmod 合法', smEntries.filter((e) => !fileSet.has(e.url + 'index.html') || !/^\d{4}-\d{2}-\d{2}$/.test(e.lastmod) || e.lastmod > TODAY).map((e) => `${e.url} ${e.lastmod}`));

const noScript = (s) => s.replace(/<script[\s\S]*?<\/script>/g, '');
const links = pages.flatMap((p) => [...noScript(p.src).matchAll(/<a [^>]*href="([^"#?]*)[^"]*"/g)].map((m) => ({ from: p.url, href: m[1] })));
const internal = links.filter((l) => l.href.startsWith('/') && !l.href.startsWith('//'));
const resolves = (h) => fileSet.has(h) || fileSet.has(h.replace(/\/?$/, '/') + 'index.html');
check(12, '站内链接无 404', [...new Set(internal.filter((l) => !resolves(l.href)).map((l) => `${l.from} → ${l.href}`))]);
check(13, '站内页面链接以 / 结尾', [...new Set(internal.filter((l) => !l.href.endsWith('/') && !/\.[a-z0-9]+$/i.test(l.href)).map((l) => `${l.from} → ${l.href}`))]);

const bannedHits = [];
const quotedHits = [];
pages.forEach((p) => {
  const t = text(p.src);
  const unquoted = t.replace(/“[^”]{0,40}”/g, '').replace(/「[^」]{0,40}」/g, '');
  BANNED.forEach((w) => {
    if (unquoted.includes(w)) bannedHits.push(`${p.url}：${w}`);
    else if (t.includes(w)) quotedHits.push(`${p.url}：“${w}”`);
  });
});
check(14, '禁用词（未加引号的使用）', bannedHits);
check(15, '禁用词仅出现在引号内（引用/说明用法，人工复核）', [...new Set(quotedHits)], 'info');

const imgs = pages.flatMap((p) => [...p.src.matchAll(/<img [^>]*>/g)].map((m) => ({ from: p.url, tag: m[0] })));
check(16, '图片都有非空 alt', imgs.filter((i) => !/alt="[^"]{4,}"/.test(i.tag) && !(/alt=""/.test(i.tag) && /aria-hidden="true"/.test(i.tag))).map((i) => `${i.from} ${i.tag.slice(0, 80)}`));
check(17, '图片都有 width/height', imgs.filter((i) => !/width="\d+"/.test(i.tag) || !/height="\d+"/.test(i.tag)).map((i) => i.from));
check(18, '图片文件存在', imgs.map((i) => ({ ...i, src: one(i.tag, /src="([^"]+)"/) })).filter((i) => !fileSet.has(i.src)).map((i) => `${i.from} ${i.src}`));

const ldIssues = [], ldTypes = [], ldPrivacy = [], sameAs = [];
pages.forEach((p) => p.jsonld.forEach((raw) => {
  try {
    const j = JSON.parse(raw);
    JSON.stringify(j).replace(/"@type":"([^"]+)"/g, (_, t) => (ldTypes.push(`${p.url}:${t}`), ''));
    if (raw.includes(PRIVATE_EMAIL) || raw.includes('"email"')) ldPrivacy.push(p.url);
    if (/"(sameAs|jobTitle|email|worksFor|alumniOf|award|hasCredential|birthDate|gender)"/.test(raw)) sameAs.push(p.url);
    raw.replace(/"date(Published|Modified)":"([^"]+)"/g, (_, __, d) => (d.slice(0, 10) > TODAY && ldIssues.push(`${p.url} 未来日期 ${d}`), ''));
  } catch (e) { ldIssues.push(`${p.url} JSON 解析失败`); }
}));
check(19, 'JSON-LD 可解析且无未来日期', ldIssues);
check(20, '不使用 Review / AggregateRating 结构化数据', ldTypes.filter((t) => /:(Review|AggregateRating|Rating)$/.test(t)));
check(21, '结构化数据不含邮箱', ldPrivacy);
check(22, 'Person 不含 sameAs/jobTitle 等禁用属性', sameAs);

const ext = pages.flatMap((p) => [...p.src.matchAll(/<a [^>]*href="(https?:\/\/[^"]+)"[^>]*>/g)].map((m) => ({ from: p.url, href: m[1], tag: m[0] })))
  .filter((l) => !l.href.startsWith(SITE) && !l.href.startsWith('mailto:'));
check(23, '外部商业链接带 rel="sponsored nofollow noopener noreferrer"', ext.filter((l) => !/rel="sponsored nofollow noopener noreferrer"/.test(l.tag)).map((l) => `${l.from} ${l.href}`));
check(24, '不再出现“作者运营灵动云”的旧表述（2026-12-10 作者资料更新）', indexable.filter((p) => /class="selfnote"/.test(p.html ?? p.main) || /灵动云的站长|Kelvin 运营|Kelvin 同时运营|Kelvin（凯文）同时运营|Kelvin（凯文）运营|作者运营|作者自己运营|作者自营/.test(text(p.main))).map((p) => p.url));
check(33, '不使用醒目的自营标签（2027首推·作者运营 / 作者自营 / 本站运营品牌）', pages.filter((p) => /2027首推|作者自营|本站运营品牌|class="tag-self"/.test(p.src)).map((p) => p.url));
check(34, '不作“不会增加购买费用”承诺', pages.filter((p) => /不会增加(您|你)?的?(购买)?费用/.test(text(p.src)) && !/不作“不会增加费用”的承诺/.test(text(p.src))).map((p) => p.url));
const brandPages = pages.filter((p) => /^\/brands\/[a-z0-9-]+\/$/.test(p.url));
check(35, '34 个品牌详情页齐全且各含 16 个部分', [...(brandPages.length === 34 ? [] : [`品牌页 ${brandPages.length}`]), ...brandPages.filter((p) => (p.src.match(/<section class="section-card"/g) || []).length < 16).map((p) => `${p.url} 部分不足`)]);
check(25, '无空白模块（空 section / 空列表 / 空表格）', pages.flatMap((p) => [
  ...(/<section[^>]*>\s*<h2>[^<]*<\/h2>\s*<\/section>/.test(p.src) ? [`${p.url} 空 section`] : []),
  ...(/<ul[^>]*>\s*<\/ul>/.test(p.src) && p.url !== '/search/' ? [`${p.url} 空 ul`] : []),
  ...(/<tbody>\s*<\/tbody>/.test(p.src) ? [`${p.url} 空 tbody`] : []),
]));
check(31, '不公开社交账号、代码托管主页或其他博客域名', pages.filter((p) => /github\.com|jichangjiedian|twitter\.com|t\.me\/|weibo\.com/i.test(p.src)).map((p) => p.url));
check(32, '作者名称统一为 Kelvin（凯文），不使用他/她指代', pages.filter((p) => /凯文(?!）)|Kevin|\/author\/kevin\//.test(text(p.src).replace(/Kelvin（凯文）|中文名凯文|alternateName/g, '')) || /[他她]在本站|[他她]的(文章|测试)/.test(text(p.src))).map((p) => p.url));
check(26, 'html lang=zh-CN 且有 viewport', pages.filter((p) => !p.src.includes('<html lang="zh-CN"') || !p.src.includes('name="viewport"')).map((p) => p.url));
check(27, '可索引页有 OG 标签', indexable.filter((p) => !p.src.includes('og:title') || !p.src.includes('og:url')).map((p) => p.url));

const robots = existsSync(join(DIST, 'robots.txt')) ? readFileSync(join(DIST, 'robots.txt'), 'utf8') : '';
const key = [...fileSet].find((f) => /^\/[0-9a-f]{32}\.txt$/.test(f));
check(28, 'robots.txt、IndexNow 密钥、404 页面', [
  ...(robots.includes('User-agent: *') && robots.includes('Allow: /') && robots.includes(`Sitemap: ${SITE}/sitemap.xml`) ? [] : ['robots.txt 内容不符']),
  ...(key && readFileSync(join(DIST, key), 'utf8').trim() === key.slice(1, 33) ? [] : ['IndexNow 密钥文件缺失或内容不符']),
  ...(pages.find((p) => p.url === '/404/' && p.noindex) ? [] : ['404 页面缺失或未 noindex']),
  ...(fileSet.has('/_headers') ? [] : ['_headers 缺失']),
]);

const home = pages.find((p) => p.url === '/');
const homeText = text(home.main).replace(/\s+/g, '');
const homeProse = text(home.main.replace(/<table[\s\S]*?<\/table>/g, '')).replace(/\s+/g, '');
check(29, '首页 SEO Title / H1 与指定一致', [
  ...(home.title === '2027机场推荐｜34家机场品牌对比、套餐价格与年度选购指南' ? [] : [`title：${home.title}`]),
  ...(/<h1[^>]*>2027机场推荐：年度机场品牌对比与选购指南<\/h1>/.test(home.src) ? [] : ['H1 不符']),
  ...(/<aside/.test(home.src) ? ['首页不应有固定侧栏'] : []),
]);
const modules = (home.src.match(/<(section|nav) [^>]*class="module[\s"]/g) || []).length;
check(30, '首页至少 20 个模块', modules >= 20 ? [] : [`模块数 ${modules}`], 'warn');

let errors = 0, warns = 0;
for (const r of results) {
  const ok = r.issues.length === 0;
  if (!ok && r.level === 'error') errors++;
  if (!ok && r.level === 'warn') warns++;
  const mark = ok ? 'PASS' : r.level === 'error' ? 'FAIL' : r.level === 'warn' ? 'WARN' : 'NOTE';
  console.log(`[${mark}] ${String(r.no).padStart(2, '0')} ${r.name}${ok ? '' : `（${r.issues.length}）`}`);
  if (!ok) r.issues.slice(0, 12).forEach((i) => console.log(`        - ${i}`));
}
console.log(`\n页面 ${pages.length}（可索引 ${indexable.length}）· sitemap ${smEntries.length} · 站内链接 ${internal.length} · 首页正文 ${homeProse.length} 字（含表格 ${homeText.length} 字）`);
console.log(`结果：${errors} 项失败，${warns} 项警告`);
process.exit(errors ? 1 : 0);
