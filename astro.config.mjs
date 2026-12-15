import { defineConfig } from 'astro/config';

// 当前线上地址：https://www.chahuaji.com
export default defineConfig({
  site: 'https://www.chahuaji.com',
  compressHTML: true,
  devToolbar: { enabled: false },
});
