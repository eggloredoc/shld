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

## 部署到腾讯云轻量服务器

**当前线上地址：<https://www.huixiaiozhu.com/>**（`http://huixiaiozhu.com/`、`http://www.huixiaiozhu.com/` 和 `https://huixiaiozhu.com/` 都会 301 到 www）

站点运行在腾讯云香港轻量应用服务器（Debian 13）上，由 Nginx 1.26 提供静态文件，Certbot 负责 Let's Encrypt 证书申请和自动续期。域名使用腾讯云 DNS，`@` 和 `www` 的 A 记录指向服务器 IP。

- 站点目录：`/var/www/huixiaiozhu`
- Nginx 配置：服务器上的 `/etc/nginx/sites-available/huixiaiozhu`，仓库副本在 `deploy/nginx/huixiaiozhu.conf`
- 证书目录：`/etc/letsencrypt/live/huixiaiozhu.com/`
- 自动续期：由 `certbot.timer` 负责，可用 `certbot renew --dry-run` 检查

### 更新线上

站点是纯静态输出，本地构建后上传 `dist/` 即可：

```powershell
npm run build
tar -czf dist-deploy.tar.gz -C dist .
scp -i <SSH私钥路径> dist-deploy.tar.gz root@<服务器IP>:/tmp/dist-deploy.tar.gz
ssh -i <SSH私钥路径> root@<服务器IP> "rm -rf /var/www/huixiaiozhu/*; tar -xzf /tmp/dist-deploy.tar.gz -C /var/www/huixiaiozhu"
```

### 历史托管

Cloudflare Pages 项目 `shld-blog` 和 Worker 项目 `shld` 仅作为历史备份保留，不再是主站；对应脚本是 `npm run deploy:pages` 和 `npm run deploy:worker`。`*.workers.dev` 在国内不可访问，不建议作为主站。

## 说明

- 这是一个纯静态站点，没有数据库和后端脚本，部署在腾讯云香港轻量主机上。
- 主题按访问者本地时间自动切换：06:00–19:00 为浅色，19:00–06:00 为深色；顶部按钮可临时切换，到下一个时间边界恢复自动。
- 目前导航的“资源库”里有 12 个示例资源，“色彩”里是 12 组示例渐变；都可以按自己的收藏替换。
- 页头深色模式开关、移动端菜单、文章/资源筛选、渐变 CSS 复制都由少量页面内脚本完成。
