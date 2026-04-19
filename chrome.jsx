// Shared UI: Icons, Sidebar, Topbar, Tweaks panel
const Icon = ({ name, size = 14, color }) => {
  const stroke = color || 'currentColor';
  const common = { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', stroke, strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    home: <><path d="M2 7l6-4.5L14 7v6.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7z"/><path d="M6 14.5V10h4v4.5"/></>,
    chat: <><path d="M2.5 3.5h11v8h-6l-3.5 3V11.5h-1.5v-8z"/></>,
    skill: <><path d="M8 1.5l2 4 4.5.7-3.2 3.2.7 4.5L8 11.7 4 13.9l.8-4.5L1.5 6.2 6 5.5z"/></>,
    tool: <><path d="M11 2l3 3-6 6H5V8l6-6z"/><path d="M2.5 13.5h11"/></>,
    flow: <><path d="M3 3.5h3v3H3zM10 3.5h3v3h-3zM6.5 9.5h3v3h-3z"/><path d="M4.5 6.5v1.5h7V6.5"/><path d="M8 8v1.5"/></>,
    alert: <><path d="M8 2l6.5 11h-13z"/><path d="M8 6.5v3M8 11.3v.2"/></>,
    review: <><path d="M2 3h9.5L14 5.5V13a1 1 0 0 1-1 1H2V3z"/><path d="M5 7.5h6M5 10h4"/></>,
    book: <><path d="M2.5 3a1 1 0 0 1 1-1h4.5v11H3.5a1 1 0 0 1-1-1V3zM8 2h4.5a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H8V2z"/></>,
    dot: <circle cx="8" cy="8" r="3" fill={stroke} stroke="none"/>,
    settings: <><circle cx="8" cy="8" r="2.2"/><path d="M8 1.5v1.8M8 12.7v1.8M1.5 8h1.8M12.7 8h1.8M3.5 3.5l1.3 1.3M11.2 11.2l1.3 1.3M3.5 12.5l1.3-1.3M11.2 4.8l1.3-1.3"/></>,
    search: <><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5l3 3"/></>,
    send: <><path d="M2 8l12-5.5L9.5 14 8 9 2 8z"/></>,
    plus: <><path d="M8 3v10M3 8h10"/></>,
    check: <><path d="M3 8.5l3 3 7-7"/></>,
    x: <><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></>,
    clock: <><circle cx="8" cy="8" r="6"/><path d="M8 4.5V8l2.2 2.2"/></>,
    user: <><circle cx="8" cy="5.5" r="2.5"/><path d="M3 13.5c.5-2.5 2.5-4 5-4s4.5 1.5 5 4"/></>,
    shield: <><path d="M8 1.5l5.5 2v4.5c0 3.5-2.5 5.5-5.5 6.5-3-1-5.5-3-5.5-6.5V3.5L8 1.5z"/></>,
    chev: <><path d="M6 4l4 4-4 4"/></>,
    spark: <><path d="M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3M3.5 3.5l2 2M10.5 10.5l2 2M3.5 12.5l2-2M10.5 5.5l2-2"/></>,
  };
  return <svg {...common} style={{ flexShrink: 0 }}>{paths[name] || paths.dot}</svg>;
};

const Sidebar = ({ active, onNav, alerts, reviewQueue }) => {
  const { user } = window.FIRE_DATA;
  const sections = [
    { label: 'Workspace', items: [
      { id: 'home', label: 'Home', icon: 'home' },
      { id: 'chat', label: 'Explore Chat', icon: 'chat' },
      { id: 'alerts', label: 'Alert 中心', icon: 'alert', badge: alerts, badgeAlert: true },
      { id: 'review', label: '裁决台', icon: 'review', badge: reviewQueue },
    ]},
    { label: 'Platform', items: [
      { id: 'skills', label: 'SkillHub', icon: 'skill' },
      { id: 'tools', label: 'ToolRegistry', icon: 'tool' },
      { id: 'flows', label: 'HarnessFlow', icon: 'flow' },
      { id: 'knowledge', label: 'CaseBank · PBR', icon: 'book' },
    ]},
  ];
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">F</div>
        <div>
          <div className="brand-name">FIRE</div>
          <div className="brand-sub">GNE Agent 工作台</div>
        </div>
      </div>
      {sections.map(sec => (
        <React.Fragment key={sec.label}>
          <div className="nav-section">{sec.label}</div>
          <div className="nav">
            {sec.items.map(it => (
              <button key={it.id} className={'nav-item ' + (active === it.id ? 'active' : '')} onClick={() => onNav(it.id)}>
                <Icon name={it.icon} />
                <span>{it.label}</span>
                {it.badge ? <span className={'nav-badge ' + (it.badgeAlert ? 'alert' : '')}>{it.badge}</span> : null}
              </button>
            ))}
          </div>
        </React.Fragment>
      ))}
      <div className="sidebar-user">
        <div className="avatar">{user.avatar}</div>
        <div className="user-meta">
          <div className="user-name">{user.name}</div>
          <div className="user-role">{user.team}</div>
        </div>
        <Icon name="settings" color="#8a847a" />
      </div>
    </aside>
  );
};

const Topbar = ({ crumb, right }) => (
  <div className="topbar">
    <div className="crumb">{crumb}</div>
    <div className="topbar-actions">
      {right}
      <span className="pill env"><span className="dot pulse" style={{ color: 'var(--status-ok)' }}></span> prod · ap-southeast</span>
      <span className="pill mono">v2.0.4</span>
    </div>
  </div>
);

const TweaksPanel = ({ open, onClose, scenario, onScenario, autonomy, onAutonomy, density, onDensity }) => {
  if (!open) return null;
  return (
    <div className="tweaks-panel">
      <div className="tweaks-head">
        <span>⚙ Tweaks</span>
        <button className="btn ghost sm" style={{ marginLeft: 'auto', padding: '2px 6px' }} onClick={onClose}>✕</button>
      </div>
      <div className="tweaks-body">
        <div className="tweak-row">
          <label>focus scenario</label>
          <div className="seg">
            {[['gov', '政府邮件'], ['badseed', '黑种子'], ['seller', 'Seller CCR']].map(([k, v]) =>
              <button key={k} className={scenario === k ? 'active' : ''} onClick={() => onScenario(k)}>{v}</button>
            )}
          </div>
        </div>
        <div className="tweak-row">
          <label>autonomy stage</label>
          <div className="seg">
            {[['semi', '半自动'], ['harness', 'HarnessFlow'], ['full', '全自动']].map(([k, v]) =>
              <button key={k} className={autonomy === k ? 'active' : ''} onClick={() => onAutonomy(k)}>{v}</button>
            )}
          </div>
        </div>
        <div className="tweak-row">
          <label>density</label>
          <div className="seg">
            {[['comfy', 'Comfy'], ['compact', 'Compact']].map(([k, v]) =>
              <button key={k} className={density === k ? 'active' : ''} onClick={() => onDensity(k)}>{v}</button>
            )}
          </div>
        </div>
        <div className="tweak-row" style={{ fontSize: 10, color: 'var(--text-faint)', fontFamily: 'var(--mono)', marginTop: 4 }}>
          FIRE prototype · tweaks persist in URL
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { Icon, Sidebar, Topbar, TweaksPanel });
