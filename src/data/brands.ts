/**
 * 品牌资料（来源：机场资料库_34家_全部已核实_2026-12-09.md）
 * 资料状态说明：资料库标注“已核实（依据站长核实数据）”，指品牌方/站长提供的数据经站长核对；
 * 本站编辑未独立访问各品牌官网复核，因此页面统一标注为“品牌方提供”，测试类资料标注“站长提供”或“品牌方提供”。
 * 本站作者暂无可引用的本人测试资料（AUTHOR_KEVIN.md 01.5），任何字段都不得标注为“实际测试”。
 */

import COPY from './brand-copy.json';

export type DataStatus = '品牌方提供' | '站长提供' | '编辑核对' | '实际测试' | '历史资料' | '待核实' | '暂无资料';

export interface Plan {
  name: string;
  gb: number;
  m?: number; // 月付
  q?: number; // 季付
  h?: number; // 半年付
  y?: number; // 年付
  y2?: number; // 两年付
  y3?: number; // 三年付
  note?: string;
}

export interface Pack {
  name: string;
  kind: '年付小包' | '不限时流量包' | '独享/定制';
  detail: string;
  price: string;
}

export interface Region {
  name: string;
  count: number;
}

export interface RegionLatency {
  region: string;
  nodes: number;
  ok: number;
  timeout: number;
  avg: number | null;
  min: number | null;
  max: number | null;
}

export interface LatencyImage {
  image: string;
  width: number;
  height: number;
  date: string; // 具体日期或日期范围
  window: string; // 北京时间时段
  period: string; // 时段属性（原图标注）
  provider: DataStatus;
  sourceNote: string;
  sampleNote?: string;
  nodes: number;
  ok: number;
  timeout: number;
  timeoutNodes: string[];
  avg: number;
  min: number;
  max: number;
  regions: RegionLatency[];
  aux?: { auto: number; failover: number; direct: number };
  observations: string[];
}

export interface TestRecord {
  kind: '带宽测速' | '流媒体/AI 检测' | '连通性检测';
  provider: DataStatus;
  datetime: string;
  tool: string;
  lines: string[];
  image?: { src: string; width: number; height: number; alt: string; caption: string };
}

export interface Brand {
  slug: string;
  name: string;
  en: string;
  aliases?: string[];
  order: number; // 站长提供的编辑推荐顺序（非测试排名）
  selfOwned?: boolean;
  founded: string;
  positioning: string; // 品牌方定位（品牌宣称）
  lineType: string;
  protocols: string;
  multiplier: string;
  regions: Region[];
  nodeTotal: number;
  nodeSource: string;
  nodeNote?: string;
  plans: Plan[];
  longTerm?: string;
  packs: Pack[];
  trafficRules: string[];
  devices: string;
  systems: string;
  usage: string;
  clash: string;
  subscription: string;
  ipClaim?: string;
  streaming: string;
  ai: string;
  coupon: { code: string; discount: string; applies: string; excludes?: string; limit?: string };
  support: string;
  supportHours: string;
  refund: string;
  trial: string;
  payment: string;
  aff: string;
  officialSite?: string;
  latency?: LatencyImage;
  tests: TestRecord[];
  editorial: string[]; // 编辑分析（原创）
  fits: string[];
  notFits: string[];
  limitations: string[];
  conflicts?: string[]; // 资料内部矛盾
  verifiedAt: string;
  /** 原创推荐理由（80–150 字，基于本品牌资料） */
  pitch?: string;
  /** 品牌专属常见问题（只依据资料库内容） */
  faq?: { q: string; a: string }[];
  /** 年度资料记录（只记录真实发生的变化；首次收录由 FIRST_LISTED 自动生成） */
  history?: { date: string; note: string }[];
}

const V = '2026-12-09';

