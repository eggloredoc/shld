export type Resource = {
  title: string;
  description: string;
  category: string;
  url: string;
  accent: string;
  icon: string;
  badge?: string;
};

export const resourceCategories = ['全部', '设计灵感', '字体', '配色', '工具', '阅读'] as const;

export const resources: Resource[] = [
  {
    title: 'Astro',
    description: '内容优先的静态站点框架，这个站就是用它搭的。',
    category: '工具',
    url: 'https://astro.build/',
    accent: '#ff6a3d',
    icon: 'rocket',
    badge: '本站同款',
  },
  {
    title: 'Cloudflare Pages',
    description: '免费托管静态站点的首选，推送到 Git 后自动构建。',
    category: '工具',
    url: 'https://pages.cloudflare.com/',
    accent: '#f38020',
    icon: 'cloud',
    badge: '部署平台',
  },
  {
    title: 'Google Fonts',
    description: '快速挑选和预览网页字体，支持中文与多语言。',
    category: '字体',
    url: 'https://fonts.google.com/',
    accent: '#4285f4',
    icon: 'type',
    badge: '字体库',
  },
  {
    title: '思源黑体',
    description: 'Adobe 与 Google 合作的开源中文字体，适合做正文与界面。',
    category: '字体',
    url: 'https://github.com/adobe-fonts/source-han-sans',
    accent: '#2f6bff',
    icon: 'type',
    badge: '开源字体',
  },
  {
    title: 'Coolors',
    description: '快速生成配色方案，也可以从图片里提取颜色。',
    category: '配色',
    url: 'https://coolors.co/',
    accent: '#11a38e',
    icon: 'palette',
    badge: '配色工具',
  },
  {
    title: 'Realtime Colors',
    description: '实时预览一套配色用在网站上的效果，调色很直观。',
    category: '配色',
    url: 'https://www.realtimecolors.com/',
    accent: '#7c5cff',
    icon: 'palette',
    badge: '配色工具',
  },
  {
    title: 'Dribbble',
    description: '设计师作品社区，适合找界面、插画和品牌灵感。',
    category: '设计灵感',
    url: 'https://dribbble.com/',
    accent: '#ea4c89',
    icon: 'pen',
    badge: '灵感',
  },
  {
    title: 'Behance',
    description: 'Adobe 的设计作品平台，完整项目展示很多。',
    category: '设计灵感',
    url: 'https://www.behance.net/',
    accent: '#1769ff',
    icon: 'compass',
    badge: '灵感',
  },
  {
    title: 'Are.na',
    description: '用频道收集图片、链接和想法的安静工具。',
    category: '设计灵感',
    url: 'https://www.are.na/',
    accent: '#1f5f4a',
    icon: 'layers',
    badge: '收藏',
  },
  {
    title: 'MDN Web Docs',
    description: '前端与 Web 标准最可靠的参考资料之一。',
    category: '阅读',
    url: 'https://developer.mozilla.org/',
    accent: '#2364ff',
    icon: 'book',
    badge: '文档',
  },
  {
    title: '少数派',
    description: '关于效率工具、数字生活和产品体验的中文社区。',
    category: '阅读',
    url: 'https://sspai.com/',
    accent: '#d64545',
    icon: 'book',
    badge: '阅读',
  },
  {
    title: 'Astro Themes',
    description: '官方主题目录，找版式灵感或直接挑一个主题。',
    category: '工具',
    url: 'https://astro.build/themes/',
    accent: '#ff8a5b',
    icon: 'layers',
    badge: '主题',
  },
];
