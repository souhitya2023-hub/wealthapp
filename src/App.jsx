import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import SpendSmart from './pages/SpendSmart'
import GoalSavings from './pages/GoalSavings'
import Investments from './pages/Investments'
import TaxInsurance from './pages/TaxInsurance'
import FinHelpBot from './pages/FinHelpBot'
import Profile from './pages/Profile'
import Notifications from './pages/Notifications'
import SpendAnalyser from './pages/SpendAnalyser'
import Learning from './pages/Learning'
import SharedGoals from './pages/SharedGoals'
import ProactiveAI from './pages/ProactiveAI'
import Setup from './pages/Setup'

const PAGES = {
  dashboard: Dashboard,
  spendSmart: SpendSmart,
  goals: GoalSavings,
  investments: Investments,
  taxInsurance: TaxInsurance,
  finHelp: FinHelpBot,
  profile: Profile,
  notifications: Notifications,
  spendAnalyser: SpendAnalyser,
  learning: Learning,
  sharedGoals: SharedGoals,
  proactiveAI: ProactiveAI,
  setup: Setup,
}

const TITLES = {
  dashboard: 'Dashboard',
  spendSmart: 'Spend Smart',
  goals: 'Goal Savings',
  investments: 'Investments',
  taxInsurance: 'Tax & Insurance',
  finHelp: 'FinHelp AI',
  profile: 'Profile & Settings',
  notifications: 'Notifications',
  spendAnalyser: 'Spend Analyser',
  learning: 'Learning & Community',
  sharedGoals: 'Shared Goals',
  proactiveAI: 'Proactive AI',
  setup: 'Setup',
}

export default function App() {
  const [page, setPage] = useState('dashboard')
  const PageComp = PAGES[page]
  return (
    <div className="layout">
      <Sidebar activePage={page} setActivePage={setPage} />
      <div className="main">
        <Header title={TITLES[page]} setActivePage={setPage} />
        <div className="page fade-in" key={page}>
          <PageComp setActivePage={setPage} />
        </div>
      </div>
    </div>
  )
}
