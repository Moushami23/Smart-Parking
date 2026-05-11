import { useParkingStore } from '../store/useParkingStore.js'
import VehicleTabs from './VehicleTabs.jsx'
import ParkingSection from './ParkingSection.jsx'

export default function ParkingGrid() {
  const {
    activeTab, setActiveTab,
    currentSections, search, selectedSlot, toggleSlot,
  } = useParkingStore()

  return (
    <div>
      <VehicleTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${currentSections.length}, 1fr)`,
        gap: 20,
      }}>
        {currentSections.map(section => (
          <ParkingSection
            key={section.label}
            section={section}
            activeTab={activeTab}
            search={search}
            selectedSlot={selectedSlot}
            onToggle={toggleSlot}
          />
        ))}
      </div>
    </div>
  )
}
