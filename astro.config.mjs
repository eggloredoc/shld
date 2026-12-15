import { defineConfig } from 'astro/config';

// 当前线上地址：https://huixiaiozhu.com
export default defineConfig({
  site: 'https://huixiaiozhu.com',
  compressHTML: true,
  devToolbar: { enabled: false },
});
