const NAV_ITEMS = [
  { label: 'Dashboard', icon: '⊞' },
  { label: 'Allotment', icon: 'P' },
  { label: 'Users', icon: '👤' },
  { label: 'Payments', icon: '💳' },
  { label: 'Report', icon: '📄' },
]

export default function Sidebar({ activeNav, setActiveNav }) {
  return (
    <aside style={{
      width: 200, background: '#0f1623',
      display: 'flex', flexDirection: 'column',
      padding: '24px 0', flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{ padding: '0 20px 32px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 40, height: 40, background: '#f5c518', borderRadius: 8,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18, fontWeight: 900, color: '#0f1623',
        }}>P</div>
        <span style={{ color: '#fff', fontWeight: 700, fontSize: 16, letterSpacing: 1 }}>ParkSmart</span>
      </div>

      {/* Nav Items */}
      <nav style={{ flex: 1 }}>
        {NAV_ITEMS.map(item => (
          <div
            key={item.label}
            onClick={() => setActiveNav(item.label)}
            style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '13px 20px', cursor: 'pointer',
              borderRadius: '0 20px 20px 0', marginRight: 12, marginBottom: 4,
              background: activeNav === item.label ? 'rgba(245,197,24,0.12)' : 'transparent',
              borderLeft: activeNav === item.label ? '3px solid #f5c518' : '3px solid transparent',
              transition: 'all 0.2s',
            }}
          >
            <span style={{ fontSize: 16, color: activeNav === item.label ? '#f5c518' : '#8a9bbf' }}>
              {item.icon}
            </span>
            <span style={{
              color: activeNav === item.label ? '#f5c518' : '#8a9bbf',
              fontSize: 14, fontWeight: activeNav === item.label ? 600 : 400,
            }}>{item.label}</span>
          </div>
        ))}
      </nav>

      {/* Settings */}
      <div
        onClick={() => setActiveNav('Settings')}
        style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '13px 20px', cursor: 'pointer',
          color: activeNav === 'Settings' ? '#f5c518' : '#8a9bbf', fontSize: 14,
        }}
      >
        <span>⚙</span> Settings
      </div>
    </aside>
  )
}
