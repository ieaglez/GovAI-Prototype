// Cross-module linkage: clickable entity pills + drill-down drawer + trace chain
// Exposes: window.FIRE_LINK { goTo, openDrawer }
// Components: <Link type id>, <EntityDrawer>, <TraceChain>, <Provenance>

const LinkageContext = React.createContext(null);

const useLinkage = () => React.useContext(LinkageContext);

// Entity index — resolves any id to a canonical entity object
function resolveEntity(type, id) {
  const D = window.FIRE_DATA;
  switch (type) {
    case 'alert':  return D.alerts.find(x => x.id === id);
    case 'flow':   return D.flows.find(x => x.id === id);
    case 'review': return D.reviewQueue.find(x => x.id === id);
    case 'skill':  return D.skills.find(x => x.name === id);
    case 'tool':   return D.tools.find(x => x.name === id);
    case 'case':   return D.casebank.find(x => x.id === id);
    case 'pbr':    return D.pbrRules.find(x => x.id === id);
    default: return null;
  }
}

// What module should a type open in, when clicked outside a drawer
const TYPE_VIEW = {
  alert: 'alerts', flow: 'flows', review: 'review',
  skill: 'skills', tool: 'tools', case: 'knowledge', pbr: 'knowledge',
};

const TYPE_ICON = {
  alert: '⚠',
  flow: '⚡',
  review: '🛡',
  skill: '◆',
  tool: '⚙',
  case: '📚',
  pbr: '📜',
};

const TYPE_LABEL = {
  alert: 'Alert', flow: 'Flow', review: 'Review',
  skill: 'Skill', tool: 'Tool', case: 'Case', pbr: 'PBR',
};

// Clickable pill — opens drawer on click
const Link = ({ type, id, label, compact, muted }) => {
  const ctx = useLinkage();
  const ent = resolveEntity(type, id);
  if (!ent && !label) return <span className="link-pill missing mono">{id}</span>;
  const display = label || (type === 'skill' || type === 'tool' ? id : id);
  return (
    <button
      className={'link-pill ' + type + (compact ? ' compact' : '') + (muted ? ' muted' : '')}
      onClick={(e) => { e.stopPropagation(); ctx.openDrawer(type, id); }}
      title={`${TYPE_LABEL[type]} · ${id}`}
    >
      <span className="link-icon">{TYPE_ICON[type]}</span>
      <span className="link-id mono">{display}</span>
    </button>
  );
};

// "来自 Alert A-2408" provenance chip
const Provenance = ({ items }) => (
  <div className="provenance">
    <span className="provenance-label mono">来自</span>
    {items.map((it, i) => (
      <React.Fragment key={it.type + it.id}>
        {i > 0 && <Icon name="chev" size={9} color="var(--text-faint)" />}
        <Link type={it.type} id={it.id} compact />
      </React.Fragment>
    ))}
  </div>
);

// Full trail chain — shows alert → flow → review → case lineage
const TraceChain = ({ chain, compact }) => (
  <div className={'trace-chain' + (compact ? ' compact' : '')}>
    {chain.map((node, i) => (
      <React.Fragment key={node.type + node.id}>
        {i > 0 && (
          <div className="trace-arrow">
            <Icon name="chev" size={11} color="var(--text-faint)" />
            {node.edge && <span className="trace-edge mono">{node.edge}</span>}
          </div>
        )}
        <div className="trace-node">
          <div className="trace-node-type mono">{TYPE_LABEL[node.type]}</div>
          <Link type={node.type} id={node.id} />
          {node.sub && <div className="trace-node-sub">{node.sub}</div>}
        </div>
      </React.Fragment>
    ))}
  </div>
);

// ============ DRAWER ============

