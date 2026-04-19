// Home view - landing dashboard
const HomeView = ({ onNav, scenario }) => {
  const D = window.FIRE_DATA;
  const link = window.FIRE_LINK;

  const cards = [
    { label: 'Active Agents', value: D.stats.activeAgents, delta: '+2 本周', dir: 'up' },
    { label: 'Skills · SkillHub', value: D.stats.skillsTotal, delta: `${D.stats.skillsPending} 待审批`, dir: null },
    { label: 'Tools · MCP', value: D.stats.toolsRegistered, delta: '+8 本周', dir: 'up' },
    { label: '关键场景准确率', value: D.stats.accuracyP0 + '%', delta: '距 93% 阈值 · −1.6pp', dir: 'down' },
  ];

  const quickSkills = D.skills.filter(s => ['seller_appeal_investigation', 'listing_badseed_expand', 'seller_batch_traffic_diagnosis', 'gov_mail_recall'].includes(s.name));

  return (
    <div className="page">
      <div className="page-header">
        <div className="row" style={{ alignItems: 'baseline' }}>
          <div>
            <div className="page-title">早上好，陈茉</div>
            <div className="page-sub">今天 04/18 · 待处理 <b>{D.stats.reviewQueue}</b> 条裁决 · <b>{D.stats.alerts24h}</b> 条新 Alert · <b>{D.stats.flowsRunning}</b> 条 Flow 正在执行</div>
          </div>
          <div style={{ marginLeft: 'auto' }} className="row gap-2">
            <button className="btn" onClick={() => onNav('alerts')}><Icon name="alert" size={12}/> 查看 Alert</button>
            <button className="btn ember" onClick={() => onNav('chat')}><Icon name="chat" size={12}/> 开始对话</button>
          </div>
        </div>
      </div>

      {/* Stat strip */}
      <div className="grid grid-4" style={{ marginBottom: 18 }}>
        {cards.map(c => (
          <div key={c.label} className="card" style={{ padding: 14 }}>
            <div className="stat">
              <div className="stat-label">{c.label}</div>
              <div className="stat-value">{c.value}</div>
              <div className={'stat-delta ' + (c.dir || '')}>{c.delta}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
        {/* Risk trend */}
        <div className="card">
          <div className="card-head">
            <span>⏱ 7 日风险趋势</span>
            <span className="muted" style={{ fontWeight: 400, fontSize: 11, marginLeft: 'auto' }}>Low · Medium · High</span>
          </div>
          <div className="card-body">
            <RiskTrendChart data={D.riskTrend} />
            <div className="row gap-3" style={{ marginTop: 12, fontSize: 11 }}>
              <span className="row gap-1"><span style={{ width: 10, height: 10, background: '#c3d9c8', borderRadius: 2 }}></span> Low</span>
              <span className="row gap-1"><span style={{ width: 10, height: 10, background: '#ecd9a9', borderRadius: 2 }}></span> Medium</span>
              <span className="row gap-1"><span style={{ width: 10, height: 10, background: '#c14d1f', borderRadius: 2 }}></span> High</span>
              <span className="muted mono" style={{ marginLeft: 'auto', fontSize: 10 }}>数据来自 SmartSensor + ClueCenter</span>
            </div>
          </div>
        </div>

        {/* Flow status */}
        <div className="card">
          <div className="card-head">
            <span>🔥 HarnessFlow · 正在执行</span>
            <button className="btn ghost sm" style={{ marginLeft: 'auto' }} onClick={() => onNav('flows')}>View all <Icon name="chev" size={10}/></button>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            {D.flows.map(f => {
              const provMap = { 'F-88421': [{type:'alert',id:'A-2408'}], 'F-88419': [{type:'alert',id:'A-2407'}] };
              return (
              <div key={f.id} className="clickable" style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }} onClick={() => link.openDrawer('flow', f.id)}>
                <div className="row" style={{ marginBottom: 6 }}>
                  <Link type="flow" id={f.id} compact/>
                  <span style={{ fontWeight: 600, fontSize: 12 }}>{f.name}</span>
                  <span className={'tag ' + (f.stage === 'done' ? 'risk-low' : f.stage === 'human-review' ? 'risk-medium' : 'tier-read')} style={{ marginLeft: 'auto' }}>
                    {f.stage}
                  </span>
                </div>
                <div className="muted" style={{ fontSize: 11, marginBottom: 6 }}>{f.trigger}</div>
                {provMap[f.id] && <div style={{ marginBottom: 6 }}><Provenance items={provMap[f.id]}/></div>}
                <div className="row gap-2">
                  <div style={{ flex: 1, height: 4, background: 'var(--bg-sunken)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ width: (f.progress / f.total * 100) + '%', height: '100%', background: f.stage === 'done' ? 'var(--status-ok)' : 'var(--ember)' }}></div>
                  </div>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>{f.progress}/{f.total} · {f.items} 条 · {f.started}</span>
                </div>
              </div>
            );})}
          </div>
        </div>
      </div>

      {/* Quick skills + Review */}
      <div className="grid" style={{ gridTemplateColumns: '1.4fr 1fr', gap: 16, marginTop: 16 }}>
        <div className="card">
          <div className="card-head">
            <span>⚡ 快捷 Skill · 常用</span>
            <button className="btn ghost sm" style={{ marginLeft: 'auto' }} onClick={() => onNav('skills')}>全部 {D.stats.skillsTotal} 个 <Icon name="chev" size={10}/></button>
          </div>
          <div className="grid grid-2" style={{ padding: 12, gap: 10 }}>
            {quickSkills.map(s => (
              <button key={s.name} onClick={() => onNav('chat')} style={{ textAlign: 'left', border: '1px solid var(--border)', background: 'var(--bg-panel)', padding: 12, borderRadius: 8, cursor: 'pointer' }} className="skill-quick">
                <div className="row gap-2" style={{ marginBottom: 6 }}>
                  <span className={'tag ' + (s.type === 'execution' ? 'tier-action' : 'tier-read')}>{s.type}</span>
                  <span className="tag">{s.domain}</span>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--text-faint)', marginLeft: 'auto' }}>P1 {s.p1}%</span>
                </div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 600, marginBottom: 4 }}>{s.name}</div>
                <div className="muted" style={{ fontSize: 11, lineHeight: 1.45 }}>{s.desc}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <span>🛡 等你裁决</span>
            <span className="tag risk-high" style={{ marginLeft: 'auto' }}>{D.reviewQueue.length} 条</span>
          </div>
          <div style={{ padding: 0 }}>
            {D.reviewQueue.slice(0, 4).map(r => (
              <div key={r.id} style={{ padding: '10px 16px', borderBottom: '1px solid var(--border)', cursor: 'pointer' }} className="hoverable" onClick={() => link.openDrawer('review', r.id)}>
                <div className="row" style={{ marginBottom: 4 }}>
                  <Link type="review" id={r.id} compact/>
                  <span className={'tag risk-' + (r.risk === 'critical' ? 'critical' : r.risk)} style={{ marginLeft: 'auto' }}>{r.risk}</span>
                  <span className="mono" style={{ fontSize: 10, color: 'var(--text-faint)' }}>{r.age}</span>
                </div>
                <div style={{ fontSize: 12, fontWeight: 500, marginBottom: 4 }}>{r.reason}</div>
                <div className="row gap-1" style={{ flexWrap: 'wrap' }}>
                  <Link type="skill" id={r.skill} compact muted/>
                  {r.flow && r.flow !== '—' && <Link type="flow" id={r.flow} compact muted/>}
                </div>
              </div>
            ))}
            <div style={{ padding: 12 }}>
              <button className="btn" style={{ width: '100%', justifyContent: 'center' }} onClick={() => onNav('review')}>进入裁决台 →</button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured trace chain */}
      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-head">
          <span>🔗 今日重点追踪 · Alert → Flow → Review → Case</span>
          <span className="muted mono" style={{ marginLeft: 'auto', fontSize: 10 }}>点击任意节点查看详情</span>
        </div>
        <div className="card-body" style={{ display: 'grid', gap: 14 }}>
          <div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 6 }}>TRAIL · 政府邮件召回 · 越南 TikTok Shop</div>
            <TraceChain chain={[
              { type:'alert', id:'A-2408', sub:'政府邮件 · 越南' },
              { type:'flow', id:'F-88421', sub:'6/7 · human-review', edge:'触发' },
              { type:'review', id:'R-7781', sub:'12 件动销商品', edge:'转人工' },
              { type:'case', id:'CB-0041-LIST', sub:'参考判例', edge:'引用' },
            ]}/>
          </div>
          <div style={{ borderTop: '1px dashed var(--border)', paddingTop: 14 }}>
            <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 6 }}>TRAIL · Seller CCR 扩散调查 · SE-TH 类目</div>
            <TraceChain chain={[
              { type:'alert', id:'A-2407', sub:'CCR 飙升' },
              { type:'flow', id:'F-88419', sub:'2/5 running', edge:'扩散' },
              { type:'review', id:'R-7780', sub:'边界值商家', edge:'人工确认' },
              { type:'case', id:'CB-0040-SELL', sub:'预警判例', edge:'引用' },
            ]}/>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-head">
          <span>🗺 平台架构 · Skill / Tool / Flow 三层</span>
          <span className="muted mono" style={{ marginLeft: 'auto', fontSize: 10 }}>点击模块跳转</span>
        </div>
        <div className="card-body">
          <ArchDiagram onNav={onNav} />
        </div>
      </div>
    </div>
  );
};

