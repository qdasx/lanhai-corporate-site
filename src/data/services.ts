import type { Localized } from "@/i18n/config";

export interface Service {
  slug: string;
  route: string;
  verb: Localized;
  name: Localized;
  headline: Localized;
  summary: Localized;
  deliverables: Localized[];
  channels: string[];
  metaDescription: Localized;
}

export const services: Service[] = [
  {
    slug: "b2b-growth",
    route: "/b2b-growth",
    verb: { zh: "增长", en: "GROW" },
    name: { zh: "B2B 全球增长", en: "B2B Global Growth" },
    headline: {
      zh: "面向 B2B 制造商与出口商的完整海外增长项目。",
      en: "A complete overseas growth program for B2B manufacturers and exporters.",
    },
    summary: {
      zh: "我们帮助中国 B2B 企业从海外市场的隐形者变成有影响力者——定位、数字基础设施、需求生成与销售管道体系，产出合格的询盘而非虚荣指标。",
      en: "We take Chinese B2B businesses from invisible to influential in international markets — positioning, digital infrastructure, demand generation and pipeline systems engineered to produce qualified inquiries, not vanity metrics.",
    },
    deliverables: [
      { zh: "市场与竞品分析", en: "Market & competitor analysis" },
      { zh: "定位与信息架构", en: "Positioning and messaging" },
      { zh: "B2B 网站与转化架构", en: "B2B website and conversion architecture" },
      { zh: "SEO 与 Google Ads 获取", en: "SEO and Google Ads acquisition" },
      { zh: "邮件与 LinkedIn 外展体系", en: "Email and LinkedIn outreach systems" },
      { zh: "管道与 CRM 整合", en: "Pipeline and CRM integration" },
    ],
    channels: ["Google", "LinkedIn", "Email", "Independent Commerce"],
    metaDescription: {
      zh: "面向中国制造商与出口商的 B2B 全球增长——网站、SEO、Google Ads、LinkedIn 与邮件外展，产出合格的海外线索。",
      en: "B2B global growth for Chinese manufacturers and exporters — websites, SEO, Google Ads, LinkedIn and email outreach built to generate qualified overseas leads.",
    },
  },
  {
    slug: "b2b-website",
    route: "/b2b-website",
    verb: { zh: "建设", en: "BUILD" },
    name: { zh: "B2B 网站建设", en: "B2B Website" },
    headline: {
      zh: "为转化国际买家而设计的网站工程。",
      en: "Websites engineered to convert international buyers.",
    },
    summary: {
      zh: "网站是你最强有力的销售员——或者最昂贵的宣传册。我们设计与建设高转化的 B2B 网站，向海外买家传递可信度、能力与技术深度。",
      en: "Your website is your strongest salesperson — or your most expensive brochure. We design and build high-conversion B2B websites that communicate credibility, capability and technical depth to overseas buyers.",
    },
    deliverables: [
      { zh: "研究与转化架构", en: "Research and conversion architecture" },
      { zh: "高级设计系统", en: "Premium design system" },
      { zh: "文案与本地化", en: "Copywriting and localization" },
      { zh: "技术 SEO 基础", en: "Technical SEO foundation" },
      { zh: "CMS 全编辑权", en: "CMS with full editorial control" },
      { zh: "性能与无障碍工程", en: "Performance and accessibility engineering" },
    ],
    channels: ["Independent Commerce"],
    metaDescription: {
      zh: "面向中国出海企业的 B2B 高转化网站——高级设计、转化架构与技术 SEO，赢得国际买家。",
      en: "High-conversion B2B websites for Chinese companies selling overseas — premium design, conversion architecture and technical SEO built to win international buyers.",
    },
  },
  {
    slug: "lead-generation",
    route: "/lead-generation",
    verb: { zh: "获取", en: "ACQUIRE" },
    name: { zh: "线索开发", en: "Lead Generation" },
    headline: {
      zh: "一条可靠的合格海外询盘管道。",
      en: "A reliable pipeline of qualified overseas inquiries.",
    },
    summary: {
      zh: "我们构建结合搜索、付费媒体与外展的需求生成体系，并作为运营纪律持续管理——只衡量真正重要的：与真实买家的合格对话。",
      en: "We build demand-generation systems that combine search, paid media and outbound channels, then manage them as an operating discipline — measuring what matters: qualified conversations with real buyers.",
    },
    deliverables: [
      { zh: "理想客户画像", en: "Ideal customer profiling" },
      { zh: "搜索需求地图", en: "Search demand mapping" },
      { zh: "付费获取项目", en: "Paid acquisition programs" },
      { zh: "规模化邮件外展", en: "Email outreach at scale" },
      { zh: "规模化 LinkedIn 外展", en: "LinkedIn outreach at scale" },
      { zh: "线索筛选与交接", en: "Lead qualification and handoff" },
    ],
    channels: ["Google", "LinkedIn", "Email"],
    metaDescription: {
      zh: "面向中国出海企业的 B2B 线索开发——搜索、付费媒体与外展体系，交付合格的国际询盘。",
      en: "B2B lead generation for Chinese companies targeting overseas buyers — search, paid media and outbound systems that deliver qualified international inquiries.",
    },
  },
  {
    slug: "google-seo",
    route: "/google-seo",
    verb: { zh: "获取", en: "ACQUIRE" },
    name: { zh: "Google SEO", en: "Google SEO" },
    headline: {
      zh: "在关键市场的自然可见度。",
      en: "Organic visibility in the markets that matter.",
    },
    summary: {
      zh: "国际 SEO 是一门不同的学科。我们逐市场建立搜索可见度——技术基础、本地化内容架构与随时间复利的权威建设。",
      en: "International SEO is a different discipline. We build search visibility market by market — technical foundations, localized content architecture and authority programs that compound over time.",
    },
    deliverables: [
      { zh: "技术 SEO 审计与重建", en: "Technical SEO audit and rebuild" },
      { zh: "关键词与需求研究", en: "Keyword and demand research" },
      { zh: "本地化内容架构", en: "Localized content architecture" },
      { zh: "页面内优化", en: "On-page optimization" },
      { zh: "数字公关与链接建设", en: "Digital PR and link building" },
      { zh: "性能与 Core Web Vitals", en: "Performance and Core Web Vitals" },
    ],
    channels: ["Google"],
    metaDescription: {
      zh: "面向中国出海企业的国际 Google SEO——技术基础、本地化内容与权威建设，赢得海外市场的搜索可见度。",
      en: "International Google SEO for Chinese businesses — technical foundations, localized content and authority building that win search visibility in overseas markets.",
    },
  },
  {
    slug: "tiktok",
    route: "/tiktok",
    verb: { zh: "销售", en: "SELL" },
    name: { zh: "TikTok", en: "TikTok" },
    headline: {
      zh: "TikTok Shop 从建设、运营到规模化。",
      en: "TikTok Shop built, operated and scaled for you.",
    },
    summary: {
      zh: "从店铺搭建到达人合作与付费投放——我们把 TikTok 作为完整的商业渠道运营，原生内容与纪律化绩效管理并重。",
      en: "From storefront setup to creator partnerships and paid campaigns — we operate TikTok as a full commerce channel, pairing native content with disciplined performance management.",
    },
    deliverables: [
      { zh: "TikTok Shop 店铺搭建", en: "TikTok Shop storefront setup" },
      { zh: "内容与短视频制作", en: "Content and short-video production" },
      { zh: "达人合作与联盟", en: "Creator and affiliate partnerships" },
      { zh: "直播电商运营", en: "Live commerce operations" },
      { zh: "付费广告管理", en: "Paid advertising management" },
      { zh: "数据与增长优化", en: "Analytics and growth optimization" },
    ],
    channels: ["TikTok"],
    metaDescription: {
      zh: "面向中国品牌的 TikTok Shop 运营——店铺搭建、内容、达人合作、直播电商与付费投放，作为完整增长渠道管理。",
      en: "TikTok Shop operations for Chinese brands — storefront setup, content, creator partnerships, live commerce and paid campaigns managed as a full growth channel.",
    },
  },
  {
    slug: "amazon",
    route: "/amazon",
    verb: { zh: "销售", en: "SELL" },
    name: { zh: "Amazon", en: "Amazon" },
    headline: {
      zh: "超出基础 listing 的 Amazon 店铺运营。",
      en: "Amazon store operations beyond listing basics.",
    },
    summary: {
      zh: "我们像运营品牌渠道一样管理 Amazon——listing 质量、广告效率、内容与运营协同，建立持久的市场地位。",
      en: "We manage Amazon as a brand channel — listing quality, advertising efficiency, content and operations working together to build durable market position.",
    },
    deliverables: [
      { zh: "店铺与 listing 优化", en: "Store and listing optimization" },
      { zh: "A+ 内容与品牌旗舰店", en: "A+ content and brand stores" },
      { zh: "Sponsored Ads 管理", en: "Sponsored Ads management" },
      { zh: "库存与运营支持", en: "Inventory and operations support" },
      { zh: "评论与口碑管理", en: "Reviews and reputation management" },
      { zh: "报告与增长规划", en: "Reporting and growth planning" },
    ],
    channels: ["Amazon"],
    metaDescription: {
      zh: "面向中国品牌的 Amazon 运营——listing、A+ 内容、广告与店铺运营，作为持久的国际增长渠道。",
      en: "Amazon operations for Chinese brands — listings, A+ content, advertising and store operations managed as a durable international growth channel.",
    },
  },
  {
    slug: "ozon",
    route: "/ozon",
    verb: { zh: "销售", en: "SELL" },
    name: { zh: "Ozon", en: "Ozon" },
    headline: {
      zh: "全球增长最快的市场之一，正确运营。",
      en: "One of the world's fastest-growing markets, operated properly.",
    },
    summary: {
      zh: "Ozon 为中国卖家提供了直达俄罗斯与独联体消费者的路径。我们负责店铺注册、本地化、商品呈现与运营，让平台成为真正的业务渠道。",
      en: "Ozon offers a direct route to Russian and CIS consumers. We handle store setup, localization, product presentation and operations so the platform works as a real business channel.",
    },
    deliverables: [
      { zh: "Ozon 店铺注册与搭建", en: "Ozon store registration and setup" },
      { zh: "本地化商品目录", en: "Localized product catalog" },
      { zh: "品类与定价策略", en: "Category and pricing strategy" },
      { zh: "物流与履约协调", en: "Logistics and fulfillment coordination" },
      { zh: "广告与促销", en: "Advertising and promotions" },
      { zh: "绩效报告", en: "Performance reporting" },
    ],
    channels: ["Ozon"],
    metaDescription: {
      zh: "面向中国卖家的 Ozon 运营——店铺搭建、本地化、目录、物流与广告，进入俄罗斯与独联体电商市场。",
      en: "Ozon operations for Chinese sellers — store setup, localization, catalog, logistics and advertising for the Russian and CIS e-commerce market.",
    },
  },
  {
    slug: "social-media",
    route: "/social-media",
    verb: { zh: "规模化", en: "SCALE" },
    name: { zh: "社交媒体", en: "Social Media" },
    headline: {
      zh: "真正为品牌工作的国际社交渠道。",
      en: "International social channels that work for your brand.",
    },
    summary: {
      zh: "我们为全球受众规划、制作并运营社交媒体——内容体系、社区管理与付费放大，建立在清晰的品牌战略之上。",
      en: "We plan, produce and operate social media for global audiences — content systems, community management and paid amplification built on a clear brand strategy.",
    },
    deliverables: [
      { zh: "渠道与内容战略", en: "Channel and content strategy" },
      { zh: "内容与短视频制作", en: "Content and short-video production" },
      { zh: "社区管理", en: "Community management" },
      { zh: "达人合作", en: "Creator collaborations" },
      { zh: "付费社交投放", en: "Paid social campaigns" },
      { zh: "月度绩效洞察", en: "Monthly performance insights" },
    ],
    channels: ["Instagram", "Facebook", "X", "TikTok"],
    metaDescription: {
      zh: "面向中国出海品牌的国际社交媒体运营——内容体系、社区、达人合作与付费投放。",
      en: "International social media operations — content systems, community, creators and paid campaigns for Chinese brands growing global audiences.",
    },
  },
  {
    slug: "ecommerce-operation",
    route: "/ecommerce-operation",
    verb: { zh: "运营", en: "OPERATE" },
    name: { zh: "跨境电商运营", en: "E-commerce Operations" },
    headline: {
      zh: "你的跨境渠道，按纪律运营。",
      en: "Your cross-border channels, run as a discipline.",
    },
    summary: {
      zh: "跨境电商成败在细节。我们对你的渠道承担完整运营责任——店铺、内容、达人、广告与数据——并持续优化。",
      en: "Cross-border e-commerce lives or dies in the details. We take full operational ownership of your channels — stores, content, creators, advertising and analytics — and optimize continuously.",
    },
    deliverables: [
      { zh: "多渠道店铺运营", en: "Multi-channel store operations" },
      { zh: "内容与短视频管线", en: "Content and short-video pipelines" },
      { zh: "达人矩阵与联盟项目", en: "Creator and affiliate programs" },
      { zh: "广告管理", en: "Advertising management" },
      { zh: "数据与报告", en: "Data analysis and reporting" },
      { zh: "持续增长优化", en: "Continuous growth optimization" },
    ],
    channels: ["TikTok", "Amazon", "Ozon", "Instagram", "Facebook", "X"],
    metaDescription: {
      zh: "面向中国卖家的跨境电商代运营——TikTok Shop、Amazon、Ozon 与社媒渠道，端到端运营与数据驱动优化。",
      en: "Cross-border e-commerce operations — TikTok Shop, Amazon, Ozon and social commerce managed end-to-end with data-driven growth optimization.",
    },
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}