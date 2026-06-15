import { Bell, Search } from 'lucide-react'

export default function Topbar() {
  return (
    <header className="topbar">
      <div>
        <div className="page-title">Content Studio</div>
        <div className="page-subtitle">Generate personalised marketing content for Yes Bank</div>
      </div>
      <div className="topbar-right">
        <span className="badge-pill badge-gold">✦ AI Powered</span>
        <span className="badge-pill badge-blue">Yes Bank v2.4</span>
        <button
          style={{
            width: 36, height: 36, border: '1.5px solid var(--border)',
            borderRadius: 8, background: '#fff', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-secondary)', position: 'relative'
          }}
        >
          <Bell size={16} />
          <span style={{
            position: 'absolute', top: 6, right: 7, width: 7, height: 7,
            background: 'var(--yes-gold)', borderRadius: '50%',
            border: '1.5px solid #fff'
          }} />
        </button>
      </div>
    </header>
  )
}
