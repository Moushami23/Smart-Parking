import { useParkingStore } from '../store/useParkingStore.js'

export default function TopBar() {
  const { search, setSearch, availableSlots, occupiedSlots } = useParkingStore()

  return (
    <header style={{
      background: '#fff', padding: '12px 24px',
      display: 'flex', alignItems: 'center', gap: 16,
      boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
    }}>
      {/* Search */}
      <div style={{
        flex: 1, maxWidth: 340, display: 'flex', alignItems: 'center',
        background: '#f5f7fa', borderRadius: 10, padding: '8px 14px', gap: 8,
      }}>
        <span style={{ color: '#aaa' }}>🔍</span>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search slot ID (e.g. B12)..."
          style={{
            border: 'none', background: 'transparent', outline: 'none',
            fontSize: 13, width: '100%', color: '#333',
          }}
        />
      </div>

      <button style={{
        background: '#f5f7fa', border: 'none', borderRadius: 8,
        padding: '8px 12px', cursor: 'pointer', fontSize: 16,
      }}>⚡</button>

      {/* Slot Stats */}
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 20, alignItems: 'center' }}>
        <Stat color="#e8eaf0" label="Available" value={availableSlots} />
        <Stat color="#f5c518" label="Occupied" value={occupiedSlots} />
      </div>

      <button style={{
        background: '#f5f7fa', border: 'none', borderRadius: 8,
        padding: '8px 12px', cursor: 'pointer', fontSize: 16,
      }}>📍</button>
    </header>
  )
}

function Stat({ color, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ width: 10, height: 10, borderRadius: 2, background: color }} />
      <span style={{ fontSize: 12, color: '#666' }}>
        {label}: <strong>{value}</strong>
      </span>
    </div>
  )
}
