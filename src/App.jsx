import { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Topbar from './components/Topbar.jsx'
import StatsStrip from './components/StatsStrip.jsx'
import ContentStudio from './components/ContentStudio.jsx'
import ToastProvider from './components/ToastProvider.jsx'

export default function App() {
  const [activeNav, setActiveNav] = useState('studio')

  return (
    <ToastProvider>
      <div className="layout">
        <Sidebar activeNav={activeNav} onNav={setActiveNav} />
        <div className="main-content">
          <Topbar />
          <div className="page-body">
            <StatsStrip />
            <ContentStudio />
          </div>
        </div>
      </div>
    </ToastProvider>
  )
}