export const BRANDS: Brand[] = [
  {
    slug: 'lingdongyun', name: '灵动云', en: 'LingDongYun / LingDong Cloud', order: 1,
    founded: '2026 年 7 月',
    positioning: '主打 IEPL / IPLC 专线，全节点 1x 倍率、不限设备，月付 ¥20 起',
    lineType: '周期套餐 IEPL 专线 + BGP 智能调度；年付小包「穿云」为 IPLC 专线',
    protocols: 'Shadowsocks', multiplier: '全节点 1x',
    regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 10 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }],
    nodeTotal: 60, nodeSource: '品牌资料；与 2026-11-29 延迟截图统计一致',
    plans: [
      { name: '拂风', gb: 100, m: 20, q: 57, h: 108, y: 204, y2: 384, y3: 540 },
      { name: '驭浪', gb: 300, m: 50, q: 142.5, h: 270, y: 510, y2: 960, y3: 1350 },
      { name: '破晓', gb: 700, m: 100, q: 285, h: 540, y: 1020, y2: 1920, y3: 2700 },
      { name: '凌霄', gb: 1500, m: 180, q: 513, h: 972, y: 1836, y2: 3456, y3: 4860 },
    ],
    longTerm: '季付 95 折、半年付 9 折、年付 85 折、两年付 8 折、三年付 75 折',
    packs: [
      { name: '穿云', kind: '年付小包', detail: '70 GB/月，IPLC 专线，购买日起每 30 天刷新', price: '¥99/年' },
      { name: '闲云', kind: '不限时流量包', detail: '150 GB，流量不过期', price: '¥199' },
      { name: '惊云', kind: '不限时流量包', detail: '400 GB，流量不过期', price: '¥499' },
      { name: '飞云', kind: '不限时流量包', detail: '800 GB，流量不过期', price: '¥899' },
      { name: '至尊私人定制', kind: '独享/定制', detail: '500 GB/月，独立带宽、专属公网 IP，约 2–3 个工作日交付', price: '¥680/月' },
    ],
    trafficRules: ['周期套餐流量每月重置，未用完不结转', '月内流量用完可购买同档重置包，价格等于该套餐月付价', '穿云每 30 天刷新 70 GB', '所有套餐不限速（品牌说明）'],
    devices: '不限同时在线设备数',
    systems: 'Windows、macOS、Android（官方客户端）；iOS 通过 Nextin 客户端（获取方式联系客服）',
    usage: '官方客户端，账号登录即可连接',
    clash: '支持（Clash、Shadowrocket 等兼容客户端）',
    subscription: '订阅链接不在用户中心直接显示，所有套餐都可联系客服获取',
    streaming: 'Netflix、Disney+、HBO、YouTube、TikTok、Abema、Spotify（品牌说明）',
    ai: 'ChatGPT、Claude、Midjourney（品牌说明）',
    coupon: { code: 'ld888', discount: '8 折', applies: '拂风、驭浪、破晓、凌霄四档周期套餐（含长周期）', excludes: '穿云、不限时流量包、至尊私人定制' },
    support: 'Crisp 在线客服、工单、Telegram 公告频道', supportHours: '工单 24 小时内回复',
    refund: '可申请退款与升级补差价，具体条件以平台指引为准', trial: '无免费试用',
    payment: '支付宝、USDT；微信支付需联系客服咨询',
    aff: 'https://varnexa.lingdongaff.com/#/?code=kvkETGFJ',
    latency: {
      image: '/images/speedtest/lingdongyun-latency.webp', width: 1874, height: 2000,
      date: '2026-11-29', window: '20:00–21:00', period: '晚间网络高峰期（原图标注）',
      provider: '站长提供', sourceNote: '灵动云官方客户端截图整理；测试地点仅注明“中国”，未注明省市与运营商',
      nodes: 60, ok: 60, timeout: 0, timeoutNodes: [], avg: 41.8, min: 10, max: 103,
      regions: [
        { region: '新加坡', nodes: 10, ok: 10, timeout: 0, avg: 11.7, min: 10, max: 18 },
        { region: '香港', nodes: 20, ok: 20, timeout: 0, avg: 27.1, min: 26, max: 29 },
        { region: '台湾', nodes: 10, ok: 10, timeout: 0, avg: 36.6, min: 34, max: 39 },
        { region: '日本', nodes: 10, ok: 10, timeout: 0, avg: 48.8, min: 46, max: 52 },
        { region: '美国', nodes: 10, ok: 10, timeout: 0, avg: 99.5, min: 96, max: 103 },
      ],
      observations: [
        '统计口径：已去除重复截图、自动选择、故障转移和 DIRECT，只统计有读数的实际节点。',
        '香港 20 个节点读数集中在 26–29 ms；新加坡 9 个节点在 10–12 ms，新加坡10 为 18 ms。',
        '这是客户端显示的延迟，不含带宽；同一资料库中 2026-10-28 晚高峰的带宽记录只有约 7–13 Mbps 下载（见下方测速记录），两类数据不能互相替代。',
      ],
    },
    tests: [
      { kind: '带宽测速', provider: '站长提供', datetime: '日期未注明，01:08–01:15', tool: 'Cloudflare Speed Test（原图标注；IPv4，节点 IP 与 ASN 已隐去）', lines: [
        '新加坡（Singapore）：下载 104 Mbps｜上传 50.9 Mbps｜延迟 23.2 ms｜抖动 3.84 ms｜丢包 0%',
        '香港（Hong Kong）：下载 94.7 Mbps｜上传 50.4 Mbps｜延迟 54.8 ms｜抖动 6.58 ms｜丢包未测出',
        '日本（Tokyo）：下载 81.4 Mbps｜上传 43.4 Mbps｜延迟 96 ms｜抖动 11.8 ms｜丢包 0%',
        '美国（Salt Lake City）：下载 57.5 Mbps｜上传 47.5 Mbps｜延迟 203 ms｜抖动 8.94 ms｜丢包 0%',
        '下载、上传为 Cloudflare 给出的第 90 百分位数值；原图中的流媒体、游戏、视频通话星级是测速工具的场景评估，不是本站评分',
        '原图未注明日期、测试地区和运营商；这里的延迟是到测速服务器的往返时间，和客户端里的节点延迟不是同一个数（例如美国在客户端截图里约 100 ms，这里是 203 ms）',
      ], image: { src: '/images/speedtest/lingdongyun-cf-speedtest.webp', width: 1851, height: 2000, alt: '灵动云新加坡、日本、美国、香港四个节点的 Cloudflare Speed Test 汇总图，含下载、上传、延迟、抖动与丢包', caption: '灵动云四节点 Cloudflare Speed Test 汇总图。资料状态：站长提供。原图标题中的“实测”为原图措辞，本站未独立复核。' } },
      { kind: '带宽测速', provider: '站长提供', datetime: '2026-11-10 10:54', tool: 'IPCheck.ing（Cloudflare 测速，测速服务器 NRT 东京）', lines: ['节点：日本5（出口 日本千叶县，AS45691）', '下载 191.43 Mbps｜上传 2.17 Mbps｜延迟 107.85 ms｜抖动 121.6 ms', '满载延迟：下载 108.7 ms｜上传 106.4 ms', 'IPCheck 质量评估：在线视频良好｜在线游戏较差｜视频会议差', '两次 YouTube 720p 播放记录：连接速度 49,278 Kbps / 7,416 Kbps'] },
      { kind: '带宽测速', provider: '站长提供', datetime: '2026-10-28 21:26–21:45', tool: '未注明（测试网络：中国联通）', lines: ['香港：下载 10.8 Mbps / 上传 16 Mbps，延迟 84 ms，抖动 6 ms', '新加坡：下载 13.2 Mbps / 上传 18.7 Mbps，延迟 64 ms，抖动 18 ms', '美国：下载 7.07 Mbps / 上传 9.06 Mbps，延迟 101 ms，抖动 23 ms', '资料库记录的结论：适合网页、AI 与 720p 视频，不适合 1080p 以上或大文件下载'] },
      { kind: '连通性检测', provider: '品牌方提供', datetime: '2026-11-30 10:40', tool: '未注明（新加坡出口）', lines: ['17/17 项服务可连通（Google、YouTube、GitHub、ChatGPT、Claude、Gemini 等）', '只代表当次能否连通，不等于能使用付费功能'] },
    ],
    editorial: [
      '灵动云在编辑推荐顺序中排第一，这是站长提供的商业推荐顺序，不代表测试排名；下面的内容是资料整理，站内灵动云链接与其他品牌一样含推广参数。',
      '从资料看，灵动云的套餐结构比较完整：四档周期套餐覆盖每月 100–1500 GB，长周期最高到三年付；另有 IPLC 线路的穿云年付小包和三档不限时流量包。协议只登记了 Shadowsocks 一种，需要 VLESS、Hysteria2 等协议的读者应先确认。',
      '同一资料库里的两类测试数据指向不同方向：2026-11-29 晚高峰延迟截图显示 60 个节点全部有读数；而 2026-10-28 晚高峰的带宽记录只有 7–13 Mbps 下载，资料库自身给出的结论是“不适合 1080p 以上或大文件下载”。两份资料时间不同、环境不同，本站把两者并列呈现，不取其一。',
    ],
    fits: ['想用官方客户端、账号登录即用的新手', '每月用量在 100–300 GB、希望月付先试的读者', '需要长周期（两年、三年）折扣的读者'],
    notFits: ['只用 VLESS / Trojan / Hysteria2 协议的读者（资料只登记 Shadowsocks）', '需要免费试用的读者', '依赖微信支付的读者（需先联系客服）', '主要需求是 1080p 以上视频或大文件下载的读者（参考 2026-10-28 带宽记录）'],
    limitations: ['订阅链接需联系客服获取', 'iOS 需通过 Nextin 客户端', '测试资料均为站长或品牌方提供，本站未复核'],
    verifiedAt: '2026-12-10',
    history: [{ date: '2026-12-10', note: '新增站长提供的四节点 Cloudflare Speed Test 汇总图（原图未注明日期）；延迟截图遮去了图中的其他网站域名，数据未改动。' }],
  },
  {
    slug: 'twilight', name: '暮光加速', en: 'Twilight', aliases: ['暮光网络'], order: 2,
    founded: '2026 年 6 月',
    positioning: '大流量档位机场，至尊版每月 1500 GB，全节点 1x、不限速',
    lineType: 'BGP 智能路由 + IPLC 专线出口', protocols: 'VLESS', multiplier: '全节点 1x',
    regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 10 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }],
    nodeTotal: 60, nodeSource: '延迟截图统计（2026-11-30 至 12-02 之间）',
    plans: [
      { name: '基础版', gb: 120, m: 20, q: 57, h: 108, y: 204 },
      { name: '标准版', gb: 300, m: 40, q: 114, h: 216, y: 408 },
      { name: '旗舰版', gb: 700, m: 100, q: 285, h: 540, y: 1020 },
      { name: '至尊版', gb: 1500, m: 180, q: 513, h: 972, y: 1836 },
    ],
    packs: [
      { name: '年付轻量版', kind: '年付小包', detail: '70 GB/月，每 30 天刷新', price: '¥109/年' },
      { name: '轻量包', kind: '不限时流量包', detail: '150 GB，流量不过期', price: '¥219' },
      { name: '标准包', kind: '不限时流量包', detail: '400 GB，流量不过期', price: '¥529' },
      { name: '大容量包', kind: '不限时流量包', detail: '800 GB，流量不过期', price: '¥959' },
      { name: '独享私人定制节点', kind: '独享/定制', detail: '500 GB/月，独立带宽、独立公网 IP，需工单咨询', price: '¥680/月' },
    ],
    trafficRules: ['周期套餐流量每月重置，未用完不结转', '年付轻量版每 30 天刷新 70 GB', '所有套餐不限速（品牌说明）'],
    devices: '不限同时在线设备数', systems: 'Windows、macOS、iOS、Android', usage: '官方客户端，账号登录即可连接',
    clash: '支持', subscription: '购买套餐后联系客服开通第三方客户端使用',
    streaming: 'Netflix、Hulu、HBO、Disney+、DAZN（品牌说明）', ai: 'ChatGPT、Claude（品牌说明）',
    coupon: { code: 'mm88', discount: '8 折', applies: '周期套餐', excludes: '年付轻量版' },
    support: '工单', supportHours: '24 小时', refund: '提供退款，具体条件请先询问客服', trial: '无免费试用',
    payment: '支付宝；微信、USDT 需联系客服', aff: 'https://varnexa.twilightaff.com/#/?code=8zm4oNsw',
    latency: {
      image: '/images/speedtest/twilight-latency.webp', width: 1327, height: 2000,
      date: '2026-11-30 至 2026-12-02 之间（原图未注明具体日期）', window: '01:00–02:00', period: '凌晨网络低峰期（原图标注）',
      provider: '站长提供', sourceNote: '原套餐测试图整理；测试地点仅注明“中国”',
      nodes: 60, ok: 60, timeout: 0, timeoutNodes: [], avg: 71.8, min: 42, max: 110,
      regions: [
        { region: '日本', nodes: 10, ok: 10, timeout: 0, avg: 44.5, min: 42, max: 50 },
        { region: '台湾', nodes: 10, ok: 10, timeout: 0, avg: 61.2, min: 59, max: 63 },
        { region: '香港', nodes: 20, ok: 20, timeout: 0, avg: 70.8, min: 68, max: 87 },
        { region: '新加坡', nodes: 10, ok: 10, timeout: 0, avg: 80.4, min: 77, max: 85 },
        { region: '美国', nodes: 10, ok: 10, timeout: 0, avg: 103.1, min: 97, max: 110 },
      ],
      aux: { auto: 79, failover: 79, direct: 6 },
      observations: [
        '测试时段为凌晨低峰期，不能代表晚高峰表现。',
        '自动选择与故障转移读数为 79 ms，高于日本、台湾节点的读数；辅助策略不计入节点统计。',
      ],
    },
    tests: [],
    editorial: [
      '暮光加速的四档周期套餐与长周期折扣（季付 95 折、半年 9 折、年付 85 折的比例可由价格反推）结构清晰，入门档 ¥20 含 120 GB，流量配额在同价位里偏高。',
      '可用的测试资料只有一张凌晨 01:00–02:00 的延迟截图。凌晨是一天中网络负载较低的时段，这张图能说明“当时 60 个节点都有响应”，但不能回答晚高峰表现如何；资料库中也没有暮光加速的带宽测速记录。',
      '付款方式默认只有支付宝，微信与 USDT 需要联系客服；客服只登记了工单一种渠道。对习惯即时沟通的读者，这一点值得在购买前确认。',
    ],
    fits: ['每月流量需求在 120–300 GB、希望控制月度预算的读者', '主要在深夜或凌晨使用的读者（仅有凌晨时段资料可参考）'],
    notFits: ['需要晚高峰测试资料作为依据的读者（暂无）', '需要即时在线客服的读者（只登记工单）', '需要免费试用的读者'],
    limitations: ['没有带宽测速资料', '优惠码不适用于年付轻量版', '退款条件需先询问客服'],
    verifiedAt: V,
  },
  {
    slug: 'breezenet', name: '微风网络', en: 'Breezenet', order: 3,
    founded: '2023 年',
    positioning: '低单价入门机场，每 GB 成本低，不限设备、所有设备共享流量',
    lineType: '全 IPLC 专线', protocols: 'VLESS', multiplier: '1x',
    regions: [{ name: '香港', count: 14 }, { name: '日本', count: 14 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }, { name: '台湾', count: 5 }],
    nodeTotal: 53, nodeSource: '品牌资料（日本 14 个含直连节点）', nodeNote: '品牌方测速样本为 50 个，其中香港 15 个，与登记的香港 14 个不一致',
    plans: [
      { name: '乘风（Riding）', gb: 200, m: 25, q: 67, h: 127, y: 240 },
      { name: '破风（Breaking）', gb: 500, m: 55, q: 148, h: 280, y: 528 },
      { name: '御风（Mastery）', gb: 1200, m: 125, q: 337, h: 637, y: 998 },
    ],
    packs: [
      { name: '清风（Breeze）', kind: '年付小包', detail: '60 GB/月，购买日起每月自动重置', price: '¥99/年' },
      { name: '微风·不限时', kind: '不限时流量包', detail: '100 GB', price: '¥100' },
      { name: '信风·不限时', kind: '不限时流量包', detail: '270 GB', price: '¥200' },
      { name: '长风·不限时', kind: '不限时流量包', detail: '570 GB', price: '¥370' },
    ],
    trafficRules: ['周期套餐从购买日起按月重置，未用完不结转', '不限时流量永不过期，用完为止', '所有套餐不限速（品牌说明）'],
    devices: '不限同时在线设备数，所有设备共用同一份流量',
    systems: 'Windows 10+、macOS 10.15+、Android 5.0+、iOS 15+（iOS 通过 Nextin 登录）',
    usage: '官方客户端，账号登录即可连接', clash: '支持', subscription: '购买套餐后联系客服开通第三方客户端使用',
    ipClaim: '全节点使用住宅 IP（品牌宣称，待核实）',
    streaming: 'Netflix、Disney+、HBO Max、TikTok（品牌说明）', ai: 'ChatGPT、Claude、Gemini（品牌说明）',
    coupon: { code: 'weifeng90', discount: '9 折', applies: '乘风、破风、御风', excludes: '清风及三档不限时流量包' },
    support: '用户中心工单（在线客服是否开放以官网为准）', supportHours: '7×24 小时，夜间由 AI 客服值守',
    refund: '不支持退款', trial: '无免费试用', payment: '支付宝、微信、USDT',
    aff: 'https://edp01.breezenetaff.com/#/?code=x2GbcDWz',
    tests: [
      { kind: '带宽测速', provider: '品牌方提供', datetime: '2026-07-19 18:38', tool: 'MiaoKo 测速机器人（32 线程），珠海联通 9 Gbps 测试线路', lines: ['香港 15 个：速度中位数约 4,309 Mbps，TLS 延迟中位数 108 ms', '台湾 5 个：约 734 Mbps，176 ms', '日本 10 个：约 1,257 Mbps，137 ms', '新加坡 10 个：约 2,299 Mbps，87 ms', '美国 10 个：约 106 Mbps，246 ms', '异常：台湾 02 速度为 0，日本 05 仅 8 KB/s'] },
      { kind: '流媒体/AI 检测', provider: '品牌方提供', datetime: '2026-07-19 18:29', tool: 'MiaoKo（50 个节点）', lines: ['YouTube 50/50、Netflix 50/50、Disney+ 50/50 解锁'] },
    ],
    editorial: [
      '微风网络的特点在价格结构上很明显：入门档 ¥25 含 200 GB，御风年付 ¥998 含每月 1200 GB，按年付折算约 ¥83/月。资料库中它也是成立时间较早的品牌之一（2023 年）。',
      '需要特别注意的一条是“不支持退款”。在资料库第 1–16 号品牌中，这是唯一明确写不退款的品牌，因此更适合先买月付或小额不限时包确认体验，而不是直接年付。',
      '品牌方测速使用的是 9 Gbps 测试线路，香港节点约 4,309 Mbps 的读数反映的是节点带宽上限，不是家庭宽带能达到的速度；测速时间为 2026-07-19，距今已超过 30 天复核周期，属于历史资料。',
    ],
    fits: ['每月用量较大、看重每 GB 单价的读者', '家庭多设备共用一份流量的读者'],
    notFits: ['需要退款保障的读者（不支持退款）', '需要免费试用的读者'],
    limitations: ['不支持退款', '测速资料为 2026-07 的品牌方资料，已超过 30 天复核周期', '住宅 IP 为品牌宣称，本站未检测'],
    conflicts: ['节点地区登记为香港 14 个，品牌方测速样本中香港为 15 个；总数登记 53 个、测速样本 50 个。', '御风年付 ¥998 约为月付 12 个月总价（¥1,500）的 66.5%，而乘风、破风年付均为 80%，折扣比例不一致，疑似录入差异，待品牌方确认。'],
    verifiedAt: V,
  },
  {
    slug: 'flycat', name: '飞猫云', en: 'FlyCat Cloud', order: 4,
    founded: '2023 年',
    positioning: '多地区覆盖的 IPLC 专线机场，入门 ¥25/月含 150 GB，另有 ¥84 学生年付版',
    lineType: '全 IPLC 专线', protocols: 'Shadowsocks、VLESS', multiplier: '全节点 1x，品牌称高峰不降速',
    regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 10 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }, { name: '韩国', count: 3 }],
    nodeTotal: 63, nodeSource: '品牌资料',
    nodeNote: '品牌资料另列马来西亚、越南、菲律宾、泰国、印度、英国、法国、德国、阿根廷等地区，但未给出这些地区的节点数',
    plans: [
      { name: '星耀版', gb: 150, m: 25, q: 67, h: 127, y: 240 },
      { name: '星环版', gb: 300, m: 45, q: 121, h: 229, y: 432 },
      { name: '银河版', gb: 600, m: 85, q: 229, h: 433, y: 816 },
      { name: '宇宙版', gb: 1000, m: 150, q: 400, h: 750, y: 1360 },
    ],
    longTerm: '年付 8 折、两年付 7 折、三年付 6 折（两年、三年具体价格资料未列出）',
    packs: [
      { name: '学生版', kind: '年付小包', detail: '50 GB/月，每月自动刷新', price: '¥84/年' },
      { name: '不限时套餐', kind: '不限时流量包', detail: '1000 GB，用完可付费重置（¥612）', price: '¥680' },
      { name: '定制套餐', kind: '独享/定制', detail: '500 GB/月，独享原生 IP、可选地区、独立带宽，以客服报价为准', price: '¥550/月' },
    ],
    trafficRules: ['季付及以上从购买日起每 30 天刷新，未用完不结转', '品牌称高峰不降速，单节点最高 2.5 Gbps'],
    devices: '不限同时在线设备数', systems: 'Windows、macOS、Android、iOS', usage: '官方客户端，账号登录即可连接',
    clash: '支持', subscription: '购买套餐后联系客服开通第三方客户端使用',
    ipClaim: '使用原生 IP（品牌宣称，待核实）',
    streaming: 'Netflix、Disney+、TikTok（品牌说明）', ai: 'ChatGPT、Claude（品牌说明）',
    coupon: { code: 'flycat888', discount: '8 折', applies: '季付及以上周期套餐', excludes: '月付', limit: '新用户专享' },
    support: '用户中心工单、在线客服', supportHours: '暂无资料', refund: '需联系客服，根据订单条款处理', trial: '无免费试用',
    payment: '支付宝、微信、USDT', aff: 'https://flycat1.flycatvipaff.cc/#/?code=QUPeSWw3',
    latency: {
      image: '/images/speedtest/flycat-latency.webp', width: 1398, height: 2000,
      date: '2026-11-30 至 2026-12-02 之间（原图未注明具体日期）', window: '11:00–12:00', period: '午间网络活跃期（原图标注）',
      provider: '站长提供', sourceNote: '原套餐节点测试整理（VLESS）；测试地点仅注明“中国”',
      sampleNote: '样本为测试套餐列表中的 19 个节点，不是飞猫云登记的全部 63 个节点',
      nodes: 19, ok: 18, timeout: 1, timeoutNodes: ['日本高级-IEPL03'], avg: 73.1, min: 43, max: 102,
      regions: [
        { region: '日本', nodes: 5, ok: 4, timeout: 1, avg: 44.0, min: 43, max: 46 },
        { region: '台湾', nodes: 3, ok: 3, timeout: 0, avg: 57.3, min: 57, max: 58 },
        { region: '香港', nodes: 1, ok: 1, timeout: 0, avg: 70.0, min: 70, max: 70 },
        { region: '新加坡', nodes: 5, ok: 5, timeout: 0, avg: 79.6, min: 77, max: 81 },
        { region: '美国', nodes: 5, ok: 5, timeout: 0, avg: 99.8, min: 98, max: 102 },
      ],
      observations: [
        '香港在样本里只有 1 个节点，不能代表登记的 20 个香港节点。',
        '节点名称带“IEPL”字样，而品牌登记的线路类型是“全 IPLC 专线”；节点名称不代表经过核验的线路类型。',
      ],
    },
    tests: [],
    editorial: [
      '飞猫云在建档品牌中登记的地区最多，除常见五地区外还有韩国 3 个节点，并列出东南亚、欧洲、南美多个地区，但这些地区没有节点数量，且常见六地区之和已经等于登记总数 63 个——这一处资料前后对不上，本站标为待核实。',
      '¥84/年的学生版是低预算读者常会注意的方案：每月 50 GB，适合轻度浏览。需要留意优惠码 flycat888 不适用于月付，并且限新用户。',
      '现有延迟截图只覆盖 19 个节点，且线路名称（IEPL）与品牌登记（IPLC）不一致，因此这张图更适合作为“当时这些节点能否响应”的参考，而不是线路质量的证据。',
    ],
    fits: ['预算有限、用量小的学生或轻度用户（学生版）', '需要韩国等五地区以外节点的读者（需先确认实际可用地区）'],
    notFits: ['想用优惠码买月付的读者（不适用）', '需要线路类型有一致资料的读者'],
    limitations: ['地区资料存在矛盾', '截图样本仅 19 个节点', '两年付、三年付具体价格未列出'],
    conflicts: ['各地区节点数之和（20+10+10+10+10+3）已等于总数 63，但地区列表另含马来西亚、越南等 9 个地区。', '截图节点名称含“IEPL”，品牌登记线路为“全 IPLC 专线”。'],
    verifiedAt: V,
  },
  {
    slug: 'dalaoyun', name: '大佬云', en: 'DalaoYun', order: 5,
    founded: '2026 年',
    positioning: '2026 年新上线的低价专线机场，最低月付 ¥19.99，全节点 1x、不限设备',
    lineType: 'IEPL 专线', protocols: 'VLESS', multiplier: '周期套餐全节点 1x',
    regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 10 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }],
    nodeTotal: 60, nodeSource: '品牌资料；与品牌方 60 节点测速样本一致',
    plans: [
      { name: '初云·福利版', gb: 120, m: 19.99, note: '仅月付' },
      { name: '初云·进阶版', gb: 150, m: 25, note: '仅月付' },
      { name: '凌云·基础版', gb: 300, m: 43, q: 123, y: 408 },
      { name: '御云·高级版', gb: 600, m: 73, q: 210, y: 696 },
    ],
    longTerm: '没有半年付',
    packs: [
      { name: '年付活动包', kind: '年付小包', detail: '60 GB/月', price: '¥96/年' },
      { name: '闲云·随心包', kind: '不限时流量包', detail: '78 GB', price: '¥99' },
      { name: '悠云·长享包', kind: '不限时流量包', detail: '160 GB', price: '¥199' },
    ],
    trafficRules: ['周期套餐流量每月重置，未用完不结转', '品牌称晚高峰不限速，单节点最高 2.5 Gbps'],
    devices: '不限同时在线设备数', systems: 'Windows、macOS、Android（官方客户端），iOS（通过 Nextin）',
    usage: '官方客户端，账号登录即可连接', clash: '支持', subscription: '购买套餐后联系客服开通第三方客户端使用',
    ipClaim: '使用原生 IP（品牌宣称，待核实）',
    streaming: 'Netflix、Disney+、TikTok（品牌说明）', ai: 'ChatGPT、Claude（品牌说明）',
    coupon: { code: 'dly888', discount: '7 折', applies: '所有套餐', limit: '一次性使用' },
    support: '用户中心工单、Crisp 在线客服', supportHours: '真人即时客服（品牌说明）', refund: '需联系客服申请退款',
    trial: '官方不提供试用', payment: '仅支持支付宝', aff: 'https://a01vipaff.dalaoyunaff.com/#/?code=9xplPtHj',
    tests: [
      { kind: '带宽测速', provider: '品牌方提供', datetime: '2026-09-23 15:13', tool: 'MiaoKo 测速机器人（32 线程），珠海联通 9 Gbps 测试线路', lines: ['香港 20 个：速度中位数约 179 Mbps，TLS 延迟中位数 28 ms', '台湾 10 个：约 190 Mbps，66 ms', '日本 10 个：约 103 Mbps，76 ms', '新加坡 10 个：约 181 Mbps，69 ms', '美国 10 个：约 178 Mbps，181 ms', '异常：日本 05、06、09 三个节点没有读数，速度为 0'] },
    ],
    editorial: [
      '大佬云的入门价 ¥19.99/月（120 GB）是资料库第 1–16 号品牌中最低的周期月付价之一，优惠码 dly888 写明 7 折、适用所有套餐，但限一次性使用，续费时应按原价计算预算。',
      '品牌方 2026-09-23 的测速显示各地区速度中位数在约 103–190 Mbps，与其他几家用同一测试线路测得的数千 Mbps 读数差距较大；日本有 3 个节点没有读数。这份资料能说明当时的情况，不能推断现在。',
      '付款方式只有支付宝、没有半年付、官方不提供试用，这三点会直接影响首次购买的方式。',
    ],
    fits: ['想以最低月付价格先试一个月的读者', '只用支付宝付款的读者'],
    notFits: ['需要微信或 USDT 付款的读者', '计划长期按优惠价续费的读者（优惠码一次性）'],
    limitations: ['仅支持支付宝', '无半年付、无试用', '测速资料为品牌方 2026-09 资料'],
    verifiedAt: V,
  },
  {
    slug: 'flyv', name: '飞V', en: 'FlyV', aliases: ['FLYV'], order: 6,
    founded: '2026 年',
    positioning: '主打专线线路和官方客户端，登录即用；完整流量分级与同档流量重置机制',
    lineType: '香港、台湾 IEPL；日本、新加坡 IPLC / IEPL；美国 BGP 直连优化', protocols: 'Shadowsocks', multiplier: '常规会员套餐全节点 1x',
    regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 10 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }],
    nodeTotal: 60, nodeSource: '品牌资料；与延迟截图统计一致',
    plans: [
      { name: '入门方案', gb: 150, m: 25, q: 71.25, h: 135, y: 255 },
      { name: '进阶方案', gb: 380, m: 50, q: 142.5, h: 270, y: 510 },
      { name: '高端方案', gb: 800, m: 110, q: 313.5, h: 594, y: 1122 },
      { name: '商业方案', gb: 1800, m: 190, q: 541.5, h: 1026, y: 1938 },
    ],
    longTerm: '季付约 95%、半年付约 90%、年付约 85%；另有两年付、三年付（具体价格资料未列出）',
    packs: [
      { name: '年付标准轻量版', kind: '年付小包', detail: '65 GB/月', price: '¥99/年' },
      { name: '单次轻量版·小流量包', kind: '不限时流量包', detail: '130 GB', price: '¥189' },
      { name: '单次轻量版·标准流量包', kind: '不限时流量包', detail: '380 GB', price: '¥479' },
      { name: '单次轻量版·精英流量包', kind: '不限时流量包', detail: '600 GB', price: '¥799' },
      { name: '原生 IP·独享黄金专线', kind: '独享/定制', detail: '500 GB/月，品牌称适合 TikTok、跨境电商', price: '¥680/月' },
    ],
    trafficRules: ['周期套餐流量每月重置，未用完不结转', '月内流量用完可购买同档重置包，价格等于该套餐月付价'],
    devices: '常规周期套餐不限同时在线设备数，所有设备共享流量；电视盒子、软路由需先咨询客服',
    systems: 'Windows、macOS、Android、iOS', usage: '官方客户端，账号登录，分流规则已内置',
    clash: '支持', subscription: '订阅链接不在用户中心直接显示，需联系客服获取',
    ipClaim: '使用原生 IP（品牌宣称，待核实）',
    streaming: 'Netflix、Disney+、YouTube Premium、Prime Video、Abema、TVer（品牌说明）', ai: 'ChatGPT、Claude、Midjourney、GitHub Copilot 等（品牌说明）',
    coupon: { code: 'fly20', discount: '8 折', applies: '入门、进阶、高端、商业四档周期套餐（含长周期）', excludes: '年付标准轻量版、不限时流量包、独享黄金专线', limit: '新用户首单专享，每个账号限用一次' },
    support: '官网用户中心工单', supportHours: '工作时间内处理', refund: '联系客服确认订单退款条件', trial: '需联系客服',
    payment: '支付宝、微信、USDT（以结算页为准）', aff: 'https://varnexa.flyvaff.com/#/?code=l8EXSlJz', officialSite: 'https://flyv.site',
    latency: {
      image: '/images/speedtest/flyv-latency.webp', width: 1326, height: 2000,
      date: '2026-11-30 至 2026-12-02 之间（原图未注明具体日期）', window: '17:00–18:00', period: '傍晚网络预高峰期（原图标注）',
      provider: '站长提供', sourceNote: '原套餐测试截图整理（图中品牌名写作 FLYV）；测试地点仅注明“中国”',
      nodes: 60, ok: 59, timeout: 1, timeoutNodes: ['美国04'], avg: 39.6, min: 9, max: 104,
      regions: [
        { region: '新加坡', nodes: 10, ok: 10, timeout: 0, avg: 11.3, min: 9, max: 15 },
        { region: '香港', nodes: 20, ok: 20, timeout: 0, avg: 25.4, min: 23, max: 34 },
        { region: '台湾', nodes: 10, ok: 10, timeout: 0, avg: 35.3, min: 31, max: 38 },
        { region: '日本', nodes: 10, ok: 10, timeout: 0, avg: 46.8, min: 45, max: 52 },
        { region: '美国', nodes: 10, ok: 9, timeout: 1, avg: 99.7, min: 97, max: 104 },
      ],
      aux: { auto: 49, failover: 49, direct: 13 },
      observations: ['平均延迟只统计有读数的 59 个节点，不含超时节点。', '傍晚 17:00–18:00 尚未进入典型晚高峰（约 20:00–23:00）。'],
    },
    tests: [
      { kind: '带宽测速', provider: '站长提供', datetime: '2026-11-10 12:09', tool: 'IPCheck.ing（Cloudflare 测速，测速服务器 SIN 新加坡）', lines: ['节点：新加坡（出口 AS9664）', '下载 900.07 Mbps｜上传 529.03 Mbps｜延迟 23.9 ms｜抖动 2.38 ms', 'IPCheck 质量评估：在线视频良好｜在线游戏一般｜视频会议良好', '连通性：23 项服务全部可用'] },
    ],
    editorial: [
      '飞V 是建档品牌中少数按地区分别登记线路类型的品牌：香港、台湾为 IEPL，日本、新加坡为 IPLC/IEPL，美国为 BGP 直连优化。这种写法比“全线专线”更具体，便于读者按地区判断。',
      '资料库中飞V 有两组资料：傍晚 60 个节点的延迟截图（59 个有读数）和一次新加坡节点的带宽测速（2026-11-10 中午，下载约 900 Mbps）。两组资料都只代表单个时点。',
      '品牌方特别提醒“¥9.9/月”“1 折码”等说法都不是官方，官方入门价为 ¥25/月——这类防骗信息公开得越具体，读者越容易分辨仿冒渠道。',
    ],
    fits: ['不想手动配置规则、希望客户端内置分流的读者', '需要按地区了解线路类型的读者', '每月用量高、需要 1.8 TB 档位的读者'],
    notFits: ['只用 VLESS 等其他协议的读者（资料只登记 Shadowsocks）', '需要全天候即时客服的读者（工作时间处理工单）'],
    limitations: ['客服为工作时间内处理', '两年付、三年付价格未列出', '测试资料均为单次记录'],
    verifiedAt: V,
  },
  {
    slug: 'wavenet', name: '浪网', en: 'WaveNet', order: 7,
    founded: '2026 年 7 月',
    positioning: '大流量档位的 IEPL 专线机场，月付 ¥30 起，商业档每月 2 TB',
    lineType: '企业级 IEPL 专线 + 三网优化 + 智能负载均衡', protocols: 'VLESS', multiplier: '全节点 1x',
    regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 10 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }],
    nodeTotal: 60, nodeSource: '后台节点统计（品牌资料）',
    plans: [
      { name: '入门', gb: 150, m: 30, q: 85.5, h: 162, y: 306 },
      { name: '进阶', gb: 400, m: 70, q: 199.5, h: 378, y: 714 },
      { name: '高端', gb: 800, m: 120, q: 342, h: 648, y: 1224 },
      { name: '商业', gb: 2000, m: 200, q: 570, h: 1080, y: 2040 },
    ],
    longTerm: '季付 95 折、半年付 9 折、年付 85 折',
    packs: [
      { name: '年付标准', kind: '年付小包', detail: '80 GB/月，全 IPLC 专线', price: '¥119/年' },
      { name: '小流量包', kind: '不限时流量包', detail: '180 GB', price: '¥239' },
      { name: '标准流量包', kind: '不限时流量包', detail: '450 GB', price: '¥569' },
      { name: '精英流量包', kind: '不限时流量包', detail: '900 GB', price: '¥1099' },
      { name: '定制线路包', kind: '独享/定制', detail: '500 GB/月，独享专线、独立公网 IP，约 2–3 个工作日交付', price: '¥680/月' },
    ],
    trafficRules: ['从购买当日起按月重置，未用完不结转', '当月流量用完可复购，也支持叠加流量包（价格以官网为准）', '所有套餐不限速（品牌说明）'],
    devices: '不限同时在线设备数', systems: 'Windows 10+、macOS 10.15+、iOS 12.0+、Android 5.0+',
    usage: '官方客户端，账号登录即可连接', clash: '支持', subscription: '订阅链接不在用户中心直接显示，需联系客服获取',
    streaming: 'Netflix、Disney+、HBO、YouTube、TikTok（品牌说明）', ai: 'ChatGPT、Gemini（品牌说明）',
    coupon: { code: 'lw888', discount: '8 折', applies: '常规周期套餐', excludes: '年付标准', limit: '新用户首单专享' },
    support: 'Telegram 真人客服、工单', supportHours: '后台咨询客服；未及时回复可提交工单', refund: '需联系客服', trial: '需联系客服',
    payment: '支付宝、微信、USDT', aff: 'https://varnexa.wavenetaff.com/#/?code=FYTbyfNp',
    tests: [
      { kind: '带宽测速', provider: '站长提供', datetime: '2026-11-10 13:31', tool: 'IPCheck.ing（Cloudflare 测速，测速服务器 HKG 香港）', lines: ['节点：香港（出口 AS32167）', '下载 218.92 Mbps｜上传 3.47 Mbps｜延迟 112.75 ms｜抖动 48.49 ms', '满载延迟：下载 79.4 ms｜上传 77.6 ms', 'IPCheck 质量评估：在线视频良好｜在线游戏较差｜视频会议较差', '连通性：23 项服务全部可用'] },
    ],
    editorial: [
      '浪网的商业档每月 2000 GB，是建档品牌中月流量最高的周期套餐；四档都提供月付到年付四种周期，长周期折扣比例统一，方便换算。',
      '现有的唯一一条测试记录是 2026-11-10 中午的香港节点测速：下载约 219 Mbps，但上传只有 3.47 Mbps、延迟 112.75 ms、抖动 48.49 ms，IPCheck 给出的游戏与视频会议评估为“较差”。对需要视频会议或上传大文件的读者，这条记录值得留意。',
      '入门价 ¥30/月是资料库第 1–16 号品牌中入门月付最高的一档，但配额 150 GB；年付标准小包 ¥119/年含每月 80 GB，是另一种入门方式。',
    ],
    fits: ['每月流量需求在 800 GB 以上、甚至需要 2 TB 的读者', '多设备、小团队共用的读者'],
    notFits: ['对视频会议、上行带宽要求高的读者（参考单次上传 3.47 Mbps 记录）', '预算极低、只想花 ¥20 左右试用的读者'],
    limitations: ['仅一条单次测速记录', '退款与试用均需联系客服'],
    verifiedAt: V,
  },
  {
    slug: 'invisible', name: '隐形人', en: 'Invisible Network', order: 8,
    founded: '2026 年',
    positioning: '大流量、多套餐的 IEPL 专线机场，入门月付 ¥24 含 144 GB，顶档每月 1600 GB',
    lineType: '全节点 IEPL 专线 + BGP 智能优化', protocols: 'VLESS（配合 TLS / REALITY）', multiplier: '全节点 1x',
    regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 10 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }],
    nodeTotal: 60, nodeSource: '2026-11-10 站长客户端截图',
    plans: [
      { name: '白银纪元', gb: 144, m: 24, q: 68.4, h: 129.6, y: 244.8 },
      { name: '黄金序列', gb: 360, m: 48, q: 136.8, h: 259.2, y: 489.6 },
      { name: '铂金至臻', gb: 750, m: 105, q: 299.25, h: 567, y: 1071 },
      { name: '钻石穹顶', gb: 1600, m: 185, q: 527.25, h: 999, y: 1887 },
    ],
    longTerm: '季付 95 折、半年付 9 折、年付 85 折',
    packs: [
      { name: '星耀风暴', kind: '年付小包', detail: '80 GB/月，每 30 天刷新', price: '¥109/年' },
      { name: '小流量包', kind: '不限时流量包', detail: '160 GB，限 1 台设备', price: '¥229' },
      { name: '标准流量包', kind: '不限时流量包', detail: '420 GB，限 2 台设备', price: '¥549' },
      { name: '精英流量包', kind: '不限时流量包', detail: '1000 GB，限 3 台设备', price: '¥1199' },
      { name: '王者定制版', kind: '独享/定制', detail: '500 GB/月，独享带宽', price: '¥680/月' },
    ],
    trafficRules: ['周期套餐流量每月重置，未用完不结转', '所有套餐不限速（品牌说明）'],
    devices: '周期套餐不限设备；一次性流量包分别限 1 / 2 / 3 台', systems: 'Windows、macOS、Linux、iOS、Android',
    usage: '官方客户端，账号登录即可连接', clash: '支持', subscription: '订阅链接不在用户中心直接显示，需联系客服获取',
    streaming: 'Netflix、Disney+、Prime Video、BBC、Abema、TVer（品牌说明）', ai: 'ChatGPT、GitHub Copilot、Hugging Face（品牌说明）',
    coupon: { code: 'yxr888', discount: '8 折', applies: '全部套餐（个别套餐无法使用时需联系客服核对）', limit: '新用户限用一次' },
    support: '24 小时客服专线', supportHours: '24 小时在线客服', refund: '支持不满意退款，适用范围以条款为准', trial: '无免费试用',
    payment: '支付宝、微信、USDT', aff: 'https://varnexa.invisibleaff.com/#/?code=ZpUDThgK',
    latency: {
      image: '/images/speedtest/invisible-latency.webp', width: 1331, height: 2000,
      date: '2026-11-30 至 2026-12-02 之间（原图未注明具体日期）', window: '07:00–08:00', period: '早间网络上升期（原图标注）',
      provider: '站长提供', sourceNote: '原套餐节点测试整理（VLESS）；测试地点仅注明“中国”',
      nodes: 60, ok: 57, timeout: 3, timeoutNodes: ['日本04', '日本05', '新加坡08'], avg: 74.0, min: 53, max: 114,
      regions: [
        { region: '日本', nodes: 10, ok: 8, timeout: 2, avg: 54.1, min: 53, max: 55 },
        { region: '香港', nodes: 20, ok: 20, timeout: 0, avg: 66.0, min: 65, max: 68 },
        { region: '台湾', nodes: 10, ok: 10, timeout: 0, avg: 70.1, min: 67, max: 78 },
        { region: '新加坡', nodes: 10, ok: 9, timeout: 1, avg: 73.4, min: 72, max: 75 },
        { region: '美国', nodes: 10, ok: 10, timeout: 0, avg: 110.6, min: 109, max: 114 },
      ],
      aux: { auto: 71, failover: 71, direct: 7 },
      observations: ['3 个超时节点未计入平均值。', '节点名称带“IEPL”字样，不代表经过核验的线路类型。'],
    },
    tests: [
      { kind: '带宽测速', provider: '站长提供', datetime: '2026-11-10 11:43', tool: 'IPCheck.ing（Cloudflare 测速，测速服务器 HKG 香港）', lines: ['节点：香港03（出口 AS32167）', '下载 516.73 Mbps｜上传 336.76 Mbps｜延迟 138.45 ms｜抖动 4.19 ms', 'IPCheck 质量评估：在线视频一般｜在线游戏差｜视频会议较差', '连通性：23 项服务全部可用'] },
    ],
    editorial: [
      '隐形人的周期套餐价格精确到角分（如季付 ¥68.4、¥299.25），这是 95 折、9 折、85 折直接换算的结果，长周期折扣一目了然。',
      '一次性流量包有设备数限制（1 / 2 / 3 台），这一点与周期套餐“不限设备”不同，是购买不限时包前必须看清的条件。',
      '资料库中有早间延迟截图（60 个节点中 57 个有读数）与一次香港节点带宽测速（下载约 517 Mbps、上传约 337 Mbps，但延迟 138.45 ms）。两组资料时段不同，带宽高并不意味着延迟低。',
    ],
    fits: ['需要 Linux 客户端的读者', '每月用量在 360 GB 以上的读者', '需要退款条款作为保障的读者（以条款为准）'],
    notFits: ['想多台设备共用不限时流量包的读者（有设备数限制）', '需要免费试用的读者'],
    limitations: ['不限时流量包限设备数', '测试资料为单次记录'],
    verifiedAt: V,
  },
  {
    slug: 'laddercloud', name: '梯子云', en: 'LadderCloud', order: 9,
    founded: '2025 年',
    positioning: '按用量分档的机场，四档常规订阅月付 ¥25 起，最高每月 1600 GB',
    lineType: '按档位不同：初阶基础中转；中阶 BGP 三网入口优化 + 中转出口；高阶 IEPL 专线；顶阶企业级专线集群',
    protocols: 'VLESS', multiplier: '初阶全节点 1x（其他档位未列倍率表）',
    regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 10 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }],
    nodeTotal: 60, nodeSource: '品牌资料', nodeNote: '历史记录为 60+ 个，后续客户端记录为 50 个，节点数量存在变化',
    plans: [
      { name: '初阶网络·基础视界', gb: 125, m: 25, q: 71.25, h: 135, y: 255, y2: 480, y3: 675 },
      { name: '中阶加速·极清多线', gb: 350, m: 60, q: 171, h: 324, y: 612, y2: 1152, y3: 1620 },
      { name: '高阶专线·全球智联', gb: 750, m: 110, q: 313.5, h: 594, y: 1122, y2: 2112, y3: 2970 },
      { name: '顶阶商业·全球骨干', gb: 1600, m: 190, q: 541.5, h: 1026, y: 1938, y2: 3648, y3: 5130 },
    ],
    longTerm: '季付 95 折、半年付 9 折、年付 85 折、两年付 8 折、三年付 75 折',
    packs: [
      { name: '天梯随行·年度保活方案', kind: '年付小包', detail: '60 GB/月', price: '¥89/年' },
      { name: '永不限时轻量包', kind: '不限时流量包', detail: '120 GB', price: '¥169' },
      { name: '永不限时标准包', kind: '不限时流量包', detail: '350 GB', price: '¥449' },
      { name: '永不限时精英包', kind: '不限时流量包', detail: '700 GB', price: '¥849' },
      { name: '云端独享·私人定制专线', kind: '独享/定制', detail: '500 GB/月，独享公网 IP、独立带宽，约 2–3 个工作日交付', price: '¥680/月' },
    ],
    trafficRules: ['所有周期套餐每月重置，未用完不结转', '品牌资料写全程不限速'],
    devices: '不限同时在线设备数', systems: 'Windows、macOS、Android、iOS（官方自研客户端）', usage: '官方客户端，账号登录即可连接',
    clash: '支持', subscription: '需联系客服获取订阅链接，可用于 Clash、Clash Verge、Shadowrocket、sing-box 等',
    streaming: 'Netflix、YouTube、Disney+、TikTok、Spotify（品牌说明）', ai: 'ChatGPT、Claude、Gemini（品牌说明）',
    coupon: { code: 'tzy888', discount: '8 折', applies: '资料未注明适用范围（以结算页为准）' },
    support: '在线客服、工单', supportHours: '24 小时在线客服', refund: '未见正式退款政策，以面板条款或客服书面答复为准',
    trial: '未见免费试用说明', payment: '支付宝、微信、USDT', aff: 'https://tiziy01.ladderaff.com/#/?code=LGBPYVFE',
    latency: {
      image: '/images/speedtest/laddercloud-latency.webp', width: 1333, height: 2000,
      date: '2026-11-30 至 2026-12-02 之间（原图未注明具体日期）', window: '14:00–15:00', period: '下午办公网络平稳期（原图标注）',
      provider: '站长提供', sourceNote: '原套餐节点测试（原图注明“非本站独立实测”）；测试地点仅注明“中国”',
      sampleNote: '只统计截图中名称与结果都可识别的 49 个节点；新加坡01、06 未出现在截图中，日本只出现 1 个节点',
      nodes: 49, ok: 48, timeout: 1, timeoutNodes: ['日本01'], avg: 81.8, min: 57, max: 207,
      regions: [
        { region: '台湾', nodes: 10, ok: 10, timeout: 0, avg: 60.1, min: 57, max: 66 },
        { region: '新加坡', nodes: 8, ok: 8, timeout: 0, avg: 78.9, min: 75, max: 82 },
        { region: '香港', nodes: 20, ok: 20, timeout: 0, avg: 84.8, min: 68, max: 207 },
        { region: '美国', nodes: 10, ok: 10, timeout: 0, avg: 100.0, min: 97, max: 105 },
        { region: '日本', nodes: 1, ok: 0, timeout: 1, avg: null, min: null, max: null },
      ],
      observations: ['香港04（203 ms）与香港20（207 ms）明显偏高，拉高了香港平均值。', '截图里没有可用的日本延迟数据。', '截图未标明测试的是哪一档套餐；不同档位线路类型不同，这一点对解读很关键。'],
    },
    tests: [],
    editorial: [
      '梯子云是建档品牌中唯一把线路类型按套餐档位区分的：入门的“初阶”是基础中转，只有“高阶”以上才是 IEPL 专线。比较价格时，¥25 的初阶不宜与其他品牌 ¥25 的“专线”套餐直接比。',
      '节点数量资料有变化：历史记录 60+，后续客户端记录 50，现登记 60。数量会随运营调整，本站以 2026-12-09 资料为准，并保留这条变化记录。',
      '退款政策“未见正式条款”，试用“未见说明”。这两项缺失属于信息透明度问题，建议购买前向客服索取书面答复并截图保存。',
    ],
    fits: ['需要两年、三年长周期的读者', '想按用量从中转档逐步升级到专线档的读者', '使用 sing-box、Clash Verge 等多种客户端的读者'],
    notFits: ['需要明确退款条款的读者', '主要使用日本节点、需要日本延迟资料的读者（截图无数据）'],
    limitations: ['入门档为基础中转线路', '退款政策未公开', '截图未标明测试套餐档位'],
    verifiedAt: V,
  },
  {
    slug: 'wuyou', name: '无忧连接', en: '暂无资料', aliases: ['无忧'], order: 10,
    founded: '2026 年',
    positioning: '低门槛入门机场，月付 ¥19 起，年付 MINI ¥79，主打跨境电商与 TikTok',
    lineType: 'IPLC 专线', protocols: 'VLESS、Trojan、Hysteria2', multiplier: '全线 1x',
    regions: [{ name: '香港', count: 15 }, { name: '台湾', count: 5 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }],
    nodeTotal: 50, nodeSource: '2026-07-18 品牌方测速图',
    plans: [
      { name: '舒心链接', gb: 100, m: 19, q: 51, y: 182 },
      { name: '省心链接', gb: 200, m: 33, q: 89, y: 316 },
      { name: '随心链接', gb: 500, m: 77, q: 207, y: 739 },
      { name: '忘忧链接', gb: 1000, m: 117, q: 315, y: 1123 },
    ],
    longTerm: '没有半年付',
    packs: [
      { name: 'MINI 链接', kind: '年付小包', detail: '40 GB/月', price: '¥79/年' },
      { name: '100G 永久不限时', kind: '不限时流量包', detail: '100 GB', price: '¥108' },
      { name: '300G 永久不限时', kind: '不限时流量包', detail: '300 GB', price: '¥298' },
    ],
    trafficRules: ['周期套餐流量每月重置，未用完不结转', '所有套餐不限速（品牌说明）'],
    devices: '不限同时在线设备数', systems: 'Windows、macOS、iOS、Android', usage: '官方客户端，账号登录即可连接',
    clash: '支持', subscription: '购买套餐后联系客服开通第三方客户端使用',
    streaming: 'Netflix、Disney+、YouTube、TikTok；品牌称支持 TikTok 跨区直连与直播', ai: 'ChatGPT、Gemini（品牌说明）',
    coupon: { code: 'wuyou666', discount: '8 折', applies: '资料未逐项列出（以结算页为准）', excludes: 'MINI 链接' },
    support: '在线客服', supportHours: '7×24 小时，夜间由 AI 客服值守', refund: '依实际订单条件处理，以客服答复为准',
    trial: '无免费试用，可购买常规月付套餐体验', payment: '支付宝、微信、USDT', aff: 'https://wep01.worryfreeaff.com/#/?code=PQKobbDW',
    tests: [
      { kind: '带宽测速', provider: '品牌方提供', datetime: '2026-07-18 21:40', tool: 'MiaoKo 测速机器人（32 线程），珠海联通 9 Gbps 测试线路', lines: ['香港 15 个：速度中位数约 4,320 Mbps，TLS 延迟中位数 105 ms', '台湾 5 个：约 642 Mbps，181 ms', '日本 10 个：约 748 Mbps，139 ms', '新加坡 10 个：约 1,540 Mbps，128 ms', '美国 10 个：约 104 Mbps，245 ms', '异常：新加坡 SIN-02 平均速度仅 17.59 KB/s'] },
      { kind: '流媒体/AI 检测', provider: '品牌方提供', datetime: '2026-07-18 21:47', tool: 'MiaoKo（50 个节点）', lines: ['YouTube 49/50、Netflix 50/50、Disney+ 50/50 解锁', '香港 HKG-01 的 YouTube 结果为“送中(CN)”，即被识别为中国大陆地区'] },
    ],
    editorial: [
      '无忧连接登记了三种协议（VLESS、Trojan、Hysteria2），是建档品牌中协议选择较多的一家，对习惯用第三方客户端切换协议的读者有参考意义。',
      '入门月付 ¥19（100 GB）与 MINI 年付 ¥79（每月 40 GB）都属于低门槛方案；MINI 不能使用优惠码。',
      '品牌方的解锁检测中，香港 HKG-01 节点的 YouTube 结果为“送中”。这说明即使是品牌方自己的检测，也会出现个别节点 IP 被识别为大陆地区的情况，选节点时值得留意。',
    ],
    fits: ['预算有限、想先试一个月的读者', '需要 Hysteria2 等多种协议的读者', '有 TikTok 相关需求、愿意先自行验证的读者'],
    notFits: ['需要半年付周期的读者', '需要真人全天候客服的读者（夜间为 AI 客服）'],
    limitations: ['英文名资料未提供', '测速资料为 2026-07 品牌方资料，已超过 30 天复核周期'],
    verifiedAt: V,
  },
  {
    slug: 'firefly', name: 'Firefly', en: 'Firefly', order: 11,
    founded: '2026 年',
    positioning: 'IPLC 专线入门机场，月付 ¥25 含 150 GB，主打低延迟与晚高峰稳定',
    lineType: 'IPLC 专线', protocols: 'VLESS', multiplier: '暂无资料',
    regions: [{ name: '香港', count: 15 }, { name: '台湾', count: 5 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 9 }],
    nodeTotal: 49, nodeSource: '2026-07-16 品牌方测速图（图中没有美国0007）',
    plans: [
      { name: 'Lite', gb: 150, m: 25, q: 67, y: 240 },
      { name: 'Plus', gb: 300, m: 45, q: 121, y: 432 },
      { name: 'Blaze', gb: 600, m: 85, q: 229, y: 816 },
      { name: 'Nova', gb: 1000, m: 150, q: 400, y: 1360 },
    ],
    longTerm: '没有半年付',
    packs: [
      { name: '年付版', kind: '年付小包', detail: '60 GB/月', price: '¥96/年' },
      { name: '不限时套餐', kind: '不限时流量包', detail: '100 GB', price: '¥100' },
    ],
    trafficRules: ['周期套餐流量每月重置，未用完不结转', '所有套餐不限速（品牌说明）'],
    devices: '不限同时在线设备数', systems: 'Windows 10+、macOS 10.15+、Android 5.0+、iOS 12.0+', usage: '官方客户端，账号登录即可连接',
    clash: '支持', subscription: '订阅链接不在用户中心直接显示，需联系客服获取',
    ipClaim: '原生 IP（品牌宣称，待核实）',
    streaming: 'YouTube、Netflix、Disney+、HBO（品牌说明）', ai: 'ChatGPT、Gemini、Meta AI（品牌说明）',
    coupon: { code: 'firefly', discount: '8 折', applies: 'Lite、Plus、Blaze、Nova', excludes: '年付版', limit: '新用户专享' },
    support: '在线客服', supportHours: '7×24 小时，夜间由 AI 客服值守', refund: '通过工单申请，以客服答复为准',
    trial: '无免费试用，可购买最低月付套餐体验', payment: '支付宝、USDT', aff: 'https://vip02.fireflyaff.com/#/?code=xoDD1QBg',
    tests: [
      { kind: '带宽测速', provider: '品牌方提供', datetime: '2026-07-16 01:14', tool: 'MiaoKo 测速机器人（32 线程），珠海联通 9 Gbps 测试线路', lines: ['香港 15 个：速度中位数约 4,335 Mbps，TLS 延迟中位数 108 ms', '台湾 5 个：约 612 Mbps，184 ms', '日本 10 个：约 357 Mbps，134 ms', '新加坡 10 个：约 2,126 Mbps，104 ms', '美国 9 个：约 90 Mbps，248 ms', '异常：香港0001 速度为 0，新加坡0004 仅 6.40 KB/s'] },
      { kind: '流媒体/AI 检测', provider: '品牌方提供', datetime: '2026-07-17 11:48', tool: 'MiaoKo（49 个节点）', lines: ['OpenAI 31/49、Copilot 0/49、Gemini 34/49、Meta AI 49/49', '香港 15 个节点的 OpenAI、Copilot、Gemini 检测均为失败；Claude 一列无结果'] },
      { kind: '流媒体/AI 检测', provider: '品牌方提供', datetime: '2026-07-17 12:11', tool: 'MiaoKo（49 个节点）', lines: ['YouTube 48/49、Netflix 49/49、Disney+ 49/49 解锁', '香港0001 的 YouTube 结果为“送中(CN)”'] },
    ],
    editorial: [
      'Firefly 的资料里有一处值得读者注意的对照：品牌说明列出 ChatGPT 等 AI 工具，但品牌方自己 2026-07-17 的检测显示 OpenAI 只在 49 个节点中的 31 个通过，香港 15 个节点全部失败。也就是说，用 AI 工具时需要选择香港以外的节点——这是品牌方资料本身给出的信息。',
      '倍率一项资料库没有登记，本站标为“暂无资料”，不按其他品牌推测为 1x。',
      '付款方式只有支付宝和 USDT，没有半年付；¥96/年的年付版不能用优惠码。',
    ],
    fits: ['主要看 Netflix、Disney+ 等流媒体的读者（品牌方检测通过率较高）', '想用最低月付先体验的读者'],
    notFits: ['主要用 ChatGPT 并习惯选香港节点的读者（品牌方检测香港节点 OpenAI 失败）', '需要微信付款的读者'],
    limitations: ['倍率资料缺失', '测试资料为 2026-07 品牌方资料'],
    verifiedAt: V,
  },
  {
    slug: 'quanqiuyun', name: '全球云', en: '暂无资料', order: 12,
    founded: '2026 年',
    positioning: '大流量机场，入门月付 ¥20 含 120 GB，顶档每月 1500 GB',
    lineType: 'BGP 智能优化 + 专线出口；轻量版为全 IPLC 专线', protocols: 'VLESS、Shadowsocks', multiplier: '全节点 1x',
    regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 10 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }],
    nodeTotal: 60, nodeSource: '品牌资料（其他地区需联系客服增加）',
    plans: [
      { name: '入门方案', gb: 120, m: 20, q: 54, h: 102, y: 192 },
      { name: '进阶方案', gb: 300, m: 40, q: 108, h: 204, y: 384 },
      { name: '高端方案', gb: 700, m: 100, q: 270, h: 510, y: 960 },
      { name: '商业方案', gb: 1500, m: 180, q: 486, h: 918, y: 1728 },
    ],
    longTerm: '季付 9 折、半年付 85 折、年付 8 折、两年付 7 折、三年付 6 折（两年、三年具体价格资料未列出）',
    packs: [
      { name: '轻量版', kind: '年付小包', detail: '59 GB/月，全 IPLC 专线', price: '¥99/年' },
      { name: '不限时轻量包', kind: '不限时流量包', detail: '100 GB', price: '¥100' },
      { name: '不限时标准包', kind: '不限时流量包', detail: '400 GB', price: '¥360' },
      { name: '不限时大容量包', kind: '不限时流量包', detail: '800 GB', price: '¥700' },
      { name: '独享私人专线节点', kind: '独享/定制', detail: '500 GB/月，独立带宽、独立公网 IP，约 2–3 个工作日交付', price: '¥680/月' },
    ],
    trafficRules: ['周期套餐按月重置（自然月 1 日或购买日，以账户显示为准），未用完不结转', '所有套餐不限速（品牌说明）'],
    devices: '不限同时在线设备数', systems: 'Windows、macOS、iOS、Android、路由器', usage: '官方客户端，账号登录即可连接',
    clash: '支持', subscription: '订阅链接不在用户中心直接显示，需联系客服获取',
    streaming: 'Netflix、Hulu、HBO、Disney+、DAZN（品牌说明）', ai: 'ChatGPT、Claude（品牌说明）',
    coupon: { code: 'qq88', discount: '8 折', applies: '资料未逐项列出（以结算页为准）', excludes: '独享私人专线节点', limit: '新用户专享' },
    support: '工单、Telegram', supportHours: '7×24 小时', refund: '以客服答复为准', trial: '需联系客服询问',
    payment: '支付宝、微信、USDT', aff: 'https://n3oplhjnm.quanqiugttt1.club/#/?code=BeEIuMLA',
    tests: [],
    editorial: [
      '全球云的长周期折扣在建档品牌中幅度较大：季付即 9 折，年付 8 折，三年付 6 折。按年付价计算，入门方案折合每月 ¥16。',
      '资料库中全球云的测速一栏写的是“待观察”，本站目前没有任何关于它的测试资料，因此本页不提供任何速度、延迟或稳定性方面的信息。',
      '流量重置时间写的是“自然月 1 日或购买日，以账户显示为准”，两种口径对月中购买的用户影响不同，购买后建议在账户中确认。',
    ],
    fits: ['计划长期续费、看重长周期折扣的读者', '需要在路由器上使用的读者（品牌说明支持）'],
    notFits: ['需要先看测试资料再决定的读者（暂无）'],
    limitations: ['暂无任何测试资料', '英文名资料未提供', '两年、三年具体价格未列出'],
    verifiedAt: V,
  },
  {
    slug: 'onlyrabbit', name: '唯兔云', en: 'OnlyRabbit', aliases: ['V2云'], order: 13,
    founded: '2025 年',
    positioning: '低价入门、多地区节点的专线机场，月付 ¥19.9 起含 150 GB',
    lineType: '全 IPLC 专线；年付加强专线为 IEPL；另有备用直连节点', protocols: 'VLESS、Shadowsocks', multiplier: '全节点 1x',
    regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 10 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }, { name: '马来西亚', count: 2 }, { name: '欧洲（英、德、法各 1）', count: 3 }],
    nodeTotal: 65, nodeSource: '品牌资料',
    nodeNote: '2026-05-02 品牌方测速样本为 63 个节点，且台湾 5 个、欧洲 5 个、巴西 1 个，与现登记分布不同',
    plans: [
      { name: '普通版', gb: 150, m: 19.9, q: 53.9, h: 101.9, y: 191.9 },
      { name: '进阶版', gb: 200, m: 29.9, q: 80.9, h: 152.9, y: 286.9 },
      { name: '专业版', gb: 500, m: 59.9, q: 161.9, h: 305.9, y: 547.9 },
      { name: '至尊版', gb: 1000, m: 119.9, q: 323.9, h: 611.9, y: 1150.9 },
      { name: '节假日限时', gb: 100, m: 14.9, q: 40.9, h: 75.9, y: 149.9, note: '限时开放' },
    ],
    longTerm: '年付 8 折、两年付 7 折、三年付 6 折，节日活动可再打折',
    packs: [
      { name: '年付版限量款', kind: '年付小包', detail: '45 GB/月，全 IPLC 专线', price: '¥79.9/年' },
      { name: '年付加强专线', kind: '年付小包', detail: '75 GB/月，IEPL', price: '¥120/年' },
      { name: '永久不限时 100 GB', kind: '不限时流量包', detail: '100 GB', price: '¥100' },
      { name: '永久不限时 200 GB', kind: '不限时流量包', detail: '200 GB', price: '¥160' },
      { name: '永久不限时 500 GB', kind: '不限时流量包', detail: '500 GB，续费重置 9 折', price: '¥340' },
    ],
    trafficRules: ['周期套餐流量每月重置，未用完不结转', '所有套餐不限速（品牌说明）'],
    devices: '不限同时在线设备数', systems: 'Windows、macOS、iOS、Android', usage: '官方客户端，账号登录即可连接',
    clash: '支持', subscription: '购买套餐后联系客服开通第三方客户端使用',
    streaming: 'Netflix、Hulu、HBO、Disney+、HUGO（品牌说明）', ai: 'ChatGPT、Gemini（品牌说明）',
    coupon: { code: 'rabbit', discount: '9 折', applies: '普通版、进阶版、专业版、至尊版', excludes: '年付版限量款、年付加强专线', limit: '新用户专享' },
    support: '在线客服', supportHours: '全天在线', refund: '依实际订单处理，不公布固定比例和期限', trial: '无免费试用，可购买普通版月付体验',
    payment: '支付宝、微信、USDT', aff: 'https://fast.v2yunvipaff.com/#/?code=5K47xDoS',
    tests: [
      { kind: '带宽测速', provider: '品牌方提供', datetime: '2026-05-02 18:21', tool: 'MiaoKo 测速机器人（32 线程），珠海联通 9 Gbps 测试线路', lines: ['香港 20 个：速度中位数约 2,170 Mbps，TLS 延迟中位数 132 ms', '台湾 5 个：约 781 Mbps，134 ms', '日本 10 个：约 3,018 Mbps，84 ms', '新加坡 10 个：约 2,157 Mbps，148 ms', '美国 10 个：约 239 Mbps，180 ms', '马来西亚 2 个：约 92 Mbps，198 ms；欧洲 5 个：约 244 Mbps，212 ms；巴西 1 个：约 242 Mbps，379 ms', '异常：马来 02 速度为 0，日本 04 无延迟读数'] },
    ],
    editorial: [
      '唯兔云是建档品牌中登记地区最多且给出了具体节点数的一家：除常见五地区外，还有马来西亚 2 个、欧洲 3 个。需要欧洲出口的读者可以优先核对它的资料。',
      '它的测速资料时间最早（2026-05-02），样本里的地区分布（台湾 5、欧洲 5、巴西 1）与现在登记的不同，说明节点在这段时间里有过调整。这份资料只能作为历史资料参考。',
      '“节假日限时”套餐 ¥14.9/月为限时开放，不应当作常规价格比较；常规入门价是普通版 ¥19.9/月含 150 GB。',
    ],
    fits: ['需要欧洲、马来西亚节点的读者', '看重入门月付价格的读者'],
    notFits: ['需要最新测速资料的读者（现有资料为 2026-05）', '需要明确退款比例与期限的读者'],
    limitations: ['测速资料较旧且与现登记分布不一致', '退款不公布固定比例和期限'],
    conflicts: ['登记台湾 10 个、欧洲 3 个；2026-05-02 测速样本为台湾 5 个、欧洲 5 个，另有巴西 1 个。'],
    verifiedAt: V,
  },
  {
    slug: 'lingmao', name: '灵猫网络', en: '暂无资料', aliases: ['灵猫'], order: 14,
    founded: '2026 年',
    positioning: '全 IPLC 专线、不限设备的机场，年付性价比高',
    lineType: '全 IPLC 专线', protocols: 'Shadowsocks、VLESS', multiplier: '全节点 1x',
    regions: [{ name: '香港', count: 15 }, { name: '台湾', count: 5 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }],
    nodeTotal: 50, nodeSource: '2026-07-19 品牌方测速图',
    plans: [
      { name: 'Small', gb: 150, m: 25, q: 65, y: 195 },
      { name: 'Big', gb: 300, m: 45, q: 125, y: 295 },
    ],
    longTerm: '没有半年付',
    packs: [
      { name: '年付小包', kind: '年付小包', detail: '45 GB/月', price: '¥85/年' },
      { name: '大流量定制（直播、电商专线）', kind: '独享/定制', detail: '细节以客服报价为准', price: '¥999/月' },
    ],
    trafficRules: ['按订单日每月自动重置流量', '流量用完可购买加油包补充', '品牌称不限速，最大带宽 1000 Mbps'],
    devices: '不限同时在线设备数', systems: 'Windows、macOS、iOS、Android', usage: '官方客户端，账号登录即可连接',
    clash: '支持', subscription: '购买套餐后联系客服开通第三方客户端使用',
    streaming: 'Netflix、Hulu、HBO、Disney+、HUGO（品牌说明）', ai: 'ChatGPT、Gemini（品牌说明）',
    coupon: { code: 'lingmao', discount: '8 折', applies: 'Small、Big', excludes: '年付小包' },
    support: '在线客服、工单（增加节点需提交工单）', supportHours: '全天在线', refund: '未公布正式退款条款，需咨询客服', trial: '无免费试用',
    payment: '支付宝、微信', aff: 'https://vip02.civetaff.com/#/?code=hYsychWj',
    tests: [
      { kind: '带宽测速', provider: '品牌方提供', datetime: '2026-07-19 17:24', tool: 'MiaoKo 测速机器人（32 线程），珠海联通 9 Gbps 测试线路', lines: ['香港 15 个：速度中位数约 4,238 Mbps，TLS 延迟中位数 105 ms', '台湾 5 个：约 626 Mbps，176 ms', '日本 10 个：约 1,074 Mbps，137 ms', '新加坡 10 个：约 1,851 Mbps，96 ms', '美国 10 个：约 92 Mbps，252 ms'] },
      { kind: '流媒体/AI 检测', provider: '品牌方提供', datetime: '2026-07-19 18:18', tool: 'MiaoKo（50 个节点）', lines: ['YouTube 50/50、Netflix 50/50、Disney+ 50/50 解锁'] },
    ],
    editorial: [
      '灵猫网络只有两档周期套餐（Small 150 GB、Big 300 GB），结构是建档品牌中最简单的。年付 Big ¥295 含每月 300 GB，按年付折算约 ¥24.58/月，每 GB 约 ¥0.082。',
      '它的价格优势集中在年付：Small 年付 ¥195 相当于月付价的 65%，折扣幅度明显大于季付。但年付意味着预付周期长，而退款条款尚未公布，两者需要放在一起考虑。',
      '付款方式为支付宝和微信，不支持 USDT。',
    ],
    fits: ['确定会长期续费、愿意年付的读者', '需要直播或电商定制线路的商家（以客服报价为准）'],
    notFits: ['需要多档流量选择的读者（只有两档）', '需要明确退款条款的读者'],
    limitations: ['未公布正式退款条款', '英文名资料未提供', '测试资料为 2026-07 品牌方资料'],
    conflicts: ['Big 年付 ¥295 约为月付 12 个月总价（¥540）的 54.6%，Small 年付约为 65%，两档折扣比例差异较大，待品牌方确认。'],
    verifiedAt: V,
  },
  {
    slug: 'kuajie', name: '跨界云', en: '暂无资料', aliases: ['跨界'], order: 15,
    founded: '2023 年',
    positioning: '大流量 IPLC 专线机场，顶档每月 1800 GB 月付 ¥130，入门 ¥20 含 120 GB',
    lineType: 'IPLC 专线', protocols: 'VLESS、Trojan、Shadowsocks', multiplier: '所有节点 1x',
    regions: [{ name: '香港', count: 15 }, { name: '台湾', count: 5 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }],
    nodeTotal: 50, nodeSource: '2026-07-19 品牌方测速图',
    plans: [
      { name: '轻云 Lite', gb: 120, m: 20, q: 54, y: 192 },
      { name: '跃云 Leap', gb: 330, m: 40, y: 384, note: '没有季付' },
      { name: '凌云 Soar', gb: 830, m: 90, y: 864, note: '没有季付' },
      { name: '无界 Infinity', gb: 1800, m: 130, y: 1248, note: '没有季付' },
    ],
    longTerm: '没有半年付；跃云、凌云、无界没有季付',
    packs: [{ name: '跨界年付版', kind: '年付小包', detail: '60 GB/月', price: '¥96/年' }],
    trafficRules: ['周期套餐从购买日起按月重置，未用完不结转', '所有套餐不限速（品牌说明）'],
    devices: '不限登录设备数', systems: 'Windows 10+、macOS 10.15+、iOS 12.0+、Android 5.0+', usage: '官方客户端，账号登录即可连接',
    clash: '支持', subscription: '订阅链接不在用户中心直接显示，需联系客服获取',
    streaming: 'Netflix、Hulu、HBO、Disney+、DAZN（品牌说明）', ai: 'ChatGPT、Gemini、Claude（品牌说明）',
    coupon: { code: 'kuajie', discount: '8 折', applies: '全部周期套餐', limit: '新用户专享' },
    support: '在线客服', supportHours: '上班时间可咨询', refund: '可通过工单申请，以客服答复为准', trial: '无免费试用',
    payment: '支付宝、微信', aff: 'https://vip02.kuajieaff.com/#/?code=RRYaGiux',
    tests: [
      { kind: '带宽测速', provider: '品牌方提供', datetime: '2026-07-19 16:18', tool: 'MiaoKo 测速机器人（32 线程），珠海联通 9 Gbps 测试线路', lines: ['香港 15 个：速度中位数约 4,116 Mbps，TLS 延迟中位数 107 ms', '台湾 5 个：约 544 Mbps，173 ms', '日本 10 个：约 1,099 Mbps，137 ms', '新加坡 10 个：约 1,641 Mbps，93 ms', '美国 10 个：约 96 Mbps，245 ms', '异常：台湾 TWN03 速度为 0'] },
      { kind: '流媒体/AI 检测', provider: '品牌方提供', datetime: '2026-07-19 16:07', tool: 'MiaoKo（50 个节点）', lines: ['YouTube 50/50、Netflix 50/50、Disney+ 50/50 解锁'] },
    ],
    editorial: [
      '跨界云顶档“无界”每月 1800 GB、月付 ¥130，按月付价计算约 ¥0.072/GB，是建档品牌周期月付套餐中单价最低的一档。',
      '它的周期结构比较特殊：只有入门档“轻云”有季付，其余三档只有月付和年付，没有半年付。想按季度付款的读者需要注意。',
      '客服为在线客服、上班时间可咨询；付款方式为支付宝和微信。对晚间使用为主、可能在夜里遇到问题的读者，客服时间是需要事先考虑的因素。',
    ],
    fits: ['每月用量很大（800 GB 以上）的读者', '需要 Trojan 等多种协议的读者'],
    notFits: ['需要夜间或全天客服的读者（上班时间）', '需要 USDT 付款的读者'],
    limitations: ['客服仅上班时间', '英文名资料未提供', '测试资料为 2026-07 品牌方资料'],
    verifiedAt: V,
  },
  {
    slug: 'flashleap', name: '闪跃', en: 'FlashLeap', order: 16,
    founded: '2026 年',
    positioning: '纯 IPLC 专线机场，主打晚高峰稳定，入门档约 ¥0.16/GB',
    lineType: '全 IPLC 专线', protocols: 'VLESS', multiplier: '全节点 1x',
    regions: [{ name: '香港', count: 15 }, { name: '台湾', count: 5 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }],
    nodeTotal: 50, nodeSource: '2026-07-18 品牌方测速图',
    plans: [
      { name: '闪动 Flicker', gb: 150, m: 24, q: 64, y: 230 },
      { name: '飞跃 Leap', gb: 300, m: 44, q: 118, y: 422 },
      { name: '瞬移 Teleport', gb: 600, m: 84, q: 226, y: 806 },
      { name: '跃迁 Warp', gb: 1000, m: 134, q: 369, y: 1315 },
    ],
    longTerm: '资料未列出半年付',
    packs: [{ name: '闪跃年付版', kind: '年付小包', detail: '60 GB/月', price: '¥96/年' }],
    trafficRules: ['周期套餐流量按月重置', '所有套餐不限速（品牌说明）'],
    devices: '全套餐不限设备', systems: 'Windows、macOS、iOS、Android、Linux', usage: '官方客户端，账号登录即可连接',
    clash: '支持', subscription: '订阅链接不在用户中心直接显示，需联系客服获取',
    streaming: 'Netflix、Disney+、HBO（品牌说明）', ai: 'ChatGPT、Claude、Gemini（品牌说明）',
    coupon: { code: 'shanyue', discount: '8 折', applies: '闪动、飞跃、瞬移、跃迁', excludes: '闪跃年付版' },
    support: '在线客服、工单', supportHours: '工单 24 小时内回复', refund: '可通过工单申请，以客服答复为准', trial: '无免费试用',
    payment: '支付宝、微信、USDT', aff: 'https://vip02.flashleapaff.com/#/?code=lD8lLXqy',
    tests: [
      { kind: '带宽测速', provider: '品牌方提供', datetime: '2026-07-18 21:18', tool: 'MiaoKo 测速机器人（32 线程），珠海联通 9 Gbps 测试线路', lines: ['香港 15 个：速度中位数约 4,322 Mbps，TLS 延迟中位数 108 ms', '台湾 5 个：约 619 Mbps，193 ms', '日本 10 个：约 1,028 Mbps，136 ms', '新加坡 10 个：约 2,547 Mbps，109 ms', '美国 10 个：约 89 Mbps，245 ms', '异常：新加坡 Singapore08 平均速度仅 9.60 KB/s'] },
      { kind: '流媒体/AI 检测', provider: '品牌方提供', datetime: '2026-07-18 21:19', tool: 'MiaoKo（50 个节点）', lines: ['YouTube 50/50、Netflix 50/50、Disney+ 50/50 解锁'] },
    ],
    editorial: [
      '闪跃的定位是“晚高峰稳定”，资料库中唯一能对应这一说法的是品牌方 2026-07-18 21:18 的一次测速，时间点在晚间，但只是单次记录，而且由品牌方提供，不能作为长期稳定的证据。',
      '它支持 Linux 客户端，四档周期套餐都提供月付、季付、年付；年付价约为月付 12 个月总价的 80%（如闪动 ¥230 对 ¥288）。',
      '与资料库中多家使用同一测试线路的品牌相比，闪跃的各地区读数分布相近：香港带宽上限高，美国节点 TLS 延迟中位数在 245 ms 左右。',
    ],
    fits: ['需要 Linux 客户端的读者', '每月 150–300 GB、愿意季付或年付的读者'],
    notFits: ['需要半年付周期的读者', '需要多种协议的读者（只登记 VLESS）'],
    limitations: ['“晚高峰稳定”仅有单次品牌方测速对应', '测试资料为 2026-07 品牌方资料'],
    verifiedAt: V,
  },
  // ---------- 第 17–34 号品牌（2026-12-10 由资料库 2026-12-09 版本补建完整档案） ----------
  {
     slug: 'sogoyun', name: 'Sogo云', en: 'SOGO Cloud', order: 17,
     founded: '2026 年',
     positioning: 'IEPL 专线机场，入门 ¥25 含 150 GB，另有 4 档不限时流量包',
     lineType: 'IEPL 专线 + 三网 BGP 优化', protocols: 'VLESS、Shadowsocks', multiplier: '全节点 1x',
     regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 5 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }],
     nodeTotal: 55, nodeSource: '品牌资料（其他地区需联系客服增加）',
     plans: [
       { name: '基础版', gb: 150, m: 25, q: 65, h: 120, y: 250 },
       { name: '优选版', gb: 350, m: 45, q: 125, h: 245, y: 485 },
       { name: '强化版', gb: 550, m: 80, q: 230, h: 450, y: 850 },
       { name: '顶配版', gb: 1100, m: 150, q: 440, h: 870, y: 1750 },
     ],
     longTerm: '资料未列出两年付、三年付',
     packs: [
       { name: '小包·年付版', kind: '年付小包', detail: '60 GB/月', price: '¥98/年' },
       { name: '基础餐不限时版', kind: '不限时流量包', detail: '120 GB，流量不过期，用完为止', price: '¥120' },
       { name: '优选餐不限时版', kind: '不限时流量包', detail: '250 GB，流量不过期，用完为止', price: '¥220' },
       { name: '强化餐不限时版', kind: '不限时流量包', detail: '500 GB，流量不过期，用完为止', price: '¥450' },
       { name: '至尊餐不限时版', kind: '不限时流量包', detail: '1000 GB，流量不过期，用完为止', price: '¥850' },
     ],
     trafficRules: ['每 30 天刷新流量', '所有套餐不限速（品牌说明）'],
     devices: '不限同时在线设备数', systems: 'Windows、macOS、iOS、Android、主流软路由', usage: '官方客户端，账号登录即可连接',
     clash: '支持（可导入 Clash、小火箭等兼容客户端）', subscription: '订阅链接不在用户中心直接显示，需联系客服获取；请勿外传',
     streaming: 'Netflix、Disney+、HBO Max、Hulu、YouTube Premium（品牌说明）', ai: 'ChatGPT、Claude、Midjourney（品牌说明）',
     coupon: { code: 'SOGO10000', discount: '8 折', applies: '资料未逐项列出（以结算页为准）' },
     support: '工单', supportHours: '24 小时在线客服', refund: '不支持退款', trial: '无免费试用',
     payment: '支付宝、微信、USDT', aff: 'https://wzjc.sogoyunaff.cc/#/?code=NVvbkIIM',
     tests: [],
     editorial: [
       'Sogo云四档周期套餐的月付单价随档位下降：基础版约 ¥0.167/GB，顶配版 1100 GB 月付 ¥150 约 ¥0.136/GB。但长周期折扣并不均匀，基础版年付 ¥250 约为月付 12 个月的 83%，顶配版年付 ¥1750 则约为 97%，几乎没有优惠。',
       '不限时流量包的单价明显高于周期套餐：基础餐不限时版 120 GB ¥120，即 ¥1/GB；至尊餐不限时版 1000 GB ¥850，约 ¥0.85/GB。它的价值在于流量不过期，适合用量很低或不规律的人，而不是追求单价。',
       '资料库中 Sogo云的测速一栏为“待观察”，本站没有它的速度或延迟资料。客服渠道只登记了工单，客服时间却写“24 小时在线客服”，具体响应方式建议购买前向品牌确认。',
     ],
     pitch: 'Sogo云适合家里有软路由、又希望设备数不受限的用户：品牌登记支持主流软路由，不限同时在线设备，55 个节点集中在五个常用地区。入门基础版月付 ¥25 含 150 GB；用量不固定的人还可以选 120–1000 GB 的不限时流量包按量消耗。需要留意它明确不支持退款。',
     faq: [
       { q: '每月用 300 GB 左右该选哪一档？', a: '周期套餐里优选版每月 350 GB，月付 ¥45、季付 ¥125；基础版只有 150 GB，不够用。如果用量时有时无，也可以考虑 250 GB 的优选餐不限时版，一次性 ¥220。' },
       { q: '怎么在 Clash 或小火箭里使用？', a: '订阅链接不在用户中心直接显示，需要联系客服获取，拿到后可导入 Clash、小火箭等兼容客户端。品牌提醒订阅链接不要外传，以免被盗用导致节点拥挤。' },
       { q: '买错套餐可以退款吗？', a: '资料写明 Sogo云不支持退款，也没有免费试用。品牌建议首次购买先选月付或最小的套餐，确认满意后再考虑长周期。' },
     ],
     fits: ['使用主流软路由、需要多设备同时在线的家庭', '用量很低或不规律、希望流量不过期的读者（不限时流量包）', '每月 1000 GB 左右、按月付费的大流量用户（顶配版约 ¥0.136/GB）'],
     notFits: ['希望买错可退款的读者（不支持退款）', '想靠年付拿大幅折扣的顶配版用户（年付约为月付总价的 97%）', '需要先看测速资料再决定的读者（暂无）'],
     limitations: ['暂无任何测速资料', '不支持退款、无免费试用', '订阅链接需联系客服获取', '两年付、三年付资料未列出'],
     conflicts: ['客服渠道只登记“工单”，客服时间却写“24 小时在线客服”，是否另有在线客服入口资料未说明。'],
     verifiedAt: V,
    },
    {
     slug: 'xingdaomeng', name: '星岛梦', en: 'StarDream', order: 18,
     founded: '2025 年 10 月',
     positioning: '套餐形式丰富的 IEPL / IPLC 专线机场，入门 ¥25 含 150 GB',
     lineType: 'IEPL / IPLC 专线；贴心小包为全 IPLC 专线', protocols: 'Shadowsocks', multiplier: '全节点 1x',
     regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 5 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }],
     nodeTotal: 50, nodeSource: '品牌资料',
     nodeNote: '品牌写“50+”；各地区登记数相加为 55 个',
     plans: [
       { name: '超量150G', gb: 150, m: 25, q: 75, h: 135, y: 240 },
       { name: '进阶300G', gb: 300, m: 50, q: 145, h: 270, y: 480 },
       { name: '闪光500G', gb: 500, m: 70, q: 195, h: 385, y: 699 },
       { name: '旗舰1T版', gb: 1000, m: 130, q: 370, h: 699, y: 1249 },
     ],
     longTerm: '两年付 7 折、三年付 6 折，长期有效（具体价格资料未列出）',
     packs: [
       { name: '贴心小包', kind: '年付小包', detail: '60 GB/月，全 IPLC 专线', price: '¥96/年' },
       { name: '永久不限时 100', kind: '不限时流量包', detail: '100 GB，流量不过期，用完为止', price: '¥100' },
       { name: '永久不限时 300', kind: '不限时流量包', detail: '300 GB，流量不过期，用完为止', price: '¥300' },
       { name: '永久不限时 1TB', kind: '不限时流量包', detail: '1000 GB，续费 9 折', price: '¥600' },
       { name: '定制套餐', kind: '独享/定制', detail: '500 GB/月，细节以客服报价为准', price: '¥680/月' },
     ],
     trafficRules: ['每 30 天自动刷新流量', '晚高峰不降速，单节点峰值至 2.5 Gbps（品牌说明）'],
     devices: '不限设备，电脑、手机、路由器可同时在线', systems: 'Windows、macOS、iOS、Android', usage: '官方客户端，账号登录即可连接',
     clash: '支持（可导入 Clash、小火箭等兼容客户端）', subscription: '购买套餐后联系客服开通第三方客户端使用',
     streaming: 'Netflix、Disney+、HBO Max、YouTube、Spotify、Hulu、TikTok（品牌说明）', ai: 'ChatGPT、Copilot、Gemini（品牌说明）',
     coupon: { code: 'nmw888', discount: '9 折', applies: '资料未逐项列出（以结算页为准）', excludes: '贴心小包', limit: '新用户专享' },
     support: '在线客服、工单', supportHours: '全天在线', refund: '按订单及套餐条款执行，无固定无理由退款承诺', trial: '资料未列出',
     payment: '支付宝、微信、USDT', aff: 'https://vip05.xdmaffvip.com/#/?code=hwCvKvoe',
     tests: [],
     editorial: [
       '星岛梦的年付约为月付 12 个月总价的 80%（超量150G ¥240 对 ¥300，旗舰1T版 ¥1249 对 ¥1560），但超量150G 的季付 ¥75 正好等于 3 个月月付，没有折扣。入门档想省钱，要么月付，要么直接年付。',
       '永久不限时包的单价差别很大：100 GB 与 300 GB 两档都是 ¥1/GB，1TB 包 ¥600 则是 ¥0.6/GB，并且续费 9 折。一次性用量较大的读者，买 1TB 包的单价明显更低。',
       '节点登记为“50+”，五个地区相加是 55 个。两年付 7 折、三年付 6 折只给了折扣，没有列出具体金额，折扣基于哪一档价格计算需要在结算页确认。资料库暂无它的测速资料。',
     ],
     pitch: '星岛梦适合想按自己节奏付费的人：除了 150–1000 GB 四档周期套餐，还有 ¥96/年的贴心小包、三档永久不限时流量包和 ¥680/月定制套餐。打算连续续费两三年的话，两年付 7 折、三年付 6 折是它的主要卖点；协议只登记了 Shadowsocks，选购前需确认自己的客户端兼容。',
     faq: [
       { q: '偶尔用一下，买哪种更合适？', a: '用量少且稳定可选贴心小包，每月 60 GB、¥96/年；用量不固定可选永久不限时包，100 GB ¥100、1000 GB ¥600，流量不过期。贴心小包不能使用优惠码。' },
       { q: '优惠码 nmw888 能用在哪些套餐？', a: 'nmw888 为 9 折、新用户专享，资料写明不适用贴心小包，其他套餐未逐项排除。在结算页优惠码栏填写，实付金额以结算页显示为准。' },
       { q: '怎么开通 Clash 等第三方客户端？', a: '默认使用官方客户端账号登录。需要 Clash、小火箭等兼容客户端时，购买套餐后联系客服即可开通；客服渠道为在线客服和工单，全天在线。' },
     ],
     fits: ['用量不规律、希望流量不过期的读者（永久不限时包）', '确定会用两到三年的读者（两年付 7 折、三年付 6 折）', '需要电脑、手机、路由器同时在线的家庭或小团队'],
     notFits: ['需要 VLESS、Trojan 等其他协议的读者（只登记 Shadowsocks）', '只想季付的超量150G 用户（季付无折扣）', '需要先看测速资料的读者（暂无）'],
     limitations: ['暂无测速资料', '两年付、三年付具体价格未列出', '无固定无理由退款承诺', '免费试用资料未列出'],
     conflicts: ['设备说明写“电脑、手机、路由器可同时在线”，支持系统却只列 Windows、macOS、iOS、Android，路由器的接入方式资料未说明。'],
     verifiedAt: V,
    },
    {
     slug: 'guangsuyun', name: '光速云', en: 'LightSpeed', order: 19,
     founded: '2020 年',
     positioning: '全 IEPL 专线机场，月付 ¥25 起含 168 GB，轻量B版为 IPLC 专线，有美国原生家宽 IP 定制',
     lineType: '周期套餐与 147 永久套餐为全 IEPL 专线；轻量B版为全 IPLC 专线；定制套餐为全 IPLC 专线接入', protocols: 'VLESS、Shadowsocks', multiplier: '全节点 1x',
     regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 5 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }, { name: '马来西亚', count: 2 }],
     nodeTotal: 60, nodeSource: '品牌资料',
     nodeNote: '品牌写“60+”；已标数量的六个地区合计 57 个，英国、法国、德国、土耳其、泰国、巴西等地区官网未标数量。轻量B版节点另行登记：香港 20、台湾 10、日本 10、新加坡 10、美国 10、韩国 2、阿根廷 2 等',
     plans: [
       { name: '极速A版', gb: 168, m: 25, q: 74, h: 94, y: 179 },
       { name: '流光C版', gb: 268, m: 34, q: 96, h: 147, y: 249 },
       { name: '量子B版', gb: 568, m: 68, q: 198, h: 375, y: 667 },
       { name: '无界A版', gb: 938, m: 138, q: 398, h: 567, y: 998 },
     ],
     longTerm: '资料未列出两年付、三年付',
     packs: [
       { name: '轻量B版', kind: '年付小包', detail: '69 GB/月，全 IPLC 专线，从购买日起每 30 天自动刷新', price: '¥99/年' },
       { name: '致敬斯诺克 147 永久 C 套餐', kind: '不限时流量包', detail: '247 GB，一次性购买，不按周期刷新，流量永久不过期', price: '¥147' },
       { name: '定制套餐（美国原生家宽 IP）', kind: '独享/定制', detail: '500 GB/月，纯净静态 IP，全 IPLC 专线接入；流量、带宽、线路与地区可按需配置，价格随配置调整', price: '¥680/月' },
     ],
     trafficRules: ['周期套餐每 30 天自动刷新流量；轻量B版从购买日起每 30 天自动刷新', '147 永久套餐为一次性流量包，不按周期刷新，用完为止', '所有套餐不限速，单节点最高 2.5 Gbps（品牌说明）'],
     devices: '不限设备，电脑、手机、路由器可同时在线', systems: 'Windows、macOS、iOS、Android、Linux', usage: '官方客户端，账号登录即可连接',
     clash: '支持（可导入 Clash、小火箭等兼容客户端）', subscription: '购买套餐后联系客服开通第三方客户端使用',
     ipClaim: '使用原生 IP（品牌说明）',
     streaming: 'YouTube、Netflix、Disney+、Hulu、HBO、TikTok（品牌说明）', ai: 'ChatGPT、Gemini（品牌说明）',
     coupon: { code: 'AMM', discount: '8 折', applies: '资料未逐项列出（以结算页为准）', excludes: '年付；轻量B版、147 永久套餐官网标注不支持优惠打折', limit: '新用户专享' },
     support: '工单、Telegram', supportHours: '7×24 小时运维支持', refund: '特殊商品不支持退款', trial: '无免费试用',
     payment: '支付宝、微信、USDT（超过 ¥500 的套餐如一次性支付不成功，需联系人工客服）', aff: 'https://eszqd.guangzssytt.cyou/#/?code=nnRRD56A',
     tests: [],
     editorial: [
       '光速云的半年付定价偏离常规：极速A版季付 ¥74、半年付只要 ¥94，无界A版季付 ¥398、半年付 ¥567，半年付都远低于两个季付之和；只有量子B版（¥375 对 ¥396）比例接近。下单前建议在结算页再核对一次。',
       '按年付计算，流光C版 ¥249 含每月 268 GB，约 ¥0.077/GB，是四档里单价最低的；按月付计算，无界A版约 ¥0.147/GB，反而高于量子B版的约 ¥0.120/GB，大档位不一定更便宜。',
       '节点登记为“60+”，已标数量的地区合计 57 个，其余地区未标数量。退款条款只写“特殊商品不支持退款”，没有说明哪些属于特殊商品；资料库暂无它的测速资料。',
     ],
     pitch: '光速云适合需要固定出口 IP 或多国出口的用户：定制套餐提供美国原生家宽静态 IP，节点除常用五地区外还登记了英、法、德、土耳其、泰国、巴西等。入门极速A版月付 ¥25 含 168 GB，年付 ¥179 折合约 ¥0.089/GB，并且官方客户端支持 Linux 系统。',
     faq: [
       { q: '每月 500 GB 左右该选哪档？', a: '量子B版每月 568 GB，月付 ¥68、季付 ¥198、半年付 ¥375、年付 ¥667。如果只需要 250 GB 左右，流光C版每月 268 GB、月付 ¥34 更合适。' },
       { q: '优惠码 AMM 能用在年付上吗？', a: '不能。AMM 为 8 折、新用户专享，资料写明不适用年付；轻量B版和 147 永久套餐官网也标注不支持优惠打折。' },
       { q: '支付超过 ¥500 的套餐失败怎么办？', a: '资料提示，超过 ¥500 的套餐如一次性支付不成功，需要联系人工客服操作。客服渠道为工单和 Telegram，提供 7×24 小时运维支持。' },
     ],
     fits: ['需要美国原生家宽静态 IP 的读者（定制套餐 ¥680/月）', '需要 Linux 客户端或欧洲、土耳其、巴西等出口的读者', '愿意年付、看重每 GB 单价的读者（流光C版年付约 ¥0.077/GB）'],
     notFits: ['想把优惠码用在年付上的读者（AMM 不适用年付）', '需要先看测速资料再决定的读者（暂无）'],
     limitations: ['暂无测速资料', '部分地区节点数未标注', '“特殊商品”的退款范围未说明', '超过 ¥500 的订单可能需人工客服协助支付'],
     conflicts: ['极速A版、流光C版、无界A版的半年付（¥94、¥147、¥567）远低于各自两个季付之和（¥148、¥192、¥796），只有量子B版比例接近，待品牌方确认。'],
     verifiedAt: V,
    },
    {
     slug: 'u1s1', name: 'U1S1（有一说一）', en: 'U1S1', aliases: ['有一说一'], order: 20,
     founded: '2023 年',
     positioning: '大流量档位的专线机场，最低 ¥20/月含 120 GB，最高每月 1500 GB',
     lineType: 'BGP 三网智能优化 + IEPL 专线出口', protocols: 'Shadowsocks、VLESS', multiplier: '1x',
     regions: [{ name: '香港', count: 20 }, { name: '美国', count: 14 }, { name: '日本', count: 14 }, { name: '新加坡', count: 10 }, { name: '台湾', count: 5 }, { name: '马来西亚', count: 2 }, { name: '俄罗斯', count: 1 }],
     nodeTotal: 66, nodeSource: '品牌资料',
     nodeNote: '2026-04-04 品牌方测速样本为 58 个节点，美国、日本各 10 个，与现登记分布不同',
     plans: [
       { name: '普通人真够了包', gb: 120, m: 20, q: 54, h: 102, y: 192 },
       { name: '你以为用不到包', gb: 300, m: 40, q: 108, h: 204, y: 384 },
       { name: '瘾大就拉满包', gb: 700, m: 100, q: 270, h: 510, y: 960 },
       { name: '我全都要包', gb: 1500, m: 180, q: 486, h: 918, y: 1728 },
     ],
     longTerm: '季付 9 折、半年付 85 折、年付 8 折（资料未列出两年付、三年付）',
     packs: [
       { name: '就是好用包', kind: '年付小包', detail: '60 GB/月', price: '¥96/年' },
       { name: '定制包', kind: '独享/定制', detail: '流量按需定制', price: '¥600/月' },
     ],
     trafficRules: ['每自然月自动重置流量', '所有套餐不限速（品牌说明）', '每两个月额外增加 200 兆带宽（品牌说明）'],
     devices: '不限同时在线设备数', systems: 'Windows、macOS、iOS、Android、路由器', usage: '官方客户端，账号登录即可连接',
     clash: '支持（可导入 Clash、小火箭等兼容客户端）', subscription: '购买套餐后联系客服开通第三方客户端使用',
     streaming: 'Netflix、Disney+、HBO、DAZN（品牌说明）', ai: 'ChatGPT、Claude、Midjourney（品牌说明）',
     coupon: { code: 'U1S1', discount: '8 折', applies: '资料未逐项列出（以结算页为准）', excludes: '就是好用包' },
     support: '工单、在线客服', supportHours: '工作时间在线', refund: '需通过工单咨询', trial: '资料未列出',
     payment: '支付宝、微信、USDT', aff: 'https://pkdj7.vipaff.cc/#/?code=YChFoeTg',
     tests: [
       { kind: '带宽测速', provider: '品牌方提供', datetime: '2026-04-04 12:55', tool: 'MiaoKo 测速机器人（32 线程），Shadowsocks 协议，珠海联通 9 Gbps 测试线路', lines: ['共 58 个节点（图中前 3 行为订阅信息，未计入）', '香港 20 个：速度中位数约 420 Mbps，TLS 延迟中位数 216 ms', '台湾 5 个：约 411 Mbps，251 ms', '日本 10 个：约 398 Mbps，254 ms', '新加坡 10 个：约 408 Mbps，246 ms', '美国 10 个：约 216 Mbps，344 ms', '马来西亚 2 个：约 85 Mbps，457 ms；俄罗斯 1 个：约 82 Mbps，412 ms', '异常：美国-10 速度为 0，马来西亚-02 仅 1.84 KB/s'] },
     ],
     editorial: [
       'U1S1 的长周期折扣严格按比例执行：以“我全都要包”为例，月付 ¥180，季付 ¥486、半年付 ¥918、年付 ¥1728，正好是 9 折、85 折、8 折。年付折算约 ¥0.096/GB，四档的价格与流量组合和本站全球云条目一致。',
       '品牌方测速时间为 2026-04-04 12:55，是中午时段而非晚高峰，且只测了 58 个节点：美国、日本各 10 个，而现登记为各 14 个。这份记录距今已有约八个月，只能作为历史资料参考。',
       '这次测速各主要地区速度中位数多在 400 Mbps 左右，TLS 延迟中位数在 216–457 ms 之间；美国-10 速度为 0，马来西亚-02 只有 1.84 KB/s。“每两个月额外增加 200 兆带宽”属于品牌说明，资料中没有对应数据。',
     ],
     pitch: 'U1S1 面向流量消耗大的用户：最高档每月 1500 GB，年付 ¥1728 折合约 ¥0.096/GB，按自然月重置。66 个节点覆盖七个地区，含俄罗斯 1 个、马来西亚 2 个。长周期折扣规则清楚（季付 9 折、半年付 85 折、年付 8 折），但客服只在工作时间在线，夜间遇到问题需等待。',
     faq: [
       { q: '流量需求不大，入门档多少钱？', a: '“普通人真够了包”每月 120 GB，月付 ¥20、季付 ¥54、半年付 ¥102、年付 ¥192。需要更少流量的话，“就是好用包”每月 60 GB、¥96/年。' },
       { q: '优惠码 U1S1 有什么限制？', a: '优惠码 U1S1 为 8 折，资料写明不适用“就是好用包”这一年付小包，其他排除项未列出。在结算页填写，实付金额以结算页显示为准。' },
       { q: '流量什么时候重置？', a: '周期套餐按每个自然月自动重置流量，而不是从购买日起算。月中购买时，首次重置会发生在下一个自然月开始时，计划用量时需要考虑这一点。' },
     ],
     fits: ['每月用量 700 GB 以上的读者（最高 1500 GB）', '需要俄罗斯、马来西亚出口的读者', '习惯按季或半年付款、看重固定折扣比例的读者'],
     notFits: ['需要夜间客服的读者（工作时间在线）', '需要近期测速资料的读者（现有资料为 2026-04）'],
     limitations: ['测速资料为 2026-04 品牌方资料，时段为中午', '退款需通过工单咨询，未公布条款', '免费试用资料未列出', '马来西亚、俄罗斯节点较少（2 个、1 个）'],
     conflicts: ['登记 66 个节点（美国 14、日本 14）；2026-04-04 测速样本为 58 个（美国 10、日本 10）。'],
     verifiedAt: V,
    },
    {
     slug: 'jilianyun', name: '极连云', en: '暂无资料', order: 21,
     founded: '资料未列出',
     positioning: '面向跨境电商、外贸与跨国公司的多地区专线机场，最低月付 ¥18 含 100 GB',
     lineType: '全 IPLC 专线', protocols: '资料未列出', multiplier: '全节点 1x',
     regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 10 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }, { name: '泰国', count: 1 }, { name: '德国', count: 1 }, { name: '法国', count: 1 }, { name: '英国', count: 1 }, { name: '土耳其', count: 1 }],
     nodeTotal: 50, nodeSource: '品牌资料表与官网套餐页截图',
     nodeNote: '品牌写“50+”；已标数量的地区合计 65 个，马来西亚、韩国官网未标数量',
     plans: [
       { name: '基础套餐', gb: 100, m: 18, q: 51.3, h: 97.2, y: 183.6 },
       { name: '进阶套餐', gb: 200, m: 32, q: 102, h: 194, y: 367 },
       { name: '旗舰套餐', gb: 500, m: 61, q: 183, h: 366, y: 732 },
       { name: '尊享套餐', gb: 1000, m: 122, q: 410.4, h: 777.6, y: 1468.8, note: '季付、半年付、年付均高于对应月数的月付总和' },
     ],
     longTerm: '资料未列出两年付、三年付',
     packs: [
       { name: '限时年付套餐体验', kind: '年付小包', detail: '60 GB/月；限时套餐，官网提示福建、新疆用户谨慎下单，不保证能用', price: '¥96/年' },
       { name: '不限时套餐', kind: '不限时流量包', detail: '600 GB，一次性购买，购买后不自动重置', price: '¥399' },
     ],
     trafficRules: ['季付以上从购买日起每 30 天自动更新流量（月付规则资料未列出）', '晚高峰不限速，最大 2.5 Gbps（品牌说明）'],
     devices: '不限客户端数量', systems: 'Windows、macOS、iOS、Android', usage: '官方客户端，账号登录即可连接',
     clash: '支持（可导入 Clash、小火箭等兼容客户端）', subscription: '订阅链接不在用户中心直接显示，需联系客服获取；请勿外传',
     ipClaim: '使用原生 IP（品牌说明）',
     streaming: '解锁各大流媒体；跨境 / 社交：TikTok（品牌说明）', ai: 'ChatGPT（品牌说明）',
     coupon: { code: 'JLY888', discount: '8 折', applies: '资料未逐项列出（以结算页为准）' },
     support: '资料未列出', supportHours: '资料未列出', refund: '不接受退款', trial: '无免费试用',
     payment: '资料未列出', aff: 'https://kdjhao.jlyvipaff.com/#/?code=Y3Wiil8j',
     tests: [],
     editorial: [
       '极连云的长周期价格没有统一规则：基础套餐季付、半年付、年付分别相当于月付的 95%、90%、85%；旗舰套餐完全没有折扣；尊享套餐季付 ¥410.4、半年付 ¥777.6、年付 ¥1468.8 都高于对应月数的月付总和。',
       '按月付计算，基础套餐约 ¥0.18/GB，旗舰套餐与尊享套餐都约为 ¥0.122/GB，500 GB 档与 1000 GB 档单价相同。不限时套餐 600 GB ¥399，约 ¥0.665/GB，适合用量少又不想按月付费的人。',
       '流量规则只写明“季付以上从购买日起每 30 天自动更新”，月付如何重置资料未写。协议、客服渠道、付款方式、成立时间均未列出，资料库也暂无测速资料。',
     ],
     pitch: '极连云的定位偏向跨境电商与外贸：品牌称使用原生 IP，并单独列出 TikTok，节点除香港、日本等常用地区外还有德国、法国、英国、泰国、土耳其各 1 个。入门基础套餐月付 ¥18 含 100 GB，适合先小额试用；但长周期价格结构不规则，客服与付款信息也未公开。',
     faq: [
       { q: '买季付或年付比月付更省吗？', a: '要看档位。基础套餐年付 ¥183.6 约为月付 12 个月的 85%；旗舰套餐各周期都是月付的整数倍；尊享套餐季付 ¥410.4 反而高于 3 个月月付 ¥366。' },
       { q: '福建、新疆用户能买年付体验套餐吗？', a: '官网对“限时年付套餐体验”（60 GB/月，¥96/年）提示福建、新疆用户谨慎下单，不保证能用。极连云不接受退款，这两地用户下单前需慎重。' },
       { q: '怎么获取订阅链接导入 Clash？', a: '订阅链接不在用户中心直接显示，需要联系客服获取，之后可导入 Clash、小火箭等兼容客户端。品牌提醒订阅链接不要外传，以免节点拥挤。' },
     ],
     fits: ['跨境电商、外贸等需要 TikTok 与原生 IP 的用户（品牌说明）', '需要德国、法国、英国、泰国、土耳其出口的读者', '预算有限、想先月付 ¥18 试用的读者'],
     notFits: ['福建、新疆用户（年付体验套餐官网提示不保证能用）', '想通过长周期省钱的尊享套餐用户', '需要退款保障的读者（不接受退款）'],
     limitations: ['暂无测速资料', '协议、客服、付款方式、成立时间未列出', '不接受退款、无免费试用', '欧洲、泰国、土耳其各仅 1 个节点'],
     conflicts: ['尊享套餐季付 ¥410.4、半年付 ¥777.6、年付 ¥1468.8 均高于月付 ¥122 对应的 ¥366、¥732、¥1464；进阶套餐季付 ¥102、半年付 ¥194 也高于 ¥96、¥192，待品牌方确认。'],
     verifiedAt: V,
    },
    {
     slug: 'guangnianti', name: '光年梯', en: '暂无资料', order: 22,
     founded: '资料未列出',
     positioning: '低单价专线机场，入门版 ¥18/月含 110 GB，约 ¥0.16/GB',
     lineType: 'IPLC / IEPL 专线，独享专线为 IEPL', protocols: '资料未列出', multiplier: '全节点 1x',
     regions: [],
     nodeTotal: 50, nodeSource: '品牌资料表与站长确认',
     nodeNote: '品牌写“50+”；各地区节点数资料未列出（地区：香港、台湾、日本、新加坡、马来西亚、美国）',
     plans: [
       { name: '入门版', gb: 110, m: 18, q: 50, h: 90, y: 160 },
       { name: '晋级版', gb: 220, m: 34, q: 100, h: 180, y: 320 },
       { name: '专业版', gb: 450, m: 68, q: 200, h: 375, y: 667 },
       { name: '至尊版', gb: 900, m: 130, q: 390, h: 702, y: 1248 },
     ],
     longTerm: '两年付 7 折、三年付 6 折（具体价格资料未列出）',
     packs: [
       { name: '年付限时套餐', kind: '年付小包', detail: '50 GB/月，限时套餐', price: '¥89/年' },
       { name: '独享私人专线节点（IEPL）', kind: '独享/定制', detail: '500 GB/月，独立带宽与公网 IP', price: '¥680/月' },
     ],
     trafficRules: ['季付及以上每 30 天自动重置流量（月付规则资料未列出）', '晚高峰不限速，最高 2.5 Gbps（品牌说明）'],
     devices: '不限同时在线设备数', systems: 'Windows、macOS（Intel 与 Apple Silicon）、iOS、Android、路由器', usage: '官方客户端，账号登录即可连接',
     clash: '支持（可导入 Clash、小火箭等兼容客户端）', subscription: '订阅链接不在用户中心直接显示，需联系客服获取；请勿外传',
     ipClaim: '使用原生 IP（品牌说明）',
     streaming: 'Netflix、Disney+、TikTok（品牌说明）', ai: 'ChatGPT（品牌说明）',
     coupon: { code: 'GN888', discount: '资料未列出', applies: '资料未逐项列出（以结算页为准）', limit: '可与年付优惠叠加' },
     support: '资料未列出', supportHours: '资料未列出', refund: '不提供退款', trial: '资料未列出',
     payment: '资料未列出', aff: 'https://ggmq.gntaff.com/#/?code=ntDL4Jt7',
     tests: [],
     editorial: [
       '光年梯四档周期套餐的年付约为月付 12 个月总价的 74%–82%：入门版 ¥160 对 ¥216，专业版 ¥667 对 ¥816。季付折扣则很小，至尊版季付 ¥390 正好等于 3 个月月付。',
       '年付限时套餐每月 50 GB、¥89/年，折合每月约 ¥7.4，是它入场门槛最低的选项，但标注为限时。两年付 7 折、三年付 6 折只给出折扣，未列具体金额。',
       '资料缺口较多：只列了六个节点地区和“50+”总数，没有各地区节点数，也没有协议、客服渠道、付款方式、试用政策和成立时间，优惠码 GN888 的折扣幅度同样未写明，资料库暂无测速资料。',
     ],
     pitch: '光年梯适合用 Apple Silicon Mac 或路由器、预算又偏紧的用户：官方客户端登记支持这两类设备，入门版月付 ¥18 含 110 GB。需要独立公网 IP 的可选 IEPL 独享专线 ¥680/月。优惠码 GN888 可与年付优惠叠加，但折扣幅度、客服渠道和各地区节点数资料都未写明。',
     faq: [
       { q: '入门版年付折合每月多少钱？', a: '入门版每月 110 GB，年付 ¥160，折合约 ¥13.3/月、约 ¥0.121/GB；月付 ¥18 约 ¥0.164/GB。资料写明优惠码 GN888 可与年付优惠叠加。' },
       { q: '优惠码 GN888 打几折？', a: '资料只写了 GN888 可与年付优惠叠加，没有列出具体折扣和适用范围。下单时在结算页优惠码栏填写，实付金额以结算页显示为准。' },
       { q: '月付用户的流量怎么重置？', a: '资料只写明季付及以上每 30 天自动重置流量，月付的重置方式没有说明，购买前建议向品牌确认。另外光年梯不提供退款。' },
     ],
     fits: ['使用 Apple Silicon Mac 或路由器的读者', '需要 IEPL 独享专线与独立公网 IP 的读者（¥680/月）', '准备年付、看重单价的读者（入门版年付约 ¥0.121/GB）'],
     notFits: ['需要了解各地区节点数量的读者（未列出）', '需要退款保障的读者（不提供退款）', '只想季付的读者（季付折扣很小）'],
     limitations: ['暂无测速资料', '各地区节点数、协议、客服、付款方式未列出', '优惠码折扣幅度未列出', '不提供退款'],
     verifiedAt: V,
    },
  {
     slug: 'yuzhouyun', name: '宇宙云', en: 'YuZhou', order: 23,
     founded: '暂无资料',
     positioning: '全 IEPL 专线、低单价机场，入门档约 ¥0.16/GB，长周期可选到三年付',
     lineType: 'IEPL 专线', protocols: 'VLESS', multiplier: '全节点 1x，品牌称晚高峰不降速',
     regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 10 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }, { name: '韩国', count: 3 }],
     nodeTotal: 50, nodeSource: '品牌资料',
     nodeNote: '品牌写“50+”；已登记的六个地区合计 63 个，另列马来西亚、越南、菲律宾、泰国、印度、英国、法国、德国、阿根廷等地区，但未给出节点数',
     plans: [
       { name: '行星基础版', gb: 160, m: 25, q: 70, h: 130, y: 230, y2: 430, y3: 600 },
       { name: '恒星标准版', gb: 300, m: 50, q: 140, h: 260, y: 480, y2: 940, y3: 1180 },
       { name: '星系专业版', gb: 700, m: 100, q: 285, h: 520, y: 980, y2: 1880, y3: 2380 },
       { name: '寰宇旗舰版', gb: 1500, m: 200, q: 570, h: 1020, y: 1980, y2: 3680, y3: 5000 },
     ],
     longTerm: '四档周期套餐均列出两年付、三年付具体价格',
     packs: [
       { name: '星云年付小包', kind: '年付小包', detail: '60 GB/月（两年付 ¥190、三年付 ¥280）', price: '¥96/年' },
       { name: '星云年付尊享版', kind: '年付小包', detail: '100 GB/月', price: '¥188/年' },
       { name: '行星基础版·不限时', kind: '不限时流量包', detail: '120 GB，流量不过期，用完为止', price: '¥110' },
       { name: '恒星标准版·不限时', kind: '不限时流量包', detail: '240 GB，流量不过期，用完为止', price: '¥220' },
       { name: '家宽定制套餐', kind: '独享/定制', detail: '独享原生 IP，可选地区与节点，细节以客服报价为准', price: '¥600（一次性）' },
     ],
     trafficRules: ['每 30 天刷新流量', '流量用完可购买重置', '不限速，品牌称晚高峰不降速'],
     devices: '不限同时在线设备数', systems: 'Windows、macOS、iOS、Android、Linux', usage: '官方客户端，账号登录即可连接',
     clash: '支持（亦可导入小火箭等兼容客户端）', subscription: '订阅链接不在用户中心直接显示，需联系客服获取',
     streaming: 'Netflix、Disney+、HBO、YouTube、Hulu、BBC iPlayer、Amazon Prime Video、TikTok（品牌说明）', ai: 'ChatGPT、Gemini（品牌说明）',
     coupon: { code: 'YUZHOU553', discount: '8 折', applies: '行星、恒星、星系、寰宇四款常规套餐', excludes: '星云年付小包、不限时套餐', limit: '新用户专享' },
     support: '在线客服', supportHours: '每日 10:00–22:00', refund: '暂无资料', trial: '暂无资料',
     payment: '暂无资料', aff: 'https://wzjc.yuzoucloud.cc/#/?code=5LyV2wPs',
     tests: [],
     pitch: '宇宙云把周期拉到了三年付且每档都标出具体价格，行星基础版三年 ¥600，折合每月约 ¥16.7、每 GB 约 ¥0.10。确定会长期续费、又想要 IEPL 专线和 Linux 客户端的用户可以重点比较；需要独享原生 IP 的，还可以向客服询问一次性 ¥600 的家宽定制方案。',
     faq: [
       { q: '宇宙云每月用 300 GB 左右，选哪一档更划算？', a: '恒星标准版正好 300 GB/月、月付 ¥50，但每 GB 约 ¥0.167，反而高于行星基础版的约 ¥0.156。用量稍有余量的话，可比较星系专业版 700 GB ¥100。' },
       { q: '优惠码 YUZHOU553 能用在小包和不限时套餐上吗？', a: '不能。资料写明 8 折只适用行星、恒星、星系、寰宇四款常规套餐，星云年付小包和不限时套餐不参与，且仅限新用户。' },
       { q: '宇宙云的订阅链接在哪里看？', a: '订阅链接不在用户中心直接显示，需要联系在线客服获取。客服时间为每日 10:00–22:00，夜间购买可能要等到次日上午才能拿到。' },
     ],
     editorial: [
       '宇宙云四档周期套餐都给出了两年付和三年付的具体价格，这在资料中比较少见。按三年付计算，行星基础版每月约 ¥16.7，寰宇旗舰版 ¥5000 折合每月约 ¥139、每 GB 约 ¥0.093。',
       '阶梯单价并不是越大越便宜：恒星标准版每 GB 约 ¥0.167，高于入门的行星基础版（约 ¥0.156）；到星系 700 GB（约 ¥0.143）和寰宇 1500 GB（约 ¥0.133）才明显下降。',
       '资料中节点测速一栏为“待观察”，本站没有宇宙云的任何测速记录；“晚高峰不降速”和各流媒体、AI 工具的可用性都只是品牌说明，品牌自己也注明不作持续保证。',
     ],
     fits: ['确定长期续费、想锁定两年或三年价格的用户', '需要 Linux 客户端的用户', '需要独享原生 IP、愿意走家宽定制的用户（以客服报价为准）'],
     notFits: ['需要夜间客服的用户（每日 10:00–22:00）', '想在用户中心直接复制订阅链接的用户', '需要先看测速记录再决定的用户（暂无）'],
     limitations: ['暂无任何测速记录', '成立时间、付款方式、退款规则资料均未列出', '除六个地区外，其余地区节点数未给出'],
     verifiedAt: V,
    },
    {
     slug: 'ermaoyun', name: '二猫云', en: '2mao', order: 24,
     founded: '暂无资料',
     positioning: '低单价、主打长期稳定的专线机场，白猫套餐 ¥20/月含 130 GB',
     lineType: 'IPLC / IEPL 专线', protocols: '暂无资料', multiplier: '全节点 1x，品牌称晚高峰不降速',
     regions: [{ name: '香港', count: 20 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }, { name: '台湾', count: 5 }],
     nodeTotal: 50, nodeSource: '品牌资料（5 个地区合计 55 个）',
     nodeNote: '品牌写“50+”',
     plans: [
       { name: '白猫套餐', gb: 130, m: 20, q: 57, h: 108, y: 204 },
       { name: '橘猫畅玩版', gb: 230, m: 40, q: 114, h: 216, y: 408 },
       { name: '牛奶猫尊享版', gb: 430, m: 80, q: 228, h: 432, y: 816 },
       { name: '黑猫重度用户版', gb: 850, m: 160, q: 456, h: 864, y: 1632 },
     ],
     longTerm: '季付 95 折、半年付 9 折、年付 85 折；资料未列出两年付、三年付',
     packs: [
       { name: '二猫年付小包', kind: '年付小包', detail: '60 GB/月', price: '¥96/年' },
       { name: '不限时套餐', kind: '不限时流量包', detail: '100 GB，流量不过期，用完为止', price: '¥100' },
       { name: '不限时套餐加大版', kind: '不限时流量包', detail: '200 GB，流量不过期，用完为止', price: '¥199' },
       { name: '美国家宽定制', kind: '独享/定制', detail: '500 GB/月，原生家宽静态 IP', price: '¥700/月' },
     ],
     trafficRules: ['每 30 天自动刷新流量', '品牌称晚高峰不降速，单节点峰值 2.5 Gbps'],
     devices: '不限设备（电脑、手机、路由器可同时在线）', systems: 'Windows、macOS、iOS、Android', usage: '官方客户端，账号登录即可连接',
     clash: '支持（亦可导入小火箭等兼容客户端）', subscription: '购买套餐后联系客服开通第三方客户端使用',
     ipClaim: '使用原生 IP（品牌宣称，待核实）',
     streaming: 'Netflix、Disney+、HBO Max、Hulu、YouTube Premium、TikTok（品牌说明）', ai: 'ChatGPT、Claude、Midjourney（品牌说明）',
     coupon: { code: 'ermao888', discount: '85 折', applies: '资料未逐项列出（以结算页为准）', excludes: '二猫年付小包' },
     support: '暂无资料', supportHours: '暂无资料', refund: '暂无资料', trial: '暂无资料',
     payment: '暂无资料', aff: 'https://waaa.2maoyunaff.cc/#/?code=eWzdVBUV',
     tests: [],
     pitch: '二猫云的便宜集中在入门档：白猫套餐 ¥20 含 130 GB，每 GB 约 ¥0.154，档位越高单价反而越贵。每月用量在 130 GB 以内、常用 AI 对话与绘图工具的用户比较合适，年付还能再享 85 折；在美国做业务、需要家宽静态 IP 的，可以看美国家宽定制。',
     faq: [
       { q: '二猫云每月 300 GB 左右该买哪一档？', a: '橘猫畅玩版只有 230 GB，不够用；牛奶猫尊享版 430 GB、月付 ¥80。也可以白猫套餐搭配 100 GB 不限时套餐（¥100）补充，按实际用量比较总价。' },
       { q: '二猫云怎么用 Clash 或小火箭？', a: '购买套餐后联系客服，由客服开通第三方客户端使用，之后可导入 Clash、小火箭等兼容客户端；也可以直接用官方客户端账号登录。' },
       { q: '优惠码 ermao888 能和年付折扣一起用吗？', a: '资料只写明 85 折、不适用二猫年付小包，没有说明能否与年付 85 折叠加，也未逐项列出适用套餐，实付金额以结算页显示为准。' },
     ],
     editorial: [
       '二猫云的阶梯定价与多数品牌相反：白猫每 GB 约 ¥0.154，橘猫约 ¥0.174，牛奶猫约 ¥0.186，黑猫约 ¥0.188。用量大的用户买高档并不省钱，按需组合低档套餐与不限时包可能更划算。',
       '长周期折扣写得很清楚（季付 95 折、半年付 9 折、年付 85 折），四档价格都与这个比例吻合。年付小包 ¥96/年含 60 GB/月，折合每 GB 约 ¥0.133，比白猫月付还低。',
       '品牌定位写“主打长期稳定”，但资料中测速一栏为“待观察”，本站没有任何测速记录可以对应这一说法；客服渠道、客服时间、付款方式和退款规则也都没有登记。',
     ],
     fits: ['每月用量在 130 GB 以内、看重入门价的用户', '需要 Claude、Midjourney 的用户（品牌说明）', '需要美国家宽静态 IP 的用户（¥700/月）'],
     notFits: ['每月用量很大、期待高档位单价更低的用户', '需要 Linux 客户端的用户（资料未列出）', '需要先了解客服与退款规则的用户'],
     limitations: ['暂无任何测速记录', '协议、客服、付款方式、退款规则资料均未列出', '优惠码适用范围未逐项列出'],
     verifiedAt: V,
    },
    {
     slug: 'yifanyun', name: '一翻云', en: '1fly', order: 25,
     founded: '暂无资料',
     positioning: '全 IEPL 专线、超低单价机场，轻享版 ¥20/月含 150 GB',
     lineType: '全 IEPL 专线', protocols: '暂无资料', multiplier: '暂无资料',
     regions: [],
     nodeTotal: 50, nodeSource: '品牌资料（香港、台湾、日本、新加坡、美国、英国共 6 个地区）',
     nodeNote: '品牌写“50+”；未给出各地区节点数',
     plans: [
       { name: '轻享版', gb: 150, m: 20, q: 55, h: 98, y: 168, y2: 298, y3: 398 },
       { name: '舒享版', gb: 350, m: 35, q: 98, h: 178, y: 298, y2: 538, y3: 698 },
       { name: '尊享版', gb: 600, m: 55, q: 155, h: 288, y: 498, y2: 888, y3: 1188 },
       { name: '极致版', gb: 1200, m: 95, q: 268, h: 498, y: 888, y2: 1588, y3: 2188 },
     ],
     longTerm: '四档周期套餐均列出两年付、三年付具体价格',
     packs: [
       { name: '98¥·年付小包', kind: '年付小包', detail: '60 GB/月（两年付 ¥188、三年付 ¥268）', price: '¥98/年' },
       { name: '轻享版·不限时包', kind: '不限时流量包', detail: '100 GB，流量不过期，用完为止', price: '¥100' },
       { name: '舒享版·不限时包', kind: '不限时流量包', detail: '250 GB，流量不过期，用完为止', price: '¥200' },
       { name: '尊享版·不限时包', kind: '不限时流量包', detail: '500 GB，流量不过期，用完为止', price: '¥400' },
     ],
     trafficRules: ['资料未写明周期套餐的流量重置方式', '不限速，品牌称单节点 2 Gbps、晚高峰 0 丢包'],
     devices: '不限同时在线设备数', systems: '暂无资料', usage: '官方客户端，账号登录即可连接',
     clash: '支持（亦可导入小火箭等兼容客户端）', subscription: '订阅链接不在用户中心直接显示，需联系客服获取',
     ipClaim: '使用原生住宅 IP（品牌宣称，待核实）',
     streaming: 'Netflix、Disney+、HBO Max、YouTube、Spotify、Hulu、TikTok（品牌说明）', ai: 'ChatGPT、Copilot、Gemini（品牌说明）',
     coupon: { code: '1FLYYUN', discount: '9 折', applies: '四个常规套餐全部周期，以及三个不限时包', excludes: '98¥·年付小包', limit: '新用户专享' },
     support: '暂无资料', supportHours: '暂无资料', refund: '暂无资料', trial: '无免费试用',
     payment: '暂无资料', aff: 'https://wzjc.1flyunaff.cc/#/?code=6kvuXWSh',
     tests: [],
     pitch: '一翻云的单价随档位明显下降：轻享版每 GB 约 ¥0.133，极致版 1200 GB 月付 ¥95 约 ¥0.079，选三年付还能压到约 ¥0.051。每月流量需求大、又能接受长期预付的用户值得比较；偶尔才用的人，可以考虑流量不过期的不限时包，新用户 9 折也覆盖这些包。',
     faq: [
       { q: '一翻云偶尔才用，买周期套餐还是不限时包？', a: '不限时包流量不过期、用完为止：100 GB ¥100、250 GB ¥200、500 GB ¥400。新用户使用 1FLYYUN 可打 9 折，100 GB 包结算约 ¥90。' },
       { q: '一翻云的年付小包划算吗？', a: '98¥·年付小包每月 60 GB，折合每 GB 约 ¥0.136，与轻享版月付（约 ¥0.133）接近；而轻享版年付 ¥168 每月 150 GB，每 GB 约 ¥0.093，且小包不能用优惠码。' },
       { q: '一翻云怎么拿到订阅链接？', a: '订阅链接不在用户中心直接显示，需要联系客服获取，之后可导入 Clash、小火箭等兼容客户端。资料提醒不要外传订阅链接，以免被盗用导致节点拥挤。' },
     ],
     editorial: [
       '一翻云四档周期套餐的单价下降幅度在资料中很明显：月付从轻享版约 ¥0.133/GB 降到极致版约 ¥0.079/GB；极致版三年付 ¥2188 折合每月约 ¥60.8，每 GB 约 ¥0.051。',
       '年付小包反而不占优势：¥98/年、每月 60 GB，每 GB 约 ¥0.136，比轻享版年付（¥168，每 GB 约 ¥0.093）贵不少，也不参与 9 折。只需要少量流量时它的总价低，但单价并不低。',
       '资料缺项较多：没有各地区节点数、倍率、协议、支持系统、客服与付款方式，也没有测速记录。“单节点 2 Gbps、晚高峰 0 丢包”目前只有品牌说法可依。',
     ],
     fits: ['每月用量 600 GB 以上、看重每 GB 单价的用户', '能接受两年或三年预付的用户', '偶尔使用、想买不过期流量包的用户'],
     notFits: ['需要先了解倍率、协议、支持系统的用户（资料未列出）', '想先免费试用的用户（无免费试用）', '需要先看测速记录的用户（暂无）'],
     limitations: ['暂无任何测速记录', '各地区节点数、倍率、协议、支持系统资料均未列出', '客服、付款方式、退款规则资料均未列出'],
     verifiedAt: V,
    },
    {
     slug: 'edgenova', name: '边缘节点', en: 'EdgeNova', order: 26,
     founded: '暂无资料',
     positioning: '多地区专线、多设备友好的机场，入门 ¥22/月含 120 GB，另有 ¥15 体验月付小包',
     lineType: '全 IPLC 专线', protocols: '暂无资料', multiplier: '全节点 1x，品牌称高峰不降速',
     regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 10 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }, { name: '韩国', count: 3 }],
     nodeTotal: 50, nodeSource: '品牌资料',
     nodeNote: '品牌写“50+”；已登记的六个地区合计 63 个，另列马来西亚、泰国、越南、英国、法国、德国等地区，但未给出节点数',
     plans: [
       { name: '极界·标准套餐', gb: 120, m: 22, q: 62, h: 118, y: 225 },
       { name: '极界·专享套餐', gb: 200, m: 35, q: 99.75, h: 189, y: 357 },
       { name: '极界·进阶套餐', gb: 250, m: 50, q: 145, h: 270, y: 510 },
       { name: '极界·高级套餐', gb: 499, m: 100, q: 290, h: 540, y: 1020 },
       { name: '极界·极限套餐', gb: 1000, m: 200, q: 580, h: 1080, y: 2040 },
       { name: '限时体验月付小包', gb: 50, m: 15, note: '限时体验，只有月付，不参加优惠活动' },
     ],
     longTerm: '两年付 8 折、三年付 75 折，长期有效（两年、三年具体价格资料未列出）',
     packs: [
       { name: '限时年付', kind: '年付小包', detail: '45 GB/月，每月自动刷新', price: '¥98/年' },
       { name: '永久不限时 100G', kind: '不限时流量包', detail: '100 GB，流量不过期，用完为止', price: '¥100' },
       { name: '永久不限时 450G', kind: '不限时流量包', detail: '450 GB，流量不过期，用完为止', price: '¥399' },
     ],
     trafficRules: ['年费小包每月自动刷新；周期套餐的重置方式资料未写明', '品牌称高峰不降速，峰值 2.5 Gbps'],
     devices: '不限同时在线设备数', systems: 'Windows、macOS、iOS、Android、Linux、路由器', usage: '官方客户端，账号登录即可连接',
     clash: '支持（亦可导入小火箭等兼容客户端）', subscription: '订阅链接不在用户中心直接显示，需联系客服获取',
     ipClaim: '使用原生 IP（品牌宣称，待核实）',
     streaming: 'Netflix、Disney+、HBO、YouTube、TikTok（品牌说明）', ai: 'ChatGPT、Gemini（品牌说明）',
     coupon: { code: 'VA888', discount: '资料未列出', applies: '资料未逐项列出（以结算页为准）', excludes: '限时体验月付小包' },
     support: '暂无资料', supportHours: '暂无资料', refund: '官方称退款规则后续公布', trial: '无免费试用；可购买 ¥15 体验月付小包',
     payment: '暂无资料', aff: 'https://work.edgenovaaff.cc/#/?code=nkZgzbw6',
     tests: [],
     pitch: '边缘节点允许先花 ¥15 买 50 GB 的体验月付小包，确认可用再升级，适合对新品牌心里没底的用户。系统支持里列出了 Linux 和路由器，出口地区覆盖韩国、东南亚和英法德；五档周期套餐中，200 GB 的专享套餐单价相对较低，每 GB 约 ¥0.175。',
     faq: [
       { q: '边缘节点的 ¥15 体验小包能用优惠码吗？', a: '不能。限时体验月付小包为 50 GB/月、¥15，资料写明不参加优惠活动，优惠码 VA888 也明确不适用于它。' },
       { q: '边缘节点每月 200–250 GB，选专享还是进阶？', a: '专享套餐 200 GB 月付 ¥35，进阶套餐 250 GB 月付 ¥50。多出的 50 GB 要多付 ¥15，单价从约 ¥0.175 升到约 ¥0.20，用量接近 200 GB 时专享更省。' },
       { q: '边缘节点买了不满意能退款吗？', a: '资料中官方只称退款规则后续公布，目前没有可依据的比例或期限。建议先用 ¥15 体验小包确认，再决定是否买长周期。' },
     ],
     editorial: [
       '边缘节点五档周期套餐中，专享套餐（200 GB，¥35）每 GB 约 ¥0.175，单价相对较低；进阶、高级、极限三档都在约 ¥0.20，与 ¥22 的标准套餐（约 ¥0.183）相比，大档位没有单价优势。',
       '季付折扣比例并不统一：标准、专享两档季付约为月付三个月的 95%，进阶、高级、极限三档约为 96.7%。半年付和年付则大致对应 9 折和 85 折。两年、三年付只给了折扣比例，没有具体价格。',
       '退款规则尚未公布、资料也没有测速记录，因此先用 ¥15 体验小包确认实际体验是更稳妥的顺序。资料另外提醒 edgenova.club 不是官网，购买时需核对域名。',
     ],
     fits: ['想先花 ¥15 小额体验的用户', '需要在路由器或 Linux 上使用的用户', '每月 200 GB 左右的用户（专享套餐单价较低）'],
     notFits: ['需要明确退款规则后才购买的用户', '每月用量很大、期待大档位单价更低的用户', '需要先看测速记录的用户（暂无）'],
     limitations: ['暂无任何测速记录', '退款规则未公布', '优惠码 VA888 折扣幅度资料未列出', '协议、客服、付款方式资料均未列出'],
     verifiedAt: V,
    },
    {
     slug: 'kexinyun', name: '可信云', en: '暂无资料', order: 27,
     founded: '暂无资料',
     positioning: '全 IEPL 专线、低门槛入门的机场，月付 ¥15 起含 60 GB',
     lineType: '全 IEPL 专线', protocols: '暂无资料', multiplier: '暂无资料',
     regions: [],
     nodeTotal: 60, nodeSource: '品牌资料（香港、台湾、日本、新加坡、美国、韩国，另有东南亚、印度、欧美）',
     nodeNote: '品牌写“60+”；未给出各地区节点数',
     plans: [
       { name: '基础版 Basic', gb: 150, m: 25, q: 71.25, h: 135, y: 255 },
       { name: '标准版 Standard', gb: 300, m: 50, q: 142.5, h: 270, y: 510 },
       { name: '专业版 Pro', gb: 600, m: 100, q: 285, h: 540, y: 1020 },
       { name: '旗舰版 Ultimate', gb: 1200, m: 200, q: 570, h: 1080, y: 2040 },
       { name: '月付小包', gb: 60, m: 15, note: '只有月付' },
     ],
     longTerm: '季付 95 折、半年付 9 折、年付 85 折、两年付 8 折、三年付 7 折（两年、三年具体价格资料未列出）',
     packs: [
       { name: '年费小礼包', kind: '年付小包', detail: '60 GB/月', price: '¥96/年' },
       { name: '轻量不限时', kind: '不限时流量包', detail: '50 GB，流量不过期，用完为止；仅限前 1 万名用户', price: '¥50' },
     ],
     trafficRules: ['资料未写明周期套餐的流量重置方式', '流量用完可重置，享 9 折', '所有套餐不限速（品牌说明）'],
     devices: '不限同时在线设备数', systems: '暂无资料', usage: '官方客户端，账号登录即可连接',
     clash: '支持（亦可导入小火箭等兼容客户端）', subscription: '购买套餐后联系客服开通第三方客户端使用',
     streaming: '解锁各大流媒体，另列 TikTok（品牌说明）', ai: 'ChatGPT、Gemini（品牌说明）',
     coupon: { code: 'kxy80', discount: '资料未列出', applies: '资料未列出（以结算页为准）' },
     support: '暂无资料', supportHours: '暂无资料', refund: '暂无资料', trial: '暂无资料；可购买 ¥15 月付小包',
     payment: '暂无资料', aff: 'https://work.kosingaff.com/#/?code=Ho0l8Dcm',
     tests: [],
     pitch: '可信云四档常规套餐严格按 ¥1 对 6 GB 线性定价，没有大档位折扣，选哪档只看用量即可。真正便宜的是年费小礼包：¥96/年每月 60 GB，折合 ¥8/月。每月几十 GB、愿意一次付一年的轻度用户比较合适，不想预付的可先买 ¥15 的月付小包。',
     faq: [
       { q: '可信云的 ¥15 月付小包和 ¥96 年费小礼包怎么选？', a: '两者都是每月 60 GB。月付小包 ¥15/月，每 GB 约 ¥0.25；年费小礼包 ¥96/年，折合每月 ¥8、每 GB 约 ¥0.133。确定会用满一年时年费小礼包更省。' },
       { q: '可信云的优惠码 kxy80 是几折、能用在哪些套餐？', a: '资料只给出优惠码 kxy80，折扣幅度和适用套餐都没有列出，实付金额以结算页显示为准，下单前请在结算页确认折扣是否生效。' },
       { q: '可信云流量用完了怎么办？', a: '资料写明流量用完可重置，重置享 9 折；也可以另买 50 GB 的轻量不限时包（¥50），但该包仅限前 1 万名用户。' },
     ],
     editorial: [
       '可信云四档常规套餐是完全线性的：150 GB ¥25、300 GB ¥50、600 GB ¥100、1200 GB ¥200，每 GB 都约 ¥0.167。长周期折扣比例统一，季付到年付的价格都与 95 折、9 折、85 折吻合。',
       '低门槛有两个入口：月付小包 ¥15（60 GB）和年费小礼包 ¥96/年（60 GB/月）。同样流量下，年费小礼包每月只要 ¥8，约为月付小包的一半多一点，差别在于是否愿意一次预付一年。',
       '资料缺项较多：英文名、倍率、协议、支持系统、各地区节点数、客服与退款都没有登记，优惠码也没写折扣幅度。流媒体一栏只写“解锁各大流媒体”，没有具体平台名单，也没有测速记录可供对照。',
     ],
     fits: ['每月用量 60 GB 左右、愿意年付的轻度用户', '想先花 ¥15 买一个月看看的用户', '多设备同时在线的用户（不限设备）'],
     notFits: ['想通过大档位降低单价的重度用户（线性定价）', '需要明确流媒体平台名单的用户', '需要先了解客服与退款规则的用户'],
     limitations: ['暂无任何测速记录', '优惠码折扣与适用范围资料未列出', '倍率、协议、支持系统、各地区节点数资料均未列出', '客服、付款方式、退款规则资料均未列出'],
     verifiedAt: V,
    },
    {
     slug: 'sujie', name: '速界', en: 'SuJie', order: 28,
     founded: '暂无资料',
     positioning: '低价入门、地区多的 IPLC 专线机场，¥15 可单月试用',
     lineType: '全 IPLC 专线', protocols: '暂无资料', multiplier: '全节点 1x，品牌称高峰不降速',
     regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 10 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }, { name: '韩国', count: 3 }],
     nodeTotal: 50, nodeSource: '品牌资料',
     nodeNote: '品牌写“50+”；已登记的六个地区合计 63 个，另列马来西亚、越南、菲律宾、泰国、印度、德国、英国、法国、阿根廷等地区，但未给出节点数',
     plans: [
       { name: '极速版', gb: 130, m: 25, q: 70, h: 130, y: 230 },
       { name: '超速版', gb: 260, m: 50, q: 142.5, h: 270, y: 560 },
       { name: '光速版', gb: 550, m: 99, q: 285, h: 540, y: 1080 },
       { name: '跃迁版', gb: 1000, m: 200, q: 570, h: 1080, y: 2040 },
       { name: '单月试用', gb: 50, m: 15, note: '只有月付，不参加优惠活动' },
     ],
     longTerm: '两年付 7 折、三年付 6 折（两年、三年具体价格资料未列出）',
     packs: [
       { name: '限时年付', kind: '年付小包', detail: '70 GB/月，可花 ¥10 重置流量', price: '¥90/年' },
     ],
     trafficRules: ['资料未写明周期套餐的流量重置方式', '不限速，品牌称高峰不降速，峰值 2.5 Gbps'],
     devices: '不限同时在线设备数', systems: 'Windows、macOS、iOS、Android、Linux', usage: '官方客户端，账号登录即可连接',
     clash: '支持（亦可导入小火箭等兼容客户端）', subscription: '订阅链接不在用户中心直接显示，需联系客服获取',
     ipClaim: '使用原生 IP（品牌宣称，待核实）',
     streaming: 'Netflix、Disney+、TikTok（品牌说明）', ai: 'ChatGPT（品牌说明）',
     coupon: { code: 'sujie888', discount: '8 折', applies: '资料未逐项列出（以结算页为准）', excludes: '单月试用' },
     support: '暂无资料', supportHours: '全天在线', refund: '暂无资料', trial: '有 ¥15 单月试用套餐（50 GB）',
     payment: '暂无资料', aff: 'https://work.speedworldaff.cc/#/?code=sRNgp64F',
     tests: [],
     pitch: '速界的亮点在两个小额选项：¥15 单月试用含 50 GB，以及 ¥90/年、每月 70 GB 的限时年付，后者每 GB 约 ¥0.107，比周期套餐便宜不少。需要韩国、欧洲或阿根廷出口、又想先低成本试用的用户可以考虑；客服标注全天在线，对夜间使用者也较友好。',
     faq: [
       { q: '速界的限时年付和极速版年付差在哪里？', a: '限时年付 ¥90/年、每月 70 GB，可花 ¥10 重置流量；极速版年付 ¥230、每月 130 GB。每月用量在 70 GB 以内时，限时年付总价低得多。' },
       { q: '速界超速版选半年付还是年付？', a: '按资料价格，超速版半年付 ¥270，两次合计 ¥540，低于年付 ¥560。下单前建议在结算页再核对一次，或向客服确认年付价格。' },
       { q: '速界单月试用能用 sujie888 打折吗？', a: '不能。¥15 单月试用（50 GB）资料写明不参加优惠活动，优惠码 sujie888 的 8 折也明确不适用于单月试用。' },
     ],
     editorial: [
       '速界周期套餐的年付折扣很不均匀：极速版年付 ¥230 约为月付全年的 77%，超速版 ¥560 约 93%，光速版 ¥1080 约 91%，跃迁版 ¥2040 为 85%。比价时不能套用同一个折扣比例。',
       '超速版的年付 ¥560 高于两次半年付（¥540），光速版年付 ¥1080 恰好等于两次半年付，长周期在这两档没有额外优惠。资料没有解释原因，本站按原数据登记，购买前建议以结算页为准。',
       '限时年付 ¥90/年含每月 70 GB，折合每 GB 约 ¥0.107，单价低于所有周期套餐月付（约 ¥0.18–0.20）。不过它标注“限时”，资料中也没有测速记录，节点表现只能等后续资料。',
     ],
     fits: ['每月 70 GB 以内、愿意年付的轻度用户', '想先花 ¥15 试一个月的用户', '需要韩国、欧洲、阿根廷等出口地区的用户'],
     notFits: ['需要 Claude、Gemini 的用户（AI 一栏只列 ChatGPT）', '想按统一折扣比例比价的用户', '需要先看测速记录的用户（暂无）'],
     limitations: ['暂无任何测速记录', '超速版年付高于两次半年付，原因未说明', '协议、客服渠道、付款方式、退款规则资料均未列出'],
     verifiedAt: V,
    },
  {
     slug: 'kuaili', name: '快狸', en: 'KuaiLi', order: 29,
     founded: '暂无资料',
     positioning: '全 IEPL 专线、低价入门的机场，最低月付 ¥15 含 50 GB，常规套餐月付 ¥22 起含 100 GB',
     lineType: '全 IEPL 专线', protocols: '暂无资料', multiplier: '全节点 1x，品牌称晚高峰不降速',
     regions: [{ name: '香港', count: 20 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }, { name: '美国', count: 10 }, { name: '台湾', count: 5 }, { name: '马来西亚', count: 2 }],
     nodeTotal: 50, nodeSource: '品牌资料',
     nodeNote: '品牌写“50+”；已给数量的六个地区合计 57 个，另列英国、法国、德国、土耳其、泰国、巴西等地区但未给出节点数',
     plans: [
       { name: '小狸基础版', gb: 100, m: 22, q: 62, h: 125, y: 255 },
       { name: '灵狸标准版', gb: 250, m: 35, q: 103, h: 208, y: 415 },
       { name: '夜狸强化版', gb: 500, m: 95, q: 290, h: 545, y: 1025 },
       { name: '天狸顶配版', gb: 1000, m: 180, q: 535, h: 1060, y: 2140 },
       { name: '月狸月付小套餐', gb: 50, m: 15, note: '仅月付' },
     ],
     longTerm: '四档常规套餐提供月付、季付、半年付、年付；资料未列出两年付、三年付',
     packs: [
       { name: '森狸年付小套餐', kind: '年付小包', detail: '30 GB/月', price: '¥120/年' },
     ],
     trafficRules: ['每 30 天自动刷新流量', '晚高峰不降速，单节点峰值至 2.5 Gbps（品牌说明）'],
     devices: '不限设备（电脑、手机、路由器可同时在线）', systems: '资料未逐项列出（设备说明提到电脑、手机、路由器）', usage: '官方客户端，账号登录即可连接',
     clash: '支持，另可导入小火箭（Shadowrocket）等兼容客户端', subscription: '购买套餐后联系客服，即可开通第三方客户端使用',
     ipClaim: '使用原生 IP（品牌说明）',
     streaming: 'Netflix、Disney+、HBO Max、YouTube、Spotify、Hulu、TikTok（品牌说明）', ai: 'ChatGPT、Copilot、Gemini（品牌说明）',
     coupon: { code: 'kuaili996', discount: '资料未列出', applies: '资料未列出（以结算页为准）' },
     support: '暂无资料', supportHours: '暂无资料', refund: '暂无资料', trial: '未见免费试用说明，品牌建议首次先买 ¥15 月付小套餐',
     payment: '暂无资料', aff: 'https://work.kuailicloud.cc/#/?code=Tmt2KQBn',
     tests: [],
     editorial: [
       '快狸的长周期优惠幅度很小：小狸基础版年付 ¥255，约为月付 12 个月总价 ¥264 的 96.6%；天狸顶配版年付 ¥2140 对比 ¥2160，只省 ¥20。只有夜狸强化版年付 ¥1025 约为 12 个月月付的 90%。',
       '按月付价折算，灵狸标准版 250 GB ¥35 约 ¥0.14/GB，比上一档小狸（约 ¥0.22/GB）和下一档夜狸（约 ¥0.19/GB）都低，是四档常规套餐里单价较低的一档。',
       '资料库没有列出快狸的客服渠道、付款方式和退款规则，节点测速一栏为“待观察”，优惠码 kuaili996 的折扣幅度也没有写明。购买前需要在官网和结算页自行确认这些信息。',
     ],
     fits: ['想先花 ¥15 试一个月、每月用量 50 GB 以内的读者', '每月用量约 250 GB、看重单价的读者（灵狸标准版）', '需要马来西亚或欧洲、土耳其等地区出口的读者（品牌资料列出）'],
     notFits: ['想靠年付拿到明显折扣的读者（多数档位年付仅省 1%–4%）', '需要先了解客服、付款与退款规则再下单的读者'],
     limitations: ['暂无任何测速记录', '客服渠道、付款方式、退款规则资料未列出', '优惠码折扣幅度资料未列出', '协议类型资料未列出'],
     conflicts: ['品牌定位写“覆盖 9 个地区”，节点地区列表却列出香港、台湾、日本、新加坡、美国、马来西亚、英国、法国、德国、土耳其、泰国、巴西等至少 12 个地区。'],
     pitch: '快狸适合想低门槛试用 IEPL 专线的读者：月狸小套餐 ¥15 就能用一个月 50 GB，不必预付长周期。用量稳定在 250 GB 上下的话，灵狸标准版月付 ¥35，折算约 ¥0.14/GB。品牌资料还列出马来西亚以及欧洲多国出口，且不限设备，路由器也能同时在线。',
     faq: [
       { q: '每月大约用 200 GB，选快狸哪一档？', a: '小狸基础版只有 100 GB，不够用；灵狸标准版每月 250 GB，月付 ¥35，能覆盖 200 GB 并留出余量，按月付价折算约 ¥0.14/GB。' },
       { q: '快狸能用 Clash 或小火箭吗？', a: '可以。资料写明支持导入 Clash、小火箭等兼容客户端，但需要购买套餐后联系客服开通第三方客户端使用；官方客户端则用账号登录即可。' },
       { q: '优惠码 kuaili996 能打几折？', a: '资料库只给出了优惠码 kuaili996，没有写明折扣幅度和适用套餐。在结算页优惠码栏填写后，实付金额以结算页显示为准。' },
     ],
     verifiedAt: V,
    },
    {
     slug: 'liulianyun', name: '榴莲云', en: '暂无资料', order: 30,
     founded: '2026 年 9 月',
     positioning: '2026 年 9 月上线的低价新机场，月付 ¥24 起含 140 GB，口号“吃着榴莲翻着墙”',
     lineType: 'IEPL / IPLC 专线', protocols: '暂无资料', multiplier: '暂无资料',
     regions: [],
     nodeTotal: 60, nodeSource: '品牌资料',
     nodeNote: '覆盖香港、台湾、日本、新加坡、美国 5 个地区，各地区节点数资料未列出',
     plans: [
       { name: '轻享包', gb: 140, m: 24 },
       { name: '畅享包', gb: 260, m: 40 },
       { name: '猫山王', gb: 420, m: 60 },
       { name: '大黑刺', gb: 750, m: 100 },
     ],
     longTerm: '资料只列出月付价格，未列出季付、半年付、年付',
     packs: [
       { name: '金枕小包·年付特惠版', kind: '年付小包', detail: '60 GB/月', price: '¥96/年' },
       { name: '防腐小榴莲', kind: '不限时流量包', detail: '100 GB，流量不过期，用完为止', price: '¥99' },
       { name: '防腐大榴莲', kind: '不限时流量包', detail: '500 GB，流量不过期，用完为止', price: '¥498' },
     ],
     trafficRules: ['流量规则以官网说明为准（资料未列出重置方式）'],
     devices: '全部套餐不限设备', systems: 'Windows、macOS、Android（官方客户端），iOS（通过 Nextin）', usage: '官方客户端，账号登录即可连接',
     clash: '支持，另可导入小火箭（Shadowrocket）等兼容客户端', subscription: '订阅链接不在用户中心直接显示，需联系客服获取；品牌提醒订阅链接请勿外传',
     streaming: '暂无资料（品牌资料未列出流媒体项目）', ai: 'ChatGPT、Claude、Gemini（品牌说明）',
     coupon: { code: 'll88', discount: '资料未列出', applies: '资料未列出（以结算页为准）' },
     support: '官方交流群、在线客服', supportHours: '暂无资料', refund: '退款条款未公开', trial: '无免费试用',
     payment: '暂无资料', aff: 'https://a01vipaff.liulianyunaff.com/#/?code=rGJnbvoc',
     tests: [],
     editorial: [
       '榴莲云四档套餐的单价随流量递减：轻享包 ¥24/140 GB 约 ¥0.17/GB，大黑刺 ¥100/750 GB 约 ¥0.13/GB。资料只给出月付价，没有季付、半年付、年付可比较。',
       '两款不限时流量包的单价都约 ¥0.99/GB，明显高于周期套餐，但流量不过期。对一个月只偶尔用几 GB 的读者，¥99 买 100 GB 慢慢用，可能比每月续费更合适。',
       '榴莲云 2026 年 9 月才上线，节点测速一栏为“待观察”，退款条款未公开。品牌还提醒与“榴莲加速器”及 liulianyun.com 无关，注册时需要认准推广链接进入的官网。',
     ],
     fits: ['使用频率低、希望流量不过期的读者（防腐小榴莲、防腐大榴莲）', '每月用量 60 GB 以内、愿意年付 ¥96 的读者', '家里设备多、需要不限设备的读者'],
     notFits: ['想用季付或年付压低常规套餐单价的读者（资料只有月付）', '需要先看测速记录或退款条款的读者'],
     limitations: ['上线时间短（2026 年 9 月），暂无任何测速记录', '退款条款未公开，付款方式资料未列出', '各地区节点数、协议、倍率资料未列出', '优惠码折扣幅度资料未列出'],
     pitch: '榴莲云更像是给低频用户准备的：两款“防腐”流量包不过期，¥99 买 100 GB 可以慢慢用完；常用但用量小的读者，金枕小包每月 60 GB、一年 ¥96。月付档从 140 GB ¥24 到 750 GB ¥100 都有，全部不限设备。不过它 2026 年 9 月才上线，资料尚少。',
     faq: [
       { q: '一个月只用十几 GB，买哪种合适？', a: '可以看防腐小榴莲：100 GB 售价 ¥99，流量不过期、用完为止。若每月稳定使用，金枕小包年付 ¥96、每月 60 GB 也可以比较。' },
       { q: '榴莲云的订阅链接在哪里找？', a: '订阅链接不在用户中心直接显示，需要联系客服获取。拿到后可导入 Clash、小火箭等客户端，品牌提醒链接不要外传，以免节点拥挤。' },
       { q: '买了不满意能退款吗？', a: '资料写明退款条款未公开，也没有免费试用。建议先买月付的轻享包（¥24，140 GB）试用，再决定是否购买流量更大的套餐。' },
     ],
     verifiedAt: V,
    },
    {
     slug: 'shandianyun', name: '闪电云', en: '暂无资料', order: 31,
     founded: '暂无资料',
     positioning: '低价入门机场，最低月付 ¥19.9 含 100 GB',
     lineType: 'IEPL / IPLC 专线', protocols: '暂无资料', multiplier: '全节点 1x',
     regions: [],
     nodeTotal: 60, nodeSource: '品牌资料',
     nodeNote: '覆盖香港、台湾、日本、新加坡、美国 5 个地区，各地区节点数资料未列出',
     plans: [
       { name: '闪电鼠·性价版', gb: 100, m: 19.9 },
       { name: '入门尝鲜包', gb: 120, m: 22 },
       { name: '轻快版', gb: 150, m: 25 },
       { name: '进阶畅玩', gb: 250, m: 40 },
       { name: '尊享大流量', gb: 500, m: 70 },
     ],
     longTerm: '周期套餐只列出月付价；另有短期套餐：新手体验 ¥1.9/天、标准套餐 ¥9.9/周（流量额度资料未列出）',
     packs: [
       { name: '年付小包', kind: '年付小包', detail: '60 GB/月', price: '¥96/年' },
     ],
     trafficRules: ['所有套餐不限速（品牌说明）', '流量重置方式资料未列出'],
     devices: '不限同时在线设备数', systems: 'Windows、macOS、Android（官方客户端），iOS（通过 Nextin）', usage: '官方客户端，账号登录即可连接',
     clash: '支持，另可导入小火箭（Shadowrocket）等兼容客户端', subscription: '订阅链接不在用户中心直接显示，需联系客服获取；品牌提醒订阅链接请勿外传',
     streaming: '暂无资料（品牌资料未列出流媒体项目）', ai: 'ChatGPT（品牌说明）',
     coupon: { code: 'sd88', discount: '资料未列出', applies: '资料未列出（以结算页为准）' },
     support: 'Crisp 在线客服、工单', supportHours: '暂无资料', refund: '退款条款未公开', trial: '未见免费试用说明，另有 ¥1.9/天的新手体验短期套餐',
     payment: '暂无资料', aff: 'https://a01vipaff.shandianshuaff.com/#/?code=SEVGoCjd',
     tests: [],
     editorial: [
       '闪电云的五档月付套餐间隔很密：100 GB ¥19.9、120 GB ¥22、150 GB ¥25，相邻两档只差 ¥2–3。前两档之间多付 ¥2.1 就能多 20 GB，选档前值得把实际用量算清楚。',
       '它另外提供按天、按周的短期套餐：新手体验 ¥1.9/天、标准套餐 ¥9.9/周。但资料没有写明这两种短期套餐包含多少流量，购买前需要在官网确认。',
       '品牌特别说明与“星岛梦”（原 ThunderMouse）不是同一家。AI 一项只登记了 ChatGPT，流媒体项目资料未列出，有这方面需求的读者需要另行确认。',
     ],
     fits: ['只想短期用几天、不愿买整月的读者（按天、按周套餐）', '每月 100–150 GB、按月付款的读者', '多设备同时在线的读者'],
     notFits: ['想用季付、年付降低常规套餐价格的读者（资料只有月付）', '需要流媒体项目说明的读者（资料未列出）'],
     limitations: ['暂无任何测速记录', '短期套餐流量额度资料未列出', '退款条款未公开，付款方式资料未列出', '优惠码折扣幅度资料未列出'],
     pitch: '闪电云的特点是档位细、门槛低：¥19.9 起的五档月付在 100 GB 到 500 GB 之间逐级排开，尊享大流量 ¥70/500 GB 折合约 ¥0.14/GB。临时出差或只想先摸一下线路的读者，还能选 ¥1.9/天或 ¥9.9/周的短期套餐，再决定要不要按月续。',
     faq: [
       { q: '每月 150 GB 左右，闪电云选哪档？', a: '轻快版正好每月 150 GB，月付 ¥25；若用量偶尔会超，进阶畅玩每月 250 GB、¥40 更宽裕。两档都不限同时在线设备数。' },
       { q: '只用几天，有没有比月付更省的？', a: '有短期套餐：新手体验 ¥1.9/天、标准套餐 ¥9.9/周。资料没有写明短期套餐包含多少流量，下单前需要在官网核对额度。' },
       { q: '闪电云能导入 Clash 吗？', a: '支持导入 Clash、小火箭等兼容客户端，但订阅链接不在用户中心直接显示，需要联系 Crisp 在线客服或提交工单获取。' },
     ],
     verifiedAt: V,
    },
    {
     slug: 'huanqiuyun', name: '环球云', en: '暂无资料', order: 32,
     founded: '暂无资料',
     positioning: '多地区 IPLC 机场，月付 ¥12 起含 70 GB，另有 ¥96/年的学生套餐',
     lineType: 'IPLC 专线', protocols: '暂无资料', multiplier: '暂无资料',
     regions: [],
     nodeTotal: 60, nodeSource: '品牌资料',
     nodeNote: '覆盖香港、台湾、日本、新加坡、美国 5 个地区，各地区节点数资料未列出',
     plans: [
       { name: '环球微享', gb: 70, m: 12, note: '资料未列出设备限制' },
       { name: '环球轻享', gb: 140, m: 21, note: '限 3 台设备' },
       { name: '环球畅游', gb: 280, m: 39, note: '限 5 台设备' },
       { name: '环球尊享', gb: 600, m: 69, note: '限 10 台设备' },
       { name: '环球学生套餐', gb: 60, y: 96, note: '学生（资料未列出认证条件，以官网为准）' },
     ],
     longTerm: '常规套餐只列出月付价，未列出季付、半年付、年付',
     packs: [
       { name: '环球随行包', kind: '不限时流量包', detail: '80 GB，有效期 365 天，限 5 台设备', price: '¥99' },
       { name: '环球灵活包', kind: '不限时流量包', detail: '400 GB，有效期 365 天，限 8 台设备', price: '¥299' },
     ],
     trafficRules: ['所有套餐不限速（品牌说明）', '流量包有效期 365 天', '周期套餐重置方式资料未列出'],
     devices: '按套餐限制：轻享 3 台、畅游 5 台、尊享 10 台；随行包 5 台、灵活包 8 台；微享与学生套餐资料未列出', systems: 'Windows、macOS、Android（官方客户端），iOS（通过 Nextin）', usage: '官方客户端，账号登录即可连接',
     clash: '支持，另可导入小火箭（Shadowrocket）等兼容客户端', subscription: '订阅链接不在用户中心直接显示，需联系客服获取；品牌提醒订阅链接请勿外传',
     streaming: '暂无资料（品牌资料未列出流媒体项目）', ai: 'ChatGPT（品牌说明）',
     coupon: { code: 'HQ66', discount: '资料未列出', applies: '资料未列出（以结算页为准）' },
     support: '官方交流群 @huanqiuti88', supportHours: '暂无资料', refund: '退款条款未公开，建议先咨询客服', trial: '未见免费试用说明，品牌建议首次先买 ¥12 环球微享',
     payment: '暂无资料', aff: 'https://a01vipaff.huanqiutiaff.com/#/?code=VC0t5blF',
     tests: [],
     editorial: [
       '环球云的入门门槛较低：环球微享 ¥12 含 70 GB。单价随档位下降，环球尊享 ¥69/600 GB 约 ¥0.115/GB。学生套餐 ¥96/年含每月 60 GB，折合 ¥8/月。',
       '与多数不限设备的品牌不同，环球云按套餐限制设备：轻享 3 台、畅游 5 台、尊享 10 台。家里手机、电脑、平板较多的读者，选档时要先数清需要同时在线的设备。',
       '两款流量包有效期为 365 天，并非永久不过期，随行包 80 GB ¥99 约 ¥1.24/GB。品牌还提醒存在名称相近的非官方 Telegram 账号，加入交流群前请以官网公布的入口为准。',
     ],
     fits: ['学生读者（学生套餐 ¥96/年，每月 60 GB）', '想用 ¥12 先试一个月的读者', '设备不多、每月用量 140–280 GB 的读者'],
     notFits: ['需要 4 台以上设备同时在线、又只想买轻享档的读者', '需要季付或年付常规套餐的读者（资料只有月付）'],
     limitations: ['暂无任何测速记录', '多数套餐限制设备数', '学生套餐认证条件资料未列出', '退款条款未公开，付款方式与优惠码折扣资料未列出'],
     pitch: '预算紧的学生可以先看环球云：学生套餐一年 ¥96，每月 60 GB，平摊下来每月 ¥8。非学生想试水，环球微享月付 ¥12 含 70 GB，门槛也低。需要注意的是它按档位限设备，轻享仅 3 台、畅游 5 台，设备多的家庭得直接看尊享档。',
     faq: [
       { q: '家里有 6 台设备要同时在线，选哪档？', a: '轻享限 3 台、畅游限 5 台，都不够用；环球尊享限 10 台，每月 600 GB、月付 ¥69，能满足 6 台同时在线的需求。' },
       { q: '学生套餐需要什么条件？', a: '资料只写明环球学生套餐 ¥96/年、每月 60 GB，没有列出学生身份的认证方式。购买前建议在官方交流群 @huanqiuti88 咨询。' },
       { q: '环球云的流量包会过期吗？', a: '会。随行包 80 GB ¥99、灵活包 400 GB ¥299，有效期都是 365 天，并分别限 5 台和 8 台设备，一年内未用完的流量不能保留。' },
     ],
     verifiedAt: V,
    },
    {
     slug: 'shenxingyun', name: '神行云', en: '暂无资料', aliases: ['神行加速'], order: 33,
     founded: '暂无资料',
     positioning: '低单价的专线机场，入门月付 ¥19.88 含 100 GB，使用原生家宽 IP',
     lineType: 'IPLC 专线，BGP 三网优化', protocols: 'VLESS', multiplier: '全节点 1x，品牌称晚高峰不限速',
     regions: [{ name: '香港', count: 20 }, { name: '台湾', count: 10 }, { name: '日本', count: 10 }, { name: '新加坡', count: 10 }],
     nodeTotal: 50, nodeSource: '品牌资料',
     nodeNote: '品牌写“50+”；另有美国节点，但资料未给出美国节点数',
     plans: [
       { name: '神行·性价比包', gb: 100, m: 19.88, q: 53.88, h: 101.88, y: 190.88 },
       { name: '神行·基础包', gb: 150, m: 24.88, q: 67.88, h: 126.88, y: 238.88 },
       { name: '神行·进阶包', gb: 300, m: 38.88, q: 104.88, h: 198.88, y: 373.88 },
       { name: '神行·尊享包', gb: 666, m: 68.88, q: 185.88, h: 351.88, y: 661.88 },
     ],
     longTerm: '季付 9 折、半年付 8.5 折、年付 8 折（品牌说明）；资料未列出两年付、三年付',
     packs: [
       { name: '神行·年付特惠版', kind: '年付小包', detail: '60 GB/月，折合 ¥8/月，不参与 7 折优惠', price: '¥96/年' },
       { name: '神行·不限时小包', kind: '不限时流量包', detail: '100 GB，流量不过期，用完为止', price: '¥99' },
       { name: '神行·不限时大包', kind: '不限时流量包', detail: '333 GB，流量不过期，用完为止', price: '¥298' },
       { name: '神行·不限时至尊包', kind: '不限时流量包', detail: '555 GB，流量不过期，用完为止', price: '¥489' },
     ],
     trafficRules: ['年付特惠版从购买日起每 30 天自动刷新流量', '不限速，官标最高 500 Mbps（品牌说明）', '周期套餐重置方式资料未列出'],
     devices: '全部套餐不限设备', systems: 'Windows、macOS、Android（官方客户端），iOS（通过 Nextin）', usage: '官方客户端，账号登录即可连接',
     clash: '支持，另可导入小火箭（Shadowrocket）等兼容客户端', subscription: '订阅链接不在用户中心直接显示，需联系客服获取；品牌提醒订阅链接请勿外传',
     ipClaim: '使用原生家宽 IP（品牌说明）',
     streaming: 'Netflix、Disney+、YouTube（品牌说明）', ai: 'ChatGPT、Gemini、Claude（品牌说明）',
     coupon: { code: 'sx0077', discount: '7 折', applies: '除神行·年付特惠版外的套餐（以结算页为准）', excludes: '神行·年付特惠版', limit: '新客专享；请勿与客户端识别码 xs0077 混淆' },
     support: '面板内在线客服与工单、Telegram 交流群', supportHours: '暂无资料', refund: '退款条款未公开', trial: '未见免费试用说明',
     payment: '支付宝、微信支付、USDT', aff: 'https://a01vipaff.shenxingaff.com/#/?code=jPcNagIs',
     tests: [],
     editorial: [
       '神行云的单价随档位下降得比较明显：性价比包 ¥19.88/100 GB 约 ¥0.20/GB，尊享包 ¥68.88/666 GB 约 ¥0.10/GB。尊享包年付 ¥661.88，折合每月约 ¥55.16，约 ¥0.083/GB。',
       '新客码 sx0077 写明为 7 折，但不适用于年付特惠版。品牌另有客户端识别码 xs0077，两者字母顺序相反，结算时容易填错。',
       '品牌说明官标最高 500 Mbps，并称使用原生家宽 IP，但资料库没有任何测速记录可以对应这些说法；美国节点数也未给出。官网域名可能不定期更换，品牌建议从推广链接进入。',
     ],
     fits: ['每月用量 300 GB 以上、看重每 GB 单价的读者', '愿意季付、半年付或年付换取折扣的读者', '需要 USDT 付款的读者'],
     notFits: ['对单节点带宽要求超过 500 Mbps 的读者（官标上限）', '需要先看测速记录再决定的读者'],
     limitations: ['暂无任何测速记录', '美国节点数资料未列出', '退款条款未公开', '官网域名可能不定期更换'],
     pitch: '神行云适合用量较大、又在意单价的读者：尊享包每月 666 GB，月付 ¥68.88，约 ¥0.10/GB；季付、半年付、年付分别再打 9 折、8.5 折、8 折，新客码 sx0077 还有 7 折。付款支持支付宝、微信和 USDT，全部套餐不限设备，适合多设备家庭。',
     faq: [
       { q: '每月用 300 GB，神行云怎么买划算？', a: '神行·进阶包每月 300 GB，月付 ¥38.88、年付 ¥373.88。若确定长期续费，年付折合约 ¥31.16/月；新客码 7 折以结算页实付为准。' },
       { q: '优惠码 sx0077 哪些套餐不能用？', a: '7 折码仅限新客，不适用于神行·年付特惠版（¥96/年，每月 60 GB）。注意不要误填客户端识别码 xs0077，两者并不相同。' },
       { q: '用量很少，有不过期的流量吗？', a: '有三档不限时流量包：100 GB ¥99、333 GB ¥298、555 GB ¥489，流量不过期、用完为止，适合偶尔才用一次的读者。' },
     ],
     verifiedAt: V,
    },
    {
     slug: 'yunjieyun', name: '云界云', en: '暂无资料', order: 34,
     founded: '暂无资料',
     positioning: '低单价、付款周期多的入门型机场，入门档约 ¥0.15/GB，最长可选三年付',
     lineType: 'IPLC 专线', protocols: '暂无资料', multiplier: '年付小包全站 1x；常规套餐资料未列出',
     regions: [],
     nodeTotal: 60, nodeSource: '品牌资料',
     nodeNote: '覆盖香港、台湾、日本、新加坡、美国 5 个地区，各地区节点数资料未列出',
     plans: [
       { name: '轻云·基础版', gb: 150, m: 22, q: 72, h: 138, y: 240, y2: 450, y3: 630 },
       { name: '凌云·进阶版', gb: 300, m: 40, q: 129, h: 246, y: 432, y2: 810, y3: 1134 },
       { name: '高级版', gb: 600, m: 66, q: 216, h: 414, y: 720, y2: 1350, y3: 1890 },
     ],
     longTerm: '提供月付、季付、半年付、年付、两年付、三年付；季付与半年付总价高于按月连续购买',
     packs: [
       { name: '云界年付小包', kind: '年付小包', detail: '60 GB/月，IPLC 专线，全站 1x，每 30 天重置', price: '¥96/年' },
       { name: '闲云·随心包', kind: '不限时流量包', detail: '80 GB，流量不过期，用完为止', price: '¥99' },
       { name: '悠云·长享包', kind: '不限时流量包', detail: '200 GB，流量不过期，用完为止', price: '¥199' },
     ],
     trafficRules: ['常规套餐每月重置一次，可付费重置', '年付小包每 30 天自动重置'],
     devices: '不限同时在线设备数', systems: 'Windows、macOS、Android（官方客户端），iOS（通过 Nextin）', usage: '官方客户端，账号登录即可连接',
     clash: '支持，另可导入小火箭（Shadowrocket）等兼容客户端', subscription: '购买套餐后联系客服，即可开通第三方客户端使用',
     streaming: '暂无资料（品牌资料未列出流媒体项目）', ai: 'ChatGPT（品牌说明）',
     coupon: { code: 'yjx888', discount: '资料未列出', applies: '资料未列出（以结算页为准）' },
     support: 'Crisp 在线客服、工单', supportHours: '暂无资料', refund: '退款条款未公开', trial: '未见免费试用说明',
     payment: '暂无资料', aff: 'https://a01vipaff.yunjiexianaff.com/#/?code=s8G5Saqx',
     tests: [],
     editorial: [
       '云界云的季付和半年付反而比按月买贵：轻云季付 ¥72，高于月付 3 个月的 ¥66；半年付 ¥138，也高于 6 个月的 ¥132。其余两档同样如此，选择季付或半年付并不省钱。',
       '真正有折扣的是年付及以上：轻云年付 ¥240 约为 12 个月月付的 91%，三年付 ¥630 折合 ¥17.5/月、约 ¥0.117/GB；高级版三年付折合 ¥52.5/月、约 ¥0.0875/GB。',
       '常规套餐流量每月重置，用完可付费重置。品牌说明没有官方 Telegram，客服只走 Crisp 在线客服和工单，自称官方 Telegram 的账号都不是。',
     ],
     fits: ['确定会续费两到三年、想锁定单价的读者', '每月用量 150–600 GB、需要多设备同时在线的读者', '偶尔使用、想买不过期流量的读者（闲云、悠云流量包）'],
     notFits: ['打算季付或半年付的读者（总价高于按月购买）', '需要先看测速记录或退款条款的读者'],
     limitations: ['暂无任何测速记录', '季付、半年付总价高于按月购买', '退款条款未公开，付款方式资料未列出', '优惠码折扣幅度资料未列出'],
     pitch: '云界云把付款周期延伸到两年付和三年付，适合打算一次锁定多年的读者：轻云三年付 ¥630，折合每月 ¥17.5、含 150 GB。要注意季付和半年付比按月连续买还贵，想省钱应直接年付或更长；用量不规律的话也可考虑 ¥99 的 80 GB 不过期流量包。',
     faq: [
       { q: '轻云·基础版选哪个周期最省？', a: '三年付 ¥630 折合 ¥17.5/月，两年付 ¥450 折合 ¥18.75/月，年付 ¥240 折合 ¥20/月。季付 ¥72、半年付 ¥138 反而高于按月连续购买。' },
       { q: '流量用完了怎么办？', a: '常规套餐每月重置一次，资料写明可付费重置；也可另购不过期的闲云·随心包（80 GB ¥99）或悠云·长享包（200 GB ¥199）。' },
       { q: '云界云能用小火箭吗？', a: '可以。资料写明支持导入 Clash、小火箭等兼容客户端，需要购买套餐后联系 Crisp 在线客服或工单开通第三方客户端使用。' },
     ],
     verifiedAt: V,
    },
];

