// Rich drawer detail panels — tabbed, realistic fake data
// Replaces EntityBody simple grids with multi-tab views

// ============ FAKE DATA FACTORIES ============

const FAKE = {
  // Alert evidence — per-alert case samples
  alertEvidence: {
    'A-2408': {
      summary: '越南工贸部 MOIT 2026-04-18 邮件 · 要求 72h 内下架涉禁售清单 (47 SKU)',
      mailFrom: 'moit-enforcement@moit.gov.vn',
      mailSubject: '[Urgent] TikTok Shop VN · Notice of Non-Compliant Listings · 2026-04-18',
      receivedAt: '2026-04-18 08:42:17 +07',
      attachments: ['moit_notice_VN-2026-04-18-07.pdf', 'sku_list.xlsx (47 条)'],
      parsedEntities: [
        { kind: 'country', value: 'VN' },
        { kind: 'category', value: '草药 / 保健品' },
        { kind: 'keyword', value: 'cao linh chi · 越南语变体' },
        { kind: 'deadline', value: '2026-04-21 23:59 ICT' },
      ],
      sampleCases: [
        { id: 'C-VN-884201', item: 'Nấm linh chi bào tử · 250g', seller: 'HN_WellnessShop', orders7d: 48, gmv7d: '$612', status: 'pending', verdict: null },
        { id: 'C-VN-884202', item: 'Cao linh chi cô đặc · Premium', seller: 'VIP_Herb_VN', orders7d: 112, gmv7d: '$2,380', status: 'pending', verdict: null },
        { id: 'C-VN-884203', item: 'Linh Chi Capsule 60', seller: 'SaiGon_Pharma_Mall', orders7d: 23, gmv7d: '$445', status: 'blocked', verdict: 'violates PBR-L-0411' },
        { id: 'C-VN-884204', item: 'Nấm linh chi đỏ thái lát', seller: 'DaNang_Natural', orders7d: 0, gmv7d: '$0', status: 'auto-takedown', verdict: 'auto-approved' },
        { id: 'C-VN-884205', item: 'Reishi mushroom extract', seller: 'HN_WellnessShop', orders7d: 87, gmv7d: '$1,120', status: 'pending', verdict: 'review · 动销' },
      ],
      recommendedSkill: 'gov_mail_recall',
    },
    'A-2407': {
      summary: 'TH 站 · 3C 类目周度 CCR 从 4.2% 飙至 8.3% · 可能有黑产商家集群',
      trigger: 'SmartSensor · weekly_ccr_scan',
      detectedAt: '2026-04-18 06:30',
      affectedSellers: 112,
      sampleCases: [
        { id: 'C-TH-771044', item: 'Wireless Earbuds Pro X', seller: 'BKK_Gadget_King', ccr: '12.4%', orders7d: 892, gmv7d: '$18,200', verdict: null },
        { id: 'C-TH-771045', item: 'USB-C Hub 8-in-1', seller: 'BKK_Gadget_King', ccr: '9.1%', orders7d: 441, gmv7d: '$6,720', verdict: null },
        { id: 'C-TH-771046', item: 'Fast Charger 65W', seller: 'Chiang_Tech_Plus', ccr: '10.3%', orders7d: 228, gmv7d: '$3,410', verdict: 'suspend' },
      ],
    },
    'A-2406': {
      summary: 'Nike 品牌方 · ProactiveOne 渠道批量投诉 · 鞋类仿品 (18 listing)',
      trigger: 'ProactiveOne · IPR-intake',
      detectedAt: '2026-04-18 07:15',
      affectedSellers: 7,
      sampleCases: [
        { id: 'C-ID-992201', item: 'Nike Air Jordan 1 Retro · 限量版', seller: 'JKT_SneakerHub', ccr: '—', orders7d: 34, gmv7d: '$4,420', verdict: 'pending' },
        { id: 'C-ID-992202', item: 'Nike Dunk Low Panda', seller: 'Bandung_Kicks', ccr: '—', orders7d: 18, gmv7d: '$1,820', verdict: 'pending' },
      ],
    },
  },

  // Flow step-by-step trace
  flowSteps: {
    'F-88421': [
      { i: 1, t: '08:42:18', step: 'mail_parse', skill: 'gov_mail_recall', status: 'ok', dur: 182, out: '提取 47 SKU · 3 关键词 · 截止 72h', tool: null },
      { i: 2, t: '08:42:20', step: 'expand_features', skill: 'gov_mail_recall', status: 'ok', dur: 1240, out: 'PBR-L-0411 (越南语变体词库 v5.1) · 扩散 219 候选', tool: 'knowledge.pbr.get' },
      { i: 3, t: '08:42:23', step: 'scan_listings', skill: 'gov_mail_recall', status: 'ok', dur: 8420, out: '命中 187/219 · 召回率 85.4%', tool: 'listing.violation.lookup' },
      { i: 4, t: '08:42:33', step: 'evidence_pack', skill: 'gov_mail_recall', status: 'ok', dur: 2100, out: '生成 187 份证据包 · PBR 规则+历史+主图 hash', tool: 'knowledge.casebank.search' },
      { i: 5, t: '08:42:36', step: 'policy_check', skill: 'gov_mail_recall', status: 'ok', dur: 46, out: '策略裁剪: 47 条自动下架 · 12 条转人工 (动销商品保护)', tool: null },
      { i: 6, t: '08:42:36', step: 'human_review', skill: 'gov_mail_recall', status: 'waiting', dur: null, out: '等待裁决 R-7781 · 已等待 3m 14s', tool: null },
      { i: 7, t: '—', step: 'batch_takedown', skill: 'gov_mail_recall', status: 'pending', dur: null, out: '—', tool: 'listing.recall.dispatch' },
    ],
    'F-88420': [
      { i: 1, t: '07:15:02', step: 'seed_analyze', skill: 'listing_cross_region_deploy', status: 'ok', dur: 420, out: '分析 TH 原始黑种子 23 条', tool: 'listing.item.get' },
      { i: 2, t: '07:15:04', step: 'feature_extract', skill: 'listing_cross_region_deploy', status: 'ok', dur: 1820, out: '提取 12 维特征 · 置信度 0.76', tool: null },
      { i: 3, t: '07:15:08', step: 'cross_region_scan', skill: 'listing_cross_region_deploy', status: 'ok', dur: 22400, out: 'VN/MY/PH/ID/SG 扫描命中 184 条', tool: 'listing.violation.lookup' },
      { i: 4, t: '07:15:34', step: 'confidence_filter', skill: 'listing_cross_region_deploy', status: 'warn', dur: 88, out: '置信度 ≥0.8 直接执行 142 · 0.6-0.8 转调参 42', tool: null },
      { i: 5, t: '07:15:35', step: 'deploy_batch', skill: 'listing_cross_region_deploy', status: 'running', dur: null, out: '142/142 下架中 · 进度 78/142', tool: 'listing.item.takedown' },
      { i: 6, t: '—', step: 'retune_low_conf', skill: 'listing_cross_region_deploy', status: 'pending', dur: null, out: '—', tool: null },
    ],
    'F-88419': [
      { i: 1, t: '06:30:01', step: 'ccr_query', skill: 'seller_batch_recall', status: 'ok', dur: 240, out: '拉取 TH 站 112 家高危商家', tool: 'seller.ccr.query' },
      { i: 2, t: '06:30:02', step: 'history_cluster', skill: 'seller_batch_recall', status: 'running', dur: null, out: '聚类分析中 · 已完成 67/112', tool: 'seller.history.get' },
      { i: 3, t: '—', step: 'risk_score', skill: 'seller_batch_recall', status: 'pending', dur: null, out: '—', tool: null },
      { i: 4, t: '—', step: 'human_confirm', skill: 'seller_batch_recall', status: 'pending', dur: null, out: '—', tool: null },
      { i: 5, t: '—', step: 'penalize_dispatch', skill: 'seller_batch_recall', status: 'pending', dur: null, out: '—', tool: 'seller.account.penalize' },
    ],
    'F-88418': [
      { i: 1, t: '昨日 22:10', step: 'complaint_intake', skill: 'ipr_evidence_pack', status: 'ok', dur: 300, out: 'Nike 投诉 18 条 · 已去重', tool: 'ipr.complaint.get' },
      { i: 2, t: '昨日 22:11', step: 'evidence_collect', skill: 'ipr_evidence_pack', status: 'ok', dur: 12400, out: '主图 hash + 直播帧 + 商家历史 · 打包完成', tool: 'ipr.evidence.lookup' },
      { i: 3, t: '昨日 22:14', step: 'casebank_match', skill: 'ipr_evidence_pack', status: 'ok', dur: 1200, out: '匹配 CB-0042-IPR 判例 · 建议批量下架', tool: 'knowledge.casebank.search' },
      { i: 4, t: '昨日 22:16', step: 'escalate', skill: 'ipr_evidence_pack', status: 'ok', dur: 820, out: '18 条 case 升级至 IPR 专员', tool: 'ipr.case.escalate' },
      { i: 5, t: '昨日 22:17', step: 'done', skill: 'ipr_evidence_pack', status: 'ok', dur: 0, out: 'Flow 成功 · 100%', tool: null },
    ],
  },

  // Review evidence — per-request
  reviewEvidence: {
    'R-7781': {
      aiReason: '47 件命中 MOIT 清单，但其中 12 件是近 7 天有订单的动销商品 (GMV > $50)，按《动销商品保护规则》必须人工裁决。剩余 35 件已自动下架。',
      confidence: 0.82,
      evidence: [
        { kind: 'rule', label: 'PBR-L-0411 · 越南语变体词库 v5.1', type: 'pbr', id: 'PBR-L-0411' },
        { kind: 'rule', label: 'PBR-GOV-0208 · 动销商品保护规则 v2.3', type: 'pbr', id: 'PBR-GOV-0208' },
        { kind: 'case', label: 'CB-0041-LIST · 越南小语种规避 · 下架+策略补丁', type: 'case', id: 'CB-0041-LIST' },
      ],
      items: [
        { id: 'C-VN-884202', item: 'Cao linh chi cô đặc · Premium', seller: 'VIP_Herb_VN', orders7d: 112, gmv7d: '$2,380', aiSugg: 'takedown + 退款豁免' },
        { id: 'C-VN-884205', item: 'Reishi mushroom extract', seller: 'HN_WellnessShop', orders7d: 87, gmv7d: '$1,120', aiSugg: 'takedown + 退款豁免' },
        { id: 'C-VN-884201', item: 'Nấm linh chi bào tử · 250g', seller: 'HN_WellnessShop', orders7d: 48, gmv7d: '$612', aiSugg: 'takedown' },
      ],
    },
    'R-7780': {
      aiReason: 'BKK_Gadget_King 商家 CCR 8.3% 略超 8.0% 阈值，但考虑到该商家是 top-100 卖家且近 30 天无重大违规，建议降权观察 14 天而非直接封禁。',
      confidence: 0.71,
      evidence: [
        { kind: 'rule', label: 'PBR-S-0207 · 早期不良行为聚类 v1.0', type: 'pbr', id: 'PBR-S-0207' },
        { kind: 'case', label: 'CB-0040-SELL · CCR 7.8% 早期预警命中', type: 'case', id: 'CB-0040-SELL' },
      ],
      items: [],
    },
    'R-7779': {
      aiReason: 'listing_cross_region_deploy 首次调用 listing.item.takedown (action tier) ，按双人审批规则需二审。',
      confidence: 0.94,
      evidence: [],
      items: [],
    },
    'R-7778': {
      aiReason: '特征扩散置信度仅 0.62，低于 0.70 自动执行阈值。建议人工确认特征抽取是否合理，或重训练模型。',
      confidence: 0.62,
      evidence: [{ kind: 'pbr', label: 'PBR-L-0412 · 跨模态识别 v3.2', type: 'pbr', id: 'PBR-L-0412' }],
      items: [],
    },
    'R-7777': {
      aiReason: 'policy_publish 属 admin tier，按硬边界必须有 OpsTicket 关联。当前无工单，自动拒绝。',
      confidence: null,
      evidence: [],
      items: [],
    },
  },

  // Skill manifest + recent runs
  skillDetail: {
    gov_mail_recall: {
      manifest: `name: gov_mail_recall
version: 2.4.1
type: execution
domain: listing
tiers: [read, knowledge, action]
approval: human_confirm
ttl: 3600
rate_limit:
  per_user_per_min: 5
  per_org_per_hour: 200
boundaries:
  blocked_tools:
    - seller.account.penalize
    - policy.version.publish
  max_affected_items: 500
  required_rules:
    - PBR-L-0411
    - PBR-GOV-0208
owners:
  primary: 陈茉 (chenmo@gne)
  reviewers: [李雾, 吴言]`,
      recentRuns: [
        { id: 'F-88421', started: '08:42', stage: 'human-review', items: 47 },
        { id: 'F-88398', started: '昨日 14:20', stage: 'done', items: 23 },
        { id: 'F-88376', started: '昨日 09:10', stage: 'done', items: 18 },
        { id: 'F-88354', started: '2d 前', stage: 'done', items: 56 },
      ],
      evals: [
        { suite: 'gov_mail_eval_v3', score: 96.1, pass: 142, total: 148, updated: '3d 前' },
        { suite: 'dongxiao_protect_eval_v1', score: 99.4, pass: 47, total: 47, updated: '5d 前' },
      ],
    },
  },

  // Tool usage logs
  toolLogs: {
    'listing.recall.dispatch': [
      { t: '08:42:36', caller: 'F-88418', args: '{items: 18, reason: "ipr-nike"}', status: 'ok', dur: 1820 },
      { t: '07:32:18', caller: 'F-88401', args: '{items: 42, reason: "gov-mail-id"}', status: 'ok', dur: 2440 },
      { t: '昨日 22:16', caller: 'F-88376', args: '{items: 18, reason: "gov-mail-vn"}', status: 'ok', dur: 1980 },
      { t: '昨日 15:04', caller: 'F-88354', args: '{items: 56, reason: "gov-mail-ph"}', status: 'ok', dur: 3120 },
    ],
    'seller.case.get': [
      { t: '08:44:02', caller: 'F-88419', args: '{seller_id: "BKK_Gadget_King"}', status: 'ok', dur: 82 },
      { t: '08:44:02', caller: 'F-88419', args: '{seller_id: "Chiang_Tech_Plus"}', status: 'ok', dur: 94 },
      { t: '08:43:58', caller: 'chat-sess-8821', args: '{seller_id: "HN_WellnessShop"}', status: 'ok', dur: 76 },
      { t: '08:43:45', caller: 'chat-sess-8821', args: '{seller_id: "VIP_Herb_VN"}', status: 'ok', dur: 88 },
    ],
  },

  // Case / PBR detail
  caseDetail: {
    'CB-0041-LIST': {
      narrative: '2026-03 越南 TikTok Shop · MOIT 通告了一批草药保健品违规 listing。团队发现卖家用越南小语种变体词 (如 cao linh chi, nấm linh chi đỏ) 规避关键词拦截。最终处理：1) 通用变体词库补丁 PBR-L-0411 v5.0；2) 动销商品单独走 72h 人工裁决；3) 索赔窗口延长到 48h。',
      keyLessons: [
        '小语种变体词必须在正式发布前人工扩词 + ClueCenter 验证',
        '动销商品切片要单独通道 (退款豁免)',
        '政府邮件 72h 死线不变，剩余工作量自动化兜底',
      ],
      relatedSkills: ['gov_mail_recall', 'listing_badseed_expand'],
      citedIn: ['F-88421', 'F-88376', 'R-7781', 'PBR-L-0411'],
    },
  },
};

