import { VehicleIcons } from './VehicleIcons.jsx'

const TABS = ['CAR', 'BIKE', 'TRUCK']

export default function VehicleTabs({ activeTab, setActiveTab }) {
  return (
    <div style={{ display: 'flex', gap: 12, marginBottom: 28 }}>
      {TABS.map(tab => {
        const isActive = activeTab === tab
        const Icon = VehicleIcons[tab]
        return (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '12px 28px', borderRadius: 12, border: 'none',
              background: isActive ? '#f5c518' : '#fff',
              color: isActive ? '#0f1623' : '#555',
              fontWeight: isActive ? 700 : 500,
              fontSize: 14, cursor: 'pointer', letterSpacing: 1,
              boxShadow: isActive
                ? '0 4px 16px rgba(245,197,24,0.35)'
                : '0 1px 4px rgba(0,0,0,0.08)',
              transition: 'all 0.2s',
            }}
          >
            <Icon size={20} color={isActive ? '#0f1623' : '#888'} />
            {tab}
          </button>
        )
      })}
    </div>
  )
}