// 第 1–16 号品牌的推荐理由与品牌 FAQ（2026-12-10 补写，只依据上方资料）
for (const b of BRANDS) {
  const c = (COPY as Record<string, { pitch: string; faq: { q: string; a: string }[] }>)[b.slug];
  if (c) { b.pitch ??= c.pitch; b.faq ??= c.faq; }
}


// ---------- 计算工具（全部由原始价格推导，不引入新数据） ----------
export const yen = (n?: number) => (n === undefined ? '—' : `¥${Number.isInteger(n) ? n : n.toFixed(2).replace(/0$/, '')}`);
export const perMonthOfYear = (p: Plan) => (p.y ? p.y / 12 : undefined);
export const perGB = (price: number, gb: number) => price / gb;

export function entryPlan(b: Brand): Plan {
  return [...b.plans].filter((p) => p.m !== undefined && !p.note?.includes('限时')).sort((a, z) => (a.m! - z.m!))[0];
}
export function minMonthly(b: Brand): number {
  return entryPlan(b).m!;
}
export function minYearlyEquivalent(b: Brand): number | undefined {
  const vals = b.plans.filter((p) => p.y && !p.note?.includes('限时')).map((p) => p.y! / 12);
  return vals.length ? Math.min(...vals) : undefined;
}
export function maxGB(b: Brand): number {
  return Math.max(...b.plans.map((p) => p.gb));
}
export function yearlyPack(b: Brand): Pack | undefined {
  return b.packs.find((p) => p.kind === '年付小包');
}
export const brandBySlug = (slug: string) => BRANDS.find((b) => b.slug === slug);
export const BRANDS_BY_ORDER = [...BRANDS].sort((a, b) => a.order - b.order);
export const LATENCY_IMAGES = BRANDS.filter((b) => b.latency).map((b) => ({ brand: b, img: b.latency! }));
export const BRAND_COUNT = BRANDS.length;
/** 编辑重点推荐品牌（站长提供的编辑顺序前 12 位，不是测速排名） */
export const FEATURED = BRANDS_BY_ORDER.slice(0, 12);

