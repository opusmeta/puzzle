'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Lang = 'en' | 'zh';

const TRANSLATIONS = {
  en: {
    // Header
    'nav.setup': 'The setup',
    'nav.howItWorks': 'How it works',
    'nav.whyPuzzle': 'Why Puzzle',
    'nav.coverage': 'Coverage',
    'nav.faq': 'FAQ',
    'nav.contact': 'Sign in',

    // Hero
    'hero.title.line1': 'Run Nano',
    'hero.title.line2': 'Banana & Veo',
    'hero.title.line3': 'via one API',
    'hero.right.line1': 'Same models. Same output.',
    'hero.right.line2': 'One endpoint. A fraction',
    'hero.right.line3': 'of the cost.',
    'hero.docs.title': 'Docs',
    'hero.docs.desc': 'Quickstart guides, API reference, and SDK integration examples. Everything you need to go from zero to production.',

    // BackedBy
    'backed.by': 'Powered by Google models',

    // IpadSection
    'ipad.divider': 'The setup',
    'ipad.btn.contact': 'CONTACT US',

    // ProblemSection
    'problem.divider': 'THE CORE PROBLEM',
    'problem.title.line1': 'The API',
    'problem.title.line2': 'Cost',
    'problem.title.line3': 'Problem',
    'problem.card1.text': 'Teams pay full retail API rates on every request to Google Cloud and Vertex AI. Costs scale linearly as you grow — with no discount in sight.',
    'problem.card2.text': "Self-hosting your own inference layer means huge upfront cost, a DevOps team to maintain it, and no real access to Google's models.",
    'problem.card3.text': 'An all-or-nothing decision: overpay for the API, or build infrastructure you never wanted. Puzzle is the third option — same models, fraction of the cost.',

    // TextRevealSection
    'textreveal.line1': 'SAME MODELS,',
    'textreveal.line2': 'SAME OUTPUT,',
    'textreveal.line3': 'JUST A SMALLER',
    'textreveal.line4': 'BILL',
    'textreveal.savings': 'SAVINGS',

    // MechanicsSection
    'mechanics.divider': 'MECHANICS',
    'mechanics.label.app': 'YOUR APP',
    'mechanics.label.gateway': 'PUZZLE GATEWAY',
    'mechanics.label.infra': 'GOOGLE INFRA',
    'mechanics.box.request': 'API Request',
    'mechanics.box.routing': 'Dynamic Routing',
    'mechanics.box.balancer': 'Load Balancer',
    'mechanics.box.token': 'Token Optimization',
    'mechanics.box.models': 'Nano Banana / Veo / Omni',
    'mechanics.left.title1': 'One',
    'mechanics.left.title2': 'Endpoint',
    'mechanics.left.desc': "Keep the same Google APIs, SDKs, prompts and application logic. Update a single endpoint and you're done — no migration, no rewrites.",
    'mechanics.right.title1': 'Our',
    'mechanics.right.title2': 'Network',
    'mechanics.right.desc': "We negotiate volume rates with Google and pass the savings to you. Post-paid billing. Built for production traffic — up to 30,000 RPM and 99.99% uptime.",
    
    // Mechanics SVG
    'mechanics.svg.steps': 'FOUR STEPS / ONE POST',
    'mechanics.svg.purchase': 'PURCHASE',
    'mechanics.svg.purchase.l1': 'CLIENT BUYS A GENERATION INSIDE',
    'mechanics.svg.purchase.l2': 'YOUR PRODUCT — UI, BOT, MARKETPLACE.',
    'mechanics.svg.purchase.l3': 'YOU SET THE PRICE.',
    'mechanics.svg.api': 'API',
    'mechanics.svg.api.l1': 'ONE POST /V1/GENERATIONS.',
    'mechanics.svg.api.l2': 'IDEMPOTENT. ASYNCHRONOUS.',
    'mechanics.svg.api.l3': 'SAME GOOGLE SDKS AND PROMPTS.',
    'mechanics.svg.gemini': 'GEMINI',
    'mechanics.svg.gemini.l1': 'LOAD-BALANCED ACROSS GEMINI',
    'mechanics.svg.gemini.l2': 'MODELS. RETRIES. VALIDATION.',
    'mechanics.svg.gemini.l3': 'UP TO 30,000 RPM.',
    'mechanics.svg.webhook': 'WEBHOOK',
    'mechanics.svg.webhook.l1': 'HMAC-SIGNED WEBHOOK.',
    'mechanics.svg.webhook.l2': 'PRESIGNED S3 LINK TO THE RESULT.',
    'mechanics.svg.webhook.l3': 'DELIVERED TO YOUR CALLBACK.',
    'mechanics.svg.ready': 'READY — DELIVERED TO YOUR CALLBACK',
    
    'mechanics.svg.network': 'NETWORK',
    'mechanics.svg.volumeRates': 'VOLUME RATES',
    'mechanics.svg.rawCapacity': 'RAW CAPACITY / 1-5S DISPATCH',
    'mechanics.svg.route': 'ROUTE',
    'mechanics.svg.retry': 'RETRY',
    'mechanics.svg.queue': 'QUEUE',
    'mechanics.svg.validate': 'VALIDATE',
    'mechanics.svg.throughput': 'THROUGHPUT',
    'mechanics.svg.rpm': 'UP TO 30,000 RPM',
    'mechanics.svg.uptime': 'UPTIME',
    'mechanics.svg.postPaidBilling': 'POST-PAID BILLING',
    'mechanics.svg.builtTraffic': 'BUILT FOR PRODUCTION TRAFFIC. PAY AFTER USAGE —',
    'mechanics.svg.noPrepay': 'NO PREPAY, NO LOCK-IN.',
    'mechanics.svg.liveTraffic': 'LIVE TRAFFIC',

    // WhyMetricWins
    'why.divider': 'WHY PUZZLE',
    'why.title.line1': 'Why',
    'why.title.line2': 'Puzzle',
    'why.title.line3': 'Wins',
    'why.row1.title': 'Lower costs',
    'why.row1.desc': 'SIGNIFICANTLY BELOW GOOGLE RETAIL RATES. CONTACT US TO LEARN MORE.',
    'why.row2.title': 'Zero migration',
    'why.row2.desc': 'SAME APIS, SDKS, PROMPTS. JUST CHANGE BASE URL',
    'why.row3.title': 'Post-payment first',
    'why.row3.desc': 'NO PRE-FUNDING. OVERDRAFT LIMIT UP TO $500K',
    'why.row4.title': 'Production scale',
    'why.row4.desc': '30,000 RPM / 99.99% UPTIME / AUTO-RETRIES',
    'why.row5.title': 'Pay your way',
    'why.row5.desc': 'CRYPTO PREFERRED, BANK TRANSFERS ACCEPTED',
    'why.learnMore': 'LEARN MORE [DOC]',

    // CoverageSection
    'coverage.divider': 'COVERAGE',
    'coverage.title.line1': 'EVERY',
    'coverage.title.line2': 'GOOGLE',
    'coverage.title.line3': 'MODEL, ONE API',

    // FaqSection
    'faq.divider': 'FAQ',
    'faq.title.line1': 'Frequently',
    'faq.title.line2': 'Asked',
    'faq.title.line3': 'Questions',
    'faq.showMore': 'SHOW MORE',
    'faq.showLess': 'SHOW LESS',
    'faq.q1': 'How quickly can I get started?',
    'faq.a1': 'Register in under 2 minutes, get your API key, and swap the base URL in your existing SDK. You are ready to go with zero configuration.',
    'faq.q2': 'How does post-payment and overdraft work?',
    'faq.a2': 'Unlike traditional prepaid services, Puzzle operates on a post-payment model. Every verified developer account starts with an overdraft limit of up to $500K, ensuring your production code never runs out of credits or drops requests during usage spikes.',
    'faq.q3': 'Do I need to rewrite my application code?',
    'faq.a3': 'No. Puzzle is 100% compatible with existing Google Gemini APIs and SDKs. You simply replace the base URL/endpoint in your configuration and leave the rest of your application logic, prompts, and parameters untouched.',
    'faq.q4': 'What happens during a model or API outage?',
    'faq.a4': 'Puzzle is built for high-throughput production workloads. If Google or Vertex AI encounters rate limits or brief outages, our infrastructure automatically retries the request up to 10 times with exponential backoff. We maintain a 99.99% uptime guarantee.',
    'faq.q5': 'Is there a limit on throughput (RPM)?',
    'faq.a5': 'By default, verified accounts support up to 30,000 RPM (Requests Per Minute) and 3 million requests per day. For custom enterprise pools, this limit can be scaled to 100,000+ RPM.',
    'faq.q6': 'How does the quality of Omni & Veo compare to Google directly?',
    'faq.a6': 'The outputs are identical. Puzzle does not compress, alter, or filter outputs in a way that reduces quality. You receive the exact same raw data, resolution, and fidelity as direct Google Cloud inference.',
    'faq.q7': 'Are my prompts and generated data used for training?',
    'faq.a7': 'No. Puzzle enforces a strict zero-data-retention policy for training. Your prompts, inputs, and generated images or videos are never stored permanently or used to train Google\'s models or our own.',
    'faq.q8': 'What payment methods are supported?',
    'faq.a8': 'We accept cryptocurrency payments (USDT/USDC/BTC preferred) and bank transfers (wire transfers) for team and corporate accounts.',
    'faq.q9': 'Where are the generated outputs stored?',
    'faq.a9': 'Image and video outputs from Omni and Veo are hosted on our high-speed, secure S3 storage. You receive secure presigned URLs with configurable TTL (Time-To-Live) for safe retrieval.',
    'faq.q10': 'Do you offer service level agreements (SLAs)?',
    'faq.a10': 'Yes. For enterprise customers on custom dedicated routes, we offer contract-backed 99.99% availability SLAs and dedicated 24/7 support channels.',

    // Footer
    'footer.site': 'SITE',
    'footer.docs': 'DOCS',
    'footer.socials': 'SOCIALS',
    'footer.desc': 'Run Google models at a fraction of cost.',
    'footer.rights': 'ALL RIGHTS RESERVED.',
    'footer.apiReference': 'API REFERENCE',
  },
  zh: {
    // Header
    'nav.setup': '系统配置',
    'nav.howItWorks': '工作原理',
    'nav.whyPuzzle': '选择 Puzzle',
    'nav.coverage': '覆盖范围',
    'nav.faq': '常见问题',
    'nav.contact': '联系我们',

    // Hero
    'hero.title.line1': '极速运行',
    'hero.title.line2': 'Nano Banana & Veo',
    'hero.title.line3': '只需单个 API',
    'hero.right.line1': '同样的模型和输出结果。',
    'hero.right.line2': '只需一个接口。价格仅为',
    'hero.right.line3': '官方的零头。',
    'hero.docs.title': '文档',
    'hero.docs.desc': '快速入门指南、API 参考以及 SDK 集成示例。帮您轻松从零到上线生产环境。',

    // BackedBy
    'backed.by': '基于谷歌模型构建',

    // IpadSection
    'ipad.divider': '系统配置',
    'ipad.btn.contact': '联系我们',

    // ProblemSection
    'problem.divider': '核心问题',
    'problem.title.line1': 'API',
    'problem.title.line2': '成本',
    'problem.title.line3': '痛点',
    'problem.card1.text': '团队对 Google Cloud 和 Vertex AI 的每次请求都支付全额零售价。成本随规模线性增长——毫无折扣可能。',
    'problem.card2.text': '自行托管推理层意味着巨大的前期成本，需要专职 DevOps 团队维护，且无法真正获得谷歌的核心模型。',
    'problem.card3.text': '要么为昂贵的 API 买单，要么被迫构建繁琐的基建。Puzzle 是第三种选择——相同的模型，仅需零头价格。',

    // TextRevealSection
    'textreveal.line1': '相同的模型，',
    'textreveal.line2': '相同的输出，',
    'textreveal.line3': '只需更低的',
    'textreveal.line4': '账单费用',
    'textreveal.savings': '省钱开销',

    // MechanicsSection
    'mechanics.divider': '工作机制',
    'mechanics.label.app': '您的应用',
    'mechanics.label.gateway': 'PUZZLE 网关',
    'mechanics.label.infra': '谷歌基础设施',
    'mechanics.box.request': 'API 请求',
    'mechanics.box.routing': '动态路由',
    'mechanics.box.balancer': '负载均衡',
    'mechanics.box.token': 'Token 优化',
    'mechanics.box.models': 'Nano Banana / Veo / Omni',
    'mechanics.left.title1': '单个',
    'mechanics.left.title2': '网络端点',
    'mechanics.left.desc': "保留相同的谷歌 API、SDK、提示词和应用逻辑。只需更新单个连接端点即可——零迁移，零重写。",
    'mechanics.right.title1': '我们自建',
    'mechanics.right.title2': '高性能网络',
    'mechanics.right.desc': "我们与谷歌洽谈大宗协议价，并将折扣让利给您。采用后付费结算。专为高并发流量设计——支持高达 30,000 RPM 和 99.99% 的在线率。",
    
    // Mechanics SVG
    'mechanics.svg.steps': '仅需四步 / 单个接口',
    'mechanics.svg.purchase': '发起请求',
    'mechanics.svg.purchase.l1': '用户在您的产品中',
    'mechanics.svg.purchase.l2': '发起生成行为（UI、机器人或应用）。',
    'mechanics.svg.purchase.l3': '您可以自由设置定价。',
    'mechanics.svg.api': 'API 调用',
    'mechanics.svg.api.l1': '单个 POST /V1/GENERATIONS。',
    'mechanics.svg.api.l2': '幂等设计。异步处理。',
    'mechanics.svg.api.l3': '完全兼容谷歌 SDK 和提示词。',
    'mechanics.svg.gemini': '双子座 GEMINI',
    'mechanics.svg.gemini.l1': '在各种 Gemini 模型中',
    'mechanics.svg.gemini.l2': '自动负载均衡、重试与校验。',
    'mechanics.svg.gemini.l3': '支持高达 30,000 RPM。',
    'mechanics.svg.webhook': '回调通知',
    'mechanics.svg.webhook.l1': '通过 HMAC 加密签名的 Webhook。',
    'mechanics.svg.webhook.l2': '返回预签名的 S3 结果下载链接。',
    'mechanics.svg.webhook.l3': '直接推送到您的回调接口。',
    'mechanics.svg.ready': '就绪 — 已成功发送至您的回调接口',
    
    'mechanics.svg.network': '网络架构',
    'mechanics.svg.volumeRates': '协议折扣价',
    'mechanics.svg.rawCapacity': '海量算力负载 / 1-5 秒高速分发',
    'mechanics.svg.route': '智能路由',
    'mechanics.svg.retry': '自动重试',
    'mechanics.svg.queue': '请求队列',
    'mechanics.svg.validate': '数据校验',
    'mechanics.svg.throughput': '吞吐性能',
    'mechanics.svg.rpm': '高达 30,000 RPM',
    'mechanics.svg.uptime': '在线率保证',
    'mechanics.svg.postPaidBilling': '后付费账单模式',
    'mechanics.svg.builtTraffic': '专为生产环境设计。按实际使用量付费 ——',
    'mechanics.svg.noPrepay': '无需预付，无任何协议锁定。',
    'mechanics.svg.liveTraffic': '实时流量监控',

    // WhyMetricWins
    'why.divider': '为什么选择 PUZZLE',
    'why.title.line1': '为什么',
    'why.title.line2': 'Puzzle',
    'why.title.line3': '脱颖而出',
    'why.row1.title': '更低成本',
    'why.row1.desc': '远低于谷歌官方零售价。联系我们了解更多详情。',
    'why.row2.title': '零迁移成本',
    'why.row2.desc': '完全兼容现有 API、SDK 和提示词。只需更改基准 Base URL。',
    'why.row3.title': '先用后付',
    'why.row3.desc': '无需预存资金。提供高达 50 万美元的透支额度。',
    'why.row4.title': '生产级规模',
    'why.row4.desc': '支持 30,000 RPM / 99.99% 在线率 / 自动重试机制。',
    'why.row5.title': '灵活的支付方式',
    'why.row5.desc': '首选加密货币，同时也支持主流的银行转账。',
    'why.learnMore': '了解更多 [文档]',

    // CoverageSection
    'coverage.divider': '覆盖范围',
    'coverage.title.line1': '支持所有',
    'coverage.title.line2': '谷歌模型,',
    'coverage.title.line3': '统一 API',

    // FaqSection
    'faq.divider': '常见问题解答',
    'faq.title.line1': '常见',
    'faq.title.line2': '问题',
    'faq.title.line3': '解答',
    'faq.showMore': '展开更多',
    'faq.showLess': '收起全部',
    'faq.q1': '我该如何快速开始？',
    'faq.a1': '只需不到 2 分钟进行注册，获取 API 密钥，然后在您现有的 SDK 中替换 Base URL 即可。零配置，即刻启用。',
    'faq.q2': '先使用后付款的透支额度如何运作？',
    'faq.a2': '与传统的预付费服务不同，Puzzle 采用后付费模式。每个通过验证的开发者账户都默认拥有高达 50 万美元的透支额度，从而确保您的生产代码永远不会因为余额不足而中断，或在流量高峰期丢弃任何请求。',
    'faq.q3': '我需要重写我的应用程序代码吗？',
    'faq.a3': '不需要。Puzzle 与现有的 Google Gemini API 和 SDK 100% 兼容。您只需在配置文件中更换 Base URL/网络端点，无需改动应用程序逻辑、提示词和参数设置。',
    'faq.q4': '如果模型或 API 服务发生故障会怎样？',
    'faq.a4': 'Puzzle 专为高并发生产环境构建。如果谷歌或 Vertex AI 遇到频率限制或短暂故障，我们的底层架构会自动通过指数退避算法重试请求最多 10 次。我们提供高达 99.99% 的在线率合同保证。',
    'faq.q5': '吞吐量 (RPM) 有上限吗？',
    'faq.a5': '默认情况下，通过验证的账户支持高达 30,000 RPM（每分钟请求数）和每日 300 万次请求。对于定制的企业级专属算力池，这一限制可扩展至 100,000+ RPM。',
    'faq.q6': 'Omni 和 Veo 的生成质量与直接使用谷歌相比如何？',
    'faq.a6': '结果完全一致。Puzzle 不会对输出内容进行任何可能降低质量的压缩、篡改或过滤。您将获得与直接调用 Google Cloud 推理完全相同的原始数据、分辨率和保真度。',
    'faq.q7': '我的提示词和生成的敏感数据会被用于模型训练吗？',
    'faq.a7': '不会。Puzzle 严格执行“零数据保留”政策，绝不将其用于模型训练。您的提示词、输入以及生成的图像或视频绝不会被永久存储，也绝不会用于谷歌或我们自己的任何模型训练。',
    'faq.q8': '支持哪些支付方式？',
    'faq.a8': '我们支持加密货币支付（首选 USDT/USDC/BTC）以及针对团队和企业账户的银行电汇转账。',
    'faq.q9': '生成的输出文件存储在何处？',
    'faq.a9': '由 Omni 和 Veo 生成的图像及视频文件托管在我们的高速安全 S3 存储中。您将获得带有可配置 TTL（生存时间）的安全预签名 URL 链接，以便安全提取。',
    'faq.q10': '你们提供服务水平协议 (SLA) 吗？',
    'faq.a10': '提供。对于使用专属网络通道的企业客户，我们提供有合同约束力的 99.99% 可用性 SLA，并配备专属的 24/7 客户支持服务。',

    // Footer
    'footer.site': '网站',
    'footer.docs': '文档',
    'footer.socials': '社交媒体',
    'footer.desc': '以极低的成本运行谷歌 AI 模型。',
    'footer.rights': '保留所有权利。',
    'footer.apiReference': 'API 参考手册',
  },
};

interface LanguageContextProps {
  language: Lang;
  setLanguage: (lang: Lang) => void;
  t: (key: keyof typeof TRANSLATIONS['en']) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Lang>('en');

  useEffect(() => {
    // Auto-detect browser/system language
    const saved = localStorage.getItem('preferred_lang') as Lang | null;
    if (saved && (saved === 'en' || saved === 'zh')) {
      setLanguageState(saved);
    } else {
      const browserLang = navigator.language.toLowerCase();
      if (browserLang.startsWith('zh') || browserLang.startsWith('cn')) {
        setLanguageState('zh');
      } else {
        setLanguageState('en');
      }
    }
  }, []);

  const setLanguage = (lang: Lang) => {
    setLanguageState(lang);
    localStorage.setItem('preferred_lang', lang);
  };

  const t = (key: keyof typeof TRANSLATIONS['en']): string => {
    const dict = TRANSLATIONS[language] || TRANSLATIONS['en'];
    return dict[key] || TRANSLATIONS['en'][key] || String(key);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
}
