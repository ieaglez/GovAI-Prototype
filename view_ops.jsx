// HarnessFlow + Alerts + Review + Knowledge (CaseBank/PBR)
const H = window.FIRE_HELPERS;

// ===== HARNESS FLOW =====
const FlowsView = ({ autonomy, focus }) => {
  const D = window.FIRE_DATA;
  const link = window.FIRE_LINK;
  const initial = focus && focus.type === 'flow' ? D.flows.find(f => f.id === focus.id) : D.flows[0];
  const [selected, setSelected] = React.useState(initial || D.flows[0]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', height: '100%', overflow: 'hidden' }}>
      <div style={{ borderRight: '1px solid var(--border)', overflow: 'auto', background: 'var(--bg-panel)' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div className="row" style={{ marginBottom: 6 }}>
            <div style={{ fontSize: 16, fontWeight: 600 }}>HarnessFlow</div>
            <button className="btn sm ember" style={{ marginLeft: 'auto' }}><Icon name="plus" size={11}/> 编排</button>
          </div>
          <div className="muted" style={{ fontSize: 11 }}>4 running · 12 queued · 87 completed 24h</div>
        </div>
        <div className="mono" style={{ padding: '10px 20px 6px', fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Running</div>
        {D.flows.map(f => (
          <div key={f.id} onClick={() => setSelected(f)} style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', cursor: 'pointer', background: selected.id === f.id ? 'var(--ember-bg)' : 'transparent', borderLeft: selected.id === f.id ? '2px solid var(--ember)' : '2px solid transparent' }}>
            <div className="row" style={{ marginBottom: 4 }}>
              <Link type="flow" id={f.id} compact/>
              <span className={'tag ' + (f.stage === 'done' ? 'risk-low' : f.stage === 'human-review' ? 'risk-medium' : 'tier-read')} style={{ marginLeft: 'auto' }}>{f.stage}</span>
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 600, marginBottom: 3 }}>{f.name}</div>
            <div className="muted" style={{ fontSize: 11, marginBottom: 6 }}>{f.trigger}</div>
            <div style={{ height: 3, background: 'var(--bg-sunken)', borderRadius: 2, overflow: 'hidden' }}>
              <div style={{ width: (f.progress / f.total * 100) + '%', height: '100%', background: f.stage === 'done' ? 'var(--status-ok)' : 'var(--ember)' }}></div>
            </div>
            <div className="row" style={{ marginTop: 4 }}>
              <span className="mono muted" style={{ fontSize: 10 }}>{f.progress}/{f.total} steps</span>
              <span className="mono muted" style={{ fontSize: 10, marginLeft: 'auto' }}>{f.items} 条 · {f.started}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ overflow: 'auto' }}>
        <div className="page" style={{ paddingTop: 20 }}>
          <div className="page-header">
            <div className="row gap-2">
              <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>{selected.id}</span>
              <span className={'tag ' + (selected.stage === 'done' ? 'risk-low' : selected.stage === 'human-review' ? 'risk-medium' : 'tier-read')}>{selected.stage}</span>
              <div style={{ marginLeft: 'auto' }} className="row gap-2">
                <button className="btn sm">暂停</button>
                <button className="btn sm" style={{ borderColor: '#c4a8a8', color: 'var(--status-danger)' }}>Kill Switch</button>
              </div>
            </div>
            <div className="page-title" style={{ marginTop: 6, fontFamily: 'var(--mono)' }}>{selected.name}</div>
            <div className="page-sub">触发：{selected.trigger} · 开始于 {selected.started} · 涉及 {selected.items} 条</div>
          </div>

          <FlowDiagram flow={selected} autonomy={autonomy} />

          <FlowMetricsStrip flow={selected} />

          <div className="grid grid-2" style={{ marginTop: 16 }}>
            <FlowTraceCard flow={selected} />
            <FlowVariablesCard flow={selected} />
          </div>

          <div className="grid grid-2" style={{ marginTop: 16 }}>
            <FlowSagaCard flow={selected} />
            <FlowErrorsCard flow={selected} />
          </div>

          <FlowLinkedCard flow={selected} />
        </div>
      </div>
    </div>
  );
};

// ===== Flow diagrams per scenario =====
const FLOW_DIAGRAMS = {
  'F-88421': {
    trigger: { icon: '📬', label: '政府邮件', detail: 'MOIT VN · 2026-04-18-07' },
    nodes: [
      { id: 'n1', kind: 'tool', label: '解析 · 抠违规点', tool: 'mail.parse', status: 'ok', dur: 182, out: '47 SKU · 3 kw · 72h deadline' },
      { id: 'n2', kind: 'tool', label: '特征扩散', tool: 'knowledge.pbr.get', status: 'ok', dur: 1240, out: 'PBR-L-0411 v5.1 · 扩 219 候选' },
      { id: 'n3', kind: 'tool', label: '回扫策略', tool: 'knowledge.casebank.search', status: 'ok', dur: 320, out: 'SS-Recall-2416 · 参考 CB-0041' },
      { id: 'n4', kind: 'tool', label: '回扫商品', tool: 'listing.violation.lookup', status: 'ok', dur: 8420, out: '命中 187/219 · 召回率 85.4%' },
      { id: 'n5', kind: 'decision', label: '置信度 & 动销', detail: '阈值: 高置信 + 非动销 → auto · 其余 → human' },
    ],
    branches: [
      { kind: 'auto', count: 35, label: 'Agent 自动下架', status: 'ok' },
      { kind: 'human', count: 12, label: '动销商品 · 裁决', reviewId: 'R-7781', status: 'waiting' },
    ],
  },
  'F-88420': {
    trigger: { icon: '🌱', label: 'TH 黑种子', detail: '23 原始 listing · SmartSensor' },
    nodes: [
      { id: 'n1', kind: 'tool', label: '分析种子', tool: 'listing.item.get', status: 'ok', dur: 420, out: '23 listing · 12 维特征' },
      { id: 'n2', kind: 'tool', label: '特征提取', tool: 'listing.violation.lookup', status: 'ok', dur: 1820, out: '置信度 0.76' },
      { id: 'n3', kind: 'tool', label: '跨区扫描', tool: 'listing.violation.lookup', status: 'ok', dur: 22400, out: 'VN/MY/PH/ID/SG · 命中 184' },
      { id: 'n4', kind: 'decision', label: '置信度过滤', detail: '≥0.8 → auto · 0.6-0.8 → retune' },
    ],
    branches: [
      { kind: 'auto', count: 142, label: '批量下架中 · 78/142', status: 'running' },
      { kind: 'human', count: 42, label: '转调参 (R-7778)', reviewId: 'R-7778', status: 'waiting' },
    ],
  },
  'F-88419': {
    trigger: { icon: '⚠️', label: 'CCR 突升', detail: 'TH 3C · 112 家高危商家' },
    nodes: [
      { id: 'n1', kind: 'tool', label: 'CCR 查询', tool: 'seller.ccr.query', status: 'ok', dur: 240, out: '112 家 · 阈值 8.0%' },
      { id: 'n2', kind: 'tool', label: '历史聚类', tool: 'seller.history.get', status: 'running', dur: null, out: '67/112 处理中…' },
      { id: 'n3', kind: 'tool', label: '风险打分', tool: null, status: 'pending', dur: null, out: '—' },
      { id: 'n4', kind: 'decision', label: 'top 商家保护', detail: 'Top-100 → human · 其余 → auto' },
    ],
    branches: [
      { kind: 'auto', count: null, label: '待打分完成', status: 'pending' },
      { kind: 'human', count: null, label: '待打分完成', status: 'pending' },
    ],
  },
  'F-88418': {
    trigger: { icon: '🛡', label: 'Nike IPR 投诉', detail: '18 listing · 7 商家' },
    nodes: [
      { id: 'n1', kind: 'tool', label: '投诉接收', tool: 'ipr.complaint.get', status: 'ok', dur: 300, out: '18 条去重完成' },
      { id: 'n2', kind: 'tool', label: '证据包', tool: 'ipr.evidence.lookup', status: 'ok', dur: 12400, out: '主图 hash+直播帧' },
      { id: 'n3', kind: 'tool', label: '判例匹配', tool: 'knowledge.casebank.search', status: 'ok', dur: 1200, out: 'CB-0042-IPR · 批量处置' },
      { id: 'n4', kind: 'tool', label: '升级', tool: 'ipr.case.escalate', status: 'ok', dur: 820, out: '18 case → IPR 专员' },
    ],
    branches: [{ kind: 'auto', count: 18, label: 'Flow 完成 · 100%', status: 'ok' }],
  },
};

// ===== Execution trace per flow =====
const FLOW_TRACES = {
  'F-88421': [
    { t: '08:42:03', status: 'ok', title: 'Trigger', sub: 'gov-inbox 新邮件 #VN-2026-04-18-07', ref: { type: 'alert', id: 'A-2408' } },
    { t: '08:42:04', status: 'ok', title: '解析邮件', sub: '提取 47 SKU / 3 关键词 · 182ms', ref: { type: 'tool', id: 'knowledge.pbr.get' } },
    { t: '08:42:06', status: 'ok', title: '特征扩散', sub: 'PBR-L-0411 v5.1 · 扩 219 候选 · 置信 0.88', ref: { type: 'pbr', id: 'PBR-L-0411' } },
    { t: '08:42:09', status: 'ok', title: '生成回扫策略', sub: 'SS-Recall-2416 · 参考 CB-0041', ref: { type: 'case', id: 'CB-0041-LIST' } },
    { t: '08:42:14', status: 'ok', title: '回扫商品', sub: 'listing.violation.lookup · 扫中 47 件', ref: { type: 'tool', id: 'listing.violation.lookup' } },
    { t: '08:42:44', status: 'ok', title: '风险研判', sub: '35 件高置信直接处置，12 件动销需人工', ref: null },
    { t: '08:43:02', status: 'active', title: '人工裁决', sub: '12 件动销商品推送至 Review 队列', ref: { type: 'review', id: 'R-7781' } },
    { t: '—', status: 'pending', title: '商品处置', sub: '等待审批', ref: null },
  ],
  'F-88420': [
    { t: '07:15:02', status: 'ok', title: '种子分析', sub: '23 TH listing · 420ms', ref: { type: 'tool', id: 'listing.item.get' } },
    { t: '07:15:04', status: 'ok', title: '特征提取', sub: '12 维特征 · 置信 0.76', ref: null },
    { t: '07:15:08', status: 'ok', title: '跨区扫描', sub: '184 命中 · 22.4s', ref: { type: 'tool', id: 'listing.violation.lookup' } },
    { t: '07:15:34', status: 'warn', title: '置信度过滤', sub: '142 auto · 42 低置信转调参', ref: null },
    { t: '07:15:35', status: 'active', title: '批量下架', sub: '78/142 下架中', ref: { type: 'tool', id: 'listing.item.takedown' } },
  ],
  'F-88419': [
    { t: '06:30:01', status: 'ok', title: 'CCR 查询', sub: '112 家高危商家 · 240ms', ref: { type: 'tool', id: 'seller.ccr.query' } },
    { t: '06:30:02', status: 'active', title: '历史聚类', sub: '67/112 处理中…', ref: { type: 'tool', id: 'seller.history.get' } },
    { t: '—', status: 'pending', title: '风险打分', sub: '等待聚类完成', ref: null },
  ],
  'F-88418': [
    { t: '昨 22:10', status: 'ok', title: '投诉接收', sub: '18 条去重', ref: { type: 'tool', id: 'ipr.complaint.get' } },
    { t: '昨 22:11', status: 'ok', title: '证据打包', sub: '主图+直播帧 · 12.4s', ref: null },
    { t: '昨 22:14', status: 'ok', title: '判例匹配', sub: 'CB-0042-IPR', ref: { type: 'case', id: 'CB-0042-IPR' } },
    { t: '昨 22:16', status: 'ok', title: '升级专员', sub: '18 case escalated', ref: null },
    { t: '昨 22:17', status: 'ok', title: 'Flow 完成', sub: '成功率 100%', ref: null },
  ],
};

const FLOW_VARIABLES = {
  'F-88421': {
    inputs: { mail_id: 'VN-2026-04-18-07', source: 'MOIT', received_at: '08:42:17' },
    context: { region: 'VN', domain: 'listing', lang: 'vi', deadline_iso: '2026-04-21T23:59:00+07:00' },
    derived: { sku_count: 47, keywords_n: 3, pbr: 'PBR-L-0411/v5.1', candidates: 219, matched: 187, auto: 35, human: 12 },
    outputs: { pending_review: 'R-7781', takedowns_dispatched: 0, cases_locked: 47 },
  },
  'F-88420': {
    inputs: { seed_ids: '[23 items]', source: 'SmartSensor', origin_region: 'TH' },
    context: { scope_regions: ['VN','MY','PH','ID','SG'], conf_min: 0.6, ceiling: 500 },
    derived: { matched_total: 184, conf_high: 142, conf_low: 42 },
    outputs: { dispatched: 78, pending: 64, retuning: 42 },
  },
  'F-88419': {
    inputs: { trigger: 'ccr_weekly', region: 'TH', category: '3C' },
    context: { high_risk_pool: 112, ccr_threshold: 0.08 },
    derived: { clustered_so_far: 67, pending_cluster: 45 },
    outputs: {},
  },
  'F-88418': {
    inputs: { brand: 'Nike', complaint_batch: 18 },
    context: { dedup_method: 'image_hash+seller', conf_min: 0.9 },
    derived: { clusters: 6, sellers: 7, device_overlap: 3 },
    outputs: { escalated: 18, casebank_match: 'CB-0042-IPR' },
  },
};

const FLOW_ERRORS = {
  'F-88421': [
    { t: '08:42:14', lvl: 'warn', msg: 'listing.violation.lookup · 部分 SKU 查询超时，重试 1 次成功', retries: 1 },
  ],
  'F-88420': [
    { t: '07:15:22', lvl: 'warn', msg: 'listing.violation.lookup · ID 区域 rate-limit · 退避 2s', retries: 1 },
    { t: '07:15:40', lvl: 'error', msg: '3 条 listing 的 takedown 失败: inventory_locked', retries: 2 },
  ],
  'F-88419': [],
  'F-88418': [
    { t: '昨 22:12', lvl: 'warn', msg: '直播帧抓取 · 2 条源视频过期，已 fallback 至主图 hash', retries: 0 },
  ],
};

const FlowMetricsStrip = ({ flow }) => {
  const vars = FLOW_VARIABLES[flow.id] || { derived: {}, outputs: {} };
  const errs = FLOW_ERRORS[flow.id] || [];
  const metrics = [
    { label: '进度', value: `${flow.progress}/${flow.total}`, hint: `${Math.round(flow.progress/flow.total*100)}%` },
    { label: '涉及条数', value: flow.items, hint: flow.domain },
    { label: '耗时', value: flow.stage === 'done' ? '12m 18s' : flow.stage === 'running' ? '3m 44s' : '3m 02s', hint: 'wall clock' },
    { label: '重试/错误', value: errs.length, hint: errs.filter(e => e.lvl === 'error').length + ' err · ' + errs.filter(e => e.lvl === 'warn').length + ' warn' },
    { label: 'tokens 消耗', value: '14.2k', hint: '$0.042 · haiku' },
  ];
  return (
    <div className="metrics-strip" style={{ marginTop: 16 }}>
      {metrics.map(m => (
        <div key={m.label} className="metric-cell">
          <div className="metric-label">{m.label}</div>
          <div className="metric-value">{m.value}</div>
          <div className="metric-hint">{m.hint}</div>
        </div>
      ))}
    </div>
  );
};

const FlowTraceCard = ({ flow }) => {
  const trace = FLOW_TRACES[flow.id] || FLOW_TRACES['F-88421'];
  const link = window.FIRE_LINK;
  return (
    <div className="card">
      <div className="card-head">⏱ Execution Trace · 每行可点</div>
      <div className="card-body">
        <div className="timeline" style={{ fontSize: 12 }}>
          {trace.map((r, i) => (
            <div
              key={i}
              className={'t-item ' + r.status + (r.ref ? ' clickable-row' : '')}
              onClick={() => r.ref && link.openDrawer(r.ref.type, r.ref.id)}
            >
              <div className="mono muted" style={{ fontSize: 10 }}>{r.t}</div>
              <div>
                <b>{r.title}</b> · <span className="muted">{r.sub}</span>
                {r.ref && <span style={{ marginLeft: 6, fontSize: 10, color: 'var(--ember)' }}>→ {r.ref.id}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const FlowVariablesCard = ({ flow }) => {
  const v = FLOW_VARIABLES[flow.id] || { inputs: {}, context: {}, derived: {}, outputs: {} };
  const [tab, setTab] = React.useState('inputs');
  const tabs = [
    ['inputs', 'Inputs'],
    ['context', 'Context'],
    ['derived', 'Derived'],
    ['outputs', 'Outputs'],
  ];
  const cur = v[tab] || {};
  return (
    <div className="card">
      <div className="card-head">
        🧬 Variables Inspector
        <div className="row gap-1" style={{ marginLeft: 'auto' }}>
          {tabs.map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={'mini-tab' + (tab === k ? ' active' : '')}>{l}</button>
          ))}
        </div>
      </div>
      <div className="card-body" style={{ padding: 0 }}>
        <table className="mini-table" style={{ margin: 0 }}>
          <tbody>
            {Object.entries(cur).map(([k, val]) => (
              <tr key={k}>
                <td className="mono tiny" style={{ color: 'var(--text-muted)', width: 140 }}>{k}</td>
                <td className="mono tiny">{Array.isArray(val) ? '[' + val.join(', ') + ']' : typeof val === 'object' ? JSON.stringify(val) : String(val)}</td>
              </tr>
            ))}
            {Object.keys(cur).length === 0 && <tr><td className="tiny muted" style={{ padding: 12, textAlign: 'center' }}>无数据</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const FlowSagaCard = ({ flow }) => {
  const sagas = [
    { a: '锁定 case 状态', b: '释放 case 锁', tool: null, done: true },
    { a: '回扫策略下发', b: '撤回回扫策略', tool: 'knowledge.pbr.get', done: true },
    { a: '商品下架', b: '商品恢复上架', tool: 'listing.item.takedown', done: flow.progress >= 5 },
    { a: '通知商家', b: '发送撤回通知', tool: 'seller.case.get', done: flow.progress >= 6 },
  ];
  const link = window.FIRE_LINK;
  return (
    <div className="card">
      <div className="card-head">🔁 Saga 补偿方案</div>
      <div className="card-body" style={{ fontSize: 12 }}>
        <div className="muted" style={{ fontSize: 11, marginBottom: 10 }}>每个写操作都有对应的补偿操作，失败时逆序回滚</div>
        {sagas.map((s, i) => (
          <div
            key={i}
            className={s.tool ? 'clickable-row' : ''}
            onClick={() => s.tool && link.openDrawer('tool', s.tool)}
            style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 4px', borderBottom: i < 3 ? '1px solid var(--border)' : 0, cursor: s.tool ? 'pointer' : 'default' }}
          >
            <span className="mono" style={{ fontSize: 11, width: 20, color: 'var(--text-muted)' }}>{i + 1}.</span>
            <span style={{ fontSize: 12 }}>{s.a}</span>
            <Icon name="chev" size={10} color="var(--text-faint)" />
            <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 'auto' }}>↶ {s.b}</span>
            <span className={'tag ' + (s.done ? 'risk-low' : 'tier-read')} style={{ fontSize: 9 }}>{s.done ? 'ready' : 'pending'}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const FlowErrorsCard = ({ flow }) => {
  const errs = FLOW_ERRORS[flow.id] || [];
  return (
    <div className="card">
      <div className="card-head">⚠ 重试 / 错误日志</div>
      <div className="card-body">
        {errs.length === 0 && <div className="muted tiny" style={{ padding: 8 }}>未触发任何重试或错误</div>}
        {errs.map((e, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, padding: '8px 4px', borderBottom: i < errs.length - 1 ? '1px solid var(--border)' : 0, alignItems: 'flex-start' }}>
            <span className={'tag ' + (e.lvl === 'error' ? 'risk-high' : 'risk-medium')} style={{ fontSize: 9, marginTop: 2 }}>{e.lvl}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, lineHeight: 1.5 }}>{e.msg}</div>
              <div className="mono muted" style={{ fontSize: 10, marginTop: 3 }}>{e.t} · retries={e.retries}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const FlowLinkedCard = ({ flow }) => {
  const link = window.FIRE_LINK;
  const related = {
    alert: flow.id === 'F-88421' ? 'A-2408' : flow.id === 'F-88418' ? 'A-2406' : flow.id === 'F-88419' ? 'A-2407' : null,
    skill: flow.name,
    review: flow.id === 'F-88421' ? 'R-7781' : flow.id === 'F-88420' ? 'R-7778' : null,
    pbr: flow.id === 'F-88421' ? 'PBR-L-0411' : flow.id === 'F-88420' ? 'PBR-L-0412' : null,
    case: flow.id === 'F-88421' ? 'CB-0041-LIST' : flow.id === 'F-88418' ? 'CB-0042-IPR' : null,
  };
  return (
    <div className="card" style={{ marginTop: 16 }}>
      <div className="card-head">🔗 关联对象</div>
      <div className="card-body">
        <div className="row gap-2" style={{ flexWrap: 'wrap' }}>
          {related.alert && <div><span className="muted tiny" style={{ marginRight: 6 }}>ALERT</span><Link type="alert" id={related.alert}/></div>}
          <div style={{ margin: '0 6px', color: 'var(--border-strong)' }}>·</div>
          {related.skill && <div><span className="muted tiny" style={{ marginRight: 6 }}>SKILL</span><Link type="skill" id={related.skill}/></div>}
          <div style={{ margin: '0 6px', color: 'var(--border-strong)' }}>·</div>
          {related.review && <div><span className="muted tiny" style={{ marginRight: 6 }}>REVIEW</span><Link type="review" id={related.review}/></div>}
          <div style={{ margin: '0 6px', color: 'var(--border-strong)' }}>·</div>
          {related.pbr && <div><span className="muted tiny" style={{ marginRight: 6 }}>PBR</span><Link type="pbr" id={related.pbr}/></div>}
          <div style={{ margin: '0 6px', color: 'var(--border-strong)' }}>·</div>
          {related.case && <div><span className="muted tiny" style={{ marginRight: 6 }}>CASE</span><Link type="case" id={related.case}/></div>}
        </div>
      </div>
    </div>
  );
};

const FlowDiagram = ({ flow, autonomy }) => {
  const cfg = FLOW_DIAGRAMS[flow.id] || FLOW_DIAGRAMS['F-88421'];
  const link = window.FIRE_LINK;
  const clickNode = (n) => {
    if (n.tool) link.openDrawer('tool', n.tool);
  };
  return (
    <div className="card">
      <div className="card-head">🔥 流程编排 · {autonomy === 'full' ? '全自动' : autonomy === 'harness' ? 'HarnessFlow 驱动' : '半自动'}</div>
      <div className="card-body">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="flow-node trigger">
            <div className="mono" style={{ fontSize: 10, color: 'var(--ember)' }}>TRIGGER</div>
            <div style={{ fontWeight: 600 }}>{cfg.trigger.icon} {cfg.trigger.label}</div>
            <div className="muted tiny mono" style={{ marginTop: 2 }}>{cfg.trigger.detail}</div>
          </div>
          {cfg.nodes.map(n => (
            <React.Fragment key={n.id}>
              <Icon name="chev" size={12} color="var(--text-faint)"/>
              <div
                className={'flow-node ' + n.kind + (n.status ? ' status-' + n.status : '') + (n.tool ? ' clickable' : '')}
                onClick={() => clickNode(n)}
                title={n.tool ? `click → ${n.tool}` : ''}
              >
                <div className="mono" style={{ fontSize: 10, color: n.kind === 'decision' ? 'var(--status-warn)' : 'var(--text-muted)' }}>{n.kind.toUpperCase()}{n.status ? ' · ' + n.status : ''}</div>
                <div style={{ fontWeight: 500 }}>{n.label}</div>
                {n.out && <div className="muted tiny" style={{ marginTop: 2, fontFamily: 'var(--mono)' }}>{n.out}</div>}
                {n.dur && <div className="muted tiny mono" style={{ marginTop: 2 }}>{n.dur}ms</div>}
                {n.detail && <div className="muted tiny" style={{ marginTop: 2 }}>{n.detail}</div>}
              </div>
            </React.Fragment>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 12, paddingLeft: 40 }}>
          {cfg.branches.map((b, i) => (
            <div key={i} style={{ flex: 1, borderTop: '1.5px dashed ' + (b.kind === 'auto' ? 'var(--status-ok)' : 'var(--ember)'), paddingTop: 12 }}>
              <div
                className={'flow-node' + (b.reviewId ? ' clickable' : '')}
                onClick={() => b.reviewId && link.openDrawer('review', b.reviewId)}
                style={{ borderColor: b.kind === 'auto' ? 'var(--status-ok)' : 'var(--ember)', background: b.kind === 'auto' ? '#eaf2ec' : 'var(--ember-bg)', width: 'fit-content' }}
              >
                <div className="mono" style={{ fontSize: 10, color: b.kind === 'auto' ? 'var(--status-ok)' : 'var(--ember)' }}>
                  {b.kind === 'auto' ? 'AUTO' : 'HUMAN'}{b.count !== null && b.count !== undefined ? ` · ${b.count} 件` : ''}
                </div>
                <div style={{ fontWeight: 600 }}>{b.kind === 'auto' ? '✓ ' : '🛡 '}{b.label}</div>
                {b.reviewId && <div className="muted tiny" style={{ marginTop: 2 }}>→ {b.reviewId}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const FlowDiagramLegacy = ({ flow, autonomy }) => {
  return (
    <div className="card">
      <div className="card-head">🔥 流程编排 · {autonomy === 'full' ? '全自动' : autonomy === 'harness' ? 'HarnessFlow 驱动' : '半自动'}</div>
      <div className="card-body">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="flow-node trigger">
            <div className="mono" style={{ fontSize: 10, color: 'var(--ember)' }}>TRIGGER</div>
            <div style={{ fontWeight: 600 }}>📬 政府邮件</div>
          </div>
          <Icon name="chev" size={12} color="var(--text-faint)"/>
          <div className="flow-node tool">
            <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>TOOL</div>
            <div>解析 · 抠违规点</div>
          </div>
          <Icon name="chev" size={12} color="var(--text-faint)"/>
          <div className="flow-node tool">
            <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>TOOL</div>
            <div>特征扩散</div>
          </div>
          <Icon name="chev" size={12} color="var(--text-faint)"/>
          <div className="flow-node tool">
            <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>TOOL</div>
            <div>回扫策略</div>
          </div>
          <Icon name="chev" size={12} color="var(--text-faint)"/>
          <div className="flow-node tool">
            <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>TOOL</div>
            <div>回扫商品</div>
          </div>
          <Icon name="chev" size={12} color="var(--text-faint)"/>
          <div className="flow-node decision">
            <div className="mono" style={{ fontSize: 10, color: 'var(--status-warn)' }}>DECISION</div>
            <div>置信度 & 动销</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 12, paddingLeft: 40 }}>
          <div style={{ flex: 1, borderTop: '1.5px dashed var(--status-ok)', paddingTop: 12 }}>
            <div className="flow-node" style={{ borderColor: 'var(--status-ok)', background: '#eaf2ec', width: 'fit-content' }}>
              <div className="mono" style={{ fontSize: 10, color: 'var(--status-ok)' }}>AUTO · 35 件</div>
              <div style={{ fontWeight: 600 }}>✓ Agent 自动下架</div>
            </div>
          </div>
          <div style={{ flex: 1, borderTop: '1.5px dashed var(--ember)', paddingTop: 12 }}>
            <div className="flow-node human" style={{ background: 'var(--ember-bg)', borderColor: 'var(--ember)' }}>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ember)' }}>HUMAN · 12 件</div>
              <div style={{ fontWeight: 600 }}>🛡 动销商品 · 裁决</div>
              <div className="muted" style={{ fontSize: 10, marginTop: 2 }}>→ 裁决台 R-7781</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ===== ALERT CENTER =====
const AlertsView = ({ focus }) => {
  const D = window.FIRE_DATA;
  const link = window.FIRE_LINK;
  return (
    <div className="page">
      <div className="page-header">
        <div className="row">
          <div>
            <div className="page-title">Alert 中心</div>
            <div className="page-sub">23 个活跃告警 · 2 未分派 · 来自 ClueCenter / SmartSensor / 风神 / gov-inbox</div>
          </div>
          <div style={{ marginLeft: 'auto' }} className="row gap-2">
            <button className="btn">批量分派</button>
            <button className="btn ember">配置自动分发规则</button>
          </div>
        </div>
      </div>

      <div className="grid grid-4" style={{ marginBottom: 16 }}>
        {[['高危', 2, 'var(--status-danger)'], ['中危', 4, 'var(--status-warn)'], ['低危', 17, 'var(--status-info)'], ['已关闭 24h', 68, 'var(--status-ok)']].map(([l, v, c]) => (
          <div key={l} className="card" style={{ padding: 14 }}>
            <div className="stat">
              <div className="stat-label">{l}</div>
              <div className="stat-value" style={{ color: c }}>{v}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead>
            <tr>
              <th style={{ width: 80 }}>sev</th>
              <th>alert</th>
              <th>domain</th>
              <th>source</th>
              <th>cases</th>
              <th>owner</th>
              <th>age</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {D.alerts.map(a => (
              <tr key={a.id} className="clickable" onClick={() => link.openDrawer('alert', a.id)}>
                <td>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, fontFamily: 'var(--mono)', color: H.sevColor(a.sev), fontWeight: 600 }}>
                    <span className="dot pulse" style={{ color: H.sevColor(a.sev) }}></span>{a.sev.toUpperCase()}
                  </span>
                </td>
                <td>
                  <div style={{ fontSize: 12, fontWeight: 500 }}>{a.title}</div>
                  <div style={{ marginTop: 3 }}><Link type="alert" id={a.id} compact/></div>
                </td>
                <td><span className="tag">{a.domain}</span></td>
                <td className="mono" style={{ fontSize: 11 }}>{a.source}</td>
                <td className="mono" style={{ fontSize: 11 }}>{a.cases || '—'}</td>
                <td style={{ fontSize: 11 }}>{a.owner === '未分派' ? <span style={{ color: 'var(--status-danger)' }}>● {a.owner}</span> : a.owner}</td>
                <td className="mono muted" style={{ fontSize: 11 }}>{a.age}</td>
                <td>
                  <div className="row gap-1">
                    <button className="btn ghost sm">调查</button>
                    <button className="btn ghost sm">分派</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ===== REVIEW QUEUE =====
const ReviewView = ({ focus }) => {
  const D = window.FIRE_DATA;
  const link = window.FIRE_LINK;
  const initial = focus && focus.type === 'review' ? D.reviewQueue.find(r => r.id === focus.id) : D.reviewQueue[0];
  const [selected, setSelected] = React.useState(initial || D.reviewQueue[0]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '420px 1fr', height: '100%', overflow: 'hidden' }}>
      <div style={{ borderRight: '1px solid var(--border)', background: 'var(--bg-panel)', overflow: 'auto' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>裁决台</div>
          <div className="muted" style={{ fontSize: 11 }}>{D.reviewQueue.length} 条等待 · Human on the Loop</div>
        </div>
        {D.reviewQueue.map(r => (
          <div key={r.id} onClick={() => setSelected(r)} style={{ padding: '12px 20px', borderBottom: '1px solid var(--border)', cursor: 'pointer', background: selected.id === r.id ? 'var(--ember-bg)' : 'transparent', borderLeft: selected.id === r.id ? '2px solid var(--ember)' : '2px solid transparent' }}>
            <div className="row" style={{ marginBottom: 4 }}>
              <Link type="review" id={r.id} compact/>
              <span className={'tag risk-' + (r.risk === 'critical' ? 'critical' : r.risk)} style={{ marginLeft: 'auto' }}>{r.risk}</span>
              <span className="mono muted" style={{ fontSize: 10 }}>{r.age}</span>
            </div>
            <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 4 }}>{r.reason}</div>
            <div className="row gap-2" style={{ flexWrap: 'wrap' }}>
              <Link type="skill" id={r.skill} compact muted/>
              {r.flow && r.flow !== '—' && <Link type="flow" id={r.flow} compact muted/>}
              <span style={{ marginLeft: 'auto' }} className={'tag ' + (r.agent === '等待裁决' ? 'risk-high' : 'tier-read')}>{r.agent}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ overflow: 'auto' }}>
        <div className="page" style={{ paddingTop: 20 }}>
          <div className="page-header">
            <div className="row gap-2">
              <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>{selected.id}</span>
              <span className={'tag risk-' + (selected.risk === 'critical' ? 'critical' : selected.risk)}>{selected.risk}</span>
              <span className="tag">来自 {selected.flow}</span>
              <div style={{ marginLeft: 'auto' }} className="row gap-2">
                <button className="btn sm">打回策略调优</button>
                <button className="btn sm" style={{ borderColor: '#c4a8a8', color: 'var(--status-danger)' }}><Icon name="x" size={11}/> 拒绝</button>
                <button className="btn sm ember"><Icon name="check" size={11}/> 批准执行</button>
              </div>
            </div>
            <div className="page-title" style={{ marginTop: 8, fontSize: 18 }}>{selected.reason}</div>
            <div className="page-sub row gap-2" style={{ flexWrap: 'wrap' }}>
              <span>Skill</span><Link type="skill" id={selected.skill}/>
              {selected.flow && selected.flow !== '—' && <><span>· 触发 Flow</span><Link type="flow" id={selected.flow}/></>}
              <span>· 建议 <b>{selected.suggested}</b> · 置信度 {selected.confidence == null ? '—' : selected.confidence}</span>
            </div>
            {selected.id === 'R-7781' && <div style={{ marginTop: 10 }}><Provenance items={[{type:'alert',id:'A-2408'},{type:'flow',id:'F-88421'}]}/></div>}
          </div>

          <div className="grid grid-2" style={{ marginBottom: 14 }}>
            <div className="card">
              <div className="card-head">🤖 Agent 的判断</div>
              <div className="card-body" style={{ fontSize: 12, lineHeight: 1.7 }}>
                <p>基于回扫策略 <b className="mono">SS-Recall-2416</b>，本批 47 件商品中，<b>12 件</b>近 7 天有销售订单（动销商品），按 SOP 动销商品不走 Agent 自动下架。</p>
                <p>其中：</p>
                <ul style={{ paddingLeft: 18 }}>
                  <li><b>9 件</b>：特征匹配高（&gt;0.88），建议下架 · 影响订单 ≤ 3</li>
                  <li><b>3 件</b>：特征匹配中（0.62-0.75），建议暂缓、走人工二次核验</li>
                </ul>
                <p className="muted" style={{ marginTop: 8 }}>Agent 不敢自己担责原因：<span style={{ color: 'var(--status-warn)' }}>命中动销商品保护规则 (manifest 声明)</span>，超出 Skill `gov_mail_recall` 的 max_impact 边界。</p>
              </div>
            </div>

            <div className="card">
              <div className="card-head">📚 参考判例 & PBR</div>
              <div className="card-body">
                <div style={{ padding: '8px 10px', background: 'var(--bg-sunken)', borderRadius: 6, fontSize: 11, marginBottom: 8 }}>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--ember)' }}>CB-0041-LIST</div>
                  <div>越南小语种变体规避 · 相似度 87% · 当时裁决：下架 + 策略补丁</div>
                </div>
                <div style={{ padding: '8px 10px', background: 'var(--bg-sunken)', borderRadius: 6, fontSize: 11, marginBottom: 8 }}>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--ember)' }}>PBR-L-0411 v5.1</div>
                  <div>越南/泰国小语种变体词库 · 本批命中 3 个新变体，建议补入词库</div>
                </div>
                <div style={{ padding: '8px 10px', background: 'var(--bg-sunken)', borderRadius: 6, fontSize: 11 }}>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--ember)' }}>PBR-GOV-0208</div>
                  <div>动销商品保护规则 · 单次回扫影响订单 ≤ 50 单方可 Agent 自动</div>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-head">📦 本批 12 件商品</div>
            <table className="tbl">
              <thead><tr><th>item_id</th><th>title</th><th>特征匹配</th><th>近 7d 订单</th><th>GMV</th><th>建议</th></tr></thead>
              <tbody>
                {[
                  ['7819332201', 'Herbal Energy Tea · 30 bags', 0.92, 2, '$47', 'takedown'],
                  ['7819332308', 'Traditional Herb Mix · family pack', 0.89, 1, '$18', 'takedown'],
                  ['7819332419', 'Wellness Blend · premium', 0.88, 3, '$82', 'takedown'],
                  ['7819332520', 'Organic Herbal Capsules x60', 0.75, 14, '$310', 'hold · 订单较多'],
                  ['7819332611', 'Morning Vitality Tea', 0.62, 22, '$480', 'hold · 置信度低'],
                  ['7819332702', 'Energy Booster Natural', 0.68, 8, '$176', 'hold · 特征新'],
                ].map(([id, t, c, o, g, r]) => (
                  <tr key={id}>
                    <td className="mono" style={{ fontSize: 11 }}>{id}</td>
                    <td style={{ fontSize: 12 }}>{t}</td>
                    <td className="mono" style={{ fontSize: 11, color: c > 0.85 ? 'var(--status-danger)' : c > 0.7 ? 'var(--status-warn)' : 'var(--text-muted)' }}>{c}</td>
                    <td className="mono" style={{ fontSize: 11 }}>{o}</td>
                    <td className="mono" style={{ fontSize: 11 }}>{g}</td>
                    <td><span className={'tag ' + (r.startsWith('takedown') ? 'risk-high' : 'risk-medium')} style={{ fontSize: 10 }}>{r}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

// ===== KNOWLEDGE =====
const KnowledgeView = ({ focus }) => {
  const D = window.FIRE_DATA;
  const link = window.FIRE_LINK;
  const [tab, setTab] = React.useState(focus && focus.type === 'pbr' ? 'pbr' : 'casebank');

  return (
    <div className="page">
      <div className="page-header">
        <div className="row">
          <div>
            <div className="page-title">判责知识底座</div>
            <div className="page-sub">CaseBank 2.0 · PBRCore · 给 AI 注入业务上下文 · 突破 93% 信任阈值</div>
          </div>
          <div style={{ marginLeft: 'auto' }} className="row gap-2">
            <span className="pill">CaseBank · 2,408 cases</span>
            <span className="pill">PBR · 342 rules</span>
          </div>
        </div>
      </div>

      <div className="seg" style={{ width: 320, marginBottom: 14 }}>
        <button className={tab === 'casebank' ? 'active' : ''} onClick={() => setTab('casebank')}>CaseBank 判例</button>
        <button className={tab === 'pbr' ? 'active' : ''} onClick={() => setTab('pbr')}>PBR 规则</button>
        <button className={tab === 'eval' ? 'active' : ''} onClick={() => setTab('eval')}>评测基准</button>
      </div>

      {tab === 'casebank' && (
        <div className="grid grid-2">
          {D.casebank.map(c => (
            <div key={c.id} className="card clickable" style={{ padding: 0 }} onClick={() => link.openDrawer('case', c.id)}>
              <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
                <div className="row gap-2" style={{ marginBottom: 6 }}>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--ember)', fontWeight: 600 }}>{c.id}</span>
                  <span className="tag">{c.domain}</span>
                  <span className="mono muted" style={{ fontSize: 10, marginLeft: 'auto' }}>{c.date}</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{c.title}</div>
                <div className="muted" style={{ fontSize: 11 }}>裁决：{c.verdict}</div>
              </div>
              <div style={{ padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-sunken)' }}>
                <div className="row gap-1">
                  {c.tags.map(t => <span key={t} className="tag" style={{ fontSize: 9 }}>#{t}</span>)}
                </div>
                <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>🔗 {c.cited} 次引用</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'pbr' && (
        <div className="card" style={{ overflow: 'hidden' }}>
          <table className="tbl">
            <thead><tr><th>id</th><th>name</th><th>domain</th><th>version</th><th>状态</th><th>影响 skills</th><th>updated</th></tr></thead>
            <tbody>
              {D.pbrRules.map(r => (
                <tr key={r.id} className="clickable" onClick={() => link.openDrawer('pbr', r.id)}>
                  <td className="mono" style={{ fontSize: 11, color: 'var(--ember)' }}>{r.id}</td>
                  <td style={{ fontSize: 12, fontWeight: 500 }}>{r.name}</td>
                  <td><span className="tag">{r.domain}</span></td>
                  <td className="mono" style={{ fontSize: 11 }}>{r.version}</td>
                  <td><span className={'tag ' + (r.status === 'active' ? 'risk-low' : 'risk-medium')}>{r.status}</span></td>
                  <td className="mono" style={{ fontSize: 11 }}>{r.affects}</td>
                  <td className="mono muted" style={{ fontSize: 11 }}>{r.updated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'eval' && (
        <div className="grid grid-3">
          {[
            { label: 'IPR · 跨模态判责', p: 94.8, n: 412, trend: '+2.3pp' },
            { label: 'Listing · 变体识别', p: 89.1, n: 820, trend: '+1.1pp' },
            { label: 'Seller · 早期预警', p: 81.6, n: 214, trend: '+4.8pp' },
            { label: 'C&C · Workflow 调参', p: 83.5, n: 156, trend: '+0.7pp' },
            { label: '政府邮件回扫', p: 96.1, n: 87, trend: '+1.4pp' },
            { label: 'Seller 批量研判', p: 87.2, n: 678, trend: '-0.3pp' },
          ].map(b => (
            <div key={b.label} className="card" style={{ padding: 16 }}>
              <div className="mono muted" style={{ fontSize: 10, textTransform: 'uppercase' }}>Benchmark</div>
              <div style={{ fontSize: 13, fontWeight: 600, marginTop: 4, marginBottom: 12 }}>{b.label}</div>
              <div className="row" style={{ alignItems: 'baseline', gap: 10 }}>
                <span style={{ fontSize: 28, fontWeight: 600, color: b.p >= 93 ? 'var(--status-ok)' : b.p >= 85 ? 'var(--status-warn)' : 'var(--status-danger)' }}>{b.p}%</span>
                <span className="mono" style={{ fontSize: 11, color: b.trend.startsWith('+') ? 'var(--status-ok)' : 'var(--status-danger)' }}>{b.trend}</span>
              </div>
              <div className="muted mono" style={{ fontSize: 10, marginTop: 4 }}>n = {b.n} · 93% 信任阈值</div>
              <div style={{ height: 4, background: 'var(--bg-sunken)', borderRadius: 2, marginTop: 10, position: 'relative', overflow: 'hidden' }}>
                <div style={{ width: b.p + '%', height: '100%', background: b.p >= 93 ? 'var(--status-ok)' : 'var(--ember)' }}></div>
                <div style={{ position: 'absolute', left: '93%', top: -2, width: 2, height: 8, background: 'var(--ash)' }}></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

Object.assign(window, { FlowsView, AlertsView, ReviewView, KnowledgeView });
