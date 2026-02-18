import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import { TopNav } from './components/TopNav'
import { DashboardPage } from './pages/DashboardPage'
import { ParkingLotPage } from './pages/ParkingLotPage'
import { ResearchHubPage } from './pages/ResearchHubPage'

function App() {
  return (
    <BrowserRouter>
      <div className="appShell">
        <TopNav />
        <main className="appMain">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/parking-lot" element={<ParkingLotPage />} />
            <Route path="/research" element={<ResearchHubPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
