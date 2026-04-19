// FIRE Mock Data - shared across all views
window.FIRE_DATA = {
  user: { name: '陈茉', role: 'Governance Operator', team: 'Listing 治理', avatar: 'CM' },

  stats: {
    activeAgents: 7,
    skillsTotal: 42,
    skillsPending: 3,
    toolsRegistered: 128,
    flowsRunning: 4,
    flowsQueued: 12,
    reviewQueue: 8,
    alerts24h: 23,
    avgRcaTime: '28 min',
    accuracyP0: 91.4,
  },

  // Risk timeline (last 7 days)
  riskTrend: [
    { d: '04/12', low: 42, med: 18, high: 6 },
    { d: '04/13', low: 38, med: 22, high: 4 },
    { d: '04/14', low: 51, med: 19, high: 9 },
    { d: '04/15', low: 44, med: 28, high: 7 },
    { d: '04/16', low: 49, med: 24, high: 11 },
    { d: '04/17', low: 37, med: 16, high: 5 },
    { d: '04/18', low: 28, med: 14, high: 3 },
  ],

  alerts: [
    { id: 'A-2408', sev: 'high', title: '政府邮件 · 越南 TikTok Shop 违禁品', domain: 'listing', age: '12m', source: 'gov-inbox', owner: '未分派', cases: 47 },
    { id: 'A-2407', sev: 'high', title: 'Seller CCR 飙升 · SE-TH 类目 3c', domain: 'seller', age: '38m', source: 'smart-sensor', owner: '张一凡', cases: 112 },
    { id: 'A-2406', sev: 'med', title: 'IPR 投诉批量 · Nike 鞋类仿品', domain: 'ipr', age: '1h', source: 'proactive-one', owner: '李雾', cases: 18 },
    { id: 'A-2405', sev: 'med', title: '漏放疑似 · 直播未成年商品', domain: 'cnc', age: '2h', source: 'clue-center', owner: '陈茉', cases: 6 },
    { id: 'A-2404', sev: 'low', title: '舆情转入 · 小红书图片违规', domain: 'listing', age: '3h', source: 'social-listen', owner: '陈茉', cases: 3 },
    { id: 'A-2403', sev: 'low', title: '策略效果回扫超时 · SS-Policy-1187', domain: 'listing', age: '4h', source: 'smart-sensor', owner: 'ops-bot', cases: 0 },
    { id: 'A-2402', sev: 'med', title: 'CNC Workflow 漏放率 +3.2%', domain: 'cnc', age: '5h', source: 'benchmark', owner: '吴言', cases: 0 },
  ],

  // Skills (42 total shown abbreviated)
  skills: [
    { name: 'seller_appeal_investigation', type: 'investigation', domain: 'seller', tiers: ['read', 'knowledge'], risk: 'low', approval: 'none', owner: '李雾', runs7d: 184, p1: 92.4, status: 'active', desc: '综合 case、历史、证据和 PBR 给出申诉调查建议' },
    { name: 'listing_badseed_expand', type: 'investigation', domain: 'listing', tiers: ['read', 'knowledge'], risk: 'low', approval: 'none', owner: '陈茉', runs7d: 97, p1: 89.1, status: 'active', desc: '从 1 个违规 listing 扩散发现同类黑种子' },
    { name: 'ipr_cross_platform_rca', type: 'investigation', domain: 'ipr', tiers: ['read', 'knowledge'], risk: 'low', approval: 'none', owner: '李雾', runs7d: 62, p1: 94.8, status: 'active', desc: '跨 Ei/Thunder/Pearl 三端拼接 IPR 判责证据' },
    { name: 'seller_batch_traffic_diagnosis', type: 'investigation', domain: 'seller', tiers: ['read', 'knowledge'], risk: 'low', approval: 'none', owner: '张一凡', runs7d: 143, p1: 87.2, status: 'active', desc: 'Top 商家流量 WoW ≥15% 自动归因' },
    { name: 'policy_brd_drafter', type: 'investigation', domain: 'policy', tiers: ['read', 'knowledge'], risk: 'medium', approval: 'none', owner: '吴言', runs7d: 31, p1: 85.0, status: 'active', desc: '根据 case 样本自动生成策略 BRD 初稿' },
    { name: 'gov_mail_recall', type: 'execution', domain: 'listing', tiers: ['read', 'knowledge', 'action'], risk: 'high', approval: 'human_confirm', owner: '陈茉', runs7d: 14, p1: 96.1, status: 'active', desc: '政府邮件解析 → 特征扩散 → 回扫下架 (动销商品转人工)' },
    { name: 'listing_cross_region_deploy', type: 'execution', domain: 'listing', tiers: ['read', 'knowledge', 'action'], risk: 'high', approval: 'human_confirm', owner: '陈茉', runs7d: 9, p1: 97.4, status: 'active', desc: '单国策略批量扩散至 6 国 (TH/VN/MY/PH/ID/SG)' },
    { name: 'seller_penalize_dispatch', type: 'execution', domain: 'seller', tiers: ['action'], risk: 'high', approval: 'dual_review', owner: '张一凡', runs7d: 6, p1: 100, status: 'active', desc: 'CCR 高危商家批量落罚，走双人审批' },
    { name: 'policy_publish', type: 'execution', domain: 'policy', tiers: ['admin'], risk: 'critical', approval: 'ops_ticket', owner: '吴言', runs7d: 2, p1: 100, status: 'active', desc: '策略版本发布到 SmartSensor / PBR 生效环境' },
    { name: 'cnc_workflow_tune', type: 'investigation', domain: 'cnc', tiers: ['read', 'knowledge'], risk: 'low', approval: 'none', owner: '吴言', runs7d: 55, p1: 83.5, status: 'active', desc: 'Workflow 调参辅助：一键优化 prompt 与节点' },
    { name: 'ipr_evidence_pack', type: 'investigation', domain: 'ipr', tiers: ['read', 'knowledge'], risk: 'low', approval: 'none', owner: '李雾', runs7d: 48, p1: 91.0, status: 'active', desc: '自动打包 IPR 判责证据 (属性/历史/评论/直播帧)' },
    { name: 'seller_onboarding_risk', type: 'investigation', domain: 'seller', tiers: ['read', 'knowledge'], risk: 'medium', approval: 'none', owner: '张一凡', runs7d: 22, p1: 81.6, status: 'beta', desc: '入驻商家风险研判 (开播/投流/资质)' },
    { name: 'admin_model_rollout', type: 'execution', domain: 'policy', tiers: ['admin'], risk: 'critical', approval: 'ops_ticket', owner: '吴言', runs7d: 0, p1: null, status: 'draft', desc: 'EMMA 小模型灰度发布与回滚' },
  ],

  // Tools
  tools: [
    { name: 'seller.case.get', tier: 'read', domain: 'seller', risk: 'low', server: 'governance-read', owner: 'thunder-team', calls7d: 18427, p99: 84, schema: 'v1.2' },
    { name: 'seller.history.get', tier: 'read', domain: 'seller', risk: 'low', server: 'governance-read', owner: 'thunder-team', calls7d: 12088, p99: 110, schema: 'v1.1' },
    { name: 'seller.ccr.query', tier: 'read', domain: 'seller', risk: 'low', server: 'governance-read', owner: 'thunder-team', calls7d: 9012, p99: 94, schema: 'v2.0' },
    { name: 'listing.item.get', tier: 'read', domain: 'listing', risk: 'low', server: 'governance-read', owner: 'pearl-team', calls7d: 21430, p99: 72, schema: 'v1.0' },
    { name: 'listing.violation.lookup', tier: 'read', domain: 'listing', risk: 'low', server: 'governance-read', owner: 'smart-sensor', calls7d: 8420, p99: 140, schema: 'v1.3' },
    { name: 'ipr.complaint.get', tier: 'read', domain: 'ipr', risk: 'low', server: 'governance-read', owner: 'proactive-one', calls7d: 3104, p99: 98, schema: 'v1.0' },
    { name: 'ipr.evidence.lookup', tier: 'read', domain: 'ipr', risk: 'low', server: 'governance-read', owner: 'proactive-one', calls7d: 2870, p99: 130, schema: 'v1.1' },
    { name: 'cnc.case.get', tier: 'read', domain: 'cnc', risk: 'low', server: 'governance-read', owner: 'thunderbolt', calls7d: 14220, p99: 88, schema: 'v1.2' },
    { name: 'knowledge.pbr.get', tier: 'knowledge', domain: 'common', risk: 'low', server: 'governance-knowledge', owner: 'pbr-core', calls7d: 7820, p99: 42, schema: 'v2.1' },
    { name: 'knowledge.casebank.search', tier: 'knowledge', domain: 'common', risk: 'low', server: 'governance-knowledge', owner: 'casebank', calls7d: 6440, p99: 68, schema: 'v2.0' },
    { name: 'knowledge.pbr.policy.diff', tier: 'knowledge', domain: 'policy', risk: 'low', server: 'governance-knowledge', owner: 'pbr-core', calls7d: 1180, p99: 55, schema: 'v1.0' },
    { name: 'listing.item.takedown', tier: 'action', domain: 'listing', risk: 'high', server: 'governance-action', owner: 'ops-tool', calls7d: 234, p99: 420, schema: 'v1.1' },
    { name: 'seller.account.penalize', tier: 'action', domain: 'seller', risk: 'high', server: 'governance-action', owner: 'ops-tool', calls7d: 68, p99: 380, schema: 'v1.0' },
    { name: 'listing.recall.dispatch', tier: 'action', domain: 'listing', risk: 'high', server: 'governance-action', owner: 'smart-sensor', calls7d: 41, p99: 2400, schema: 'v1.2' },
    { name: 'ipr.case.escalate', tier: 'action', domain: 'ipr', risk: 'medium', server: 'governance-action', owner: 'proactive-one', calls7d: 12, p99: 280, schema: 'v1.0' },
    { name: 'policy.version.publish', tier: 'admin', domain: 'policy', risk: 'critical', server: 'governance-admin', owner: 'wf-platform', calls7d: 3, p99: 1800, schema: 'v1.0' },
    { name: 'policy.config.rollout', tier: 'admin', domain: 'policy', risk: 'critical', server: 'governance-admin', owner: 'wf-platform', calls7d: 2, p99: 1200, schema: 'v1.0' },
    { name: 'admin.model.deploy', tier: 'admin', domain: 'policy', risk: 'critical', server: 'governance-admin', owner: 'emma-team', calls7d: 0, p99: null, schema: 'v0.9' },
  ],

  // Running / recent flows
  flows: [
    { id: 'F-88421', name: 'gov_mail_recall', trigger: '政府邮件 #VN-2026-04-18-07', stage: 'human-review', progress: 6, total: 7, started: '08:42', items: 47 },
    { id: 'F-88420', name: 'badseed_cross_region_deploy', trigger: 'TH 类目 3C 黑种子', stage: 'deploying', progress: 4, total: 6, started: '07:15', items: 6 },
    { id: 'F-88419', name: 'seller_batch_recall', trigger: 'CCR 周度高危名单', stage: 'scanning', progress: 2, total: 5, started: '06:30', items: 112 },
    { id: 'F-88418', name: 'ipr_evidence_dispatch', trigger: 'Nike 投诉批量 2026-04-18', stage: 'done', progress: 5, total: 5, started: '昨日 22:10', items: 18 },
  ],

  reviewQueue: [
    { id: 'R-7781', flow: 'F-88421', reason: '动销商品 · 影响范围超阈值 (47 件中 12 件有订单)', skill: 'gov_mail_recall', agent: '等待裁决', age: '3m', risk: 'high', suggested: 'takedown', confidence: 0.82 },
    { id: 'R-7780', flow: 'F-88419', reason: 'CCR 边界值商家 (8.3% 略超 8.0% 阈值)', skill: 'seller_batch_recall', agent: '等待确认', age: '12m', risk: 'medium', suggested: 'penalize', confidence: 0.71 },
    { id: 'R-7779', flow: '—', reason: 'Skill 首次调用高风险 Tool', skill: 'listing_cross_region_deploy', agent: '二审', age: '26m', risk: 'high', suggested: 'approve', confidence: 0.94 },
    { id: 'R-7778', flow: 'F-88420', reason: '特征扩散置信度偏低 (0.62)', skill: 'badseed_cross_region_deploy', agent: '策略调参', age: '38m', risk: 'medium', suggested: 'retune', confidence: 0.62 },
    { id: 'R-7777', flow: '—', reason: 'Admin tier 调用需工单', skill: 'policy_publish', agent: '补工单', age: '1h', risk: 'critical', suggested: 'hold', confidence: null },
  ],

  casebank: [
    { id: 'CB-0042-IPR', title: 'Nike 鞋类 · 直播场景限量版仿品', domain: 'ipr', verdict: '侵权 · 下架 + 账号限流', tags: ['cross-modal', 'livestream', 'luxury'], cited: 58, date: '2026-03-22' },
    { id: 'CB-0041-LIST', title: '越南小语种变体规避 · 违禁草药', domain: 'listing', verdict: '下架 + 策略补丁', tags: ['local-variant', 'prohibited', 'vn'], cited: 124, date: '2026-03-18' },
    { id: 'CB-0040-SELL', title: 'CCR 7.8% 早期预警命中', domain: 'seller', verdict: '账号降权观察 14 天', tags: ['early-warning', 'ccr', 'cluster'], cited: 77, date: '2026-03-12' },
    { id: 'CB-0039-CNC', title: '直播场景未成年露出漏放', domain: 'cnc', verdict: '人工兜底 + Workflow 补丁', tags: ['minor', 'livestream', 'workflow'], cited: 96, date: '2026-02-28' },
    { id: 'CB-0038-IPR', title: 'Disney 主题服饰批量仿冒', domain: 'ipr', verdict: '批量下架 + 卖家禁入', tags: ['bulk', 'brand', 'seller-ban'], cited: 43, date: '2026-02-20' },
  ],

  pbrRules: [
    { id: 'PBR-L-0412', domain: 'listing', name: '直播视频违禁品跨模态识别', status: 'active', version: 'v3.2', affects: 12, updated: '2d' },
    { id: 'PBR-L-0411', domain: 'listing', name: '越南/泰国小语种变体词库', status: 'active', version: 'v5.1', affects: 38, updated: '6h' },
    { id: 'PBR-S-0207', domain: 'seller', name: '早期不良行为聚类特征', status: 'canary', version: 'v1.0', affects: 4, updated: '1d' },
    { id: 'PBR-I-0118', domain: 'ipr', name: '奢侈品/鞋类限量版比对', status: 'active', version: 'v2.0', affects: 18, updated: '3d' },
    { id: 'PBR-C-0093', domain: 'cnc', name: '未成年场景多模态识别', status: 'active', version: 'v4.1', affects: 22, updated: '5h' },
  ],
};

window.FIRE_HELPERS = {
  tierIcon(t) {
    return { read: '○', knowledge: '◇', action: '△', admin: '■' }[t] || '•';
  },
  domainLabel(d) {
    return { seller: 'Seller', listing: 'Listing', ipr: 'IPR', cnc: 'C&C', policy: 'Policy', common: 'Common' }[d] || d;
  },
  sevColor(s) {
    return { high: 'var(--status-danger)', med: 'var(--status-warn)', low: 'var(--status-info)' }[s];
  },
};