// ---------- 2027 年度扩展：图标、标签与资料完整度 ----------
/** 全部品牌的首次收录日期（资料库 2026-12-09 版本） */
export const FIRST_LISTED = '2026-12-09';
/** 2026-12-10：全部品牌档案按 16 部分结构重写（新增推荐理由、每 GB 成本、品牌 FAQ、年度记录） */
export const BRAND_PAGE_REVISED = '2026-12-10';
/** 档案页首次发布日期：第 1–16 号 2026-12-09，第 17–34 号 2026-12-10 */
export const brandCreated = (b: Brand) => (b.order <= 16 ? '2026-12-09' : '2026-12-10');
/** 档案页最后实质修改日期（页面、结构化数据与 sitemap 共用） */
export const brandModified = (b: Brand) => [b.verifiedAt, BRAND_PAGE_REVISED, ...(b.history ?? []).map((h) => h.date)].sort().at(-1)!;
/** 站内识别图标（不是品牌官方 LOGO） */
export const logoOf = (b: Brand) => `/images/brands/${b.slug}.svg`;
export const logoAlt = (b: Brand) => `${b.name}的站内识别图标（非品牌官方 LOGO）`;

/** 线路标签：只从品牌宣称的线路文字中识别，不代表本站核验 */
export function lineTags(b: Brand): string[] {
  const t = `${b.lineType} ${b.positioning}`;
  const tags: string[] = [];
  if (/IEPL/i.test(t)) tags.push('IEPL');
  if (/IPLC/i.test(t)) tags.push('IPLC');
  if (/BGP/i.test(t)) tags.push('BGP');
  if (/中转/.test(t)) tags.push('中转');
  if (/直连/.test(t)) tags.push('直连');
  return tags.length ? tags : ['未注明'];
}

