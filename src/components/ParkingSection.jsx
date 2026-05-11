import ParkingSlot from './ParkingSlot.jsx'

export default function ParkingSection({ section, activeTab, search, selectedSlot, onToggle }) {
  const filteredSlots = section.slots.filter(s =>
    search ? s.id.toLowerCase().includes(search.toLowerCase()) : true
  )
  const rows = Math.ceil(filteredSlots.length / 2)

  return (
    <div>
      <div style={{
        fontSize: 11, fontWeight: 700, color: '#aaa',
        letterSpacing: 2, marginBottom: 10, textTransform: 'uppercase',
      }}>
        Section {section.label}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {Array.from({ length: rows }, (_, rowIdx) => {
          const pair = filteredSlots.slice(rowIdx * 2, rowIdx * 2 + 2)
          return (
            <div key={rowIdx} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              {pair.map(slot => (
                <ParkingSlot
                  key={slot.id}
                  slot={slot}
                  activeTab={activeTab}
                  search={search}
                  selectedSlot={selectedSlot}
                  onToggle={(slotId) => onToggle(section.label, slotId)}
                />
              ))}
              {pair.length === 1 && <div style={{ flex: 1 }} />}
            </div>
          )
        })}
      </div>
    </div>
  )
}
