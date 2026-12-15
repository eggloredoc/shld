# 拾光集 · LUMEN

一个用 Astro 搭建的个人混合站：**文章 + 资源库 + 色彩库 + 记录线**。

视觉和信息架构参考了「设计资源 + 个人主页」类站点的布局方式，但品牌、配色、组件和样例内容都是重新做的，没有复制参考站的图片、文案或源码。

## 本地运行

需要 Node.js **22.23.4 或更高版本**。

```bash
npm install
npm run dev
```

本地预览地址：<http://localhost:4321/>

构建静态站点：

```bash
npm run build
```

构建结果在 `dist/`，可以直接部署到任何静态托管平台。

## 目录结构

```text
src/
├─ config.ts                 站点名、简介、导航、占位邮箱
├─ content.config.ts         Markdown 文章集合与 frontmatter 校验
├─ content/posts/            文章（Markdown）
├─ data/
│  ├─ resources.ts           资源库条目
│  ├─ gradients.ts           渐变色彩库
│  └─ timeline.ts            记录线条目
├─ layouts/BaseLayout.astro  全局布局、深色模式、移动端菜单
├─ components/               Header / Footer / 卡片 / 图标
├─ pages/
│  ├─ index.astro            首页
│  ├─ blog/                  文章列表与详情
│  ├─ library/               资源库（分类 + 搜索）
│  ├─ colors/                渐变色彩库（一键复制 CSS）
│  ├─ timeline.astro         记录线
│  ├─ about.astro            关于
│  ├─ rss.xml.js             RSS
│  ├─ sitemap.xml.js         站点地图
│  └─ 404.astro              404 页面
├─ styles/global.css         主题样式
└─ utils/format.ts           日期格式化
```

## 怎么改内容

- **站点标题、简介、导航、邮箱**：改 `src/config.ts`。
- **写文章**：在 `src/content/posts/` 新建 `.md` 文件，参考现有文章的 frontmatter。
- **加资源**：在 `src/data/resources.ts` 的数组里加一项，分类会自动出现在资源库筛选中。
- **加渐变**：在 `src/data/gradients.ts` 里加一组颜色。
- **加记录**：在 `src/data/timeline.ts` 里加一条。
- **更换主色调**：改 `src/styles/global.css` 里的 `--accent` 等变量。
- **换品牌名**：改 `src/config.ts` 里的 `name` / `englishName` / `tagline`，以及首页 `hero-title` 的文案。

> 当前站名“拾光集”、简介、邮箱和文章/资源都是样例，用来展示版式；上线前建议换成自己的内容。

## 部署到 Cloudflare Pages

这是当前选定的主方案：免费、静态站点直接从 Git 自动构建，默认地址是 `https://<项目名>.pages.dev`，以后可以再绑自己的域名。

### 方式一：连接 Git（推荐）

1. 把本项目推送到一个 GitHub（或 GitLab）仓库；
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**；
3. 选择仓库，构建配置填：
   - Framework preset：`Astro`
   - Build command：`npm run build`
   - Build output directory：`dist`
   - 环境变量：`NODE_VERSION` = `24`（Astro 7 要求 Node ≥ 22.23.4）
4. 保存并部署，完成后会得到 `https://<项目名>.pages.dev` 地址；
5. 把实际地址填回 `astro.config.mjs` 的 `site` 和 `src/config.ts` 的 `url`，便于 RSS / Sitemap / canonical 使用。

### 方式二：直接上传构建结果

```bash
npm run build
npx wrangler login
npx wrangler pages deploy dist --project-name=shiguang-blog
```

首次登录会打开浏览器授权；之后每次在本地重新构建、再执行 `wrangler pages deploy` 即可。

## 关于 Cloudflare Pages 和 GitHub Pages

两个平台都能部署同一份 `dist/`：

- **Cloudflare Pages**：默认推荐。通常国内访问和全球边缘节点表现更好一些，带宽限制也更宽松，适合做主页和资源导航；
- **GitHub Pages**：配置同样简单，但走 GitHub Pages 的线路，国内访问速度和稳定性波动相对大一些。

如果之后想验证哪边在你的线路下更快，可以把同一份构建结果再部署一份到 GitHub Pages，对比 `*.pages.dev` 和 `*.github.io` 的打开速度。两个平台都支持之后绑定自定义域名。

## 说明

- 这是一个纯静态站点，没有数据库、没有后端脚本，也没有要维护的云服务器。
- 目前导航的“资源库”里有 12 个示例资源，“色彩”里是 12 组示例渐变；都可以按自己的收藏替换。
- 页头深色模式开关、移动端菜单、文章/资源筛选、渐变 CSS 复制都由少量页面内脚本完成。
