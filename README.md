# Lanhai Website · 澜海纵横官网

> A bilingual (中文 / English) corporate website for a cross-border growth agency — Next.js 16 App Router, Sanity CMS, Tailwind CSS v4, and 20+ SEO-oriented service pages.

面向跨境电商与出海品牌的营销服务官网。支持中英双语、CMS 驱动内容、动态 sitemap / robots、预览模式，以及可复用的服务页与案例页模板。

![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![Sanity](https://img.shields.io/badge/Sanity-CMS-f03e2f?logo=sanity)

---

## Highlights · 项目亮点

- **Full i18n routing**：`/[lang]` 路由 + `zh` / `en` 字典，语言切换保留当前路径。
- **CMS-driven pages**：Hero、解决方案、案例、洞察、站点设置、导航均从 Sanity 读取，带 tag 级增量缓存。
- **SEO built-in**：动态 `sitemap.ts` / `robots.ts`、Open Graph、结构化数据、语义化页面。
- **20+ service pages**：Amazon、Ozon、TikTok、Google SEO、独立站、社媒、线索获取等按业务线拆分。
- **Draft preview**：`/api/preview` 通过 secret 开启 Next.js Draft Mode，编辑可预览未发布内容。
- **Design system**：Tailwind v4 + 可复用 `Button` / `SectionHeading` / `ServicePage` / `CaseStudies` 组件。

## Tech Stack · 技术栈

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS v4, Framer Motion |
| CMS | Sanity + next-sanity, Portable Text |
| Language | TypeScript |
| Rendering | Server Components, ISR (60s in production), standalone output |

## Architecture · 架构

```mermaid
flowchart LR
    Editor[Sanity Studio<br/>studio-lanhai] -->|publish| Content[Sanity Content Lake]
    Content -->|GROQ + tags| Next[Next.js 16 App Router]
    Next -->|SSR / ISR| Browser[访客 / Search Engines]
    Next -->|/api/preview| Draft[Draft Mode]
    Draft --> Content
```

```text
src/
  app/
    [lang]/(site)/          # localized marketing pages
      page.tsx              # home
      amazon|ozon|tiktok/   # channel service pages
      google-seo|social-media|lead-generation/
      case-studies|insights|industries|solutions/
      contact|privacy|terms/
    api/preview/route.ts    # draft mode entry
    robots.ts sitemap.ts
  components/               # Hero, Navbar, Footer, sections, admin dashboard
  data/                     # static fallback content (cases, services, channels)
  i18n/                     # locale config + zh/en dictionaries
  sanity/lib/               # GROQ queries + typed fetchers
```

## Getting Started · 本地运行

```bash
npm install
cp .env.example .env      # 填入 PREVIEW_SECRET 等
npm run dev               # http://localhost:3000/zh
```

```bash
npm run build
npm run start
npm run lint
```

### Environment · 环境变量

| Key | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | 站点对外地址 |
| `PREVIEW_SECRET` | 预览模式密钥 |
| `SANITY_PROJECT_ID` / `SANITY_DATASET` | 可选覆盖，默认写在 `src/sanity/lib/client.ts` |

## Key Pages · 主要页面

| Page | Path |
| --- | --- |
| 首页 | `/zh` · `/en` |
| 解决方案 | `/zh/solutions` · `/zh/solutions/[id]` |
| 案例研究 | `/zh/case-studies` |
| 行业 | `/zh/industries` |
| 洞察 | `/zh/insights` |
| 服务线 | `/zh/amazon`、`/zh/ozon`、`/zh/tiktok`、`/zh/google-seo`、`/zh/b2b-website`、`/zh/ecommerce-operation` |
| 联系 / 法务 | `/zh/contact`、`/zh/privacy`、`/zh/terms` |

## Related Repositories · 相关仓库

- [`lanhai-cms-studio`](https://github.com/qdasx/lanhai-cms-studio) — Sanity Studio 内容后台。

## License

Private project. Code shared for portfolio review only.