function getChainForEntity(type, id) {
  // Hand-crafted canonical trails for the gov-mail scenario
  const gov = [
    { type: 'alert', id: 'A-2408', sub: '政府邮件 · 越南 TikTok Shop' },
    { type: 'flow', id: 'F-88421', sub: 'gov_mail_recall · 6/7', edge: '触发' },
    { type: 'review', id: 'R-7781', sub: '12 件动销商品 · 等待裁决', edge: '转人工' },
    { type: 'case', id: 'CB-0041-LIST', sub: '参考判例', edge: '引用' },
  ];
  const badseed = [
    { type: 'alert', id: 'A-2407', sub: 'Seller CCR 飙升 · SE-TH 类目' },
    { type: 'flow', id: 'F-88419', sub: 'seller_batch_recall · 2/5', edge: '扩散' },
    { type: 'review', id: 'R-7780', sub: 'CCR 边界值商家', edge: '人工确认' },
    { type: 'case', id: 'CB-0040-SELL', sub: '早期预警判例', edge: '引用' },
  ];
  // Find chain that contains this entity
  for (const c of [gov, badseed]) {
    if (c.find(n => n.type === type && n.id === id)) return c;
  }
  return [{ type, id }];
}

function getRelatedEntities(type, id) {
  const ent = resolveEntity(type, id);
  if (!ent) return { links: [] };
  const links = {};
  if (type === 'alert') {
    if (id === 'A-2408') {
      links.flow = ['F-88421'];
      links.skill = ['gov_mail_recall'];
      links.review = ['R-7781'];
      links.case = ['CB-0041-LIST'];
      links.pbr = ['PBR-L-0411'];
      links.tool = ['listing.recall.dispatch', 'knowledge.pbr.get'];
    } else if (id === 'A-2407') {
      links.flow = ['F-88419'];
      links.skill = ['seller_batch_recall', 'seller_batch_traffic_diagnosis'];
      links.review = ['R-7780'];
      links.case = ['CB-0040-SELL'];
    } else if (id === 'A-2406') {
      links.skill = ['ipr_cross_platform_rca', 'ipr_evidence_pack'];
      links.case = ['CB-0042-IPR', 'CB-0038-IPR'];
    }
  } else if (type === 'flow') {
    if (id === 'F-88421') {
      links.alert = ['A-2408'];
      links.skill = ['gov_mail_recall'];
      links.review = ['R-7781'];
      links.tool = ['listing.recall.dispatch', 'listing.item.takedown', 'knowledge.pbr.get'];
      links.pbr = ['PBR-L-0411'];
    } else if (id === 'F-88420') {
      links.review = ['R-7778'];
      links.skill = ['listing_cross_region_deploy'];
    } else if (id === 'F-88419') {
      links.alert = ['A-2407'];
      links.skill = ['seller_batch_recall'];
      links.review = ['R-7780'];
    }
  } else if (type === 'review') {
    if (id === 'R-7781') {
      links.flow = ['F-88421'];
      links.alert = ['A-2408'];
      links.skill = ['gov_mail_recall'];
      links.case = ['CB-0041-LIST'];
      links.pbr = ['PBR-L-0411', 'PBR-GOV-0208'];
      links.tool = ['listing.item.takedown'];
    }
  } else if (type === 'skill') {
    if (id === 'gov_mail_recall') {
      links.flow = ['F-88421'];
      links.alert = ['A-2408'];
      links.tool = ['listing.recall.dispatch', 'listing.item.takedown', 'knowledge.pbr.get', 'knowledge.casebank.search'];
      links.case = ['CB-0041-LIST'];
      links.pbr = ['PBR-L-0411'];
    } else if (id === 'seller_appeal_investigation') {
      links.tool = ['seller.case.get', 'seller.history.get', 'ipr.evidence.lookup', 'knowledge.pbr.get'];
    } else if (id === 'ipr_cross_platform_rca') {
      links.tool = ['ipr.complaint.get', 'ipr.evidence.lookup', 'listing.item.get', 'knowledge.casebank.search'];
      links.case = ['CB-0042-IPR', 'CB-0038-IPR'];
    }
  } else if (type === 'tool') {
    if (id === 'listing.recall.dispatch' || id === 'listing.item.takedown') {
      links.skill = ['gov_mail_recall'];
      links.flow = ['F-88421'];
    } else if (id === 'knowledge.pbr.get') {
      links.skill = ['gov_mail_recall', 'seller_appeal_investigation', 'listing_badseed_expand'];
      links.pbr = ['PBR-L-0411', 'PBR-L-0412'];
    }
  } else if (type === 'case') {
    if (id === 'CB-0041-LIST') {
      links.skill = ['gov_mail_recall', 'listing_badseed_expand'];
      links.pbr = ['PBR-L-0411'];
      links.review = ['R-7781'];
    }
  } else if (type === 'pbr') {
    if (id === 'PBR-L-0411') {
      links.skill = ['gov_mail_recall', 'listing_badseed_expand'];
      links.case = ['CB-0041-LIST'];
    }
  }
  return links;
}

