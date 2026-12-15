# 绘小筑 · HUIXIAOZHU

一个用 Astro 搭建的个人混合站：**文章 + 图库 + 资源库 + 色彩库 + 记录线**。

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
│  ├─ gallery.ts             图库分类与图片条目
│  ├─ resources.ts           资源库条目
│  ├─ gradients.ts           渐变色彩库
│  └─ timeline.ts            记录线条目
├─ layouts/BaseLayout.astro  全局布局、深色模式、移动端菜单
├─ components/               Header / Footer / 卡片 / 图标
├─ pages/
│  ├─ index.astro            首页
│  ├─ blog/                  文章列表与详情
│  ├─ gallery/               图库（分类筛选）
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
- **文章排序**：按 `pubDate` 从新到旧排序；同一天发布多篇时，用带时间的 ISO 格式区分先后（例如 `2026-12-15T12:43:00+08:00`）。
- **加图片**：把图片放进 `public/gallery/<分类目录>/`，在 `src/data/gallery.ts` 加入分类和条目；`thumb` 字段用于列表缩略图和弹窗预览，`src` 是下载用的原图。
- **图库分页**：每排 3 张、每页 9 张；修改 `src/pages/gallery/index.astro` 里的 `perPage` 可以调整每页数量。
- **图库预览**：点击缩略图会在弹窗中查看大缩略图；弹窗底部“查看原图”会打开浏览器的保存对话框下载原图（不支持该 API 的浏览器会走普通下载）。
- **加资源**：在 `src/data/resources.ts` 的数组里加一项，分类会自动出现在资源库筛选中。
- **加渐变**：在 `src/data/gradients.ts` 里加一组颜色。
- **加记录**：在 `src/data/timeline.ts` 里加一条。
- **更换主色调**：改 `src/styles/global.css` 里的 `--accent` 等变量。
- **更换 Logo**：替换 `public/logo.svg`（页头、页脚）和 `public/favicon.svg`（浏览器标签页图标）。
- **换品牌名**：改 `src/config.ts` 里的 `name` / `englishName` / `tagline`，以及首页 `hero-title` 的文案。

> 当前简介、邮箱和文章/资源都是样例，用来展示版式；上线前建议换成自己的内容。

## 部署到 Cloudflare

**当前线上地址：<https://shld-blog.pages.dev/>**

Cloudflare 现在的新项目 Git 流程默认创建 **Workers**，但 `workers.dev` 域名在国内会被 DNS 污染，无法直接访问。实际发布使用的是 **Cloudflare Pages 项目 `shld-blog`**，域名是 `*.pages.dev`（实测当前网络可访问）。仓库里的 `wrangler.jsonc` 保留给 Workers Static Assets 使用，但请以 Pages 地址为准。

### 更新线上（当前方式）

当前 Pages 项目是通过本地上传部署的：

```bash
npx wrangler login   # 首次需要登录 Cloudflare
npm run build
npm run deploy       # wrangler pages deploy dist --project-name=shld-blog
```

### 想实现 push 自动部署

当前的 `shld-blog` 是本地直接上传（Direct Upload）创建的 Pages 项目，Cloudflare 不支持再把它改成 Git 自动构建项目。如果希望以后 push 后自动更新 Pages：

1. 在 Cloudflare Dashboard → **Workers & Pages** → **Create application**，走 **Pages → Connect to Git / 页面底部 Continue to Pages** 的 Git 流程；
2. 选择这个 GitHub 仓库（可以建一个新项目名，例如 `shld-git`）；
3. Build command 填 `npm run build`，Build output directory 填 `dist`，Node 版本用仓库里的 `.node-version`（24）；
4. 部署后，push 到 `main` 就会自动重新部署这个新 Pages 项目。也可以改用 GitHub Actions + Wrangler 部署当前项目。

Dashboard 里已创建的 Worker 项目（`shld`，`shld.aoliao9599.workers.dev`）在国内不可访问，可以保留也可以删除。

## 关于 Cloudflare Pages 和 GitHub Pages

两种托管都能用同一份 `dist/`。当前网络实测：

- **Cloudflare Pages**：`*.pages.dev` 可以正常访问，作为当前主方案；
- **GitHub Pages**：`*.github.io` 也能连通，可以作为备用镜像；
- **Cloudflare Workers**：`*.workers.dev` 被污染打不开，不建议用于国内访问。

如果之后想验证哪边更快，可以把同一份构建结果再部署一份到 GitHub Pages，对比两个域名的打开速度。

## 说明

- 这是一个纯静态站点，没有数据库、没有后端脚本，也没有要维护的云服务器。
- 目前导航的“资源库”里有 12 个示例资源，“色彩”里是 12 组示例渐变；都可以按自己的收藏替换。
- 页头深色模式开关、移动端菜单、文章/资源筛选、渐变 CSS 复制都由少量页面内脚本完成。
