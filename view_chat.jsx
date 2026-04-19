// Explore Chat view - RCA session with tool calls
// Rich version: multiple sessions, clickable sub-items, detailed tool results

const CHAT_SCENARIOS = {
  's-0192': {
    title: 'Shop 7723881 流量 WoW -27% 归因',
    skill: 'seller_batch_traffic_diagnosis',
    tier: 'read+knowledge',
    domain: 'seller',
    trace: '0x3a8f',
    msgs: [
      { role: 'user', text: '帮我看一下商家 7723881，这周流量掉了 27%，是啥原因？' },
      { role: 'assistant', text: '已选用 Skill **`seller_batch_traffic_diagnosis`** (investigation · read+knowledge)。\n\n候选池裁剪后可用 8 个 tool，按排查漏斗依次调用：\n1. 治理侧 → 2. 经营侧 → 3. 推荐侧\n\n如果前一步命中明确归因，后续熔断 (SOP PBR-S-0207)。' },
      { role: 'tool', name: 'seller.case.get', args: { shop_id: '7723881' }, result: { shop_tier: 'Top-1%', region: 'TH', category: '3C Electronics', owner_am: 'Chanida S.', join_date: '2023-08-11', gmv_7d: '$48,200', gmv_7d_prev: '$66,100', wow: '-27.0%' }, dur: 84 },
      { role: 'tool', name: 'listing.violation.lookup', args: { shop_id: '7723881', window: '30d' }, result: { penalty_points: 3, top_gmv_takedown: true, events: [{ date: '2026-04-15', sku: '7819xxx', reason: '假冒电子配件', gmv_rank: 2, source: 'PBR-IPR-0312' }, { date: '2026-04-16', sku: '7820xxx', reason: '夸大宣传 · 电池续航', gmv_rank: 3, source: 'PBR-CONTENT-0208' }, { date: '2026-04-09', sku: '7644xxx', reason: '商品与描述不符', gmv_rank: 11, source: 'PBR-CONTENT-0205' }] }, dur: 142 },
      { role: 'assistant', text: '**Step 1 命中：治理侧问题 [A 类]**\n\n过去 30 天该商家命中 3 次违规点，且 Top-3 引流商品中有 2 件被强制下架：\n- `7819xxx` · 2026-04-15 · 假冒电子配件 (GMV 排名 #2)\n- `7820xxx` · 2026-04-16 · 夸大宣传电池 (GMV 排名 #3)\n\n累计扣分 3 分，触发**站内推荐降权 14 天**（PBR-S-0207 硬规则）。\n后续 Step 2-4 按 SOP 熔断，无需继续排查经营/推荐两侧。', ember: true },
      { role: 'tool', name: 'knowledge.casebank.search', args: { query: '3C 商家下架后流量降权恢复 TH', k: 3 }, result: { hits: [{ id: 'CB-0040-SELL', score: 0.94, title: 'CCR 7.8% 早期预警 · 降权 14d 自然恢复' }, { id: 'CB-0037-SELL', score: 0.88, title: '电子类目降权恢复 14d · Top 商家 AM 申诉' }, { id: 'CB-0029-SELL', score: 0.72, title: '投诉累积断崖式降权 · 高分案例' }] }, dur: 68 },
      { role: 'tool', name: 'seller.ccr.query', args: { shop_id: '7723881', window: '14d' }, result: { ccr: '4.1%', threshold: '5.0%', trend: '持平', related_penalty_impact: '推测 5-7 天内 CCR 可能轻微上升' }, dur: 52 },
      { role: 'assistant', text: '**归因结论：A. 治理侧问题** · 置信度 **0.91**\n\n建议动作：\n1. 通知 AM **Chanida S.** 对商家申诉做预期管理（恢复周期 14 天，参考 `CB-0040-SELL`）\n2. 本次不触发 Seller 侧额外动作，走自然恢复\n3. 如需批量复查该类目同期降权商家（TH 3C），我可以拉起 Skill `seller_appeal_investigation` 批跑\n\n另外 CCR 4.1% 虽然低于阈值，但未来 7 天可能因退款累积轻微上升，建议 AM 留意。\n\n要我沉淀这条分析为可复用 Skill 吗？' },
      { role: 'user', text: '不用沉淀。帮我看下同期 TH 3C 类目是不是还有其他 top 商家也中招了。' },
      { role: 'tool', name: 'seller.history.get', args: { region: 'TH', category: '3C Electronics', window: '30d', filter: 'tier=Top-1%, penalty_points>=1' }, result: { matched: 11, total: 142, sample: [{ shop_id: '7723881', wow_gmv: '-27.0%' }, { shop_id: '7841920', wow_gmv: '-18.4%' }, { shop_id: '7712045', wow_gmv: '-22.1%' }, { shop_id: '7623881', wow_gmv: '-15.8%' }] }, dur: 220 },
      { role: 'assistant', text: '**同类受影响商家：11 家 Top-1% 电子商家** · 期内 GMV 平均 -19.2%\n\n是否拉起批量 Skill `seller_appeal_investigation` 对这 11 家统一生成申诉预期文案 + AM 触达清单？预计 3 分钟完成，无需审批（读操作）。' },
    ],
  },

  's-0191': {
    title: 'Nike 球鞋直播侵权 · CB-0042 溯源',
    skill: 'ipr_cross_platform_rca',
    tier: 'read+knowledge',
    domain: 'listing',
    trace: '0x4b12',
    msgs: [
      { role: 'user', text: '今早 Nike 投诉的 18 条球鞋侵权 listing，帮我做下跨平台溯源，看是不是同一个黑产团伙。' },
      { role: 'assistant', text: '已选用 Skill **`ipr_cross_platform_rca`**。将从 listing → 卖家账号 → 设备/支付指纹 三层溯源。' },
      { role: 'tool', name: 'ipr.complaint.get', args: { brand: 'Nike', date: '2026-04-18' }, result: { total: 18, sellers: 7, categories: ['球鞋', '运动服饰'], evidence_type: '直播帧+主图 hash' }, dur: 120 },
      { role: 'tool', name: 'listing.item.get', args: { batch: 18 }, result: { clustered_by_image_hash: 6, unique_sellers: 7, shared_supplier_keywords: ['广州某工厂', '莆田同款', '外贸尾单'] }, dur: 340 },
      { role: 'assistant', text: '**发现 6 个主图 hash 集群**，7 家卖家但商品图只有 6 组——说明大概率是同一货源、不同壳店铺。\n\n继续做账号关联查询…' },
      { role: 'tool', name: 'seller.history.get', args: { shop_ids: 7, fields: ['device_fp', 'payout_bank', 'register_ip'] }, result: { same_device_cluster: 3, same_payout_bank_cluster: 2, same_ip_subnet: 5, verdict: '高度相关' }, dur: 180 },
      { role: 'tool', name: 'knowledge.casebank.search', args: { query: 'Nike 球鞋 集群 黑产 莆田', k: 3 }, result: { hits: [{ id: 'CB-0042-IPR', score: 0.96, title: 'Nike 球鞋跨平台侵权集群 · 批量处置模板' }, { id: 'CB-0038-IPR', score: 0.81, title: '莆田货源多店铺规避' }] }, dur: 74 },
      { role: 'assistant', text: '**溯源结论：高度疑似同一黑产团伙** · 置信度 **0.93**\n\n- 7 家卖家共享 3 个设备指纹、2 个支付收款账户、5 家同一 IP 段\n- 货源关键词一致（莆田、广州代工）\n- 匹配历史判例 `CB-0042-IPR`\n\n建议动作：\n1. 批量下架 18 条 listing（action-tier，需审批）\n2. 7 家卖家账号冻结并要求二次实名\n3. IP 段加入 SmartSensor 黑名单用于新店注册拦截\n\n要不要我起一个 Flow 执行？', ember: true },
    ],
  },

  's-0190': {
    title: 'VN 禁用草药黑种子扩散',
    skill: 'listing_badseed_expand',
    tier: 'read+knowledge',
    domain: 'listing',
    trace: '0x2e41',
    msgs: [
      { role: 'user', text: 'MOIT 邮件那批草药种子，帮我扩下跨站点 (MY/PH/ID)。' },
      { role: 'assistant', text: '已选用 Skill **`listing_badseed_expand`**。将使用 VN 原始黑种子 + PBR-L-0411 变体词库做跨站点召回。' },
      { role: 'tool', name: 'listing.violation.lookup', args: { region: ['MY', 'PH', 'ID'], keywords: 'PBR-L-0411/v5.1', confidence_min: 0.6 }, result: { MY: 34, PH: 12, ID: 78, total: 124, high_conf: 87, low_conf: 37 }, dur: 8420 },
      { role: 'assistant', text: '扩散结果：\n- MY 34 条 · PH 12 条 · ID 78 条\n- 高置信 (≥0.8) 87 条可直接处置\n- 低置信 (0.6-0.8) 37 条转调参\n\n要不要我起 Flow `listing_cross_region_deploy` 走批量执行？' },
    ],
  },

  's-0189': {
    title: 'CCR 8.3% 边界商家研判',
    skill: 'seller_appeal_investigation',
    tier: 'read+knowledge',
    domain: 'seller',
    trace: '0x6d28',
    msgs: [
      { role: 'user', text: 'BKK_Gadget_King 这家商家 CCR 8.3%，卡在边界上，帮我判断下是不是要下硬手。' },
      { role: 'assistant', text: '已选用 Skill **`seller_appeal_investigation`**。调查边界态商家的标准流程：商家画像 → CCR 明细 → 近期申诉 → 参考判例。' },
      { role: 'tool', name: 'seller.case.get', args: { shop_id: 'BKK_Gadget_King' }, result: { tier: 'Top-100', gmv_30d: '$182,000', ccr: '8.3%', threshold_high: '8.0%', penalty_points_30d: 0, appeal_pending: 0, category: '3C', register: '2021-05' }, dur: 92 },
      { role: 'assistant', text: '这家商家虽然 CCR 超阈 0.3pp，但近 30 天**无任何违规扣分**，属于边界态。建议走 14 天降权观察而非直接封禁。匹配判例 `CB-0040-SELL`。', ember: true },
    ],
  },

  's-0188': {
    title: 'Workflow WF-3318 调参建议',
    skill: 'cnc_workflow_tune',
    tier: 'knowledge',
    domain: 'workflow',
    trace: '0x1a77',
    msgs: [
      { role: 'user', text: 'WF-3318 这条 workflow 最近 P1 准确率从 94 掉到 87，帮我分析下怎么调。' },
      { role: 'assistant', text: '已选用 Skill **`cnc_workflow_tune`**。分析 workflow 节点级别的准确率和召回率…' },
      { role: 'tool', name: 'workflow.run.history', args: { wf_id: 'WF-3318', window: '14d' }, result: { runs: 1842, p1: '87.4%', p1_prev: '94.1%', root_cause_node: 'node-07 (特征扩散)', drop: '该节点置信阈值从 0.70 改为 0.65 后误报+9.2%' }, dur: 280 },
      { role: 'assistant', text: '**根因：node-07 置信阈值 0.65 过低**\n\n建议恢复到 0.70 或改为动态阈值（近 3d p1 自适应）。恢复后预计 p1 回到 93+。' },
    ],
  },
};

