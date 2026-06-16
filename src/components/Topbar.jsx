import { Bell, Search } from 'lucide-react'

export default function Topbar() {
  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <img src="/yes-bank-full-logo.png" alt="YES BANK Logo" style={{ height: '40px' }} />
        <div>
          <div className="page-title">Content Studio</div>
          <div className="page-subtitle">Generate personalised marketing content for YES BANK</div>
        </div>
      </div>
      <div className="topbar-right">
      </div>
    </header>
  )
}
