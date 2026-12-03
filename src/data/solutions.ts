import type { Localized } from "@/i18n/config";
import type { ArtVariant } from "@/data/industries";

export interface SolutionGroup {
  label: Localized;
  items: Localized[];
}

export interface Solution {
  id: string;
  num: string;
  headline: Localized;
  tagline: Localized;
  intro: Localized;
  challenge: Localized;
  approach: Localized;
  groups: SolutionGroup[];
  channels: Localized[];
  process: { name: Localized; note: Localized }[];
  measurement: Localized[];
  related: string[];
  art: ArtVariant;
  accent: "champagne" | "cocoa" | "stone";
  metaDescription: Localized;
}

export const solutions: Solution[] = [
  {
    id: "digital",
    num: "01",
    headline: {
      zh: "全球数字基础设施",
      en: "DIGITAL INFRASTRUCTURE",
    },
    tagline: {
      zh: "构建企业进入全球市场所需要的数字基础。",
      en: "The digital foundation your business needs to enter global markets.",
    },
    intro: {
      zh: "从网站到系统，从产品到数据——我们用架构思维建立你的全球数字门户。它同时是品牌、发现与转化发生的地方。",
      en: "From websites to systems, from product to data — we build your global digital gateway with architecture thinking. It's where brand, discovery and conversion happen.",
    },
    challenge: {
      zh: "大多数中国企业的海外数字资产是零散的：一个旧网站、几个分散的店铺、无法打通的数据。当客户无法在同一个体系中完成发现、了解与询盘，增长就止步于触达之前。",
      en: "Most Chinese companies abroad have scattered digital assets: an outdated website, a few disconnected storefronts, data that never links up. When buyers can't discover, evaluate and enquire inside one system, growth stops before it starts.",
    },
    approach: {
      zh: "我们不交付页面，我们交付体系。以站点为核心，产品、订单、客户、支付、物流与数据在同一个架构下运转——每一层都为转化与长期运营而设计。",
      en: "We don't deliver pages — we deliver systems. Around the site as core, product, order, customer, payment, logistics and data operate inside one architecture, with every layer designed for conversion and long-term operation.",
    },
    groups: [
      {
        label: { zh: "建设", en: "BUILD" },
        items: [
          { zh: "B2B 网站", en: "B2B Website" },
          { zh: "企业官网", en: "Corporate Website" },
          { zh: "独立站", en: "Independent Commerce" },
        ],
      },
      {
        label: { zh: "产品", en: "PRODUCT" },
        items: [
          { zh: "产品系统", en: "Product System" },
          { zh: "订单系统", en: "Order System" },
          { zh: "询盘系统", en: "Inquiry System" },
        ],
      },
      {
        label: { zh: "客户", en: "CUSTOMER" },
        items: [
          { zh: "客户系统", en: "Customer System" },
          { zh: "CRM", en: "CRM" },
          { zh: "在线咨询", en: "Online Chat" },
          { zh: "会员体系", en: "Membership" },
        ],
      },
      {
        label: { zh: "交易", en: "COMMERCE" },
        items: [
          { zh: "多语言", en: "Multilingual" },
          { zh: "支付", en: "Payment" },
          { zh: "物流", en: "Logistics" },
          { zh: "促销", en: "Promotion" },
        ],
      },
      {
        label: { zh: "数据", en: "DATA" },
        items: [
          { zh: "数据分析", en: "Analytics" },
          { zh: "数据追踪", en: "Tracking" },
        ],
      },
      {
        label: { zh: "运营", en: "OPERATIONS" },
        items: [
          { zh: "ERP", en: "ERP" },
          { zh: "第三方系统对接", en: "Third-party Integration" },
        ],
      },
    ],
    channels: [
      { zh: "独立站", en: "Independent Commerce" },
      { zh: "Google", en: "Google" },
    ],
    process: [
      { name: { zh: "研究", en: "RESEARCH" }, note: { zh: "理解业务、市场与客户旅程。", en: "Understand your business, market and customer journey." } },
      { name: { zh: "架构", en: "ARCHITECTURE" }, note: { zh: "定义信息架构与转化路径。", en: "Define information architecture and conversion paths." } },
      { name: { zh: "建设", en: "BUILD" }, note: { zh: "设计、开发与内容建设。", en: "Design, develop and build content." } },
      { name: { zh: "上线", en: "LAUNCH" }, note: { zh: "上线、追踪与数据接入。", en: "Launch, set up tracking and connect data." } },
      { name: { zh: "优化", en: "OPTIMIZE" }, note: { zh: "持续优化转化与运营效率。", en: "Optimize conversion and operational efficiency continuously." } },
    ],
    measurement: [
      { zh: "性能表现", en: "Performance" },
      { zh: "转化率", en: "Conversion Rate" },
      { zh: "合格询盘", en: "Qualified Inquiries" },
      { zh: "数据完整度", en: "Data Completeness" },
    ],
    related: ["search", "acquisition", "commerce"],
    art: "grid",
    accent: "champagne",
    metaDescription: {
      zh: "全球数字基础设施——B2B网站、独立站、产品/订单/客户系统、多语言、支付物流与数据体系，构建企业进入全球市场的数字基础。",
      en: "Global digital infrastructure — B2B websites, independent commerce, product/order/customer systems, multilingual, payment, logistics and data systems that build the digital foundation for entering global markets.",
    },
  },
  {
    id: "acquisition",
    num: "02",
    headline: {
      zh: "全球客户获取",
      en: "GLOBAL ACQUISITION",
    },
    tagline: {
      zh: "从曝光，到真实商业机会。",
      en: "From exposure to real business opportunities.",
    },
    intro: {
      zh: "不是投放广告，而是建立一套客户开发系统——研究、定位、触达、互动、筛选、转化，每一步都可衡量。",
      en: "Not ad spend — a customer acquisition system: research, targeting, outreach, engagement, qualification and conversion, every step measurable.",
    },
    challenge: {
      zh: "海外获客的难点从来不是渠道不够，而是系统缺失：广告有曝光却没有询盘，询盘来了却无法判断质量，线索沉淀之后无法跟进。",
      en: "The hard part of overseas acquisition is rarely a lack of channels — it's missing systems: ads get impressions but no inquiries, inquiries arrive without quality signals, and leads never get followed up.",
    },
    approach: {
      zh: "我们把获客拆成一条完整的业务开发链路。每一个渠道都围绕明确的客户画像运转，每一次触达都服务于下一步——让投入变成可复制的机会流。",
      en: "We break acquisition into a complete business development chain. Every channel runs around a defined customer profile, every touch serves the next step — turning spend into a repeatable flow of opportunities.",
    },
    groups: [
      {
        label: { zh: "研究", en: "RESEARCH" },
        items: [
          { zh: "市场研究", en: "Market Research" },
          { zh: "理想客户画像", en: "ICP" },
          { zh: "买家画像", en: "Buyer Persona" },
        ],
      },
      {
        label: { zh: "定位", en: "TARGET" },
        items: [
          { zh: "搜索需求", en: "Search Demand" },
          { zh: "受众", en: "Audience" },
          { zh: "意图", en: "Intent" },
        ],
      },
      {
        label: { zh: "触达", en: "REACH" },
        items: [
          { zh: "Google", en: "Google" },
          { zh: "Facebook", en: "Facebook" },
          { zh: "TikTok", en: "TikTok" },
          { zh: "邮件", en: "Email" },
        ],
      },
      {
        label: { zh: "互动", en: "ENGAGE" },
        items: [
          { zh: "LinkedIn", en: "LinkedIn" },
          { zh: "Facebook 社群", en: "Facebook Groups" },
          { zh: "社交开发", en: "Social Prospecting" },
        ],
      },
      {
        label: { zh: "筛选", en: "QUALIFY" },
        items: [
          { zh: "线索评分", en: "Lead Scoring" },
          { zh: "线索研究", en: "Lead Research" },
        ],
      },
      {
        label: { zh: "转化", en: "CONVERT" },
        items: [
          { zh: "线索培育", en: "Nurturing" },
          { zh: "销售交接", en: "Sales Handoff" },
        ],
      },
    ],
    channels: [
      { zh: "Google", en: "Google" },
      { zh: "Facebook", en: "Facebook" },
      { zh: "TikTok", en: "TikTok" },
      { zh: "LinkedIn", en: "LinkedIn" },
      { zh: "邮件", en: "Email" },
    ],
    process: [
      { name: { zh: "研究", en: "RESEARCH" }, note: { zh: "定义目标市场与理想客户。", en: "Define the target market and ideal customer." } },
      { name: { zh: "定位", en: "TARGET" }, note: { zh: "锁定需求信号与决策者。", en: "Pinpoint demand signals and decision-makers." } },
      { name: { zh: "触达", en: "REACH" }, note: { zh: "跨渠道触达目标人群。", en: "Reach target buyers across channels." } },
      { name: { zh: "互动", en: "ENGAGE" }, note: { zh: "建立对话与信任。", en: "Build conversations and trust." } },
      { name: { zh: "筛选", en: "QUALIFY" }, note: { zh: "筛选真实需求。", en: "Qualify real demand." } },
      { name: { zh: "转化", en: "CONVERT" }, note: { zh: "转化为机会与订单。", en: "Turn opportunities into orders." } },
    ],
    measurement: [
      { zh: "合格线索", en: "Qualified Leads" },
      { zh: "约见的会议", en: "Meetings Booked" },
      { zh: "管道价值", en: "Pipeline Value" },
      { zh: "单机会成本", en: "Cost per Opportunity" },
    ],
    related: ["digital", "intelligence", "b2b"],
    art: "radial",
    accent: "stone",
    metaDescription: {
      zh: "全球客户获取系统——市场研究、广告、Email、LinkedIn、Facebook 社区与社交开发，从曝光到真实商业机会的完整业务开发链路。",
      en: "Global customer acquisition system — market research, advertising, email, LinkedIn, Facebook communities and social prospecting, from exposure to real business opportunities.",
    },
  },
  {
    id: "search",
    num: "03",
    headline: {
      zh: "让客户主动找到你",
      en: "SEARCH ECOSYSTEM",
    },
    tagline: {
      zh: "搜索引擎是海外买家决策的起点。",
      en: "Search engines are where overseas buyers start deciding.",
    },
    intro: {
      zh: "我们建立完整的搜索生态系统——策略、技术、内容与权威，让每一类需求都能通向你的网站。",
      en: "We build a complete search ecosystem — strategy, technology, content and authority — so every type of demand leads to your site.",
    },
    challenge: {
      zh: "海外采购决策常从一次搜索开始。当你的品牌没有出现在正确的问题面前，再好的产品也失去被比较的资格。",
      en: "Overseas buying decisions often start with one search. If your brand isn't there when the right question is asked, even a great product never gets compared.",
    },
    approach: {
      zh: "SEO不是检查清单，是一个生态系统：关键词策略定义方向，技术架构保证可被理解，内容体系覆盖需求，权威建设让信任成立。",
      en: "SEO is not a checklist — it's an ecosystem: keyword strategy sets direction, technical architecture makes you understood, content covers demand, and authority makes trust possible.",
    },
    groups: [
      {
        label: { zh: "策略", en: "STRATEGY" },
        items: [
          { zh: "关键词策略", en: "Keyword Strategy" },
          { zh: "搜索意图", en: "Search Intent" },
          { zh: "内容策略", en: "Content Strategy" },
        ],
      },
      {
        label: { zh: "技术", en: "TECHNICAL" },
        items: [
          { zh: "技术 SEO", en: "Technical SEO" },
          { zh: "网站架构", en: "Site Architecture" },
          { zh: "结构化数据", en: "Structured Data" },
          { zh: "Sitemap", en: "Sitemap" },
          { zh: "Robots", en: "Robots" },
          { zh: "Canonical", en: "Canonical" },
          { zh: "内部链接", en: "Internal Linking" },
        ],
      },
      {
        label: { zh: "内容", en: "CONTENT" },
        items: [
          { zh: "页面内 SEO", en: "On-page SEO" },
          { zh: "内容 SEO", en: "Content SEO" },
          { zh: "国际 SEO", en: "International SEO" },
          { zh: "本地 SEO", en: "Local SEO" },
        ],
      },
      {
        label: { zh: "权威", en: "AUTHORITY" },
        items: [{ zh: "外链策略", en: "Backlink Strategy" }],
      },
    ],
    channels: [{ zh: "Google", en: "Google" }],
    process: [
      { name: { zh: "审计", en: "AUDIT" }, note: { zh: "诊断现状与机会。", en: "Diagnose the current state and opportunity." } },
      { name: { zh: "架构", en: "ARCHITECTURE" }, note: { zh: "重建可被理解的结构。", en: "Rebuild an understandable structure." } },
      { name: { zh: "内容", en: "CONTENT" }, note: { zh: "覆盖真实搜索需求。", en: "Cover real search demand." } },
      { name: { zh: "权威", en: "AUTHORITY" }, note: { zh: "建立跨市场信任。", en: "Build trust across markets." } },
      { name: { zh: "复利", en: "COMPOUND" }, note: { zh: "让复利持续发生。", en: "Let the compound keep working." } },
    ],
    measurement: [
      { zh: "排名", en: "Rankings" },
      { zh: "自然流量", en: "Organic Traffic" },
      { zh: "关键词覆盖", en: "Keyword Coverage" },
      { zh: "自然转化", en: "Organic Conversion" },
    ],
    related: ["ai", "content", "localization"],
    art: "cross",
    accent: "champagne",
    metaDescription: {
      zh: "国际SEO搜索生态——关键词策略、技术SEO、内容SEO、国际搜索与站外权威建设，让海外客户在需要时主动找到你。",
      en: "International SEO ecosystem — keyword strategy, technical SEO, content SEO, international search and off-site authority that makes you findable when buyers are looking.",
    },
  },
  {
    id: "ai",
    num: "04",
    headline: {
      zh: "进入AI回答的视野",
      en: "AI SEARCH VISIBILITY",
    },
    tagline: {
      zh: "当客户先问AI，你的品牌必须被回答。",
      en: "When customers ask AI first, your brand must be the answer.",
    },
    intro: {
      zh: "搜索正在从排名进入回答时代。我们让品牌成为AI生成答案时值得引用的实体——真实、可验证、结构化。",
      en: "Search is moving from rankings to answers. We make brands entities worth citing when AI generates answers — real, verifiable, structured.",
    },
    challenge: {
      zh: "越来越多的买家把问题交给AI：谁能被引用，谁就获得了下一次点击。传统SEO无法覆盖这个新的发现入口。",
      en: "More buyers are handing questions to AI: whoever gets cited gets the next click. Traditional SEO can't cover this new discovery entry.",
    },
    approach: {
      zh: "我们为AI时代的发现建立基础：可被AI阅读的内容结构、清晰的企业与产品实体、完整的事实与知识体系。我们不承诺排名，我们让品牌值得被回答。",
      en: "We build the foundation for AI-era discovery: AI-readable content architecture, clear brand and product entities, a complete body of facts and knowledge. We don't promise rankings — we make your brand worth answering with.",
    },
    groups: [
      {
        label: { zh: "可见性", en: "VISIBILITY" },
        items: [
          { zh: "GEO", en: "GEO" },
          { zh: "AI 搜索", en: "AI Search" },
          { zh: "生成式搜索", en: "Generative Search" },
          { zh: "AI 发现", en: "AI Discovery" },
        ],
      },
      {
        label: { zh: "结构", en: "STRUCTURE" },
        items: [
          { zh: "AI 内容架构", en: "AI Content Architecture" },
          { zh: "LLM 友好结构", en: "LLM-friendly Structure" },
          { zh: "AI 可读内容", en: "AI-readable Content" },
        ],
      },
      {
        label: { zh: "实体", en: "ENTITY" },
        items: [
          { zh: "品牌实体", en: "Brand Entity" },
          { zh: "产品实体", en: "Product Entity" },
          { zh: "FAQ 知识库", en: "FAQ Knowledge" },
        ],
      },
      {
        label: { zh: "内容", en: "CONTENT" },
        items: [{ zh: "AI 内容优化", en: "AI Content Optimization" }],
      },
    ],
    channels: [
      { zh: "Google", en: "Google" },
      { zh: "AI 平台", en: "AI Platforms" },
    ],
    process: [
      { name: { zh: "识别", en: "IDENTIFY" }, note: { zh: "定位AI回答中的品类问题。", en: "Identify the category questions AI answers." } },
      { name: { zh: "结构化", en: "STRUCTURE" }, note: { zh: "建立可被理解的架构。", en: "Build an understandable architecture." } },
      { name: { zh: "实体", en: "ENTITY" }, note: { zh: "明确品牌与产品实体。", en: "Clarify brand and product entities." } },
      { name: { zh: "验证", en: "VALIDATE" }, note: { zh: "验证回答中的可引用性。", en: "Validate citability in answers." } },
      { name: { zh: "监测", en: "MONITOR" }, note: { zh: "持续监测发现表现。", en: "Monitor discovery performance continuously." } },
    ],
    measurement: [
      { zh: "AI 提及", en: "AI Mentions" },
      { zh: "实体可见度", en: "Entity Visibility" },
      { zh: "回答包含率", en: "Answer Inclusion" },
      { zh: "引荐流量", en: "Referral Traffic" },
    ],
    related: ["search", "content", "digital"],
    art: "dots",
    accent: "stone",
    metaDescription: {
      zh: "AI搜索可见性——GEO、生成式搜索、AI可读内容架构、品牌与产品实体建设，让品牌进入AI回答的视野。",
      en: "AI search visibility — GEO, generative search, AI-readable content architecture, brand and product entity building, making your brand visible inside AI answers.",
    },
  },
  {
    id: "social",
    num: "05",
    headline: {
      zh: "建立一个真正属于全球市场的品牌",
      en: "SOCIAL",
    },
    tagline: {
      zh: "品牌存在、社区与需求。",
      en: "Brand presence, community and demand.",
    },
    intro: {
      zh: "社交媒体不是发布渠道，是品牌在目标市场中的长期存在。从策略到内容，从社区到需求。",
      en: "Social media is not a publishing channel — it's your brand's long-term presence in target markets. From strategy to content, from community to demand.",
    },
    challenge: {
      zh: "在海外市场，品牌先于产品被感知。没有持续的品牌存在，你在客户眼中的位置会一直被竞争者占据。",
      en: "Overseas, brand is perceived before product. Without sustained presence, competitors keep occupying the position in your customers' minds.",
    },
    approach: {
      zh: "我们为每个平台建立角色：内容表达观点，社区建立信任，互动产生需求。所有动作围绕品牌与市场设计，而不是打卡式的发布。",
      en: "We give every platform a role: content states a point of view, community builds trust, engagement creates demand. Everything is designed around brand and market — not check-in posting.",
    },
    groups: [
      {
        label: { zh: "策略", en: "STRATEGY" },
        items: [
          { zh: "渠道策略", en: "Channel Strategy" },
          { zh: "受众", en: "Audience" },
          { zh: "定位", en: "Positioning" },
        ],
      },
      {
        label: { zh: "内容", en: "CONTENT" },
        items: [
          { zh: "内容", en: "Content" },
          { zh: "创意", en: "Creative" },
          { zh: "视频", en: "Video" },
        ],
      },
      {
        label: { zh: "社区", en: "COMMUNITY" },
        items: [
          { zh: "发布", en: "Publishing" },
          { zh: "社区", en: "Community" },
          { zh: "互动", en: "Engagement" },
        ],
      },
      {
        label: { zh: "B2B 开发", en: "B2B PROSPECTING" },
        items: [
          { zh: "LinkedIn 开发", en: "LinkedIn Prospecting" },
          { zh: "社交销售", en: "Social Selling" },
        ],
      },
    ],
    channels: [
      { zh: "Instagram", en: "Instagram" },
      { zh: "Facebook", en: "Facebook" },
      { zh: "LinkedIn", en: "LinkedIn" },
      { zh: "TikTok", en: "TikTok" },
      { zh: "X", en: "X" },
    ],
    process: [
      { name: { zh: "策略", en: "STRATEGY" }, note: { zh: "定义品牌在每个平台的姿态。", en: "Define the brand's stance on every platform." } },
      { name: { zh: "内容", en: "CONTENT" }, note: { zh: "生产有价值的表达。", en: "Produce expression with value." } },
      { name: { zh: "发布", en: "PUBLISH" }, note: { zh: "建立稳定的存在。", en: "Establish consistent presence." } },
      { name: { zh: "社区", en: "COMMUNITY" }, note: { zh: "经营真实的关系。", en: "Run real relationships." } },
      { name: { zh: "需求", en: "DEMAND" }, note: { zh: "把关注转化为需求。", en: "Turn attention into demand." } },
    ],
    measurement: [
      { zh: "触达", en: "Reach" },
      { zh: "互动", en: "Engagement" },
      { zh: "社区增长", en: "Community Growth" },
      { zh: "合格对话", en: "Qualified Conversations" },
    ],
    related: ["content", "acquisition", "commerce"],
    art: "waves",
    accent: "champagne",
    metaDescription: {
      zh: "海外社交媒体运营——Instagram、Facebook、LinkedIn、TikTok与X的品牌存在、内容、社区与B2B开发系统。",
      en: "Overseas social strategy — brand presence, content, community and B2B prospecting across Instagram, Facebook, LinkedIn, TikTok and X.",
    },
  },
  {
    id: "commerce",
    num: "06",
    headline: {
      zh: "全球电商生态",
      en: "GLOBAL COMMERCE",
    },
    tagline: {
      zh: "一个市场生态，不是一个平台列表。",
      en: "A market ecosystem, not a platform list.",
    },
    intro: {
      zh: "我们运营完整的跨境电商生态——平台店铺、内容、达人、广告与运营数据共同构成增长系统。",
      en: "We operate a complete cross-border commerce ecosystem — storefronts, content, creators, ads and operational data as one growth system.",
    },
    challenge: {
      zh: "平台规则在变、流量成本在变、竞争格局在变。把增长押在任何单一平台上，都是把命运交给别人的算法。",
      en: "Platform rules change, traffic costs change, competition changes. Betting growth on any single platform is handing your fate to someone else's algorithm.",
    },
    approach: {
      zh: "我们把多个平台组织成一个生态：平台贡献流动性，内容建立认知，达人扩大触达，数据决定方向。增长来自系统，不来自运气。",
      en: "We organize multiple platforms into one ecosystem: platforms provide liquidity, content builds awareness, creators expand reach, data sets direction. Growth comes from the system, not luck.",
    },
    groups: [
      {
        label: { zh: "平台", en: "MARKETPLACE" },
        items: [
          { zh: "TikTok Shop", en: "TikTok Shop" },
          { zh: "Amazon", en: "Amazon" },
          { zh: "Ozon", en: "Ozon" },
          { zh: "独立站", en: "Independent Commerce" },
        ],
      },
      {
        label: { zh: "内容", en: "CONTENT" },
        items: [
          { zh: "商品内容", en: "Product Content" },
          { zh: "短视频", en: "Short Video" },
          { zh: "直播电商", en: "Live Commerce" },
        ],
      },
      {
        label: { zh: "达人", en: "CREATORS" },
        items: [
          { zh: "达人网络", en: "Creator Network" },
          { zh: "网红合作", en: "Influencer Partnerships" },
        ],
      },
      {
        label: { zh: "运营", en: "OPERATIONS" },
        items: [
          { zh: "店铺运营", en: "Store Operations" },
          { zh: "上架管理", en: "Listing" },
          { zh: "促销", en: "Promotion" },
        ],
      },
      {
        label: { zh: "数据", en: "ANALYTICS" },
        items: [
          { zh: "电商数据", en: "Commerce Data" },
          { zh: "转化", en: "Conversion" },
        ],
      },
    ],
    channels: [
      { zh: "TikTok", en: "TikTok" },
      { zh: "Amazon", en: "Amazon" },
      { zh: "Ozon", en: "Ozon" },
      { zh: "独立站", en: "Independent Commerce" },
    ],
    process: [
      { name: { zh: "进入", en: "ENTER" }, note: { zh: "选择市场与进入路径。", en: "Choose markets and entry paths." } },
      { name: { zh: "上架", en: "LIST" }, note: { zh: "建立高质量的商品呈现。", en: "Build high-quality product presentation." } },
      { name: { zh: "内容", en: "CONTENT" }, note: { zh: "用内容带动发现。", en: "Drive discovery with content." } },
      { name: { zh: "达人", en: "CREATORS" }, note: { zh: "用信任放大触达。", en: "Scale reach with trust." } },
      { name: { zh: "规模化", en: "SCALE" }, note: { zh: "用数据持续放大。", en: "Scale with data." } },
    ],
    measurement: [
      { zh: "营收", en: "Revenue" },
      { zh: "转化", en: "Conversion" },
      { zh: "ACoS", en: "ACoS" },
      { zh: "复购率", en: "Repeat Rate" },
    ],
    related: ["content", "social", "digital"],
    art: "arcs",
    accent: "stone",
    metaDescription: {
      zh: "全球电商生态——TikTok Shop、Amazon、Ozon与独立站的店铺、内容、达人、广告与运营数据一体化增长系统。",
      en: "Global commerce ecosystem — TikTok Shop, Amazon, Ozon and independent commerce with stores, content, creators, ads and data as one growth system.",
    },
  },
  {
    id: "content",
    num: "07",
    headline: {
      zh: "内容不是装饰。内容是增长基础设施。",
      en: "CONTENT",
    },
    tagline: {
      zh: "一段内容，同时服务搜索、社交与销售。",
      en: "One piece of content serving search, social and sales at once.",
    },
    intro: {
      zh: "每一段内容都在为三个目标工作：被发现、被信任、被转化。",
      en: "Every piece of content works toward three goals: being found, being trusted, being converted.",
    },
    challenge: {
      zh: "内容被当作补充，而不是系统。当每个渠道各自为政地生产内容，品牌的声音会越来越弱，投入越来越散。",
      en: "Content is treated as a supplement, not a system. When every channel produces in isolation, the brand voice weakens and spend scatters.",
    },
    approach: {
      zh: "我们围绕一个内容战略组织全部生产：品牌内容建立立场，SEO内容承接需求，社交内容维持存在，广告素材驱动转化——一条流水线，多个出口。",
      en: "We organize all production around one content strategy: brand content stakes the position, SEO content captures demand, social content sustains presence, ad creative drives conversion — one pipeline, many outputs.",
    },
    groups: [
      {
        label: { zh: "品牌", en: "BRAND" },
        items: [
          { zh: "品牌内容", en: "Brand Content" },
          { zh: "产品内容", en: "Product Content" },
        ],
      },
      {
        label: { zh: "搜索", en: "SEARCH" },
        items: [
          { zh: "SEO 内容", en: "SEO Content" },
          { zh: "多语言内容", en: "Multilingual Content" },
        ],
      },
      {
        label: { zh: "社交", en: "SOCIAL" },
        items: [
          { zh: "社交内容", en: "Social Content" },
          { zh: "短视频", en: "Short Video" },
          { zh: "视频", en: "Video" },
        ],
      },
      {
        label: { zh: "绩效", en: "PERFORMANCE" },
        items: [
          { zh: "广告素材", en: "Advertising Creative" },
          { zh: "AI 友好内容", en: "AI-friendly Content" },
        ],
      },
    ],
    channels: [
      { zh: "Google", en: "Google" },
      { zh: "TikTok", en: "TikTok" },
      { zh: "Instagram", en: "Instagram" },
      { zh: "Facebook", en: "Facebook" },
      { zh: "LinkedIn", en: "LinkedIn" },
    ],
    process: [
      { name: { zh: "策略", en: "STRATEGY" }, note: { zh: "定义内容如何服务增长。", en: "Define how content serves growth." } },
      { name: { zh: "生产", en: "PRODUCE" }, note: { zh: "按系统生产，而非零散发布。", en: "Produce by system, not by posting randomly." } },
      { name: { zh: "分发", en: "DISTRIBUTE" }, note: { zh: "让内容到达正确渠道。", en: "Get content to the right channels." } },
      { name: { zh: "优化", en: "OPTIMIZE" }, note: { zh: "用数据决定下一轮生产。", en: "Let data decide the next round." } },
    ],
    measurement: [
      { zh: "内容覆盖", en: "Content Coverage" },
      { zh: "互动", en: "Engagement" },
      { zh: "转化", en: "Conversions" },
      { zh: "复用率", en: "Reuse Rate" },
    ],
    related: ["search", "social", "commerce"],
    art: "topo",
    accent: "cocoa",
    metaDescription: {
      zh: "内容增长系统——品牌内容、SEO内容、短视频、广告素材与AI友好内容，作为增长基础设施被统一生产与分发。",
      en: "Content growth system — brand content, SEO content, short video, advertising creative and AI-friendly content produced and distributed as growth infrastructure.",
    },
  },
  {
    id: "intelligence",
    num: "08",
    headline: {
      zh: "先理解市场，再进入市场",
      en: "MARKET INTELLIGENCE",
    },
    tagline: {
      zh: "市场研究不是报告，是决策依据。",
      en: "Market research is not a report — it's the basis for decisions.",
    },
    intro: {
      zh: "从行业、客户到竞争对手的每一个动作，都在你的视野之内——先理解，再进入。",
      en: "From industry to customer to every competitor move — all inside your field of view. Understand first, then enter.",
    },
    challenge: {
      zh: "很多市场进入失败，不是因为执行，而是因为进入前对市场缺乏真实理解。凭经验进入新市场，是用最大的代价学习最基础的课。",
      en: "Many market entries fail not on execution but on entering without real understanding. Entering a new market on instinct is paying the highest price for the most basic lesson.",
    },
    approach: {
      zh: "我们把研究嵌入决策流程：市场结构、客户画像、竞争格局——每一项都指向一个明确的动作。研究不是终点，是进入的起点。",
      en: "We embed research into the decision process: market structure, customer profile, competitive landscape — every finding points to one clear action. Research isn't the end; it's the start of entry.",
    },
    groups: [
      {
        label: { zh: "市场", en: "MARKET" },
        items: [
          { zh: "市场研究", en: "Market Research" },
          { zh: "行业研究", en: "Industry Research" },
          { zh: "市场机会", en: "Market Opportunity" },
        ],
      },
      {
        label: { zh: "客户", en: "CUSTOMER" },
        items: [
          { zh: "客户研究", en: "Customer Research" },
          { zh: "需求分析", en: "Demand Analysis" },
        ],
      },
      {
        label: { zh: "竞争", en: "COMPETITOR" },
        items: [
          { zh: "竞品研究", en: "Competitor Research" },
          { zh: "竞品 SEO", en: "Competitor SEO" },
          { zh: "竞品广告", en: "Competitor Ads" },
          { zh: "竞品社媒", en: "Competitor Social" },
          { zh: "竞品内容", en: "Competitor Content" },
        ],
      },
    ],
    channels: [],
    process: [
      { name: { zh: "理解", en: "UNDERSTAND" }, note: { zh: "理解市场结构与规则。", en: "Understand market structure and rules." } },
      { name: { zh: "定位", en: "POSITION" }, note: { zh: "找到自己的位置。", en: "Find your position." } },
      { name: { zh: "进入", en: "ENTER" }, note: { zh: "带着依据进入。", en: "Enter with evidence." } },
    ],
    measurement: [
      { zh: "市场规模", en: "Market Size" },
      { zh: "机会评分", en: "Opportunity Score" },
      { zh: "竞争差距", en: "Competitive Gap" },
    ],
    related: ["acquisition", "localization", "strategy"],
    art: "hatch",
    accent: "champagne",
    metaDescription: {
      zh: "市场情报体系——市场研究、客户研究、竞争对手的SEO/广告/社交/内容分析，先理解市场再进入市场。",
      en: "Market intelligence — market research, customer research and competitor SEO, ads, social and content analysis. Understand the market before entering it.",
    },
  },
  {
    id: "localization",
    num: "09",
    headline: {
      zh: "全球化，不只是翻译",
      en: "GLOBAL LOCALIZATION",
    },
    tagline: {
      zh: "语言、语境与市场。",
      en: "Language, context and market.",
    },
    intro: {
      zh: "面向市场的表达，而非逐字翻译。从关键词到文化语境，让内容在每一个市场里像本地品牌一样被理解。",
      en: "Market-facing expression, not word-for-word translation. From keywords to cultural context, content that reads like a local brand in every market.",
    },
    challenge: {
      zh: "直译的内容在海外市场没有说服力。同样的产品，不同市场的决策逻辑、搜索方式与信任来源完全不同。",
      en: "Literal translations persuade no one. The same product is bought through different decision logic, search habits and trust signals in every market.",
    },
    approach: {
      zh: "我们把本地化作为一个市场课题：语言准确只是起点，关键词反映当地的表达习惯，内容顺应文化的信任逻辑，结构匹配当地的决策路径。",
      en: "We treat localization as a market discipline: accurate language is only the start — keywords reflect local speech, content follows cultural trust logic, structure matches local decision paths.",
    },
    groups: [
      {
        label: { zh: "语言", en: "LANGUAGE" },
        items: [
          { zh: "语言", en: "Language" },
          { zh: "多语言内容", en: "Multilingual Content" },
        ],
      },
      {
        label: { zh: "语境", en: "CONTEXT" },
        items: [
          { zh: "文化", en: "Culture" },
          { zh: "本地受众", en: "Local Audience" },
          { zh: "市场语境", en: "Market Context" },
        ],
      },
      {
        label: { zh: "搜索", en: "SEARCH" },
        items: [
          { zh: "市场关键词", en: "Market Keywords" },
          { zh: "本地搜索", en: "Local Search" },
        ],
      },
    ],
    channels: [],
    process: [
      { name: { zh: "语言", en: "LANGUAGE" }, note: { zh: "准确、自然、专业的语言。", en: "Accurate, natural, professional language." } },
      { name: { zh: "语境", en: "CONTEXT" }, note: { zh: "符合当地文化的表达。", en: "Expression aligned with local culture." } },
      { name: { zh: "市场", en: "MARKET" }, note: { zh: "对齐当地搜索与决策路径。", en: "Align with local search and decision paths." } },
      { name: { zh: "验证", en: "VALIDATE" }, note: { zh: "用数据验证本地表现。", en: "Validate local performance with data." } },
    ],
    measurement: [
      { zh: "本地互动", en: "Local Engagement" },
      { zh: "关键词相关度", en: "Keyword Relevance" },
      { zh: "分市场转化", en: "Conversion by Market" },
    ],
    related: ["search", "content", "digital"],
    art: "isometric",
    accent: "stone",
    metaDescription: {
      zh: "全球本地化——语言、文化语境与市场搜索习惯，让中国品牌在海外市场被当作本地品牌理解。",
      en: "Global localization — language, cultural context and local search habits that make Chinese brands understood as local brands overseas.",
    },
  },
  {
    id: "data",
    num: "10",
    headline: {
      zh: "数据，让增长变得可持续",
      en: "DATA",
    },
    tagline: {
      zh: "信号、洞察、决策、优化。",
      en: "Signals, insights, decisions, optimization.",
    },
    intro: {
      zh: "每一个渠道都产生数据。我们把它们变成信号，把信号变成决策，让增长可以被理解、被重复。",
      en: "Every channel produces data. We turn it into signals, signals into decisions — making growth understandable and repeatable.",
    },
    challenge: {
      zh: "数据分散在各平台后台里，从未被汇总成决策。没有统一的数据语言，增长就只能靠感觉复盘。",
      en: "Data lives scattered across platform backends, never consolidated into decisions. Without one data language, growth is reviewed by feel.",
    },
    approach: {
      zh: "我们建立完整的数据体系：跨渠道汇总，统一口径，把数据翻译成信号，把信号翻译成决策，把决策翻译成下一轮优化。",
      en: "We build a complete data system: cross-channel consolidation, unified definitions, translating data into signals, signals into decisions, decisions into the next round of optimization.",
    },
    groups: [
      {
        label: { zh: "度量", en: "MEASURE" },
        items: [
          { zh: "网站分析", en: "Website Analytics" },
          { zh: "搜索数据", en: "Search Data" },
          { zh: "广告数据", en: "Advertising Data" },
          { zh: "社媒数据", en: "Social Data" },
        ],
      },
      {
        label: { zh: "理解", en: "UNDERSTAND" },
        items: [
          { zh: "电商数据", en: "Commerce Data" },
          { zh: "客户数据", en: "Customer Data" },
          { zh: "转化数据", en: "Conversion Data" },
          { zh: "线索数据", en: "Lead Data" },
        ],
      },
      {
        label: { zh: "行动", en: "ACT" },
        items: [
          { zh: "报表", en: "Reporting" },
          { zh: "优化", en: "Optimization" },
        ],
      },
    ],
    channels: [],
    process: [
      { name: { zh: "信号", en: "SIGNALS" }, note: { zh: "跨渠道采集与口径统一。", en: "Collect across channels, unify definitions." } },
      { name: { zh: "洞察", en: "INSIGHTS" }, note: { zh: "把数据翻译成洞察。", en: "Translate data into insights." } },
      { name: { zh: "决策", en: "DECISIONS" }, note: { zh: "把洞察翻译成决策。", en: "Translate insights into decisions." } },
      { name: { zh: "优化", en: "OPTIMIZATION" }, note: { zh: "把决策翻译成增长。", en: "Translate decisions into growth." } },
    ],
    measurement: [
      { zh: "数据覆盖", en: "Data Coverage" },
      { zh: "报表准确度", en: "Report Accuracy" },
      { zh: "决策周期", en: "Decision Cycles" },
    ],
    related: ["intelligence", "commerce", "acquisition"],
    art: "matrix",
    accent: "champagne",
    metaDescription: {
      zh: "数据增长体系——网站、搜索、广告、社交、电商与客户数据统一分析，从信号到洞察、决策与持续优化。",
      en: "Data growth system — website, search, advertising, social, commerce and customer data analyzed together, from signals to insights, decisions and continuous optimization.",
    },
  },
];