// Simple SVG stacked bar chart
const RiskTrendChart = ({ data }) => {
  const W = 640, H = 120, PAD = 24;
  const max = Math.max(...data.map(d => d.low + d.med + d.high));
  const bw = (W - PAD * 2) / data.length * 0.7;
  const step = (W - PAD * 2) / data.length;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 140 }}>
      {[0, 0.5, 1].map(t => (
        <line key={t} x1={PAD} x2={W - PAD} y1={H - PAD + (PAD - 4) - t * (H - PAD * 1.3)} y2={H - PAD + (PAD - 4) - t * (H - PAD * 1.3)} stroke="#e6e3dc" strokeDasharray="2 3"/>
      ))}
      {data.map((d, i) => {
        const x = PAD + i * step + (step - bw) / 2;
        const total = d.low + d.med + d.high;
        const scale = (H - PAD * 1.6) / max;
        const yHigh = H - PAD - d.high * scale;
        const yMed = yHigh - d.med * scale;
        const yLow = yMed - d.low * scale;
        return (
          <g key={d.d}>
            <rect x={x} y={yLow} width={bw} height={d.low * scale} fill="#c3d9c8" rx="2"/>
            <rect x={x} y={yMed} width={bw} height={d.med * scale} fill="#ecd9a9"/>
            <rect x={x} y={yHigh} width={bw} height={d.high * scale} fill="#c14d1f" rx="2"/>
            <text x={x + bw / 2} y={H - 6} fontSize="10" fill="#9a9489" textAnchor="middle" fontFamily="var(--mono)">{d.d}</text>
            <text x={x + bw / 2} y={yLow - 4} fontSize="10" fill="#6e6a62" textAnchor="middle" fontFamily="var(--mono)">{total}</text>
          </g>
        );
      })}
    </svg>
  );
};

