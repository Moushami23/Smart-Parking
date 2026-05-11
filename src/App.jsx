import Sidebar from './components/Sidebar.jsx'
import TopBar from './components/TopBar.jsx'
import ParkingGrid from './components/ParkingGrid.jsx'
import { useParkingStore } from './store/useParkingStore.js'

export default function App() {
  const { activeNav, setActiveNav } = useParkingStore()

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <TopBar />
        <div style={{ flex: 1, overflow: 'auto', padding: 24 }}>
          <ParkingGrid />
        </div>
      </main>
    </div>
  )
}
