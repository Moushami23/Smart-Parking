import { VehicleIcons } from './VehicleIcons.jsx'

export default function ParkingSlot({ slot, activeTab, search, selectedSlot, onToggle }) {
  const isOccupied = slot.status === 'occupied'
  const isSelected = selectedSlot === slot.id
  const isHighlighted = search && slot.id.toLowerCase().includes(search.toLowerCase())
  const Icon = VehicleIcons[activeTab]

  return (
    <div
      onClick={() => onToggle(slot.id)}
      title={`${slot.id} — ${isOccupied ? 'Occupied' : 'Available'} — Click to toggle`}
      style={{
        flex: 1,
        background: isOccupied ? '#f5c518' : isHighlighted ? '#dceeff' : '#e8eaf0',
        borderRadius: 10,
        padding: '10px 8px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        cursor: 'pointer',
        transition: 'all 0.18s',
        transform: isSelected ? 'scale(0.93)' : 'scale(1)',
        boxShadow: isOccupied
          ? '0 3px 12px rgba(245,197,24,0.4)'
          : isHighlighted
          ? '0 0 0 2px #4aa8ff'
          : 'none',
        minWidth: 0,
      }}
    >
      <span style={{
        fontSize: 9, fontWeight: 700,
        color: isOccupied ? '#0f1623' : '#888',
        letterSpacing: 0.5,
      }}>
        {slot.id}
      </span>
      <Icon size={22} color={isOccupied ? '#0f1623' : '#1a2340'} />
    </div>
  )
}
