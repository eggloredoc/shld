export type TimelineEntry = {
  date: string;
  title: string;
  description: string;
  tag: string;
};

export const timelineEntries: TimelineEntry[] = [
  {
    date: '2026-12-15',
    title: '绘小筑第一版上线',
    description: '首页、文章、资源库、色彩库和记录线的基础布局完成，先把框架搭起来，再慢慢填内容。',
    tag: '站点',
  },
  {
    date: '2026-12-12',
    title: '把收藏夹整理成资源库',
    description: '将常用工具、字体和配色网站按类别收拢，决定不再让链接散落在各处。',
    tag: '整理',
  },
  {
    date: '2026-12-08',
    title: '重新想了一遍首页结构',
    description: '想要的不只是文章列表，而是一个能通往文章、资源和灵感目录的入口。',
    tag: '设计',
  },
  {
    date: '2026-12-03',
    title: '开始用 Astro 搭静态站',
    description: '把 Markdown、组件和轻量交互放进同一个项目里，构建和部署都简单了很多。',
    tag: '技术',
  },
  {
    date: '2026-11-24',
    title: '确定配色与字体方向',
    description: '暖白底、橘红点缀，加一点深色模式的反差感。标题和正文保持清晰的层级。',
    tag: '视觉',
  },
  {
    date: '2026-11-18',
    title: '记录第一个想法',
    description: '这里会写一些设计观察、日常笔记，以及那些值得反复看的资源。',
    tag: '开始',
  },
];
