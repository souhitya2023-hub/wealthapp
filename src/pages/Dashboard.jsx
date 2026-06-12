import { useState } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, ResponsiveContainer
} from 'recharts'
import {
  Wallet, ArrowDownLeft, ArrowUpRight, PiggyBank,
  Target, TrendingUp, MessageSquare, BarChart2, ChevronRight,
  ShoppingCart, Zap, Utensils, CreditCard,
  CheckCircle2, Circle, Smartphone, Landmark, X, Sparkles,
  Gift, RotateCcw, Star, BadgePercent, Trophy, Coins
} from 'lucide-react'

// --- Data ---

const wealthData = [
  { month: 'Jan', value: 1800000 },
  { month: 'Feb', value: 1870000 },
  { month: 'Mar', value: 1930000 },
  { month: 'Apr', value: 1985000 },
  { month: 'May', value: 2050000 },
  { month: 'Jun', value: 2110000 },
  { month: 'Jul', value: 2175000 },
  { month: 'Aug', value: 2230000 },
  { month: 'Sep', value: 2295000 },
  { month: 'Oct', value: 2370000 },
  { month: 'Nov', value: 2430000 },
  { month: 'Dec', value: 2485000 },
]

const monthData = [
  { name: 'Income',   value: 120000 },
  { name: 'Spent',    value: 42800  },
  { name: 'Saved',    value: 45200  },
  { name: 'Invested', value: 32000  },
]

const MONTH_COLORS = ['#22c55e', '#ef4444', '#5b5fc7', '#a855f7']

const transactions = [
  { Icon: ShoppingCart, name: 'Grocery Store',    sub: 'Today · 2:30 PM',         amt: '−₹2,840',  type: 'dr' },
  { Icon: CreditCard,   name: 'Salary Credit',    sub: 'Today · 9:00 AM',         amt: '+₹1,20,000', type: 'cr' },
  { Icon: Utensils,     name: 'Zomato Order',     sub: 'Yesterday · 8:15 PM',     amt: '−₹650',    type: 'dr' },
  { Icon: TrendingUp,   name: 'Mutual Fund SIP',  sub: 'Yesterday · 10:00 AM',    amt: '−₹10,000', type: 'dr' },
  { Icon: Zap,          name: 'Electricity Bill', sub: '2 days ago',              amt: '−₹3,200',  type: 'dr' },
]

const quickActions = [
  { Icon: Target,       label: 'Set a New Goal',     desc: 'Define and track financial goals', page: 'goals'         },
  { Icon: TrendingUp,   label: 'View Investments',   desc: 'Check portfolio & returns',        page: 'investments'   },
  { Icon: MessageSquare,label: 'Ask FinHelp AI',     desc: 'Get personalised money advice',    page: 'finHelp'       },
  { Icon: BarChart2,    label: 'Analyse Spending',   desc: 'Deep-dive into your expenses',     page: 'spendAnalyser' },
]

// --- Helpers ---

const fmtY = (v) => `₹${(v / 100000).toFixed(0)}L`

const fmtTooltip = (value) => [`₹${value.toLocaleString('en-IN')}`, 'Net Worth']

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card" style={{ padding: '8px 14px', minWidth: 140, boxShadow: '0 4px 16px rgba(0,0,0,0.10)' }}>
      <div className="sm bold" style={{ marginBottom: 2 }}>{label}</div>
      <div className="t3 bold" style={{ color: '#5b5fc7' }}>
        ₹{payload[0].value.toLocaleString('en-IN')}
      </div>
    </div>
  )
}

const PieLabel = ({ cx, cy }) => (
  <>
    <text x={cx} y={cy - 6} textAnchor="middle" dominantBaseline="middle"
      style={{ fontSize: 11, fill: '#888', fontWeight: 500 }}>This Month</text>
    <text x={cx} y={cy + 12} textAnchor="middle" dominantBaseline="middle"
      style={{ fontSize: 13, fill: '#1a1a2e', fontWeight: 700 }}>₹2,40,000</text>
  </>
)

// --- Onboarding steps ---
const STEPS = [
  { id: 'profile',  label: 'Complete your profile',        done: true  },
  { id: 'upi',      label: 'Connect a UPI ID',             done: false },
  { id: 'salary',   label: 'Link your salary account',     done: false },
  { id: 'goal',     label: 'Set your first savings goal',  done: false },
]