const ChatView = ({ scenario }) => {
  const D = window.FIRE_DATA;
  const [sessionId, setSessionId] = React.useState('s-0192');
  const [stepBySession, setStepBySession] = React.useState({ 's-0192': 5 });
  const [input, setInput] = React.useState('');
  const [running, setRunning] = React.useState(false);

  const sess = CHAT_SCENARIOS[sessionId];
  const step = stepBySession[sessionId] ?? sess.msgs.length;
  const visible = sess.msgs.slice(0, step);

  const sessionList = [
    { id: 's-0192', time: '刚刚' },
    { id: 's-0191', time: '2h' },
    { id: 's-0190', time: '昨日' },
    { id: 's-0189', time: '昨日' },
    { id: 's-0188', time: '2d' },
  ];

  const selectSession = (id) => {
    setSessionId(id);
    setStepBySession(s => ({ ...s, [id]: s[id] ?? CHAT_SCENARIOS[id].msgs.length }));
  };

  const runNext = () => {
    if (step >= sess.msgs.length) return;
    setRunning(true);
    setTimeout(() => {
      setStepBySession(s => ({ ...s, [sessionId]: (s[sessionId] ?? 5) + 1 }));
      setRunning(false);
    }, 600);
  };

  return (
    <div className="chat-layout">
      {/* Sessions */}
      <div className="chat-sessions">
        <div style={{ padding: 14, borderBottom: '1px solid var(--border)' }}>
          <button className="btn primary" style={{ width: '100%', justifyContent: 'center' }}><Icon name="plus" size={12}/> 新对话</button>
          <div className="input" style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6, padding: '5px 9px' }}>
            <Icon name="search" size={12} color="var(--text-faint)"/>
            <input placeholder="搜索会话…" style={{ border: 0, outline: 0, flex: 1, fontFamily: 'inherit', fontSize: 12, background: 'transparent' }}/>
          </div>
        </div>
        <div style={{ padding: '8px 10px 4px', fontSize: 10, fontFamily: 'var(--mono)', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Today</div>
        {sessionList.map(s => {
          const sc = CHAT_SCENARIOS[s.id];
          const active = sessionId === s.id;
          return (
            <div key={s.id} onClick={() => selectSession(s.id)} style={{ padding: '10px 14px', borderLeft: active ? '2px solid var(--ember)' : '2px solid transparent', background: active ? 'var(--ember-bg)' : 'transparent', cursor: 'pointer' }}>
              <div style={{ fontSize: 12, fontWeight: active ? 600 : 500, marginBottom: 3 }}>{sc.title}</div>
              <div className="row gap-2">
                <span className="tag" style={{ fontSize: 9, padding: '1px 5px' }}>{sc.skill}</span>
                <span className="muted mono" style={{ fontSize: 10, marginLeft: 'auto' }}>{s.time}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main */}
      <div className="chat-main">
        <div style={{ padding: '10px 20px', borderBottom: '1px solid var(--border)', background: 'var(--bg-panel)' }}>
          <div className="row gap-2">
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{sess.title}</div>
              <div className="row gap-2" style={{ fontSize: 11 }}>
                <span className="tag tier-read">{sess.tier}</span>
                <span className="tag">{sess.domain}</span>
                <span className="muted mono" style={{ fontSize: 10 }}>session {sessionId} · trace {sess.trace}</span>
              </div>
            </div>
            <div style={{ marginLeft: 'auto' }} className="row gap-2">
              <button className="btn sm ghost"><Icon name="book" size={11}/> 沉淀为 Skill</button>
              <button className="btn sm">导出报告</button>
            </div>
          </div>
        </div>

        <div className="chat-msgs">
          {visible.map((m, i) => <ChatMsg key={sessionId + '-' + i} msg={m} />)}
          {running && <div className="muted mono" style={{ fontSize: 11, padding: '8px 0' }}><span className="dot pulse" style={{ color: 'var(--ember)' }}></span> Agent 正在调用工具…</div>}
          {step < sess.msgs.length && !running && (
            <button className="btn sm" onClick={runNext} style={{ marginTop: 8 }}>▶ 继续下一步</button>
          )}
        </div>

        <div className="chat-input-wrap">
          <div className="chat-input">
            <textarea placeholder="继续追问，或粘贴商家 ID / case 号 / 批量任务…" value={input} onChange={e => setInput(e.target.value)}/>
            <div className="chat-input-foot">
              <span className="tag">@ Skill</span>
              <span className="tag">/ 批量</span>
              <span className="muted mono" style={{ fontSize: 10, marginLeft: 'auto' }}><kbd>⌘</kbd> + <kbd>↵</kbd> 发送</span>
              <button className="btn ember sm"><Icon name="send" size={12}/> 发送</button>
            </div>
          </div>
        </div>
      </div>

      {/* Side - candidate pool + audit */}
      <ChatSide session={sess} />
    </div>
  );
};

const ChatSide = ({ session }) => {
  return (
    <div className="chat-side">
      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 8 }}>🛡 候选工具池</div>
        <div className="muted" style={{ fontSize: 11, marginBottom: 10 }}>基于 Skill manifest + 身份 <b>陈茉 (user)</b> 过滤后，本次模型可见 8/128。</div>
        <CandidatePool />
      </div>

      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 8 }}>⛓ 调用审计</div>
        <AuditTimeline session={session} />
      </div>

      <div style={{ padding: '12px 16px' }}>
        <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 8 }}>📚 引用的 PBR / 判例</div>
        <div onClick={() => window.FIRE_LINK.openDrawer('pbr', 'PBR-S-0207')} style={{ padding: '8px 10px', background: 'var(--bg-sunken)', borderRadius: 6, fontSize: 11, marginBottom: 6, cursor: 'pointer', border: '1px solid transparent' }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--ember)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}>
          <div className="mono" style={{ fontSize: 10, color: 'var(--ember)' }}>PBR-S-0207 v1.0</div>
          <div>治理侧归因熔断规则 · 命中违规即终止后续排查</div>
        </div>
        <div onClick={() => window.FIRE_LINK.openDrawer('case', 'CB-0040-SELL')} style={{ padding: '8px 10px', background: 'var(--bg-sunken)', borderRadius: 6, fontSize: 11, cursor: 'pointer', border: '1px solid transparent' }} onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--ember)'} onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}>
          <div className="mono" style={{ fontSize: 10, color: 'var(--ember)' }}>CB-0040-SELL</div>
          <div>电子类目降权恢复参考 · 14 天自然周期</div>
        </div>
      </div>
    </div>
  );
};

