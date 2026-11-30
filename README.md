# YATAI INTERNATIONAL BUSINESS CONSULTING — 官方网站

雅泰国际商务咨询公司官网（yataiconsulting.com），基于 Astro 7 构建的静态网站，支持中文 / English / Tiếng Việt 三语。

## 常用命令

| 命令 | 作用 |
| :-- | :-- |
| `npm install` | 安装依赖 |
| `npm run dev` | 本地开发预览：http://localhost:4321 |
| `npm run build` | 构建正式网站到 `dist/` |
| `npm run preview` | 预览构建后的正式网站 |

## 目录结构

```text
public/
  images/yatai-logo.png        正式 Logo 原图（保持不变）
  images/brand/                由原图生成的网页用版本（透明背景、WebP、favicon、分享图）
  robots.txt
src/
  config/site.ts               域名与联系方式（联系方式请只填写真实信息，留空则不显示）
  i18n/
    config.ts                  语言列表、导航菜单、页面网址规则
    zh.ts / en.ts / vi.ts      三种语言的公共文字：导航、首页、页脚、表单（结构必须一致）
    pages/                     11 个内页的三语正文内容（zh.ts / en.ts / vi.ts）及内容结构 types.ts
  layouts/BaseLayout.astro     公共布局：SEO、hreflang、Open Graph、导航栏、页脚
  components/
    Header.astro               顶部导航（Logo、菜单、语言切换、手机菜单）
    Footer.astro               页脚
    Logo.astro                 Logo 组件（保证比例不变形）
    LanguageSwitcher.astro     语言切换
    home/                      首页各板块
    page/                      内页组件：页头、内容区块、相关页面、联系表单
  pages/
    index.astro                根网址 / ：按浏览器语言跳转到 /zh/、/en/ 或 /vi/
    [lang]/index.astro         三语首页
    [lang]/[page].astro        全部内页（about、consulting、china-to-vietnam 等 11 个）
    404.astro
    sitemap.xml.ts             多语言站点地图
  styles/global.css            品牌配色（深海军蓝 / 金色 / 白色）与通用样式
```

## 修改内容

- **改首页 / 导航 / 页脚文字**：编辑 `src/i18n/zh.ts`、`en.ts`、`vi.ts`。
- **改内页正文**：编辑 `src/i18n/pages/zh.ts`、`en.ts`、`vi.ts` 中对应页面。
- **填写联系方式**：编辑 `src/config/site.ts` 中的 `contact`（只填写真实信息）。
- **开通表单在线提交**：在 `src/config/site.ts` 的 `formEndpoint` 填入表单接收地址（如 Formspree 等服务或自有接口）。留空时表单会如实提示“尚未开通”，不会发送任何信息。
- **新增内页**：在 `src/i18n/config.ts` 的 `pageSlugs` 中加入网址名称，再在三个 `pages/*.ts` 中分别补充内容（TypeScript 会提示缺少的语言）。

## 上线（当前：GitHub Pages + Cloudflare DNS）

- 网站由仓库中的 `.github/workflows/main.yml` 自动发布到 GitHub Pages：每次推送到 `master` 分支即自动构建并上线。
- 域名 `yataiconsulting.com` 的 DNS 在 Cloudflare，A 记录指向 GitHub Pages（185.199.108–111.153），`www` 为 CNAME → `xiangdongtang.github.io`。
- 自定义域名在 GitHub 仓库 Settings → Pages 中设置；请勾选 **Enforce HTTPS**。
- `astro.config.mjs` 中 `site` 必须是 `https://yataiconsulting.com`，且**不能**设置 `base`（网站位于域名根目录）。
- `public/_headers` 仅在 Cloudflare Pages 上生效，GitHub Pages 会忽略它（保留无害，便于将来迁移）。

## 开通咨询表单（Web3Forms）

1. 打开 https://web3forms.com ，输入接收留言的邮箱，获取 Access Key（发到该邮箱）。
2. 填入 `src/config/site.ts` 的 `formAccessKey`，提交并推送即可，客户留言会直接发到该邮箱。

## 上线后

- Google Search Console 与 Bing Webmaster Tools 中添加网站并提交 `https://yataiconsulting.com/sitemap.xml`
- Cloudflare 后台可开启免费的 Web Analytics（无 Cookie，不需要隐私弹窗）
