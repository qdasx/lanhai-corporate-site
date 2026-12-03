import type { Localized } from "@/i18n/config";

export type ArtVariant =
  | "grid"
  | "topo"
  | "arcs"
  | "isometric"
  | "hatch"
  | "dots"
  | "waves"
  | "radial"
  | "cross"
  | "matrix";

export interface Industry {
  id: string;
  name: Localized;
  note: Localized;
  art: ArtVariant;
  accent: "champagne" | "cocoa" | "stone";
}

export const industries: Industry[] = [
  {
    id: "industrial",
    name: { zh: "工业", en: "Industrial" },
    note: {
      zh: "零部件、机械与设备，拥有精密制造的工程故事。",
      en: "Components, machinery and systems with precision engineering stories.",
    },
    art: "grid",
    accent: "champagne",
  },
  {
    id: "manufacturing",
    name: { zh: "制造业", en: "Manufacturing" },
    note: {
      zh: "工厂与生产线，质量经得起证明。",
      en: "Factories and production lines with quality worth proving.",
    },
    art: "topo",
    accent: "stone",
  },
  {
    id: "furniture-home",
    name: { zh: "家具与家居", en: "Furniture & Home" },
    note: {
      zh: "为生活而设计的产品，销往各大洲。",
      en: "Products designed for living, sold across continents.",
    },
    art: "isometric",
    accent: "cocoa",
  },
  {
    id: "automotive",
    name: { zh: "汽车配件", en: "Automotive" },
    note: {
      zh: "面向全球后市场的部件、配件与组件。",
      en: "Parts, accessories and components for global aftermarkets.",
    },
    art: "arcs",
    accent: "champagne",
  },
  {
    id: "consumer-products",
    name: { zh: "消费品", en: "Consumer Products" },
    note: {
      zh: "拥有直达消费者全球潜力的日常用品。",
      en: "Everyday goods with direct-to-consumer global potential.",
    },
    art: "dots",
    accent: "stone",
  },
  {
    id: "beauty-personal-care",
    name: { zh: "美妆个护", en: "Beauty & Personal Care" },
    note: {
      zh: "建立在信任、一致性与国际标准之上的品牌。",
      en: "Brands built on trust, consistency and international standards.",
    },
    art: "waves",
    accent: "champagne",
  },
  {
    id: "technology",
    name: { zh: "科技", en: "Technology" },
    note: {
      zh: "具备全球产品市场匹配度的硬件与软件。",
      en: "Hardware and software with global product-market fit.",
    },
    art: "radial",
    accent: "stone",
  },
  {
    id: "tools-hardware",
    name: { zh: "工具五金", en: "Tools & Hardware" },
    note: {
      zh: "面向专业与家用市场的耐用产品。",
      en: "Durable products for professional and home markets.",
    },
    art: "hatch",
    accent: "cocoa",
  },
  {
    id: "lifestyle",
    name: { zh: "生活方式", en: "Lifestyle" },
    note: {
      zh: "有观点、且能跨越市场的品牌。",
      en: "Brands with a point of view that travels well.",
    },
    art: "cross",
    accent: "champagne",
  },
];