const AuditTimeline = ({ session }) => {
  const baseRows = [
    { t: '08:42:11', text: 'Skill 加载 · policy v1.4', status: 'ok', detail: { skill: session.skill, manifest_hash: 'sha256:a3f2...', policy_version: '1.4', loaded_ms: 24 } },
    { t: '08:42:11', text: '候选池裁剪 · 8 tools 暴露', status: 'ok', detail: { before: 128, after: 8, blocked_tiers: ['action', 'admin'], identity: 'user/陈茉' } },
  ];
  const toolRows = session.msgs.filter(m => m.role === 'tool').map((m, i) => ({
    t: '08:42:' + String(12 + i * 2).padStart(2, '0'),
    text: `${m.name} · ${m.dur || '—'}ms`,
    status: 'ok',
    tool: m.name,
    detail: { args: m.args, result_summary: Object.keys(m.result || {}).slice(0, 3).join(', ') },
  }));
  const rows = [...baseRows, ...toolRows, { t: '08:42:' + String(15 + toolRows.length * 2).padStart(2, '0'), text: '生成归因报告', status: 'active' }];

  const [open, setOpen] = React.useState(null);
  return (
    <div className="timeline" style={{ fontSize: 11 }}>
      {rows.map((r, i) => (
        <React.Fragment key={i}>
          <div
            className={'t-item ' + r.status + ' clickable-row'}
            onClick={() => {
              if (r.tool) window.FIRE_LINK.openDrawer('tool', r.tool);
              else setOpen(open === i ? null : i);
            }}
          >
            <span className="mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>{r.t}</span>
            <div>{r.text}</div>
          </div>
          {open === i && r.detail && (
            <div style={{ padding: '6px 10px', margin: '2px 0 6px 14px', background: 'var(--bg-sunken)', borderRadius: 4, fontFamily: 'var(--mono)', fontSize: 10, lineHeight: 1.55 }}>
              {Object.entries(r.detail).map(([k, v]) => (
                <div key={k}><span style={{ color: 'var(--text-faint)' }}>{k}</span> {typeof v === 'object' ? JSON.stringify(v) : v}</div>
              ))}
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

const ChatMsg = ({ msg }) => {
  if (msg.role === 'user') {
    return (
      <div className="msg user">
        <div className="msg-hdr">陈茉 · 刚刚</div>
        <div className="msg-body">{msg.text}</div>
      </div>
    );
  }
  if (msg.role === 'tool') {
    return <ToolCall msg={msg} />;
  }
  // assistant
  const parts = msg.text.split(/(\*\*[^*]+\*\*|`[^`]+`)/);
  return (
    <div className="msg assistant">
      <div className="msg-hdr"><span style={{ color: 'var(--ember)' }}>◆</span> FIRE Agent</div>
      <div className="msg-body" style={{ background: msg.ember ? 'var(--ember-bg)' : 'transparent', padding: msg.ember ? '12px 14px' : 0, borderRadius: 8, border: msg.ember ? '1px solid #ecd3bf' : 0, whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
        {parts.map((p, i) => {
          if (p.startsWith('**')) return <b key={i}>{p.slice(2, -2)}</b>;
          if (p.startsWith('`')) {
            const raw = p.slice(1, -1);
            // detect entity references in backticks and make them clickable
            const m = raw.match(/^(CB-[\w-]+|PBR-[\w-]+|R-\d+|F-\d+|A-\d+)$/);
            if (m) {
              const t = raw.startsWith('CB-') ? 'case' : raw.startsWith('PBR-') ? 'pbr' : raw.startsWith('R-') ? 'review' : raw.startsWith('F-') ? 'flow' : 'alert';
              return <span key={i} onClick={() => window.FIRE_LINK.openDrawer(t, raw)} style={{ cursor: 'pointer' }}><Link type={t} id={raw} compact/></span>;
            }
            // detect skill names
            if (/^[a-z][a-z_]+$/.test(raw) && window.FIRE_DATA.skills.find(s => s.name === raw)) {
              return <span key={i} onClick={() => window.FIRE_LINK.openDrawer('skill', raw)} style={{ cursor: 'pointer' }}><Link type="skill" id={raw} compact/></span>;
            }
            return <code key={i} style={{ fontFamily: 'var(--mono)', fontSize: 11, background: 'var(--bg-sunken)', padding: '1px 5px', borderRadius: 3 }}>{raw}</code>;
          }
          return p;
        })}
      </div>
    </div>
  );
};

const ToolCall = ({ msg }) => {
  const [expanded, setExpanded] = React.useState(false);
  return (
    <div className="msg assistant">
      <div className="tool-call" style={{ cursor: 'pointer' }}>
        <div className="tool-call-head" onClick={() => setExpanded(x => !x)}>
          <Icon name="tool" size={11} color="var(--ember)"/>
          <span
            className="tool-call-name"
            onClick={(e) => { e.stopPropagation(); window.FIRE_LINK.openDrawer('tool', msg.name); }}
            style={{ textDecoration: 'underline', textDecorationStyle: 'dotted', textDecorationColor: 'var(--ember)', textUnderlineOffset: 2 }}
          >
            {msg.name}
          </span>
          {msg.dur && <span className="mono muted" style={{ fontSize: 10 }}>{msg.dur}ms</span>}
          <span style={{ marginLeft: 'auto', color: 'var(--status-ok)', fontSize: 10 }}>✓ 200</span>
          <span className="mono muted" style={{ fontSize: 10, marginLeft: 6 }}>{expanded ? '▾' : '▸'}</span>
        </div>
        <div className="tool-call-body">
          <div><span style={{ color: 'var(--text-faint)' }}>args</span> {JSON.stringify(msg.args)}</div>
          <div style={{ marginTop: 4 }}>
            <span style={{ color: 'var(--text-faint)' }}>result </span>
            {expanded ? (
              <pre style={{ margin: '4px 0 0', padding: '8px 10px', background: 'var(--ash)', color: '#e8e3d7', borderRadius: 4, fontFamily: 'var(--mono)', fontSize: 10, lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>{JSON.stringify(msg.result, null, 2)}</pre>
            ) : (
              <span className="k">{JSON.stringify(msg.result)}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const CandidatePool = () => {
  const link = window.FIRE_LINK;
  const pool = [
    { name: 'seller.case.get', tier: 'read', used: true },
    { name: 'seller.history.get', tier: 'read', used: true },
    { name: 'seller.ccr.query', tier: 'read', used: true },
    { name: 'listing.violation.lookup', tier: 'read', used: true },
    { name: 'listing.item.get', tier: 'read' },
    { name: 'knowledge.pbr.get', tier: 'knowledge' },
    { name: 'knowledge.casebank.search', tier: 'knowledge', used: true },
    { name: 'knowledge.pbr.policy.diff', tier: 'knowledge' },
  ];
  const blocked = [
    { name: 'listing.item.takedown', tier: 'action', reason: 'investigation skill · tier denied' },
    { name: 'seller.account.penalize', tier: 'action', reason: 'investigation skill · tier denied' },
    { name: 'policy.version.publish', tier: 'admin', reason: 'identity: user · needs ops_ticket' },
  ];
  return (
    <div>
      {pool.map(t => (
        <div key={t.name} onClick={() => link.openDrawer('tool', t.name)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 2px', fontSize: 11, fontFamily: 'var(--mono)', cursor: 'pointer', borderRadius: 3 }} onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-sunken)'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <span className={'tag tier-' + t.tier} style={{ fontSize: 9, padding: '1px 4px' }}>{t.tier}</span>
          <span style={{ color: t.used ? 'var(--ember)' : 'var(--text)' }}>{t.name}</span>
          {t.used && <span style={{ fontSize: 9, color: 'var(--ember)', marginLeft: 'auto' }}>✓ used</span>}
        </div>
      ))}
      <div className="hr"></div>
      <div className="muted mono" style={{ fontSize: 10, marginBottom: 4 }}>BLOCKED · 120</div>
      {blocked.map(t => (
        <div key={t.name} onClick={() => link.openDrawer('tool', t.name)} style={{ padding: '4px 2px', fontSize: 11, fontFamily: 'var(--mono)', opacity: 0.55, cursor: 'pointer', borderRadius: 3 }} onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-sunken)'; e.currentTarget.style.opacity = 0.85; }} onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.opacity = 0.55; }}>
          <div className="row gap-2">
            <span className={'tag tier-' + t.tier} style={{ fontSize: 9, padding: '1px 4px' }}>{t.tier}</span>
            <span style={{ textDecoration: 'line-through' }}>{t.name}</span>
          </div>
          <div style={{ fontSize: 10, color: 'var(--status-danger)', marginLeft: 26, marginTop: 2 }}>✕ {t.reason}</div>
        </div>
      ))}
      <div className="muted" style={{ fontSize: 10, marginTop: 4 }}>还有 117 个工具未通过能力层过滤 (action/admin)</div>
    </div>
  );
};

Object.assign(window, { ChatView });
