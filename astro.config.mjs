import { defineConfig } from 'astro/config';

// 部署到 Cloudflare Pages 后，把这里改成实际的 pages.dev 地址或自定义域名。
export default defineConfig({
  site: 'https://example.pages.dev',
  compressHTML: true,
  devToolbar: { enabled: false },
});
