import type { Localized } from "@/i18n/config";

export interface Insight {
  slug: string;
  category: Localized;
  title: Localized;
  excerpt: Localized;
  readTime: Localized;
  featured?: boolean;
}

export const insights: Insight[] = [
  {
    slug: "routes-to-market",
    category: { zh: "全球市场", en: "Global Markets" },
    title: {
      zh: "中国制造出海的新路径",
      en: "The New Routes to Market for Chinese Manufacturing",
    },
    excerpt: {
      zh: "纯批发分销不再是默认路径。直达买家的时代给了制造商更多路径、更多掌控，也更多复杂度——而赢家，是把国际化当作一门产品来经营的公司。",
      en: "Wholesale-only distribution is no longer the default path. The direct-to-buyer era gives manufacturers more routes, more control and more complexity — and the companies that win are the ones that treat international expansion as a product of its own.",
    },
    readTime: { zh: "6 分钟", en: "6 min" },
    featured: true,
  },
  {
    slug: "b2b-beyond-translation",
    category: { zh: "B2B 增长", en: "B2B Growth" },
    title: {
      zh: "B2B 全球化不是翻译",
      en: "B2B Globalization Is Not Translation",
    },
    excerpt: {
      zh: "翻译过的网站只是一本外语宣传册。国际买家在评估可信度、能力与流程——你的市场进入必须回答这三个问题。",
      en: "A translated website is a brochure in a foreign language. International buyers are evaluating credibility, capability and process — your market entry has to answer all three.",
    },
    readTime: { zh: "5 分钟", en: "5 min" },
  },
  {
    slug: "tiktok-from-content-to-checkout",
    category: { zh: "TikTok 电商", en: "TikTok Commerce" },
    title: {
      zh: "TikTok Shop：从内容到成交",
      en: "TikTok Shop: From Content to Checkout",
    },
    excerpt: {
      zh: "TikTok Shop 模式压缩了娱乐与购买之间的距离。把内容当作店铺的品牌，会跑赢把 TikTok 当作又一个广告渠道的品牌。",
      en: "The TikTok Shop model collapses the distance between entertainment and purchase. Brands that treat content as their storefront outperform those treating TikTok as another ad channel.",
    },
    readTime: { zh: "4 分钟", en: "4 min" },
  },
  {
    slug: "amazon-and-independent-commerce",
    category: { zh: "Amazon", en: "Amazon" },
    title: {
      zh: "Amazon 与独立站不是敌人",
      en: "Amazon and Independent Commerce Are Not Enemies",
    },
    excerpt: {
      zh: "最强的跨境组合，是平台流动性加上可复利的自有渠道。问题在于排序，而不是二选一。",
      en: "The strongest cross-border portfolios combine marketplace liquidity with owned channels that compound. The question is sequencing, not choosing.",
    },
    readTime: { zh: "5 分钟", en: "5 min" },
  },
  {
    slug: "ozon-russia-market",
    category: { zh: "Ozon", en: "Ozon" },
    title: {
      zh: "Ozon 与俄罗斯电商机遇",
      en: "Ozon and the Russian E-commerce Opportunity",
    },
    excerpt: {
      zh: "俄罗斯电商市场正在向少数平台集中，而对结构化进入的国际卖家来说，Ozon 正处在机遇的中心。",
      en: "Russia's e-commerce market is consolidating around a small number of platforms, and Ozon is at the center of the opportunity for structured international sellers.",
    },
    readTime: { zh: "4 分钟", en: "4 min" },
  },
  {
    slug: "technical-seo-global",
    category: { zh: "SEO", en: "SEO" },
    title: {
      zh: "全球化网站的技术 SEO",
      en: "Technical SEO for Websites Going Global",
    },
    excerpt: {
      zh: "国际 SEO 失败在架构阶段——语言处理、市场定位与站点结构，决定了你的投入有多少真正复利。",
      en: "International SEO fails in the architecture stage — language handling, market targeting and site structure decide how much of your investment actually compounds.",
    },
    readTime: { zh: "7 分钟", en: "7 min" },
  },
];