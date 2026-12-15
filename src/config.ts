export const siteConfig = {
  name: '插画纪',
  englishName: 'CHAHUAJI',
  tagline: '记录灵感，也收藏好东西。',
  description: '写一点画画的笔记，收一些喜欢的颜色和资源，把日常里轻轻闪过的灵感留下来。',
  // 当前线上地址：https://www.chahuaji.com
  url: 'https://www.chahuaji.com',
  email: 'chj@chahuaji.com',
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