export const PLATFORMS = ['Windows', 'macOS', 'iOS', 'Android', 'Linux'] as const;
export function platformsOf(b: Brand): string[] {
  return PLATFORMS.filter((p) => new RegExp(p === 'macOS' ? 'mac' : p, 'i').test(b.systems));
}
/** 资料是否写明支持 Clash 等第三方客户端 */
export const clashOK = (b: Brand) => /支持|兼容|可/.test(b.clash) && !/不支持|未注明|暂无/.test(b.clash);

/** 最低年付总价（周期套餐，不含限时价） */
export function minYearly(b: Brand): { plan: Plan; price: number } | undefined {
  const ps = b.plans.filter((p) => p.y && !p.note?.includes('限时')).sort((a, z) => a.y! - z.y!);
  return ps.length ? { plan: ps[0], price: ps[0].y! } : undefined;
}
/** 年付小包（非限时）：总价、每月流量与折合月价，只读取 packs 字段 */
export function yearlyPackInfo(b: Brand): { name: string; price: number; gb: number | null; perMonth: number } | undefined {
  const p = b.packs.find((x) => x.kind === '年付小包' && !/限时/.test(x.name + x.detail));
  const price = p && Number((p.price.match(/¥([\d.]+)\/年/) || [])[1]);
  if (!p || !price) return undefined;
  const gb = Number((p.detail.match(/([\d.]+)\s*GB\/月/) || [])[1]) || null;
  return { name: p.name, price, gb, perMonth: price / 12 };
}
/** 入门套餐月付每 GB 成本 */
export const entryPerGB = (b: Brand) => { const p = entryPlan(b); return p.m! / p.gb; };
/** 所有月付套餐中最低的每 GB 成本 */
export function bestMonthlyPerGB(b: Brand): { plan: Plan; v: number } {
  return b.plans.filter((p) => p.m !== undefined && !p.note?.includes('限时')).map((p) => ({ plan: p, v: p.m! / p.gb })).sort((a, z) => a.v - z.v)[0];
}
/** 年付每 GB 成本（按每月重置流量 × 12 计算） */
export function bestYearlyPerGB(b: Brand): { plan: Plan; v: number } | undefined {
  const r = b.plans.filter((p) => p.y && !p.note?.includes('限时')).map((p) => ({ plan: p, v: p.y! / (p.gb * 12) })).sort((a, z) => a.v - z.v);
  return r[0];
}
/** 品牌资料里出现过的地区 */
export const regionNames = (b: Brand) => b.regions.map((r) => r.name);

