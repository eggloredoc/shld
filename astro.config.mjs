import { defineConfig } from 'astro/config';

// 当前线上地址：https://shld-blog.pages.dev
export default defineConfig({
  site: 'https://shld-blog.pages.dev',
  compressHTML: true,
  devToolbar: { enabled: false },
});
