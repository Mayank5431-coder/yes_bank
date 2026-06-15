import {
  LayoutDashboard, Wand2, FileText, Image, BarChart2,
  Settings, HelpCircle, LogOut, Bell
} from 'lucide-react'

const NAV = [
  { section: 'Main' },
  { id: 'studio',    label: 'Content Studio',  icon: Wand2 },
  { id: 'dashboard', label: 'Dashboard',        icon: LayoutDashboard },
  { id: 'campaigns', label: 'Campaigns',        icon: FileText },
  { id: 'assets',    label: 'Media Library',    icon: Image },
  { id: 'analytics', label: 'Analytics',        icon: BarChart2 },
  { section: 'System' },
  { id: 'settings',  label: 'Settings',         icon: Settings },
  { id: 'help',      label: 'Help & Support',   icon: HelpCircle },
]

export default function Sidebar({ activeNav, onNav }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="brand">
          <div className="brand-logo">YB</div>
          <div>
            <div className="brand-name">Yes Bank</div>
            <div className="brand-tagline">Marketing Studio</div>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        {NAV.map((item, i) =>
          item.section ? (
            <div key={i} className="nav-section-label">{item.section}</div>
          ) : (
            <button
              key={item.id}
              className={`nav-item ${activeNav === item.id ? 'active' : ''}`}
              onClick={() => onNav(item.id)}
            >
              <item.icon className="nav-icon" />
              {item.label}
            </button>
          )
        )}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card">
          <div className="user-avatar">AK</div>
          <div className="user-info">
            <div className="user-name">Admin User</div>
            <div className="user-role">Marketing Manager</div>
          </div>
          <LogOut size={14} style={{ color: 'rgba(255,255,255,0.35)', flexShrink: 0 }} />
        </div>
      </div>
    </aside>
  )
}