const ArchDiagram = ({ onNav }) => {
  const lay = [
    { t: 'Skill 层 · 业务编排', nodes: [
      { k: 'skills', label: 'SkillHub', sub: '42 skills · Manifest 声明式', color: 'var(--ember-bg)', border: 'var(--ember-light)' },
    ]},
    { t: '策略与裁剪', nodes: [
      { k: 'review', label: '候选池裁剪 · 策略引擎', sub: 'YAML policy · < 0.1ms · deny-by-default', color: 'var(--bg-sunken)', border: 'var(--border-strong)' },
    ]},
    { t: 'Tool 层 · MCP 协议', nodes: [
      { k: 'tools', label: 'ToolRegistry', sub: '128 tools · 4 MCP servers', color: 'var(--tier-read-bg)', border: '#8db89a' },
    ]},
    { t: '自动化', nodes: [
      { k: 'flows', label: 'HarnessFlow', sub: '4 running · 12 queued', color: 'var(--tier-knowledge-bg)', border: '#8ca4c4' },
    ]},
  ];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, overflowX: 'auto', padding: '6px 0' }}>
      <div style={{ padding: 12, border: '1px dashed var(--border-strong)', borderRadius: 8, minWidth: 120, textAlign: 'center' }}>
        <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>TRIGGER</div>
        <div style={{ fontSize: 12, marginTop: 4 }}>用户 / 告警 / 政府邮件 / 定时</div>
      </div>
      <Icon name="chev" size={12} color="var(--text-faint)" />
      {lay.map((l, i) => (
        <React.Fragment key={i}>
          <div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 4 }}>{l.t}</div>
            {l.nodes.map(n => (
              <button key={n.label} onClick={() => onNav(n.k)} style={{ background: n.color, border: '1px solid ' + n.border, padding: '10px 14px', borderRadius: 8, cursor: 'pointer', textAlign: 'left', minWidth: 200 }}>
                <div style={{ fontWeight: 600, fontSize: 12 }}>{n.label}</div>
                <div className="muted mono" style={{ fontSize: 10, marginTop: 2 }}>{n.sub}</div>
              </button>
            ))}
          </div>
          {i < lay.length - 1 && <Icon name="chev" size={12} color="var(--text-faint)" />}
        </React.Fragment>
      ))}
      <Icon name="chev" size={12} color="var(--text-faint)" />
      <div style={{ padding: 12, border: '1px solid var(--border-strong)', borderRadius: 8, minWidth: 140, textAlign: 'center', background: 'var(--bg-panel)' }}>
        <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)' }}>BACKEND</div>
        <div style={{ fontSize: 12, marginTop: 4 }}>Thunder · Pearl · SmartSensor · OpsTool · PBR</div>
      </div>
    </div>
  );
};

Object.assign(window, { HomeView });
