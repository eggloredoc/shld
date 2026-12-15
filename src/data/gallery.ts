export const galleryCategories = ['练习'] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = {
  title: string;
  category: GalleryCategory;
  /** 原图地址，点击卡片会打开它 */
  src: string;
  /** 列表里显示的较小版本；没有时回退到 src */
  thumb?: string;
  /** thumb 的显示尺寸，用于避免加载时布局跳动 */
  width: number;
  height: number;
  alt: string;
  description: string;
  date: string;
};

export const galleryItems: GalleryItem[] = [
  {
    title: 'w2 · 双人线稿练习',
    category: '练习',
    src: '/gallery/practice/w2.jpg',
    thumb: '/gallery/practice/w2-thumb.jpg',
    width: 1600,
    height: 1142,
    alt: '双人线稿练习：左边人物倚着花窗，身旁有飞鸟和荷花；右边人物戴着宽檐帽，坐在展开的画卷上。',
    description: '两个人物设定并排的线稿练习，头发、衣褶和背景装饰都还保留着草稿线条。',
    date: '2026-12-15',
  },
];
