export type Gradient = {
  name: string;
  from: string;
  to: string;
  note: string;
};

export const gradients: Gradient[] = [
  { name: '晨雾橘', from: '#ff8a5b', to: '#ffd66b', note: '温暖 / 轻快' },
  { name: '海盐蓝', from: '#4f7cff', to: '#7ee0ff', note: '清透 / 冷静' },
  { name: '莓果汽水', from: '#f857a6', to: '#ff8a5b', note: '明亮 / 活泼' },
  { name: '森林下午茶', from: '#1b8a6b', to: '#b7e36e', note: '自然 / 舒展' },
  { name: '葡萄夜空', from: '#3c2a8f', to: '#b06cff', note: '神秘 / 夜间' },
  { name: '纸飞机', from: '#f5f1e8', to: '#c8d8ff', note: '柔和 / 留白' },
  { name: '柑橘苏打', from: '#ffb347', to: '#fff08a', note: '元气 / 高亮' },
  { name: '深海信号', from: '#0b2545', to: '#2b6cff', note: '克制 / 科技' },
  { name: '抹茶牛乳', from: '#9bc36b', to: '#f3f0d8', note: '低饱和 / 日常' },
  { name: '晚霞列车', from: '#ff4f6d', to: '#ffb86b', note: '戏剧 / 情绪' },
  { name: '雾紫玫瑰', from: '#8e7cc3', to: '#f4a6c8', note: '柔软 / 浪漫' },
  { name: '城市霓虹', from: '#00c2a8', to: '#5d5dff', note: '鲜明 / 数字感' },
];
