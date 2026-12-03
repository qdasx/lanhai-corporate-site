import type { Localized } from "@/i18n/config";

export interface CaseStudy {
  index: string;
  title: Localized;
  industry: Localized;
  challenge: Localized;
  strategy: Localized;
  execution: Localized;
  channels: string[];
  results: Localized;
  stage: "selected-project";
}

/**
 * No fabricated clients. Every entry is honest:
 * engagements are published here once completed and approved by the client.
 */
export const cases: CaseStudy[] = [
  {
    index: "01",
    title: { zh: "精选项目", en: "Selected Project" },
    industry: { zh: "工业制造", en: "Industrial Manufacturing" },
    challenge: {
      zh: "一家中国工业制造商，工程能力很强，但国际可见度有限。",
      en: "A Chinese industrial manufacturer with strong engineering but limited international visibility.",
    },
    strategy: {
      zh: "全球定位、基于转化架构的 B2B 网站重建，以及在重点市场以搜索为主导的客户获取。",
      en: "Global positioning, B2B website rebuild with conversion architecture, and search-led acquisition across priority markets.",
    },
    execution: {
      zh: "进行中——品牌系统、网站与国际 SEO 项目正在按顺序部署。",
      en: "In progress — brand system, website and international SEO program being deployed in sequence.",
    },
    channels: ["Google", "Independent Commerce"],
    results: { zh: "结果即将发布", en: "Results coming soon" },
    stage: "selected-project",
  },
  {
    index: "02",
    title: { zh: "精选项目", en: "Selected Project" },
    industry: { zh: "家具与家居", en: "Furniture & Home" },
    challenge: {
      zh: "一家家居出口企业，从批发分销向直接面向国际买家的渠道转型。",
      en: "A home-goods exporter expanding from wholesale distribution into direct international channels.",
    },
    strategy: {
      zh: "独立站与平台渠道组合的渠道组合设计。",
      en: "Channel portfolio design combining independent commerce with marketplace presence.",
    },
    execution: {
      zh: "规划中——市场研究与渠道战略阶段。",
      en: "In planning — market research and channel strategy phase.",
    },
    channels: ["Independent Commerce", "TikTok", "Amazon"],
    results: { zh: "结果即将发布", en: "Results coming soon" },
    stage: "selected-project",
  },
  {
    index: "03",
    title: { zh: "精选项目", en: "Selected Project" },
    industry: { zh: "美妆个护", en: "Beauty & Personal Care" },
    challenge: {
      zh: "一个消费品牌，准备首次结构化进入海外社交电商。",
      en: "A consumer brand preparing its first structured entry into overseas social commerce.",
    },
    strategy: {
      zh: "以 TikTok 为先的市场进入：内容体系、达人网络与店铺运营。",
      en: "TikTok-first market entry: content system, creator network and store operations.",
    },
    execution: {
      zh: "规划中——市场研究与渠道战略阶段。",
      en: "In planning — market research and channel strategy phase.",
    },
    channels: ["TikTok", "Instagram"],
    results: { zh: "结果即将发布", en: "Results coming soon" },
    stage: "selected-project",
  },
];