/** 年度资料记录：首次收录 + 真实发生的变化 */
export function historyOf(b: Brand): { date: string; note: string }[] {
  return [{ date: FIRST_LISTED, note: `首次收录：导入资料库 2026-12-09 版本（${b.plans.length} 档周期套餐、${b.packs.length} 个附加方案、${b.nodeTotal} 个登记节点），作为 2027 年度初始基线。` }, ...(b.history ?? [])]
    .sort((a, z) => z.date.localeCompare(a.date));
}

/**
 * 资料完整度（满分 100，公开计算方式见 /methodology/）。
 * 只衡量“资料库写了多少、写得是否可核对”，不是网络性能评分。
 */
const missing = (s?: string) => !s || /资料未列出|未注明|暂无|未提供|待观察/.test(s);
export function completeness(b: Brand) {
  const periods = new Set(b.plans.flatMap((p) => (['m', 'q', 'h', 'y', 'y2', 'y3'] as const).filter((k) => p[k] !== undefined)));
  const parts = [
    { key: '套餐信息', max: 20, v: Math.min(20, (b.plans.length >= 2 ? 10 : b.plans.length * 5) + Math.min(10, periods.size * 2)) },
    { key: '价格透明度', max: 15, v: (b.coupon.code !== '无' ? 5 : 0) + (b.coupon.applies && !missing(b.coupon.applies) ? 4 : 0) + (b.coupon.excludes ? 3 : 0) + (b.trafficRules.length >= 2 ? 3 : 0) },
    { key: '客户端说明', max: 15, v: Math.min(5, platformsOf(b).length) + (!missing(b.clash) ? 5 : 0) + (!missing(b.subscription) ? 5 : 0) },
    { key: '节点资料', max: 15, v: (b.nodeTotal > 0 ? 5 : 0) + Math.min(6, b.regions.length * 1.2) + (b.nodeNote ? 2 : 4) },
    { key: '服务政策', max: 20, v: [b.refund, b.trial, b.payment, b.support, b.supportHours].filter((s) => !missing(s)).length * 4 },
    { key: '来源可追溯', max: 15, v: Math.min(15, (b.latency ? 6 : 0) + b.tests.length * 3 + (b.tests.some((t) => /\d{4}-\d{2}-\d{2}/.test(t.datetime)) ? 3 : 0)) },
  ].map((p) => ({ ...p, v: Math.round(Math.min(p.max, p.v)) }));
  return { total: parts.reduce((s, p) => s + p.v, 0), parts };
}

