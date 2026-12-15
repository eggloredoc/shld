export const siteConfig = {
  name: '绘小筑',
  englishName: 'HUIXIAOZHU',
  tagline: '记录灵感，也收藏好东西。',
  description: '一个关于设计、技术与日常灵感的混合站：写文章，整理资源，收藏颜色与片段。',
  // 当前线上地址：https://www.huixiaiozhu.com
  url: 'https://www.huixiaiozhu.com',
  email: 'hello@example.com',
  nav: [
    { label: '首页', href: '/' },
    { label: '文章', href: '/blog/' },
    { label: '图库', href: '/gallery/' },
    { label: '资源库', href: '/library/' },
    { label: '色彩', href: '/colors/' },
    { label: '记录线', href: '/timeline/' },
    { label: '关于', href: '/about/' },
  ],
};

export type NavItem = (typeof siteConfig.nav)[number];
