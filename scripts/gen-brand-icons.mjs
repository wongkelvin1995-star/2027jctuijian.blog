// 生成 34 个品牌的站内识别图标（非官方 LOGO）：几何图形 + 统一圆角底，SVG 64×64。
// 用法：node scripts/gen-brand-icons.mjs  → public/images/brands/<slug>.svg
import { mkdirSync, writeFileSync } from 'node:fs';

const S = 'fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"';
const F = 'fill="#fff"';
const G = 'fill="#C5A46D"';
const GS = 'fill="none" stroke="#C5A46D" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"';

// [slug, 底色, 图形]
const ICONS = [
  ['lingdongyun', '#124C43', `<path ${S} d="M20 41h24a8 8 0 0 0 0-16 11 11 0 0 0-21-2 9 9 0 0 0-3 18z"/><path ${GS} d="M26 34l5-5 4 4 5-6"/>`],
  ['twilight', '#3B3A6B', `<path ${S} d="M14 40h36"/><path ${S} d="M20 40a12 12 0 0 1 24 0"/><circle cx="44" cy="20" r="3" ${G}/><path ${S} d="M18 47h28"/>`],
  ['breezenet', '#2C7A7B', `<path ${S} d="M14 24h22a6 6 0 1 0-6-6"/><path ${S} d="M14 33h30a6 6 0 1 1-6 6"/><path ${GS} d="M14 42h14"/>`],
  ['flycat', '#6B4FA0', `<path ${S} d="M18 44V24l7 6h14l7-6v20a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6z"/><circle cx="27" cy="38" r="2" ${F}/><circle cx="37" cy="38" r="2" ${F}/>`],
  ['dalaoyun', '#7A4A1E', `<path ${S} d="M16 42l3-18 9 9 4-12 4 12 9-9 3 18z"/><path ${GS} d="M18 48h28"/>`],
  ['flyv', '#1F5E9E', `<path ${S} d="M16 20l16 26 16-26"/><path ${GS} d="M24 20l8 13 8-13"/>`],
  ['wavenet', '#1B6B8F', `<path ${S} d="M12 28c5-6 10-6 14 0s9 6 13 0 9-6 13 0"/><path ${S} d="M12 40c5-6 10-6 14 0s9 6 13 0 9-6 13 0"/>`],
  ['invisible', '#2F3E46', `<path ${S} d="M12 32s7-11 20-11 20 11 20 11-7 11-20 11-20-11-20-11z"/><circle cx="32" cy="32" r="5" ${G}/><path ${S} d="M16 48L48 16"/>`],
  ['laddercloud', '#2E6B4F', `<path ${S} d="M24 14v36M40 14v36"/><path ${S} d="M24 22h16M24 32h16"/><path ${GS} d="M24 42h16"/>`],
  ['wuyou', '#3A7D44', `<circle cx="32" cy="32" r="17" ${S}/><path ${S} d="M24 35a9 9 0 0 0 16 0"/><circle cx="26" cy="27" r="2" ${F}/><circle cx="38" cy="27" r="2" ${F}/>`],
  ['firefly', '#24323F', `<path ${S} d="M32 22c-6 0-9 5-9 10s4 12 9 12 9-7 9-12-3-10-9-10z"/><circle cx="32" cy="38" r="4" ${G}/><path ${S} d="M24 20l-5-5M40 20l5-5"/>`],
  ['quanqiuyun', '#1D5C7A', `<circle cx="32" cy="32" r="17" ${S}/><path ${S} d="M15 32h34M32 15c6 6 6 28 0 34M32 15c-6 6-6 28 0 34"/>`],
  ['onlyrabbit', '#8A4F7D', `<path ${S} d="M26 30c-3-8-3-16 0-16s4 9 3 16M38 30c3-8 3-16 0-16s-4 9-3 16"/><circle cx="32" cy="40" r="10" ${S}/><circle cx="32" cy="41" r="2.4" ${G}/>`],
  ['lingmao', '#4B5D2E', `<path ${S} d="M12 32s8-12 20-12 20 12 20 12-8 12-20 12-20-12-20-12z"/><path ${GS} d="M32 23c-3 4-3 14 0 18 3-4 3-14 0-18z"/>`],
  ['kuajie', '#5A4E8C', `<path ${S} d="M12 42h40"/><path ${S} d="M16 42c0-12 7-18 16-18s16 6 16 18"/><path ${GS} d="M24 42v-9M32 42v-12M40 42v-9"/>`],
  ['flashleap', '#B5652A', `<path ${S} d="M35 12L20 35h12l-3 17 15-23H32z"/>`],
  ['sogoyun', '#2D6E7E', `<path ${S} d="M32 32m-4 0a4 4 0 1 1 8 0 9 9 0 0 1-18 0 14 14 0 0 1 28 0"/><circle cx="32" cy="32" r="2.6" ${G}/>`],
  ['xingdaomeng', '#34406B', `<path ${S} d="M12 46c6-4 12-4 20 0s14 4 20 0"/><path ${GS} d="M32 14l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>`],
  ['guangsuyun', '#A2541E', `<circle cx="22" cy="32" r="6" ${S}/><path ${S} d="M32 26h20M32 32h16M32 38h20"/>`],
  ['u1s1', '#3F5F4A', `<path ${S} d="M32 14v36M18 50h28"/><path ${S} d="M16 22h32"/><path ${GS} d="M16 22l-5 12h10zM48 22l-5 12h10z"/>`],
  ['jilianyun', '#1E6A6A', `<path ${S} d="M27 37l-4 4a6 6 0 0 1-8-8l7-7a6 6 0 0 1 8 0"/><path ${S} d="M37 27l4-4a6 6 0 0 1 8 8l-7 7a6 6 0 0 1-8 0"/><path ${GS} d="M27 37l10-10"/>`],
  ['guangnianti', '#283C63', `<ellipse cx="32" cy="32" rx="19" ry="8" ${S} transform="rotate(-25 32 32)"/><circle cx="32" cy="32" r="5" ${G}/><circle cx="48" cy="23" r="2.4" ${F}/>`],
  ['yuzhouyun', '#3E2F66', `<circle cx="32" cy="32" r="10" ${S}/><path ${GS} d="M12 38c8-1 30-10 40-16"/><circle cx="46" cy="16" r="2" ${F}/>`],
  ['ermaoyun', '#6A4A3A', `<path ${S} d="M14 42V30l5 4h6l5-4v12a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4z"/><path ${S} d="M34 42V30l5 4h6l5-4v12a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4z"/><path ${GS} d="M16 22h32"/>`],
  ['yifanyun', '#2B6CB0', `<path ${S} d="M18 26h26l-6-6"/><path ${S} d="M46 38H20l6 6"/><circle cx="32" cy="32" r="2.4" ${G}/>`],
  ['edgenova', '#22404F', `<circle cx="18" cy="18" r="4" ${S}/><circle cx="46" cy="18" r="4" ${S}/><circle cx="18" cy="46" r="4" ${S}/><circle cx="46" cy="46" r="4" ${S}/><circle cx="32" cy="32" r="5" ${G}/><path ${S} d="M21 21l7 7M43 21l-7 7M21 43l7-7M43 43l-7-7"/>`],
  ['kexinyun', '#1F5F50', `<path ${S} d="M32 12l16 6v12c0 10-7 18-16 22-9-4-16-12-16-22V18z"/><path ${GS} d="M25 32l5 5 9-10"/>`],
  ['sujie', '#8C3B3B', `<path ${S} d="M12 24h18M16 32h22M12 40h18"/><path ${GS} d="M38 22l12 10-12 10"/>`],
  ['kuaili', '#B0562B', `<path ${S} d="M14 18l8 10h20l8-10-4 22-14 10-14-10z"/><circle cx="26" cy="34" r="2" ${F}/><circle cx="38" cy="34" r="2" ${F}/>`],
  ['liulianyun', '#6E7A1E', `<path ${S} d="M32 14l4 6 7-2-1 7 7 3-5 5 5 5-7 3 1 7-7-2-4 6-4-6-7 2 1-7-7-3 5-5-5-5 7-3-1-7 7 2z"/><circle cx="32" cy="32" r="4" ${G}/>`],
  ['shandianyun', '#5B3A8C', `<path ${S} d="M20 42h24a8 8 0 0 0 0-16 11 11 0 0 0-21-2 9 9 0 0 0-3 18z"/><path ${GS} d="M33 30l-5 8h6l-3 8"/>`],
  ['huanqiuyun', '#22615A', `<circle cx="32" cy="32" r="12" ${S}/><path ${GS} d="M10 36c10 6 34 2 44-10"/><path ${S} d="M20 32h24"/>`],
  ['shenxingyun', '#3D4E7A', `<path ${S} d="M12 40c10-2 18-10 22-22 2 10-2 20-10 26"/><path ${S} d="M26 44c10 0 20-6 26-16"/><circle cx="40" cy="20" r="2.4" ${G}/>`],
  ['yunjieyun', '#2F5D7C', `<path ${S} d="M18 36h26a7 7 0 0 0 0-14 10 10 0 0 0-19-1 8 8 0 0 0-7 15z"/><path ${GS} d="M12 46h40"/>`],
];

mkdirSync('public/images/brands', { recursive: true });
for (const [slug, bg, art] of ICONS) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" rx="16" fill="${bg}"/>${art}</svg>\n`;
  writeFileSync(`public/images/brands/${slug}.svg`, svg);
}
console.log(`generated ${ICONS.length} icons`);