/**
 * 资料综合分（满分 100，公开计算方式见 /methodology/#score）。
 * 只按资料库字段计算：价格、流量、节点、客户端、售后条款与资料透明度。
 * 不含网络稳定性与速度（缺少统一条件的测试），也不因品牌归属或推荐顺序加减分。
 */
const rankShare = (v: number, all: number[], lowerIsBetter: boolean) => {
  const worse = all.filter((x) => (lowerIsBetter ? x > v : x < v)).length;
  const equal = all.filter((x) => x === v).length - 1;
  return (worse + equal / 2) / (all.length - 1);
};
const countItems = (s: string) => (missing(s) ? 0 : s.split(/[、，,；;/]|以及|和/).map((x) => x.trim()).filter(Boolean).length);
const SCORE_CACHE = new Map<string, ReturnType<typeof calcScore>>();
function calcScore(b: Brand) {
  const perGB = BRANDS.map((x) => bestMonthlyPerGB(x).v);
  const entry = BRANDS.map((x) => entryPlan(x).m!);
  const nodes = BRANDS.map((x) => x.nodeTotal);
  const top = maxGB(b);
  const refund = /不支持退款|不退款/.test(b.refund) ? 0 : missing(b.refund) ? 1 : 6;
  const parts = [
    { key: '套餐性价比', max: 30, v: 18 * rankShare(bestMonthlyPerGB(b).v, perGB, true) + 12 * rankShare(entryPlan(b).m!, entry, true), basis: '最低每 GB 月付成本与入门月付，在 34 家中的相对位置' },
    { key: '流量与周期', max: 15, v: (top >= 1500 ? 7 : top >= 1000 ? 6 : top >= 500 ? 4 : 2) + (b.plans.some((p) => p.y) ? 3 : 0) + (b.plans.some((p) => p.y2 || p.y3) ? 2 : 0) + (b.packs.length ? 3 : 0), basis: '最高档月流量、是否有年付、两年/三年付与附加流量方案' },
    { key: '节点与地区', max: 15, v: 8 * rankShare(b.nodeTotal, nodes, false) + 7 * Math.min(b.regions.length, 6) / 6, basis: '登记节点数的相对位置与分地区覆盖数（品牌宣称）' },
    { key: '客户端兼容', max: 15, v: 2 * Math.min(5, platformsOf(b).length) + (clashOK(b) ? 5 : 0), basis: '列出的系统平台数，以及是否写明支持 Clash 等第三方客户端' },
    { key: '售后与条款', max: 15, v: refund + (missing(b.trial) || /无免费试用|不提供试用|无试用/.test(b.trial) ? 0 : 3) + Math.min(3, countItems(b.support)) + Math.min(3, countItems(b.payment)), basis: '退款条款、试用、客服渠道数与付款方式数' },
    { key: '资料透明度', max: 10, v: completeness(b).total / 10, basis: '资料完整度（满分 100）折算' },
  ].map((p) => ({ ...p, v: Math.round(Math.min(p.max, p.v) * 10) / 10 }));
  return { total: Math.round(parts.reduce((s, p) => s + p.v, 0)), parts };
}
export function scoreOf(b: Brand) {
  if (!SCORE_CACHE.has(b.slug)) SCORE_CACHE.set(b.slug, calcScore(b));
  return SCORE_CACHE.get(b.slug)!;
}
