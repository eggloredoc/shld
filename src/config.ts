export const siteConfig = {
  name: '拾光集',
  englishName: 'LUMEN',
  tagline: '记录灵感，也收藏好东西。',
  description: '一个关于设计、技术与日常灵感的混合站：写文章，整理资源，收藏颜色与片段。',
  // 上线后改成 Cloudflare Pages 分配的 pages.dev 地址，或你自己的域名。
  url: 'https://example.pages.dev',
  email: 'hello@example.com',
  nav: [
    { label: '首页', href: '/' },
    { label: '文章', href: '/blog/' },
    { label: '资源库', href: '/library/' },
    { label: '色彩', href: '/colors/' },
    { label: '记录线', href: '/timeline/' },
    { label: '关于', href: '/about/' },
  ],
};

export type NavItem = (typeof siteConfig.nav)[number];