const EntityDrawer = ({ state, onClose, onGoTo }) => {
  if (!state.open) return null;
  const { type, id } = state;
  const ent = resolveEntity(type, id);
  const related = getRelatedEntities(type, id);
  const chain = getChainForEntity(type, id);

  const title = ent ? (ent.title || ent.name || ent.reason || id) : id;

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} />
      <div className="drawer">
        <div className="drawer-head">
          <div className="row gap-2" style={{ alignItems: 'center' }}>
            <span className="drawer-type-badge">{TYPE_ICON[type]} {TYPE_LABEL[type]}</span>
            <span className="mono" style={{ fontSize: 11, color: 'var(--text-muted)' }}>{id}</span>
            <div style={{ marginLeft: 'auto' }} className="row gap-1">
              <button className="btn ghost sm" onClick={() => onGoTo(type, id)} title="在主区域打开">
                ↗ 打开完整页
              </button>
              <button className="btn ghost sm" onClick={onClose}>✕</button>
            </div>
          </div>
          <div className="drawer-title">{title}</div>
          {ent && ent.desc && <div className="drawer-sub">{ent.desc}</div>}
        </div>

        <div className="drawer-body">
          {/* Trace chain */}
          {chain.length > 1 && (
            <div className="drawer-section">
              <div className="drawer-section-head">
                <span>🔗 追踪链路</span>
                <span className="muted mono" style={{ fontSize: 10 }}>端到端 trace</span>
              </div>
              <TraceChain chain={chain} />
            </div>
          )}

          {/* Entity-specific body */}
          <RichEntityBody type={type} id={id} ent={ent} />

          {/* Related */}
          {Object.keys(related).length > 0 && (
            <div className="drawer-section">
              <div className="drawer-section-head">
                <span>🧭 关联对象</span>
                <span className="muted mono" style={{ fontSize: 10 }}>click 任意一项跳转</span>
              </div>
              <div className="related-grid">
                {Object.entries(related).map(([t, ids]) => (
                  <div key={t} className="related-group">
                    <div className="related-group-label mono">{TYPE_LABEL[t]} · {ids.length}</div>
                    <div className="row gap-1" style={{ flexWrap: 'wrap' }}>
                      {ids.map(iid => <Link key={iid} type={t} id={iid} />)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

const EntityBody = ({ type, id, ent }) => {
  if (!ent) return <div className="drawer-section muted">No data for {id}</div>;

  if (type === 'alert') {
    return (
      <div className="drawer-section">
        <div className="drawer-section-head"><span>Alert 详情</span></div>
        <div className="kv-grid">
          <div><label>严重级别</label><div className={'tag risk-' + (ent.sev === 'high' ? 'high' : ent.sev === 'med' ? 'medium' : 'low')}>{ent.sev}</div></div>
          <div><label>业务域</label><div className="tag">{ent.domain}</div></div>
          <div><label>来源</label><div className="mono" style={{ fontSize: 12 }}>{ent.source}</div></div>
          <div><label>责任人</label><div style={{ fontSize: 12 }}>{ent.owner}</div></div>
          <div><label>涉及 case</label><div className="mono" style={{ fontSize: 12 }}>{ent.cases}</div></div>
          <div><label>Age</label><div className="mono" style={{ fontSize: 12 }}>{ent.age}</div></div>
        </div>
        <div className="drawer-actions">
          <button className="btn sm">分派</button>
          <button className="btn sm">转 Flow</button>
          <button className="btn sm ember">在 Chat 中调查 →</button>
        </div>
      </div>
    );
  }

  if (type === 'flow') {
    return (
      <div className="drawer-section">
        <div className="drawer-section-head"><span>Flow 执行</span><span className="mono muted" style={{ fontSize: 10 }}>{ent.progress}/{ent.total}</span></div>
        <div className="kv-grid">
          <div><label>Skill</label><Link type="skill" id={ent.name} /></div>
          <div><label>Stage</label><div className="tag">{ent.stage}</div></div>
          <div><label>Trigger</label><div style={{ fontSize: 11 }}>{ent.trigger}</div></div>
          <div><label>开始时间</label><div className="mono" style={{ fontSize: 12 }}>{ent.started}</div></div>
          <div><label>涉及条数</label><div className="mono" style={{ fontSize: 12 }}>{ent.items}</div></div>
        </div>
        <div style={{ height: 6, background: 'var(--bg-sunken)', borderRadius: 3, overflow: 'hidden', marginTop: 12 }}>
          <div style={{ width: (ent.progress / ent.total * 100) + '%', height: '100%', background: 'var(--ember)' }}></div>
        </div>
        <div className="drawer-actions">
          <button className="btn sm">暂停</button>
          <button className="btn sm" style={{ color: 'var(--status-danger)', borderColor: '#c4a8a8' }}>Kill Switch</button>
        </div>
      </div>
    );
  }

  if (type === 'review') {
    return (
      <div className="drawer-section">
        <div className="drawer-section-head"><span>裁决请求</span></div>
        <div className="kv-grid">
          <div><label>Skill</label><Link type="skill" id={ent.skill} /></div>
          <div><label>Risk</label><div className={'tag risk-' + (ent.risk === 'critical' ? 'critical' : ent.risk)}>{ent.risk}</div></div>
          <div><label>建议动作</label><div className="tag">{ent.suggested}</div></div>
          <div><label>置信度</label><div className="mono" style={{ fontSize: 12 }}>{ent.confidence ?? '—'}</div></div>
          <div><label>阻塞原因</label><div style={{ fontSize: 11 }}>{ent.reason}</div></div>
        </div>
        <div className="drawer-actions">
          <button className="btn sm" style={{ color: 'var(--status-danger)', borderColor: '#c4a8a8' }}>拒绝</button>
          <button className="btn sm ember">批准执行</button>
        </div>
      </div>
    );
  }

  if (type === 'skill') {
    return (
      <div className="drawer-section">
        <div className="drawer-section-head"><span>Skill Manifest 摘要</span></div>
        <div className="kv-grid">
          <div><label>类型</label><div className={'tag ' + (ent.type === 'execution' ? 'tier-action' : 'tier-read')}>{ent.type}</div></div>
          <div><label>Domain</label><div className="tag">{ent.domain}</div></div>
          <div><label>能力层</label><div className="row gap-1">{ent.tiers.map(t => <span key={t} className={'tag tier-' + t}>{t}</span>)}</div></div>
          <div><label>审批</label><div className="mono" style={{ fontSize: 11 }}>{ent.approval}</div></div>
          <div><label>7d 调用</label><div className="mono" style={{ fontSize: 12 }}>{ent.runs7d}</div></div>
          <div><label>P1 准确率</label><div className="mono" style={{ fontSize: 12, color: ent.p1 >= 93 ? 'var(--status-ok)' : 'var(--status-warn)' }}>{ent.p1 ?? '—'}{ent.p1 ? '%' : ''}</div></div>
        </div>
      </div>
    );
  }

  if (type === 'tool') {
    return (
      <div className="drawer-section">
        <div className="drawer-section-head"><span>Tool 注册信息</span></div>
        <div className="kv-grid">
          <div><label>Tier · Risk</label><div className="row gap-1"><span className={'tag tier-' + ent.tier}>{ent.tier}</span><span className={'tag risk-' + ent.risk}>{ent.risk}</span></div></div>
          <div><label>MCP Server</label><div className="mono" style={{ fontSize: 11 }}>{ent.server}</div></div>
          <div><label>Owner</label><div style={{ fontSize: 12 }}>{ent.owner}</div></div>
          <div><label>Schema</label><div className="mono" style={{ fontSize: 11 }}>{ent.schema}</div></div>
          <div><label>7d 调用</label><div className="mono" style={{ fontSize: 12 }}>{ent.calls7d.toLocaleString()}</div></div>
          <div><label>p99</label><div className="mono" style={{ fontSize: 12 }}>{ent.p99 ?? '—'}{ent.p99 ? 'ms' : ''}</div></div>
        </div>
      </div>
    );
  }

  if (type === 'case') {
    return (
      <div className="drawer-section">
        <div className="drawer-section-head"><span>判例详情</span></div>
        <div className="kv-grid">
          <div><label>Domain</label><div className="tag">{ent.domain}</div></div>
          <div><label>日期</label><div className="mono" style={{ fontSize: 12 }}>{ent.date}</div></div>
          <div><label>引用次数</label><div className="mono" style={{ fontSize: 12 }}>{ent.cited}</div></div>
          <div><label>裁决</label><div style={{ fontSize: 12 }}>{ent.verdict}</div></div>
        </div>
        <div className="row gap-1" style={{ marginTop: 10, flexWrap: 'wrap' }}>
          {ent.tags.map(t => <span key={t} className="tag" style={{ fontSize: 10 }}>#{t}</span>)}
        </div>
      </div>
    );
  }

  if (type === 'pbr') {
    return (
      <div className="drawer-section">
        <div className="drawer-section-head"><span>PBR 规则</span></div>
        <div className="kv-grid">
          <div><label>Domain</label><div className="tag">{ent.domain}</div></div>
          <div><label>版本</label><div className="mono" style={{ fontSize: 12 }}>{ent.version}</div></div>
          <div><label>状态</label><div className={'tag ' + (ent.status === 'active' ? 'risk-low' : 'risk-medium')}>{ent.status}</div></div>
          <div><label>影响 Skills</label><div className="mono" style={{ fontSize: 12 }}>{ent.affects}</div></div>
          <div><label>更新</label><div className="mono" style={{ fontSize: 12 }}>{ent.updated}</div></div>
        </div>
      </div>
    );
  }

  return null;
};

// Provider wrapper
const LinkageProvider = ({ children, onNav }) => {
  const [drawer, setDrawer] = React.useState({ open: false, type: null, id: null, history: [] });

  const openDrawer = React.useCallback((type, id) => {
    setDrawer(d => ({
      open: true, type, id,
      history: d.open ? [...d.history, { type: d.type, id: d.id }] : []
    }));
  }, []);

  const closeDrawer = () => setDrawer({ open: false, type: null, id: null, history: [] });

  const goTo = (type, id) => {
    closeDrawer();
    onNav(TYPE_VIEW[type], { type, id });
  };

  const value = { openDrawer, closeDrawer, goTo };
  window.FIRE_LINK = value;

  return (
    <LinkageContext.Provider value={value}>
      {children}
      <EntityDrawer state={drawer} onClose={closeDrawer} onGoTo={goTo} />
    </LinkageContext.Provider>
  );
};

Object.assign(window, { Link, Provenance, TraceChain, LinkageProvider, useLinkage });