const UPI_APPS = [
  { name: 'GPay',     color: '#4285F4', emoji: 'G' },
  { name: 'PhonePe',  color: '#5f259f', emoji: 'P' },
  { name: 'Paytm',    color: '#00BAF2', emoji: 'Pt' },
  { name: 'BHIM',     color: '#1a237e', emoji: 'B' },
]

// --- Component ---

export default function Dashboard({ setActivePage }) {
  const [showOnboarding, setShowOnboarding]   = useState(true)
  const [upiConnected, setUpiConnected]       = useState(false)
  const [salaryLinked, setSalaryLinked]       = useState(false)
  const [connectingUpi, setConnectingUpi]     = useState(null)
  const [linkingSalary, setLinkingSalary]     = useState(false)

  // Rewards state
  const [spinsLeft, setSpinsLeft]             = useState(3)
  const [spinning, setSpinning]               = useState(false)
  const [spinResult, setSpinResult]           = useState(null)
  const [cashbackTotal]                       = useState(1240)

  const SPIN_PRIZES = [
    { label: '₹50 Cashback',    color: '#10b981', emoji: '💰' },
    { label: '2x Savings Boost',color: '#6366f1', emoji: '⚡' },
    { label: '₹100 Cashback',   color: '#f59e0b', emoji: '🎉' },
    { label: 'Free SIP Month',  color: '#8b5cf6', emoji: '📈' },
    { label: '₹25 Cashback',    color: '#06b6d4', emoji: '💎' },
    { label: '5% Goal Bonus',   color: '#ec4899', emoji: '🎯' },
  ]

  const handleSpin = () => {
    if (spinsLeft === 0 || spinning) return
    setSpinning(true)
    setSpinResult(null)
    setTimeout(() => {
      const prize = SPIN_PRIZES[Math.floor(Math.random() * SPIN_PRIZES.length)]
      setSpinResult(prize)
      setSpinsLeft(s => s - 1)
      setSpinning(false)
    }, 1800)
  }

  const steps = STEPS.map(s =>
    s.id === 'upi'    ? { ...s, done: upiConnected } :
    s.id === 'salary' ? { ...s, done: salaryLinked } :
    s.id === 'goal'   ? { ...s, done: false,
      onClick: () => setActivePage('goals') } : s
  )
  const completedCount = steps.filter(s => s.done).length

  const handleUpiConnect = (app) => {
    setConnectingUpi(app)
    setTimeout(() => { setUpiConnected(true); setConnectingUpi(null) }, 1200)
  }
  const handleSalaryLink = () => {
    setLinkingSalary(true)
    setTimeout(() => { setSalaryLinked(true); setLinkingSalary(false) }, 1400)
  }

  return (
    <div className="fade-in col gap-8">

      {/* Page header */}
      <div className="ph" style={{ paddingBottom: 0 }}>
        <h1 className="ph">Good morning 👋</h1>
        <p className="t3" style={{ color: '#666', marginTop: 4 }}>
          Here's your financial snapshot for today.
        </p>
      </div>

      {/* ── Onboarding banner ── */}
      {showOnboarding && completedCount < steps.length && (
        <div style={{
          background: 'linear-gradient(135deg, #f5f3ff 0%, #eff6ff 100%)',
          border: '1px solid #ddd6fe',
          borderRadius: 14,
          padding: '18px 20px',
        }}>
          {/* Header row */}
          <div className="row-between mb-12">
            <div className="row gap-8">
              <Sparkles size={17} style={{ color: '#7c3aed' }} />
              <span style={{ fontWeight: 700, fontSize: 14, color: '#3730a3' }}>
                Finish setting up your account
              </span>
              <span style={{
                background: '#ede9fe', color: '#6d28d9',
                fontSize: 11, fontWeight: 700,
                padding: '2px 9px', borderRadius: 20,
              }}>
                {completedCount}/{steps.length} done
              </span>
            </div>
            <button
              onClick={() => setShowOnboarding(false)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 2 }}
            >
              <X size={16} />
            </button>
          </div>

          {/* Progress bar */}
          <div style={{ height: 4, background: '#ddd6fe', borderRadius: 10, marginBottom: 18, overflow: 'hidden' }}>
            <div style={{
              height: '100%', borderRadius: 10,
              background: 'linear-gradient(90deg, #7c3aed, #5b5fc7)',
              width: `${(completedCount / steps.length) * 100}%`,
              transition: 'width 0.5s ease',
            }} />
          </div>

          {/* Steps row */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 18, flexWrap: 'wrap' }}>
            {steps.map((s, i) => (
              <div key={s.id} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '6px 12px',
                background: s.done ? '#ecfdf5' : '#fff',
                border: `1px solid ${s.done ? '#6ee7b7' : '#e2e8f0'}`,
                borderRadius: 20, fontSize: 12, fontWeight: 500,
                color: s.done ? '#059669' : '#475569',
                cursor: s.onClick ? 'pointer' : 'default',
              }} onClick={s.onClick}>
                {s.done
                  ? <CheckCircle2 size={13} style={{ color: '#10b981' }} />
                  : <Circle size={13} style={{ color: '#cbd5e1' }} />}
                {s.label}
              </div>
            ))}
          </div>

          {/* Action cards — UPI + Salary */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>

            {/* UPI Connect */}
            <div style={{
              background: '#fff', border: '1px solid #e0e7ff',
              borderRadius: 12, padding: '16px 18px',
              opacity: upiConnected ? 0.7 : 1,
            }}>
              <div className="row gap-8 mb-8">
                <div style={{
                  width: 34, height: 34, borderRadius: 9,
                  background: '#ede9fe', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  <Smartphone size={17} style={{ color: '#7c3aed' }} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>Connect UPI</div>
                  <div style={{ fontSize: 11, color: '#94a3b8' }}>Auto-import transactions</div>
                </div>
                {upiConnected && (
                  <span style={{ marginLeft: 'auto' }}>
                    <CheckCircle2 size={18} style={{ color: '#10b981' }} />
                  </span>
                )}
              </div>

              {upiConnected ? (
                <div style={{ fontSize: 12, color: '#10b981', fontWeight: 500 }}>
                  ✓ UPI connected — transactions syncing
                </div>
              ) : (
                <>
                  <div style={{ fontSize: 11, color: '#64748b', marginBottom: 10 }}>
                    Choose your UPI app to link
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {UPI_APPS.map(app => (
                      <button
                        key={app.name}
                        onClick={() => handleUpiConnect(app.name)}
                        disabled={!!connectingUpi}
                        style={{
                          flex: 1, padding: '7px 4px',
                          borderRadius: 8, border: '1.5px solid #e2e8f0',
                          background: connectingUpi === app.name ? app.color : '#fafafa',
                          color: connectingUpi === app.name ? '#fff' : '#1a1f36',
                          fontSize: 11, fontWeight: 700, cursor: 'pointer',
                          transition: 'all 0.2s',
                        }}
                      >
                        {connectingUpi === app.name ? '...' : app.name}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Salary Link */}
            <div style={{
              background: '#fff', border: '1px solid #d1fae5',
              borderRadius: 12, padding: '16px 18px',
              opacity: salaryLinked ? 0.7 : 1,
            }}>
              <div className="row gap-8 mb-8">
                <div style={{
                  width: 34, height: 34, borderRadius: 9,
                  background: '#ecfdf5', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  <Landmark size={17} style={{ color: '#059669' }} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>Link Salary Account</div>
                  <div style={{ fontSize: 11, color: '#94a3b8' }}>Track income automatically</div>
                </div>
                {salaryLinked && (
                  <span style={{ marginLeft: 'auto' }}>
                    <CheckCircle2 size={18} style={{ color: '#10b981' }} />
                  </span>
                )}
              </div>

              {salaryLinked ? (
                <div style={{ fontSize: 12, color: '#10b981', fontWeight: 500 }}>
                  ✓ Salary account linked — HDFC ••1234
                </div>
              ) : (
                <>
                  <div style={{ fontSize: 11, color: '#64748b', marginBottom: 10 }}>
                    Link your bank to auto-detect salary credits
                  </div>
                  <button
                    onClick={handleSalaryLink}
                    disabled={linkingSalary}
                    style={{
                      width: '100%', padding: '8px 14px',
                      borderRadius: 8, border: 'none',
                      background: linkingSalary ? '#d1fae5' : '#059669',
                      color: '#fff', fontSize: 12, fontWeight: 700,
                      cursor: linkingSalary ? 'not-allowed' : 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    {linkingSalary ? 'Connecting…' : '+ Link Bank Account'}
                  </button>
                </>
              )}
            </div>

          </div>
        </div>
      )}

      {/* KPI Row */}
      <div className="kpi-row">
        <div className="kpi">
          <span className="kpi-icon accent"><Wallet size={18} /></span>
          <div>
            <div className="kpi-label">Net Worth</div>
            <div className="kpi-value">₹24,85,000</div>
            <div className="kpi-meta up">+12.4% this year</div>
          </div>
        </div>

        <div className="kpi">
          <span className="kpi-icon green"><ArrowDownLeft size={18} /></span>
          <div>
            <div className="kpi-label">Monthly Income</div>
            <div className="kpi-value">₹1,20,000</div>
            <div className="kpi-meta">Fixed salary</div>
          </div>
        </div>

        <div className="kpi">
          <span className="kpi-icon amber"><ArrowUpRight size={18} /></span>
          <div>
            <div className="kpi-label">Monthly Spend</div>
            <div className="kpi-value">₹42,800</div>
            <div className="kpi-meta dn">−6.9% vs last month</div>
          </div>
        </div>

        <div className="kpi">
          <span className="kpi-icon purple"><PiggyBank size={18} /></span>
          <div>
            <div className="kpi-label">Savings Rate</div>
            <div className="kpi-value">34%</div>
            <div className="kpi-meta up">+2.1% vs last month</div>
          </div>
        </div>
      </div>

      {/* Charts row — 7:3 */}
      <div className="g-7-3">

        {/* Net Worth Trend */}
        <div className="card">
          <div className="sh">
            <h2>Net Worth Trend</h2>
            <span className="pill accent">12 months</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={wealthData} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="nwGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#5b5fc7" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#5b5fc7" stopOpacity={0}    />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#888' }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={fmtY} tick={{ fontSize: 11, fill: '#888' }} width={48} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#5b5fc7"
                strokeWidth={2.5}
                fill="url(#nwGrad)"
                dot={false}
                activeDot={{ r: 5, fill: '#5b5fc7', strokeWidth: 0 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* This Month donut */}
        <div className="card">
          <div className="sh">
            <h2>This Month</h2>
          </div>

          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={monthData}
                cx="50%"
                cy="50%"
                innerRadius={62}
                outerRadius={88}
                paddingAngle={3}
                dataKey="value"
              >
                {monthData.map((_, i) => (
                  <Cell key={i} fill={MONTH_COLORS[i]} />
                ))}
              </Pie>
              <PieLabel cx="50%" cy="50%" />
              <Tooltip
                formatter={(value, name) => [`₹${value.toLocaleString('en-IN')}`, name]}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="col gap-8" style={{ marginTop: 8 }}>
            {monthData.map((d, i) => (
              <div className="row-between" key={d.name} style={{ alignItems: 'center' }}>
                <div className="row" style={{ alignItems: 'center', gap: 8 }}>
                  <span style={{
                    display: 'inline-block', width: 10, height: 10,
                    borderRadius: '50%', background: MONTH_COLORS[i], flexShrink: 0
                  }} />
                  <span className="sm" style={{ color: '#555' }}>{d.name}</span>
                </div>
                <span className="sm bold mono">₹{d.value.toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row — 2 equal cols */}
      <div className="g2">

        {/* Recent Transactions */}
        <div className="card">
          <div className="sh">
            <h2>Recent Transactions</h2>
            <button className="btn btn-sm btn-outline sh-action" onClick={() => setActivePage && setActivePage('spendAnalyser')}>
              View all
            </button>
          </div>

          {transactions.map((tx, i) => (
            <div className="txrow" key={i}>
              <span className="tx-ico">
                <tx.Icon size={16} />
              </span>
              <div className="tx-info">
                <span className="tx-name">{tx.name}</span>
                <span className="tx-sub">{tx.sub}</span>
              </div>
              <span className={`tx-amt ${tx.type}`}>{tx.amt}</span>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="card">
          <div className="sh">
            <h2>Quick Actions</h2>
          </div>

          {quickActions.map(({ Icon, label, desc, page }) => (
            <div
              key={page}
              className="txrow"
              style={{ cursor: 'pointer' }}
              onClick={() => setActivePage && setActivePage(page)}
            >
              <span className="tx-ico">
                <Icon size={16} />
              </span>
              <div className="tx-info">
                <span className="tx-name">{label}</span>
                <span className="tx-sub">{desc}</span>
              </div>
              <ChevronRight size={16} style={{ color: '#aaa', flexShrink: 0 }} />
            </div>
          ))}
        </div>

      </div>

      {/* ── Rewards & Cashback ── */}
      <div style={{
        background: 'linear-gradient(135deg, #faf5ff 0%, #eff6ff 50%, #f0fdf4 100%)',
        border: '1px solid #e9d5ff',
        borderRadius: 16,
        padding: '22px 24px',
      }}>
        <div className="row-between mb-16">
          <div className="row gap-8">
            <Gift size={18} style={{ color: '#7c3aed' }} />
            <span style={{ fontWeight: 700, fontSize: 15, color: '#3730a3' }}>Rewards & Perks</span>
            <span style={{ background: '#ede9fe', color: '#6d28d9', fontSize: 11, fontWeight: 700, padding: '2px 9px', borderRadius: 20 }}>
              {spinsLeft} spin{spinsLeft !== 1 ? 's' : ''} left
            </span>
          </div>
          <span style={{ fontSize: 12, color: '#6b7280' }}>Earn by hitting goals &amp; milestones</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>

          {/* Cashback earned */}
          <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #fde68a', padding: '18px 20px' }}>
            <div className="row gap-8 mb-12">
              <div style={{ width: 36, height: 36, borderRadius: 9, background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <BadgePercent size={17} style={{ color: '#d97706' }} />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Cashback Earned</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 24, fontWeight: 700, color: '#1a1f36' }}>₹{cashbackTotal.toLocaleString('en-IN')}</div>
              </div>
            </div>
            <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 10 }}>This month's breakdown</div>
            {[
              { cat: '🛒 Grocery',  amt: '₹420', pct: 34 },
              { cat: '⛽ Fuel',     amt: '₹380', pct: 31 },
              { cat: '🍽️ Dining',   amt: '₹280', pct: 23 },
              { cat: '🛍️ Shopping', amt: '₹160', pct: 13 },
            ].map(r => (
              <div key={r.cat} style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 3, color: '#374151' }}>
                  <span>{r.cat}</span><span style={{ fontWeight: 600 }}>{r.amt}</span>
                </div>
                <div style={{ height: 4, background: '#f3f4f6', borderRadius: 10, overflow: 'hidden' }}>
                  <div style={{ width: `${r.pct}%`, height: '100%', background: 'linear-gradient(90deg,#d97706,#fbbf24)', borderRadius: 10 }} />
                </div>
              </div>
            ))}
            <div style={{ marginTop: 12, padding: '8px 10px', background: '#fef3c7', borderRadius: 8, fontSize: 11, fontWeight: 600, color: '#92400e', textAlign: 'center' }}>
              ₹760 redeemable → add to next goal
            </div>
          </div>

          {/* Spin the Wheel */}
          <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e0e7ff', padding: '18px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontWeight: 700, fontSize: 13, color: '#1a1f36', marginBottom: 2 }}>🎡 Spin the Wheel</div>
            <div style={{ fontSize: 11, color: '#9ca3af', marginBottom: 16 }}>Earn spins by completing goals</div>

            {/* Wheel */}
            <div style={{
              width: 140, height: 140, borderRadius: '50%', position: 'relative',
              background: `conic-gradient(#10b981 0deg 60deg,#6366f1 60deg 120deg,#f59e0b 120deg 180deg,#8b5cf6 180deg 240deg,#06b6d4 240deg 300deg,#ec4899 300deg 360deg)`,
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              animation: spinning ? 'spinWheel 1.8s cubic-bezier(0.17,0.67,0.12,0.99)' : 'none',
              marginBottom: 14, flexShrink: 0,
            }}>
              <div style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%,-50%)',
                width: 36, height: 36, borderRadius: '50%',
                background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
              }}>
                {spinning ? '🎡' : '🎯'}
              </div>
              <div style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)', width: 0, height: 0, borderLeft: '8px solid transparent', borderRight: '8px solid transparent', borderTop: '16px solid #1a1f36' }} />
            </div>

            {spinResult ? (
              <div style={{ background: spinResult.color + '18', border: `1.5px solid ${spinResult.color}`, borderRadius: 10, padding: '10px 16px', textAlign: 'center', width: '100%' }}>
                <div style={{ fontSize: 22, marginBottom: 4 }}>{spinResult.emoji}</div>
                <div style={{ fontWeight: 700, fontSize: 13, color: spinResult.color }}>You won!</div>
                <div style={{ fontWeight: 600, fontSize: 12, color: '#374151' }}>{spinResult.label}</div>
                <button onClick={() => setSpinResult(null)} style={{ marginTop: 8, fontSize: 11, color: '#6b7280', background: 'none', border: 'none', cursor: 'pointer' }}>
                  Spin again →
                </button>
              </div>
            ) : (
              <button
                onClick={handleSpin}
                disabled={spinsLeft === 0 || spinning}
                style={{
                  width: '100%', padding: '9px 0', borderRadius: 9, border: 'none',
                  background: spinsLeft === 0 ? '#e5e7eb' : 'linear-gradient(135deg,#7c3aed,#5b5fc7)',
                  color: spinsLeft === 0 ? '#9ca3af' : '#fff',
                  fontWeight: 700, fontSize: 13,
                  cursor: spinsLeft === 0 ? 'not-allowed' : 'pointer', transition: 'all 0.2s',
                }}
              >
                {spinning ? '🎡 Spinning…' : spinsLeft === 0 ? 'No spins left' : `🎡 Spin Now (${spinsLeft} left)`}
              </button>
            )}
          </div>

          {/* Milestone Rewards */}
          <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e0e7ff', padding: '18px 20px' }}>
            <div className="row gap-8 mb-12">
              <div style={{ width: 36, height: 36, borderRadius: 9, background: '#fdf4ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Trophy size={17} style={{ color: '#9333ea' }} />
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Milestone Rewards</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#1a1f36' }}>3 unlocked</div>
              </div>
            </div>
            {[
              { goal: '🛡️ Emergency Fund 50%',  reward: '+1 Spin + ₹200 cashback', done: true,  stars: 3 },
              { goal: '✈️ Europe Trip started',  reward: '+1 Spin earned',           done: true,  stars: 1 },
              { goal: '💰 30-day saving streak', reward: '+1 Spin + ₹100 cashback', done: true,  stars: 2 },
              { goal: '🏠 Home goal ₹2L saved',  reward: '+2 Spins + ₹500 cashback',done: false, progress: 97 },
            ].map((m, i) => (
              <div key={i} style={{ padding: '9px 0', borderBottom: i < 3 ? '1px solid #f3f4f6' : 'none', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', flexShrink: 0, marginTop: 1, background: m.done ? '#d1fae5' : '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {m.done
                    ? <CheckCircle2 size={12} style={{ color: '#10b981' }} />
                    : <span style={{ fontSize: 9, color: '#9ca3af', fontWeight: 700 }}>{m.progress}%</span>}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: m.done ? '#1a1f36' : '#6b7280' }}>{m.goal}</div>
                  <div style={{ fontSize: 11, color: m.done ? '#059669' : '#9ca3af', marginTop: 2 }}>{m.done ? '✓ ' : '🔒 '}{m.reward}</div>
                  {m.done && m.stars > 0 && (
                    <div style={{ marginTop: 3 }}>
                      {Array.from({ length: m.stars }).map((_, j) => (
                        <Star key={j} size={10} style={{ color: '#f59e0b', fill: '#f59e0b', display: 'inline', marginRight: 1 }} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            <button onClick={() => setActivePage('goals')} style={{ marginTop: 12, width: '100%', padding: '7px 0', borderRadius: 8, border: '1px solid #e0e7ff', background: '#f5f3ff', color: '#7c3aed', fontWeight: 600, fontSize: 12, cursor: 'pointer' }}>
              View all goals →
            </button>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes spinWheel {
          0%   { transform: rotate(0deg); }
          100% { transform: rotate(1440deg); }
        }
      `}</style>

    </div>
  )
}
