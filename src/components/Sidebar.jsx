import {
  LayoutDashboard,
  Zap,
  Target,
  TrendingUp,
  ShieldCheck,
  Bot,
  BarChart2,
  Users,
  BookOpen,
  Bell,
  UserCircle,
  Brain,
  Settings,
} from 'lucide-react'

const NAV_GROUPS = [
  {
    label: 'OVERVIEW',
    items: [
      { key: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
    ],
  },
  {
    label: 'FINANCE',
    items: [
      { key: 'spendSmart',    label: 'Spend Smart',     Icon: Zap },
      { key: 'goals',         label: 'Goal Savings',    Icon: Target },
      { key: 'investments',   label: 'Investments',     Icon: TrendingUp },
      { key: 'taxInsurance',  label: 'Tax & Insurance', Icon: ShieldCheck },
    ],
  },
  {
    label: 'TOOLS',
    items: [
      { key: 'finHelp',       label: 'FinHelp AI',      Icon: Bot },
      { key: 'spendAnalyser', label: 'Spend Analyser',  Icon: BarChart2 },
      { key: 'proactiveAI',   label: 'Proactive AI',    Icon: Brain,  pill: '8', pillColor: '#ef4444' },
      { key: 'sharedGoals',   label: 'Shared Goals',    Icon: Users },
    ],
  },
  {
    label: 'GROW',
    items: [
      { key: 'learning', label: 'Learning', Icon: BookOpen },
    ],
  },
  {
    label: 'ACCOUNT',
    items: [
      { key: 'setup',         label: 'Setup',         Icon: Settings },
      { key: 'notifications', label: 'Notifications', Icon: Bell,        pill: '3' },
      { key: 'profile',       label: 'Profile',       Icon: UserCircle },
    ],
  },
]

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="sb-logo">
        <div className="sb-logo-mark">S</div>
        <span className="sb-logo-name">
          Salary<span>Sync</span>
        </span>
      </div>

      <nav className="sb-nav">
        {NAV_GROUPS.map(({ label, items }) => (
          <div key={label} className="sb-group">
            <p className="sb-group-label">{label}</p>
            {items.map(({ key, label: itemLabel, Icon, pill, pillColor }) => (
              <button
                key={key}
                className={`nav-link${activePage === key ? ' active' : ''}`}
                onClick={() => setActivePage(key)}
              >
                <Icon className="icon" size={16} />
                <span className="label">{itemLabel}</span>
                {pill && (
                  <span
                    className="nav-pill"
                    style={pillColor ? { background: pillColor } : undefined}
                  >
                    {pill}
                  </span>
                )}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div className="sb-user">
        <div className="ava">NK</div>
        <div>
          <p className="ava-name">Nikhil Kumar</p>
          <p className="ava-role">Premium Member</p>
        </div>
      </div>
    </aside>
  )
}
