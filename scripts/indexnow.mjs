// IndexNow 增量提交脚本
// 用法：npm run build 之后、网站部署上线之后执行
//   node scripts/indexnow.mjs --dry-run   只列出待提交 URL，不发送
//   node scripts/indexnow.mjs             提交新增或 lastmod 变化的 URL
//   node scripts/indexnow.mjs --all       忽略记录，提交全部 URL（仅首次上线使用）
// 说明：提交成功（HTTP 200/202）只代表搜索引擎已收到通知，不代表已收录。
import { readFileSync, writeFileSync, existsSync, mkdirSync, appendFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const HOST = '2027jctuijian.blog';
const SITE = `https://${HOST}`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const ROOT = process.cwd();
const STATE_DIR = join(ROOT, '.indexnow');
const STATE = join(STATE_DIR, 'state.json');
const LOG = join(STATE_DIR, 'submit-log.jsonl');
const args = new Set(process.argv.slice(2));
const DRY = args.has('--dry-run');
const ALL = args.has('--all');

const keyFile = readdirSync(join(ROOT, 'public')).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('public/ 中找不到 IndexNow 密钥文件');
const KEY = readFileSync(join(ROOT, 'public', keyFile), 'utf8').trim();

const sitemapPath = join(ROOT, 'dist', 'sitemap.xml');
if (!existsSync(sitemapPath)) throw new Error('请先执行 npm run build');
const xml = readFileSync(sitemapPath, 'utf8');
const entries = [...xml.matchAll(/<loc>(.*?)<\/loc><lastmod>(.*?)<\/lastmod>/g)].map((m) => ({ url: m[1], lastmod: m[2] }));

mkdirSync(STATE_DIR, { recursive: true });
const state = existsSync(STATE) ? JSON.parse(readFileSync(STATE, 'utf8')) : {};
// 去重：同一 URL 只在 lastmod 变化时重新提交
const pending = [...new Map(entries.map((e) => [e.url, e])).values()]
  .filter((e) => e.url.startsWith(SITE + '/'))
  .filter((e) => ALL || state[e.url] !== e.lastmod);

console.log(`sitemap 共 ${entries.length} 个 URL，待提交 ${pending.length} 个`);
if (DRY || pending.length === 0) {
  pending.forEach((e) => console.log(`  ${e.lastmod}  ${e.url}`));
  if (DRY) console.log('（dry-run：未发送任何请求）');
  process.exit(0);
}

// 上线前检查：密钥文件必须能在线访问
const keyRes = await fetch(`${SITE}/${KEY}.txt`).catch(() => null);
if (!keyRes || !keyRes.ok || (await keyRes.text()).trim() !== KEY) {
  console.error(`无法在线读取 ${SITE}/${KEY}.txt，网站可能尚未部署，已停止提交。`);
  process.exit(1);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function submit(urls) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
      });
      const log = { time: new Date().toISOString(), attempt, status: res.status, count: urls.length, urls };
      appendFileSync(LOG, JSON.stringify(log) + '\n');
      if (res.status === 200 || res.status === 202) return true;
      if (res.status === 429 || res.status >= 500) { await sleep(2000 * attempt); continue; }
      console.error(`提交被拒绝：HTTP ${res.status}（400 格式错误 / 403 密钥无效 / 422 URL 与 host 不符）`);
      return false;
    } catch (err) {
      appendFileSync(LOG, JSON.stringify({ time: new Date().toISOString(), attempt, error: String(err) }) + '\n');
      await sleep(2000 * attempt);
    }
  }
  return false;
}

for (let i = 0; i < pending.length; i += 1000) {
  const batch = pending.slice(i, i + 1000);
  const ok = await submit(batch.map((e) => e.url));
  if (!ok) { console.error('提交失败，已记录日志，未更新状态文件。'); process.exit(1); }
  batch.forEach((e) => (state[e.url] = e.lastmod));
  writeFileSync(STATE, JSON.stringify(state, null, 2));
  console.log(`已通知 IndexNow：${batch.length} 个 URL（通知已送达，不代表已收录）`);
}