// ============ RICH DRAWER BODY ============

const RichEntityBody = ({ type, id, ent }) => {
  const tabsByType = {
    alert: ['概览', '案例样本', '解析实体', 'AI 建议'],
    flow: ['概览', '步骤 trace', '工具调用', 'Saga 补偿'],
    review: ['概览', '证据链', '命中条目', '操作历史'],
    skill: ['概览', 'Manifest', '最近运行', '评测'],
    tool: ['概览', '调用日志', 'Schema', '消费方'],
    case: ['详情', '复盘', '关联对象'],
    pbr: ['概览', '版本历史', '覆盖范围'],
  };
  const [tab, setTab] = React.useState(0);
  const tabs = tabsByType[type] || ['概览'];

  if (!ent) return <div className="drawer-section muted">No data for {id}</div>;

  return (
    <div>
      <div className="drawer-tabs">
        {tabs.map((t, i) => (
          <button key={t} className={'drawer-tab' + (i === tab ? ' active' : '')} onClick={() => setTab(i)}>
            {t}
          </button>
        ))}
      </div>
      <div className="drawer-tab-body">
        {type === 'alert' && <AlertDetail ent={ent} id={id} tab={tab}/>}
        {type === 'flow' && <FlowDetail ent={ent} id={id} tab={tab}/>}
        {type === 'review' && <ReviewDetail ent={ent} id={id} tab={tab}/>}
        {type === 'skill' && <SkillDetailRich ent={ent} id={id} tab={tab}/>}
        {type === 'tool' && <ToolDetail ent={ent} id={id} tab={tab}/>}
        {type === 'case' && <CaseDetail ent={ent} id={id} tab={tab}/>}
        {type === 'pbr' && <PbrDetail ent={ent} id={id} tab={tab}/>}
      </div>
    </div>
  );
};

