// SkillHub + ToolRegistry views
const SkillsView = ({ focus }) => {
  const D = window.FIRE_DATA;
  const link = window.FIRE_LINK;
  const initial = focus && focus.type === 'skill' ? D.skills.find(s => s.name === focus.id) : D.skills[5];
  const [selected, setSelected] = React.useState(initial || D.skills[5]);
  const [filter, setFilter] = React.useState('all');
  const [search, setSearch] = React.useState('');

  const filtered = D.skills.filter(s => {
    if (filter === 'investigation' && s.type !== 'investigation') return false;
    if (filter === 'execution' && s.type !== 'execution') return false;
    if (search && !s.name.includes(search) && !s.desc.includes(search)) return false;
    return true;
  });

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 440px', height: '100%', overflow: 'hidden' }}>
      <div style={{ overflow: 'auto' }}>
        <div className="page" style={{ paddingBottom: 20 }}>
          <div className="page-header">
            <div className="row">
              <div>
                <div className="page-title">SkillHub</div>
                <div className="page-sub">共 <b>{D.skills.length}</b> 个 Skill · <b>3</b> 待审批 · 空间隔离已启用</div>
              </div>
              <div style={{ marginLeft: 'auto' }} className="row gap-2">
                <button className="btn">导入 manifest</button>
                <button className="btn ember"><Icon name="plus" size={12}/> 新建 Skill</button>
              </div>
            </div>
          </div>

          <div className="row gap-2" style={{ marginBottom: 14 }}>
            <div className="seg" style={{ width: 280 }}>
              {[['all', '全部'], ['investigation', 'Investigation'], ['execution', 'Execution']].map(([k, v]) =>
                <button key={k} className={filter === k ? 'active' : ''} onClick={() => setFilter(k)}>{v}</button>)}
            </div>
            <div className="input" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 9px', flex: 1, maxWidth: 320 }}>
              <Icon name="search" size={12} color="var(--text-faint)"/>
              <input placeholder="搜索 Skill..." value={search} onChange={e => setSearch(e.target.value)} style={{ border: 0, outline: 0, flex: 1, fontSize: 12, background: 'transparent' }}/>
            </div>
          </div>

          <div className="card" style={{ overflow: 'hidden' }}>
            <table className="tbl">
              <thead>
                <tr>
                  <th>skill</th>
                  <th>type</th>
                  <th>domain</th>
                  <th>tiers</th>
                  <th>approval</th>
                  <th>runs · 7d</th>
                  <th>p1</th>
                  <th>owner</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => (
                  <tr key={s.name} className={'clickable ' + (selected.name === s.name ? 'selected' : '')} onClick={() => setSelected(s)}>
                    <td>
                      <div style={{ fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 600 }}>{s.name}</div>
                      <div className="muted" style={{ fontSize: 11, marginTop: 2, maxWidth: 380, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.desc}</div>
                    </td>
                    <td><span className={'tag ' + (s.type === 'execution' ? 'tier-action' : 'tier-read')}>{s.type}</span></td>
                    <td><span className="tag">{s.domain}</span></td>
                    <td>
                      <div className="row gap-1">
                        {s.tiers.map(t => <span key={t} className={'tag tier-' + t} style={{ fontSize: 9, padding: '1px 5px' }}>{t}</span>)}
                      </div>
                    </td>
                    <td><span className={'tag risk-' + (s.risk === 'critical' ? 'critical' : s.risk)}>{s.approval}</span></td>
                    <td className="mono" style={{ fontSize: 11 }}>{s.runs7d}</td>
                    <td className="mono" style={{ fontSize: 11, color: s.p1 >= 93 ? 'var(--status-ok)' : s.p1 >= 85 ? 'var(--status-warn)' : 'var(--status-danger)' }}>
                      {s.p1 == null ? '—' : s.p1 + '%'}
                    </td>
                    <td style={{ fontSize: 11 }}>{s.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <SkillDetail skill={selected} />
    </div>
  );
};

const SkillDetail = ({ skill }) => {
  return (
    <div style={{ borderLeft: '1px solid var(--border)', background: 'var(--bg-panel)', overflow: 'auto' }}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
        <div className="row gap-2" style={{ marginBottom: 8 }}>
          <span className={'tag ' + (skill.type === 'execution' ? 'tier-action' : 'tier-read')}>{skill.type}</span>
          <span className="tag">{skill.domain}</span>
          <span className={'tag risk-' + (skill.risk === 'critical' ? 'critical' : skill.risk)}>{skill.risk} risk</span>
          <span className="tag" style={{ marginLeft: 'auto' }}>{skill.status}</span>
        </div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{skill.name}</div>
        <div className="muted" style={{ fontSize: 12 }}>{skill.desc}</div>
      </div>

      <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)' }}>
        <div className="row gap-2" style={{ marginBottom: 10 }}>
          <button className="btn sm ember"><Icon name="chat" size={11}/> 在 Chat 中调用</button>
          <button className="btn sm">查看审批日志</button>
          <button className="btn sm ghost">编辑 manifest</button>
        </div>
      </div>

      <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)' }}>
        <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>关联 Tools</div>
        <div className="row gap-1" style={{ flexWrap: 'wrap' }}>
          {(()=>{
            const r = ({
              gov_mail_recall: ['listing.recall.dispatch','listing.item.takedown','knowledge.pbr.get','knowledge.casebank.search'],
              seller_appeal_investigation: ['seller.case.get','seller.history.get','ipr.evidence.lookup','knowledge.pbr.get'],
              ipr_cross_platform_rca: ['ipr.complaint.get','ipr.evidence.lookup','listing.item.get','knowledge.casebank.search'],
            })[skill.name] || ['knowledge.pbr.get','knowledge.casebank.search'];
            return r.map(t => <Link key={t} type="tool" id={t}/>);
          })()}
        </div>
      </div>

      <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)' }}>
        <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>skill.yaml · manifest</div>
        <pre className="code"><code>
<span className="tok-key">name</span>: {skill.name}{'\n'}
<span className="tok-key">type</span>: <span className="tok-str">{skill.type}</span>{'\n'}
<span className="tok-key">description</span>: <span className="tok-str">"{skill.desc}"</span>{'\n'}
{'\n'}
<span className="tok-com"># 硬边界 · 策略引擎编译后 deny-by-default</span>{'\n'}
<span className="tok-key">allowed_capability_tiers</span>: [{skill.tiers.map(t => <span key={t} className="tok-str">{t}</span>).reduce((p, c, i) => i ? [p, ', ', c] : [c])}]{'\n'}
<span className="tok-key">allowed_domains</span>: [<span className="tok-str">{skill.domain}</span>, <span className="tok-str">common</span>]{'\n'}
<span className="tok-key">allow_cross_domain</span>: <span className="tok-num">{skill.type === 'execution' ? 'false' : 'true'}</span>{'\n'}
<span className="tok-key">max_risk_tier</span>: <span className="tok-str">{skill.risk}</span>{'\n'}
{'\n'}
<span className="tok-key">approval_mode</span>: <span className="tok-str">{skill.approval}</span>{'\n'}
{skill.type === 'execution' ? <>
<span className="tok-key">deterministic</span>: <span className="tok-num">true</span>{'\n'}
<span className="tok-key">allow_write_actions</span>: <span className="tok-num">true</span>{'\n'}
</> : null}
{'\n'}
<span className="tok-key">blocked_tools</span>:{'\n'}
  - <span className="tok-str">policy.version.publish</span>{'\n'}
  - <span className="tok-str">admin.model.deploy</span>{'\n'}
        </code></pre>
      </div>

      <div style={{ padding: '14px 20px', borderBottom: '1px solid var(--border)' }}>
        <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>运行指标 · 7d</div>
        <div className="grid grid-3" style={{ gap: 10 }}>
          <div className="stat"><div className="stat-label">调用</div><div className="stat-value" style={{ fontSize: 20 }}>{skill.runs7d}</div></div>
          <div className="stat"><div className="stat-label">P1 准确率</div><div className="stat-value" style={{ fontSize: 20, color: skill.p1 >= 93 ? 'var(--status-ok)' : 'var(--status-warn)' }}>{skill.p1 ?? '—'}{skill.p1 ? '%' : ''}</div></div>
          <div className="stat"><div className="stat-label">Owner</div><div className="stat-value" style={{ fontSize: 14 }}>{skill.owner}</div></div>
        </div>
      </div>

      <div style={{ padding: '14px 20px' }}>
        <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>审批矩阵</div>
        <table className="tbl approval-matrix" style={{ fontSize: 11 }}>
          <thead><tr><th>身份</th><th>none</th><th>human</th><th>dual</th><th>ops</th></tr></thead>
          <tbody>
            <tr><td>user</td><td className="yes">✓</td><td className="cond">确认</td><td className="cond">二审</td><td className="cond">工单</td></tr>
            <tr><td>service</td><td className="yes">✓</td><td className="no">✕</td><td className="no">✕</td><td className="no">✕</td></tr>
            <tr><td>service+approval</td><td className="yes">✓</td><td className="yes">✓</td><td className="yes">✓</td><td className="yes">✓</td></tr>
            <tr><td>privileged</td><td className="yes">✓</td><td className="yes">✓</td><td className="yes">✓</td><td className="cond">补工单</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ===== ToolRegistry =====
const ToolsView = ({ focus }) => {
  const D = window.FIRE_DATA;
  const link = window.FIRE_LINK;
  const [tier, setTier] = React.useState('all');
  const servers = ['governance-read', 'governance-knowledge', 'governance-action', 'governance-admin'];
  const counts = { read: 0, knowledge: 0, action: 0, admin: 0 };
  D.tools.forEach(t => counts[t.tier]++);

  const filtered = tier === 'all' ? D.tools : D.tools.filter(t => t.tier === tier);

  return (
    <div className="page">
      <div className="page-header">
        <div className="row">
          <div>
            <div className="page-title">ToolRegistry · MCP 治理层</div>
            <div className="page-sub">共 <b>{D.tools.length}</b> tools · 4 MCP servers · 双重防线 (候选池裁剪 + MCP Governance Proxy)</div>
          </div>
          <div style={{ marginLeft: 'auto' }} className="row gap-2">
            <button className="btn">扫描 tool poisoning</button>
            <button className="btn ember"><Icon name="plus" size={12}/> 注册 Tool</button>
          </div>
        </div>
      </div>

      {/* Server topology */}
      <div className="grid grid-4" style={{ marginBottom: 18 }}>
        {[
          { name: 'governance-read', label: 'Read', tier: 'read', count: counts.read, color: 'var(--tier-read)', bg: 'var(--tier-read-bg)' },
          { name: 'governance-knowledge', label: 'Knowledge', tier: 'knowledge', count: counts.knowledge, color: 'var(--tier-knowledge)', bg: 'var(--tier-knowledge-bg)' },
          { name: 'governance-action', label: 'Action', tier: 'action', count: counts.action, color: 'var(--tier-action)', bg: 'var(--tier-action-bg)' },
          { name: 'governance-admin', label: 'Admin', tier: 'admin', count: counts.admin, color: 'var(--tier-admin)', bg: 'var(--tier-admin-bg)' },
        ].map(s => (
          <button key={s.name} onClick={() => setTier(s.tier)} style={{ padding: 14, textAlign: 'left', background: tier === s.tier ? s.bg : 'var(--bg-panel)', border: '1px solid ' + (tier === s.tier ? s.color : 'var(--border)'), borderRadius: 10, cursor: 'pointer' }}>
            <div className="row gap-2" style={{ marginBottom: 8 }}>
              <span className={'tag tier-' + s.tier}>{s.tier}</span>
              <span className="dot pulse" style={{ color: 'var(--status-ok)', marginLeft: 'auto' }}></span>
              <span className="mono" style={{ fontSize: 10, color: 'var(--status-ok)' }}>up</span>
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 12, marginBottom: 2 }}>{s.name}</div>
            <div className="row" style={{ alignItems: 'baseline' }}>
              <span style={{ fontSize: 24, fontWeight: 600 }}>{s.count}</span>
              <span className="muted" style={{ fontSize: 11, marginLeft: 6 }}>tools</span>
              <span className="muted mono" style={{ fontSize: 10, marginLeft: 'auto' }}>p99 {[84, 55, 420, 1600][['read','knowledge','action','admin'].indexOf(s.tier)]}ms</span>
            </div>
          </button>
        ))}
      </div>

      <div className="row gap-2" style={{ marginBottom: 12 }}>
        <div className="seg">
          {[['all', `全部 ${D.tools.length}`], ['read', `read ${counts.read}`], ['knowledge', `knowledge ${counts.knowledge}`], ['action', `action ${counts.action}`], ['admin', `admin ${counts.admin}`]].map(([k, v]) =>
            <button key={k} className={tier === k ? 'active' : ''} onClick={() => setTier(k)}>{v}</button>)}
        </div>
        <span className="muted mono" style={{ fontSize: 11, marginLeft: 'auto' }}>SSOT · 注册表是元数据单一事实源</span>
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <table className="tbl">
          <thead>
            <tr>
              <th>tool</th>
              <th>tier · risk</th>
              <th>server</th>
              <th>owner</th>
              <th>calls · 7d</th>
              <th>p99</th>
              <th>schema</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(t => (
              <tr key={t.name} className="clickable" onClick={() => link.openDrawer('tool', t.name)}>
                <td>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 12 }}>{t.name}</div>
                </td>
                <td>
                  <div className="row gap-1">
                    <span className={'tag tier-' + t.tier}>{t.tier}</span>
                    <span className={'tag risk-' + t.risk}>{t.risk}</span>
                  </div>
                </td>
                <td className="mono" style={{ fontSize: 11 }}>{t.server}</td>
                <td style={{ fontSize: 11 }}>{t.owner}</td>
                <td className="mono" style={{ fontSize: 11 }}>{t.calls7d.toLocaleString()}</td>
                <td className="mono" style={{ fontSize: 11, color: t.p99 == null ? 'var(--text-faint)' : t.p99 > 1000 ? 'var(--status-warn)' : 'var(--text)' }}>{t.p99 == null ? '—' : t.p99 + 'ms'}</td>
                <td className="mono" style={{ fontSize: 11 }}>{t.schema}</td>
                <td><button className="btn ghost sm">view →</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-2" style={{ marginTop: 16 }}>
        <div className="card">
          <div className="card-head">🛡 MCP Governance Proxy</div>
          <div className="card-body" style={{ fontSize: 12 }}>
            <div className="row gap-2" style={{ marginBottom: 10 }}>
              <span className="dot pulse" style={{ color: 'var(--status-ok)' }}></span>
              <span className="mono" style={{ fontSize: 11 }}>proxy-v0.9.2 · 4/4 healthy</span>
              <span style={{ marginLeft: 'auto' }} className="mono muted" style={{ fontSize: 10 }}>p99 &lt; 0.1ms</span>
            </div>
            <div className="grid grid-3" style={{ gap: 10 }}>
              <div className="stat"><div className="stat-label">tools/list 过滤</div><div className="stat-value" style={{ fontSize: 18 }}>18,422</div><div className="stat-delta">24h</div></div>
              <div className="stat"><div className="stat-label">tools/call 拦截</div><div className="stat-value" style={{ fontSize: 18, color: 'var(--status-danger)' }}>7</div><div className="stat-delta">deny-by-policy</div></div>
              <div className="stat"><div className="stat-label">Tool poisoning 扫描</div><div className="stat-value" style={{ fontSize: 18, color: 'var(--status-ok)' }}>0</div><div className="stat-delta">全部清洁</div></div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-head">⚠️ 待办 · Tool 治理</div>
          <div className="card-body">
            <div style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <div className="row gap-2"><span className="tag risk-medium">schema drift</span><span style={{ fontSize: 12 }}>seller.ccr.query v2.0 发布，5 个 Skill 仍调 v1.x</span></div>
            </div>
            <div style={{ padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <div className="row gap-2"><span className="tag risk-high">pending-review</span><span style={{ fontSize: 12 }}>3 个新 action tool 待 owner 审核 risk_tier</span></div>
            </div>
            <div style={{ padding: '8px 0' }}>
              <div className="row gap-2"><span className="tag risk-low">healthy</span><span style={{ fontSize: 12 }}>其余 120 个 tool 指标正常</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { SkillsView, ToolsView });
