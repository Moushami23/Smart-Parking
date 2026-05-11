import { useState } from 'react'

// Simple shared state using a module-level singleton pattern
// Replace with Zustand or Redux if your app grows larger

function generateSlots(section, count, occupiedIds = []) {
  return Array.from({ length: count }, (_, i) => {
    const id = `${section}${String(i + 1).padStart(2, '0')}`
    return { id, status: occupiedIds.includes(id) ? 'occupied' : 'available' }
  })
}

export const INITIAL_SECTIONS = {
  CAR: [
    { label: 'A', slots: generateSlots('A', 14, ['A10', 'A11']) },
    { label: 'B', slots: generateSlots('B', 14, ['B12']) },
    { label: 'C', slots: generateSlots('C', 14, ['C02', 'C10', 'C13', 'C15', 'C16']) },
    { label: 'D', slots: generateSlots('D', 14, ['D03', 'D12']) },
  ],
  BIKE: [
    { label: 'A', slots: generateSlots('A', 12, []) },
    { label: 'B', slots: generateSlots('B', 12, ['B03', 'B05']) },
  ],
  TRUCK: [
    { label: 'A', slots: generateSlots('A', 8, ['A02']) },
    { label: 'B', slots: generateSlots('B', 8, []) },
  ],
}

// Hook — call this inside any component to access shared state
export function useParkingStore() {
  const [activeNav, setActiveNav] = useState('Allotment')
  const [activeTab, setActiveTab] = useState('CAR')
  const [sections, setSections] = useState(INITIAL_SECTIONS)
  const [search, setSearch] = useState('')
  const [selectedSlot, setSelectedSlot] = useState(null)

  const toggleSlot = (sectionLabel, slotId) => {
    setSections(prev => ({
      ...prev,
      [activeTab]: prev[activeTab].map(sec =>
        sec.label === sectionLabel
          ? {
              ...sec,
              slots: sec.slots.map(s =>
                s.id === slotId
                  ? { ...s, status: s.status === 'available' ? 'occupied' : 'available' }
                  : s
              ),
            }
          : sec
      ),
    }))
    setSelectedSlot(slotId)
    setTimeout(() => setSelectedSlot(null), 600)
  }

  const currentSections = sections[activeTab]
  const totalSlots = currentSections.reduce((a, s) => a + s.slots.length, 0)
  const occupiedSlots = currentSections.reduce(
    (a, s) => a + s.slots.filter(sl => sl.status === 'occupied').length, 0
  )

  return {
    activeNav, setActiveNav,
    activeTab, setActiveTab,
    sections, setSections,
    search, setSearch,
    selectedSlot,
    toggleSlot,
    currentSections,
    totalSlots,
    availableSlots: totalSlots - occupiedSlots,
    occupiedSlots,
  }
}
