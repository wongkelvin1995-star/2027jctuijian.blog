// @ts-check
import { defineConfig } from 'astro/config';

// 2027jctuijian.blog —— 纯静态输出（SSG），兼容 Cloudflare Pages
export default defineConfig({
  site: 'https://2027jctuijian.blog',
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  devToolbar: { enabled: false },
});