// ============ ALERT ============
const AlertDetail = ({ ent, id, tab }) => {
  const ev = FAKE.alertEvidence[id] || {};
  if (tab === 0) return (
    <div className="rich-body">
      <div className="callout">
        <div className="callout-label">摘要</div>
        <div className="callout-text">{ev.summary || ent.title}</div>
      </div>
      <div className="kv-grid">
        <div><label>严重级别</label><div className={'tag risk-' + (ent.sev === 'high' ? 'high' : ent.sev === 'med' ? 'medium' : 'low')}>{ent.sev}</div></div>
        <div><label>业务域</label><div className="tag">{ent.domain}</div></div>
        <div><label>来源</label><div className="mono tiny">{ent.source}</div></div>
        <div><label>责任人</label><div className="tiny">{ent.owner}</div></div>
        <div><label>涉及 case</label><div className="mono tiny">{ent.cases}</div></div>
        <div><label>Age</label><div className="mono tiny">{ent.age}</div></div>
      </div>
      {ev.mailFrom && (
        <div className="mail-card">
          <div className="mail-head">
            <span className="mono tiny muted">FROM</span>
            <span className="mono tiny">{ev.mailFrom}</span>
          </div>
          <div className="mail-subject">{ev.mailSubject}</div>
          <div className="mono tiny muted" style={{ marginTop: 4 }}>{ev.receivedAt}</div>
          {ev.attachments && (
            <div className="row gap-1" style={{ marginTop: 8, flexWrap: 'wrap' }}>
              {ev.attachments.map(a => <button key={a} className="attach-pill" onClick={() => alert('下载 ' + a)}>📎 {a}</button>)}
            </div>
          )}
        </div>
      )}
      <div className="drawer-actions">
        <button className="btn sm">分派</button>
        <button className="btn sm">转 Flow</button>
        <button className="btn sm ember">在 Chat 中调查 →</button>
      </div>
    </div>
  );
  if (tab === 1) return (
    <div className="rich-body">
      <div className="section-hint">共 <b>{ent.cases}</b> 条 case · 显示前 {(ev.sampleCases || []).length} 条 · 点击 case ID 查看详情</div>
      <table className="mini-table">
        <thead><tr><th>Case ID</th><th>商品</th><th>卖家</th><th>订单/GMV 7d</th><th>状态</th></tr></thead>
        <tbody>
          {(ev.sampleCases || []).map(c => (
            <tr key={c.id} className="clickable" onClick={() => alert(`打开 case ${c.id}\n商品: ${c.item}\n卖家: ${c.seller}`)}>
              <td><span className="link-pill compact"><span className="link-icon">●</span><span className="link-id mono">{c.id}</span></span></td>
              <td className="tiny" style={{ maxWidth: 160 }}>{c.item}</td>
              <td className="mono tiny">{c.seller}</td>
              <td className="mono tiny">{c.orders7d} · {c.gmv7d}</td>
              <td><span className={'tag ' + (c.status === 'blocked' || c.status === 'auto-takedown' ? 'risk-high' : c.status === 'pending' ? 'risk-medium' : 'tier-read')} style={{ fontSize: 9 }}>{c.status}</span></td>
            </tr>
          ))}
          {(ev.sampleCases || []).length === 0 && <tr><td colSpan={5} className="muted tiny" style={{ padding: 12, textAlign:'center'}}>暂无样本</td></tr>}
        </tbody>
      </table>
    </div>
  );
  if (tab === 2) return (
    <div className="rich-body">
      <div className="section-hint">NLP 解析出的关键实体 · 用于触发对应 Skill 与扩词</div>
      <div className="entity-chips">
        {(ev.parsedEntities || [{kind:'—', value:'暂无解析数据'}]).map((e, i) => (
          <div key={i} className="entity-chip">
            <div className="mono tiny muted">{e.kind}</div>
            <div className="tiny" style={{ fontWeight: 500 }}>{e.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
  if (tab === 3) return (
    <div className="rich-body">
      <div className="callout ember">
        <div className="callout-label">推荐 Skill</div>
        <div className="row gap-2" style={{ marginTop: 6, alignItems:'center' }}>
          <Link type="skill" id={ev.recommendedSkill || 'gov_mail_recall'}/>
          <span className="tiny muted">置信度 0.93 · 基于历史 3 次命中</span>
        </div>
      </div>
      <div className="ai-reason">
        <div className="mono tiny muted" style={{marginBottom:6}}>AI 推理</div>
        <div className="tiny" style={{lineHeight:1.55}}>
          匹配到历史上 <Link type="case" id="CB-0041-LIST" compact/> 模式：同为 VN 政府邮件、同为小语种变体词、同为草药保健品。历史该模式自动化率 96.1%，人工裁决占比 25%（动销商品）。建议触发 <Link type="skill" id="gov_mail_recall" compact/>，预计 72h 内完成。
        </div>
      </div>
    </div>
  );
  return null;
};

// ============ FLOW ============
const FlowDetail = ({ ent, id, tab }) => {
  const steps = FAKE.flowSteps[id] || [];
  if (tab === 0) return (
    <div className="rich-body">
      <div className="callout">
        <div className="callout-label">触发</div>
        <div className="callout-text tiny">{ent.trigger}</div>
      </div>
      <div className="kv-grid">
        <div><label>Skill</label><Link type="skill" id={ent.name}/></div>
        <div><label>Stage</label><div className="tag">{ent.stage}</div></div>
        <div><label>开始</label><div className="mono tiny">{ent.started}</div></div>
        <div><label>涉及条数</label><div className="mono tiny">{ent.items}</div></div>
      </div>
      <div>
        <div className="mono tiny muted" style={{marginBottom:4, marginTop:12}}>进度 {ent.progress}/{ent.total}</div>
        <div className="progress-bar"><div className="progress-fill" style={{width: (ent.progress/ent.total*100)+'%'}}></div></div>
      </div>
      <div className="drawer-actions">
        <button className="btn sm">暂停</button>
        <button className="btn sm danger">Kill Switch</button>
      </div>
    </div>
  );
  if (tab === 1) return (
    <div className="rich-body">
      <div className="section-hint">共 <b>{steps.length}</b> 步 · 每步可点击展开</div>
      <div className="step-list">
        {steps.map(s => (
          <div key={s.i} className={'step-row ' + s.status}>
            <div className="step-idx mono">{String(s.i).padStart(2,'0')}</div>
            <div style={{flex:1, minWidth:0}}>
              <div className="row gap-2" style={{marginBottom:2}}>
                <span className="mono tiny" style={{fontWeight:600}}>{s.step}</span>
                {s.tool && <Link type="tool" id={s.tool} compact/>}
                <span className="mono tiny muted" style={{marginLeft:'auto'}}>{s.t}{s.dur && ` · ${s.dur}ms`}</span>
              </div>
              <div className="tiny muted">{s.out}</div>
            </div>
            <span className={'step-status ' + s.status}>{s.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
  if (tab === 2) return (
    <div className="rich-body">
      <div className="section-hint">Flow 调用过的 Tools · 按频次排序</div>
      <table className="mini-table">
        <thead><tr><th>Tool</th><th>Tier</th><th>调用次数</th><th>avg ms</th></tr></thead>
        <tbody>
          {Array.from(new Set(steps.filter(s=>s.tool).map(s=>s.tool))).map(t => {
            const calls = steps.filter(s=>s.tool===t);
            return (
              <tr key={t}>
                <td><Link type="tool" id={t} compact/></td>
                <td>{(()=>{const tool = window.FIRE_DATA.tools.find(x=>x.name===t); return tool ? <span className={'tag tier-'+tool.tier} style={{fontSize:9}}>{tool.tier}</span> : null;})()}</td>
                <td className="mono tiny">{calls.length}</td>
                <td className="mono tiny">{Math.round(calls.reduce((a,b)=>a+(b.dur||0),0)/calls.length)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
  if (tab === 3) return (
    <div className="rich-body">
      <div className="callout">
        <div className="callout-label">Saga 补偿计划</div>
        <div className="tiny" style={{lineHeight:1.5}}>若 Flow 中断或回滚：自动反向执行已完成的 action 层工具调用。</div>
      </div>
      <div className="step-list">
        {steps.filter(s=>s.tool && window.FIRE_DATA.tools.find(x=>x.name===s.tool && x.tier==='action')).map(s => (
          <div key={s.i} className="step-row pending">
            <div className="step-idx mono">↺ {String(s.i).padStart(2,'0')}</div>
            <div style={{flex:1}}>
              <div className="mono tiny" style={{fontWeight:600}}>compensate: {s.step}</div>
              <div className="tiny muted">undo via {s.tool}.rollback · 幂等 idempotent_key: {id}-{s.i}</div>
            </div>
            <span className="step-status pending">ready</span>
          </div>
        ))}
        {steps.filter(s=>s.tool && window.FIRE_DATA.tools.find(x=>x.name===s.tool && x.tier==='action')).length === 0 && <div className="tiny muted" style={{padding:12,textAlign:'center'}}>此 Flow 无 action-tier 调用，无需补偿</div>}
      </div>
    </div>
  );
  return null;
};

// ============ REVIEW ============
const ReviewDetail = ({ ent, id, tab }) => {
  const ev = FAKE.reviewEvidence[id] || {};
  if (tab === 0) return (
    <div className="rich-body">
      <div className="callout ember">
        <div className="callout-label">AI 推理</div>
        <div className="tiny" style={{lineHeight:1.55, marginTop:4}}>{ev.aiReason || ent.reason}</div>
      </div>
      <div className="kv-grid">
        <div><label>Skill</label><Link type="skill" id={ent.skill}/></div>
        {ent.flow && ent.flow !== '—' && <div><label>来自 Flow</label><Link type="flow" id={ent.flow}/></div>}
        <div><label>建议</label><div className="tag">{ent.suggested}</div></div>
        <div><label>置信度</label><div className="mono tiny" style={{color: ent.confidence > 0.8 ? 'var(--status-ok)' : 'var(--status-warn)'}}>{ent.confidence ?? '—'}</div></div>
      </div>
      <div className="drawer-actions">
        <button className="btn sm danger">拒绝</button>
        <button className="btn sm">再询问</button>
        <button className="btn sm ember">批准执行</button>
      </div>
    </div>
  );
  if (tab === 1) return (
    <div className="rich-body">
      <div className="section-hint">AI 引用的规则/判例证据</div>
      <div className="evidence-list">
        {(ev.evidence || []).map((e, i) => (
          <div key={i} className="evidence-item">
            <div className="evidence-kind mono">{e.kind.toUpperCase()}</div>
            <div style={{flex:1}}>
              <div className="tiny" style={{fontWeight:500, marginBottom:3}}>{e.label}</div>
              <Link type={e.type} id={e.id} compact/>
            </div>
          </div>
        ))}
        {(ev.evidence || []).length === 0 && <div className="tiny muted" style={{padding:12}}>暂无证据链</div>}
      </div>
    </div>
  );
  if (tab === 2) return (
    <div className="rich-body">
      <div className="section-hint">待裁决条目 · {(ev.items || []).length} 条</div>
      <table className="mini-table">
        <thead><tr><th>Case</th><th>商品</th><th>订单/GMV 7d</th><th>AI 建议</th></tr></thead>
        <tbody>
          {(ev.items || []).map(it => (
            <tr key={it.id} className="clickable" onClick={() => alert(`case ${it.id} · ${it.item}`)}>
              <td><span className="link-pill compact"><span className="link-icon">●</span><span className="link-id mono">{it.id}</span></span></td>
              <td className="tiny" style={{maxWidth:140}}>{it.item}</td>
              <td className="mono tiny">{it.orders7d} · {it.gmv7d}</td>
              <td className="tiny">{it.aiSugg}</td>
            </tr>
          ))}
          {(ev.items || []).length === 0 && <tr><td colSpan={4} className="muted tiny" style={{padding:12, textAlign:'center'}}>无具体条目 · 为元级别裁决</td></tr>}
        </tbody>
      </table>
    </div>
  );
  if (tab === 3) return (
    <div className="rich-body">
      <div className="step-list">
        <div className="step-row ok"><div className="step-idx mono">01</div><div style={{flex:1}}><div className="mono tiny" style={{fontWeight:600}}>created by {ent.skill}</div><div className="tiny muted">系统 · {ent.age} 前</div></div><span className="step-status ok">auto</span></div>
        <div className="step-row ok"><div className="step-idx mono">02</div><div style={{flex:1}}><div className="mono tiny" style={{fontWeight:600}}>notified: 陈茉, 李雾</div><div className="tiny muted">via Lark + 邮件 · {ent.age} 前</div></div><span className="step-status ok">auto</span></div>
        <div className="step-row active"><div className="step-idx mono">03</div><div style={{flex:1}}><div className="mono tiny" style={{fontWeight:600}}>awaiting human decision</div><div className="tiny muted">ETA · 建议 &lt;15min</div></div><span className="step-status waiting">waiting</span></div>
      </div>
    </div>
  );
  return null;
};

// ============ SKILL ============
const SkillDetailRich = ({ ent, id, tab }) => {
  const d = FAKE.skillDetail[id] || {};
  if (tab === 0) return (
    <div className="rich-body">
      <div className="kv-grid">
        <div><label>类型</label><div className={'tag ' + (ent.type === 'execution' ? 'tier-action' : 'tier-read')}>{ent.type}</div></div>
        <div><label>Domain</label><div className="tag">{ent.domain}</div></div>
        <div><label>能力层</label><div className="row gap-1">{ent.tiers.map(t => <span key={t} className={'tag tier-' + t}>{t}</span>)}</div></div>
        <div><label>审批</label><div className="mono tiny">{ent.approval}</div></div>
        <div><label>7d 调用</label><div className="mono tiny">{ent.runs7d}</div></div>
        <div><label>P1 准确率</label><div className="mono tiny" style={{ color: ent.p1 >= 93 ? 'var(--status-ok)' : 'var(--status-warn)' }}>{ent.p1 ?? '—'}{ent.p1 ? '%' : ''}</div></div>
        <div><label>Owner</label><div className="tiny">{ent.owner}</div></div>
        <div><label>状态</label><div className={'tag ' + (ent.status==='active' ? 'risk-low' : 'risk-medium')}>{ent.status}</div></div>
      </div>
      <div className="callout">
        <div className="callout-label">描述</div>
        <div className="tiny" style={{lineHeight:1.5}}>{ent.desc}</div>
      </div>
    </div>
  );
  if (tab === 1) return (
    <div className="rich-body">
      <pre className="code-block">{d.manifest || `name: ${id}\ntype: ${ent.type}\ndomain: ${ent.domain}\ntiers: [${ent.tiers.join(', ')}]\napproval: ${ent.approval}\n\n# 完整 manifest 待补充...`}</pre>
    </div>
  );
  if (tab === 2) return (
    <div className="rich-body">
      <div className="section-hint">最近 Flow 执行记录</div>
      <table className="mini-table">
        <thead><tr><th>Flow</th><th>时间</th><th>状态</th><th>items</th></tr></thead>
        <tbody>
          {(d.recentRuns || [{id:'—', started:'暂无数据', stage:'—', items:'—'}]).map(r => (
            <tr key={r.id}>
              <td>{r.id === '—' ? '—' : <Link type="flow" id={r.id} compact/>}</td>
              <td className="mono tiny">{r.started}</td>
              <td><span className={'tag ' + (r.stage === 'done' ? 'risk-low' : 'risk-medium')} style={{fontSize:9}}>{r.stage}</span></td>
              <td className="mono tiny">{r.items}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
  if (tab === 3) return (
    <div className="rich-body">
      <div className="section-hint">评测基准覆盖情况</div>
      {(d.evals || []).map(e => (
        <div key={e.suite} className="eval-card">
          <div className="row gap-2" style={{marginBottom:6}}>
            <span className="mono tiny" style={{fontWeight:600}}>{e.suite}</span>
            <span className="mono tiny muted" style={{marginLeft:'auto'}}>{e.updated}</span>
          </div>
          <div className="row gap-3" style={{alignItems:'baseline'}}>
            <div style={{fontSize:22, fontWeight:600, color: e.score >= 93 ? 'var(--status-ok)' : 'var(--status-warn)', fontFamily:'var(--mono)'}}>{e.score}%</div>
            <div className="tiny muted">{e.pass}/{e.total} 通过</div>
          </div>
        </div>
      ))}
      {(d.evals || []).length === 0 && <div className="tiny muted" style={{padding:12, textAlign:'center'}}>暂未绑定评测集</div>}
    </div>
  );
  return null;
};

// ============ TOOL ============
const ToolDetail = ({ ent, id, tab }) => {
  const logs = FAKE.toolLogs[id] || [];
  if (tab === 0) return (
    <div className="rich-body">
      <div className="kv-grid">
        <div><label>Tier · Risk</label><div className="row gap-1"><span className={'tag tier-' + ent.tier}>{ent.tier}</span><span className={'tag risk-' + ent.risk}>{ent.risk}</span></div></div>
        <div><label>MCP Server</label><div className="mono tiny">{ent.server}</div></div>
        <div><label>Owner</label><div className="tiny">{ent.owner}</div></div>
        <div><label>Schema</label><div className="mono tiny">{ent.schema}</div></div>
        <div><label>7d 调用</label><div className="mono tiny">{ent.calls7d.toLocaleString()}</div></div>
        <div><label>p99</label><div className="mono tiny">{ent.p99 ?? '—'}{ent.p99 ? 'ms' : ''}</div></div>
      </div>
    </div>
  );
  if (tab === 1) return (
    <div className="rich-body">
      <div className="section-hint">最近 {logs.length || 0} 条调用 · 可按 caller 溯源</div>
      <table className="mini-table">
        <thead><tr><th>时间</th><th>Caller</th><th>Args</th><th>dur</th></tr></thead>
        <tbody>
          {logs.map((l, i) => (
            <tr key={i}>
              <td className="mono tiny">{l.t}</td>
              <td>{l.caller.startsWith('F-') ? <Link type="flow" id={l.caller} compact/> : <span className="mono tiny">{l.caller}</span>}</td>
              <td className="mono tiny" style={{maxWidth:140, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>{l.args}</td>
              <td className="mono tiny">{l.dur}ms</td>
            </tr>
          ))}
          {logs.length === 0 && <tr><td colSpan={4} className="muted tiny" style={{padding:12, textAlign:'center'}}>暂无日志数据</td></tr>}
        </tbody>
      </table>
    </div>
  );
  if (tab === 2) return (
    <div className="rich-body">
      <pre className="code-block">{`# ${id} · ${ent.schema}
description: |
  ${id.split('.').pop()} 的 ${ent.tier}-tier 工具

input_schema:
  type: object
  properties:
    ${ent.tier === 'read' ? `id: {type: string}` : ent.tier === 'action' ? `items: {type: array, maxItems: 500}\n    reason: {type: string, required: true}` : `query: {type: string}`}
  required: [${ent.tier === 'action' ? '"items", "reason"' : '"id"'}]

output_schema:
  type: object
  properties:
    status: {enum: [ok, failed, throttled]}
    ${ent.tier === 'action' ? 'dispatched: {type: integer}\n    failed: {type: integer}' : 'data: {type: object}'}

rate_limit:
  per_skill_per_min: ${ent.tier === 'action' ? 10 : 200}
  per_org_per_hour: ${ent.tier === 'action' ? 500 : 50000}`}</pre>
    </div>
  );
  if (tab === 3) return (
    <div className="rich-body">
      <div className="section-hint">使用此 Tool 的 Skills</div>
      <div className="row gap-1" style={{flexWrap:'wrap'}}>
        {window.FIRE_DATA.skills.filter(s => {
          const map = {
            'listing.recall.dispatch': ['gov_mail_recall'],
            'listing.item.takedown': ['gov_mail_recall','listing_cross_region_deploy'],
            'seller.case.get': ['seller_appeal_investigation','seller_batch_traffic_diagnosis','seller_onboarding_risk'],
            'knowledge.pbr.get': ['gov_mail_recall','seller_appeal_investigation','listing_badseed_expand','ipr_cross_platform_rca'],
          };
          return (map[id] || []).includes(s.name);
        }).map(s => <Link key={s.name} type="skill" id={s.name}/>)}
      </div>
    </div>
  );
  return null;
};

// ============ CASE ============
const CaseDetail = ({ ent, id, tab }) => {
  const d = FAKE.caseDetail[id] || {};
  if (tab === 0) return (
    <div className="rich-body">
      <div className="kv-grid">
        <div><label>Domain</label><div className="tag">{ent.domain}</div></div>
        <div><label>日期</label><div className="mono tiny">{ent.date}</div></div>
        <div><label>引用次数</label><div className="mono tiny">{ent.cited}</div></div>
      </div>
      <div className="callout">
        <div className="callout-label">裁决</div>
        <div className="tiny" style={{marginTop:4}}>{ent.verdict}</div>
      </div>
      <div className="row gap-1" style={{flexWrap:'wrap', marginTop:8}}>
        {ent.tags.map(t => <span key={t} className="tag" style={{fontSize:10}}>#{t}</span>)}
      </div>
    </div>
  );
  if (tab === 1) return (
    <div className="rich-body">
      <div className="tiny" style={{lineHeight:1.6}}>{d.narrative || '暂未补充复盘内容。'}</div>
      {d.keyLessons && (
        <div style={{marginTop:14}}>
          <div className="mono tiny muted" style={{marginBottom:8}}>关键经验</div>
          <ul className="lesson-list">
            {d.keyLessons.map((l,i) => <li key={i} className="tiny">{l}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
  if (tab === 2) return (
    <div className="rich-body">
      {d.relatedSkills && <div style={{marginBottom:12}}>
        <div className="mono tiny muted" style={{marginBottom:6}}>关联 Skills</div>
        <div className="row gap-1" style={{flexWrap:'wrap'}}>{d.relatedSkills.map(s => <Link key={s} type="skill" id={s}/>)}</div>
      </div>}
      {d.citedIn && <div>
        <div className="mono tiny muted" style={{marginBottom:6}}>被引用于</div>
        <div className="row gap-1" style={{flexWrap:'wrap'}}>
          {d.citedIn.map(x => {
            const t = x.startsWith('F-') ? 'flow' : x.startsWith('R-') ? 'review' : x.startsWith('PBR') ? 'pbr' : 'case';
            return <Link key={x} type={t} id={x} compact/>;
          })}
        </div>
      </div>}
    </div>
  );
  return null;
};

// ============ PBR ============
const PbrDetail = ({ ent, id, tab }) => {
  if (tab === 0) return (
    <div className="rich-body">
      <div className="kv-grid">
        <div><label>Domain</label><div className="tag">{ent.domain}</div></div>
        <div><label>版本</label><div className="mono tiny">{ent.version}</div></div>
        <div><label>状态</label><div className={'tag ' + (ent.status === 'active' ? 'risk-low' : 'risk-medium')}>{ent.status}</div></div>
        <div><label>影响 Skills</label><div className="mono tiny">{ent.affects}</div></div>
        <div><label>更新</label><div className="mono tiny">{ent.updated}</div></div>
      </div>
      <div className="callout">
        <div className="callout-label">规则说明</div>
        <div className="tiny" style={{lineHeight:1.5}}>{ent.name} · 当前版本 {ent.version} 已发布到 SmartSensor + PBR 生效环境。</div>
      </div>
    </div>
  );
  if (tab === 1) return (
    <div className="rich-body">
      <div className="step-list">
        <div className="step-row ok"><div className="step-idx mono">{ent.version}</div><div style={{flex:1}}><div className="mono tiny" style={{fontWeight:600}}>当前版本 · {ent.status}</div><div className="tiny muted">发布 {ent.updated} · by 吴言</div></div><span className="step-status ok">active</span></div>
        <div className="step-row ok"><div className="step-idx mono">v{(parseFloat(ent.version.replace('v',''))-0.1).toFixed(1)}</div><div style={{flex:1}}><div className="mono tiny" style={{fontWeight:600}}>上一版本 · deprecated</div><div className="tiny muted">2026-03-28 · 小语种变体词扩充</div></div><span className="step-status ok">archived</span></div>
        <div className="step-row pending"><div className="step-idx mono">v{(parseFloat(ent.version.replace('v',''))-0.2).toFixed(1)}</div><div style={{flex:1}}><div className="mono tiny" style={{fontWeight:600}}>初版</div><div className="tiny muted">2026-02-10 · 基础规则集</div></div><span className="step-status ok">archived</span></div>
      </div>
    </div>
  );
  if (tab === 2) return (
    <div className="rich-body">
      <div className="section-hint">此 PBR 覆盖的 Skills · {ent.affects} 个</div>
      <div className="row gap-1" style={{flexWrap:'wrap'}}>
        {(id === 'PBR-L-0411' ? ['gov_mail_recall','listing_badseed_expand','listing_cross_region_deploy'] :
          id === 'PBR-L-0412' ? ['listing_badseed_expand','listing_cross_region_deploy'] :
          id === 'PBR-S-0207' ? ['seller_onboarding_risk','seller_batch_recall'] :
          ['gov_mail_recall']
        ).map(s => <Link key={s} type="skill" id={s}/>)}
      </div>
    </div>
  );
  return null;
};

Object.assign(window, { RichEntityBody, FAKE });
