import { defineConfig } from 'astro/config';

// 当前线上地址：https://www.huixiaiozhu.com
export default defineConfig({
  site: 'https://www.huixiaiozhu.com',
  compressHTML: true,
  devToolbar: { enabled: false },
});
