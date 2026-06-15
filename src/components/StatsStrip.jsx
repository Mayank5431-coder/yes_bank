import { FileText, Image, Send, TrendingUp } from 'lucide-react'

const STATS = [
  { icon: FileText, color: 'blue',   value: '1,284', label: 'Content Generated',  delta: '+12% this week' },
  { icon: Image,    color: 'gold',   value: '347',   label: 'Posters Created',     delta: '+8% this week'  },
  { icon: Send,     color: 'green',  value: '28.6K', label: 'Messages Sent',       delta: '+21% this week' },
  { icon: TrendingUp, color: 'purple', value: '94.2%', label: 'Engagement Rate',  delta: '+3.1% this week' },
]

export default function StatsStrip() {
  return (
    <div className="stats-strip">
      {STATS.map(({ icon: Icon, color, value, label, delta }) => (
        <div className="stat-card" key={label}>
          <div className={`stat-icon ${color}`}>
            <Icon size={20} />
          </div>
          <div>
            <div className="stat-value">{value}</div>
            <div className="stat-label">{label}</div>
            <div className="stat-delta">{delta}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
