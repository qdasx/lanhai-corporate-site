import type { Localized } from "@/i18n/config";

export interface Channel {
  name: Localized;
  tagline: Localized;
  services: string[];
}

export const channels: Channel[] = [
  {
    name: { zh: "TikTok", en: "TikTok" },
    tagline: { zh: "内容 · 达人 · 店铺 · 广告", en: "Content · Creators · Shop · Ads" },
    services: ["Content", "Creators", "Shop", "Ads"],
  },
  {
    name: { zh: "Amazon", en: "Amazon" },
    tagline: { zh: "店铺 · Listing · 广告 · 增长", en: "Store · Listing · Ads · Growth" },
    services: ["Store", "Listing", "Ads", "Growth"],
  },
  {
    name: { zh: "Ozon", en: "Ozon" },
    tagline: { zh: "店铺 · 商品 · 运营", en: "Store · Product · Operations" },
    services: ["Store", "Product", "Operations"],
  },
  {
    name: { zh: "Google", en: "Google" },
    tagline: { zh: "SEO · 广告 · 线索开发", en: "SEO · Ads · Lead Generation" },
    services: ["SEO", "Ads", "Lead Generation"],
  },
  {
    name: { zh: "Instagram", en: "Instagram" },
    tagline: { zh: "品牌 · 内容 · 社区", en: "Brand · Content · Community" },
    services: ["Brand", "Content", "Community"],
  },
  {
    name: { zh: "Facebook", en: "Facebook" },
    tagline: { zh: "品牌 · 社区 · 广告", en: "Brand · Community · Ads" },
    services: ["Brand", "Community", "Ads"],
  },
  {
    name: { zh: "X", en: "X" },
    tagline: { zh: "影响力 · 触达 · 资讯", en: "Authority · Reach · News" },
    services: ["Authority", "Reach", "News"],
  },
  {
    name: { zh: "独立站", en: "Independent Commerce" },
    tagline: { zh: "网站 · 转化 · SEO", en: "Website · Conversion · SEO" },
    services: ["Website", "Conversion", "SEO"],
  },
];