export function getSolution(id: string): Solution | undefined {
  return solutions.find((s) => s.id === id);
}

export const architecture = [
  { name: { zh: "基础", en: "FOUNDATION" }, note: { zh: "数字基础设施与品牌系统。", en: "Digital infrastructure and brand systems." } },
  { name: { zh: "发现", en: "DISCOVERY" }, note: { zh: "让客户通过搜索与AI找到你。", en: "Make buyers find you through search and AI." } },
  { name: { zh: "获取", en: "ACQUISITION" }, note: { zh: "把发现转化为线索与联系。", en: "Turn discovery into leads and connections." } },
  { name: { zh: "转化", en: "CONVERSION" }, note: { zh: "把线索转化为信任与订单。", en: "Turn leads into trust and orders." } },
  { name: { zh: "运营", en: "OPERATIONS" }, note: { zh: "让渠道持续、稳定地运转。", en: "Keep channels running steadily." } },
  { name: { zh: "数据", en: "DATA" }, note: { zh: "让一切可测量、可归因。", en: "Make everything measurable and attributable." } },
  { name: { zh: "优化", en: "OPTIMIZATION" }, note: { zh: "用数据驱动下一轮投入。", en: "Drive the next round of investment with data." } },
  { name: { zh: "规模化", en: "SCALE" }, note: { zh: "放大有效的，淘汰无效的。", en: "Amplify what works, eliminate what doesn't." } },
] as const;