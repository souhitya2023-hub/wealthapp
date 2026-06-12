import { useState } from 'react';
import {
  Zap, UtensilsCrossed, Car, CreditCard,
  Sparkles, ChevronRight, TrendingDown, PiggyBank,
  CalendarDays, BarChart2, X, RefreshCcw, ArrowRight,
} from 'lucide-react';

// ─── Budget data ──────────────────────────────────────────────────────────────
const BUDGETS = [
  { name: 'Housing',       icon: '🏠', spent: 18000, limit: 20000, pct: 90, status: 'Nearing Limit', statusCls: 'amber', fillCls: 'amber' },
  { name: 'Food',          icon: '🍽️', spent:  8400, limit: 10000, pct: 84, status: 'Nearing Limit', statusCls: 'amber', fillCls: 'amber' },
  { name: 'Transport',     icon: '🚗', spent:  3200, limit:  5000, pct: 64, status: 'On Track',      statusCls: 'green', fillCls: 'green' },
  { name: 'Entertainment', icon: '🎬', spent:  2100, limit:  3000, pct: 70, status: 'On Track',      statusCls: 'green', fillCls: 'green' },
  { name: 'Shopping',      icon: '🛍️', spent:  6800, limit:  8000, pct: 85, status: 'Nearing Limit', statusCls: 'amber', fillCls: 'amber' },
  { name: 'Health',        icon: '💊', spent:  1200, limit:  2000, pct: 60, status: 'On Track',      statusCls: 'green', fillCls: 'green' },
];

const TIPS = [
  { Icon: Zap,             title: 'Switch Utility Provider', desc: 'Compare plans and save on electricity bills.',      saving: '₹800/month',   border: '#6366f1' },
  { Icon: UtensilsCrossed, title: 'Cook More at Home',       desc: 'Reducing dining out 2x/week saves significantly.', saving: '₹2,200/month', border: '#f59e0b' },
  { Icon: Car,             title: 'Carpool to Work',         desc: 'Share commute costs with a colleague.',            saving: '₹1,500/month', border: '#10b981' },
  { Icon: CreditCard,      title: 'Use Cashback Cards',      desc: 'Earn 2–5% back on everyday purchases.',           saving: '₹600/month',   border: '#3b82f6' },
];

// ─── AI suggestion panels per hook ───────────────────────────────────────────
const WEEKLY_INSIGHTS = [
  { label: 'Spent this week',     value: '₹9,420',   delta: '+12% vs last week', up: true  },
  { label: 'Biggest category',    value: 'Food',      delta: '₹3,200 (34%)',     up: false },
  { label: 'Unnecessary spends',  value: '₹1,840',   delta: '4 transactions',    up: true  },
  { label: 'Saved vs last week',  value: '₹2,200',   delta: '+8.4%',             up: false },
];

const MONTHLY_INSIGHTS = [
  { label: 'Total spent',         value: '₹42,800',  delta: '-6.9% vs last month', up: false },
  { label: 'Budget utilisation',  value: '71%',      delta: '₹17,200 remaining',   up: false },
  { label: 'Top saving action',   value: 'Dining ↓', delta: 'Saved ₹1,400 extra',  up: false },
  { label: 'Projected end spend', value: '₹46,200',  delta: 'Within budget ✓',     up: false },
];

const AI_WEEKLY_TIPS = [
  'Your weekend spending (Sat–Sun) averages ₹3,800 — 40% of your weekly total. Consider a weekend spending cap.',
  'You made 3 impulse purchases on Swiggy/Zomato worth ₹1,200. Meal-prepping once a week could save ₹800–₹1,000.',
  'Transport is well under budget. If you skip one cab ride mid-week, you save an extra ₹400.',
];

const AI_MONTHLY_TIPS = [
  'You\'re on track to finish the month ₹3,400 under total budget — great progress! Channel that surplus into your Europe Trip goal.',
  'Food is your only risk area at 84%. Holding for 9 more days without a big outing keeps you within limit.',
  'Shopping spend rose 15% vs last month. One planned shopping trip instead of multiple outings can cut this by ₹1,200.',
];

const SAVED_SUMMARY = {
  thisMonth:  45200,
  lastMonth:  41800,
  thisYear:   312400,
  goalContrib:{ label: 'Emergency Fund', amount: 10000 },
  breakdown: [
    { label: 'Salary credit',      amt: 120000 },
    { label: 'Total spent',        amt: -42800 },
    { label: 'Investments (SIP)',   amt: -32000 },
    { label: 'Net saved',           amt: 45200, highlight: true },
  ],
  aiNote: 'Your savings rate is 34% — above the recommended 20%. If you sustain this for 3 more months, you\'ll fully fund your Emergency Fund goal by September.',
};

// ─── Sub-component: AI Panel ─────────────────────────────────────────────────
function AIPanel({ onClose, children }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg,#f5f3ff 0%,#eff6ff 100%)',
      border: '1px solid #c4b5fd',
      borderRadius: 14,
      padding: '20px 22px',
      position: 'relative',
      marginTop: 4,
    }}>
      <button
        onClick={onClose}
        style={{ position: 'absolute', top: 14, right: 14, background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af' }}
      >
        <X size={15} />
      </button>
      {children}
    </div>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function SpendSmart({ setActivePage }) {
  const [budgets]         = useState(BUDGETS);
  const [activePanel, setActivePanel] = useState(null); // 'weekly' | 'monthly' | 'saved' | null
  const [weeklyIdx, setWeeklyIdx]     = useState(0);
  const [monthlyIdx, setMonthlyIdx]   = useState(0);

  const togglePanel = (key) => setActivePanel(prev => prev === key ? null : key);

  return (
    <div className="col gap-16">

      {/* ── AI Suggestions Banner ─────────────────────────────────────────── */}
      <div style={{
        background: 'linear-gradient(135deg,#6366f1 0%,#8b5cf6 100%)',
        borderRadius: 14,
        padding: '20px 24px',
        color: '#fff',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Sparkles size={18} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>AI Financial Coach</div>
            <div style={{ fontSize: 12, opacity: 0.8 }}>Personalised suggestions to help you hit your goals faster</div>
          </div>
        </div>

        {/* Hook buttons */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {[
            { key: 'weekly',  Icon: CalendarDays, label: 'Review my week',          sub: 'What did I spend this week?' },
            { key: 'monthly', Icon: BarChart2,    label: 'Review my month',          sub: 'Monthly spending breakdown'  },
            { key: 'saved',   Icon: PiggyBank,    label: "How much did I save?",     sub: 'Savings summary & AI take'   },
          ].map(({ key, Icon, label, sub }) => (
            <button
              key={key}
              onClick={() => togglePanel(key)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 16px',
                background: activePanel === key ? '#fff' : 'rgba(255,255,255,0.15)',
                border: `1.5px solid ${activePanel === key ? '#fff' : 'rgba(255,255,255,0.3)'}`,
                borderRadius: 10, cursor: 'pointer',
                transition: 'all 0.18s', color: activePanel === key ? '#4f46e5' : '#fff',
                textAlign: 'left', flexShrink: 0,
              }}
            >
              <Icon size={16} style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 12.5 }}>{label}</div>
                <div style={{ fontSize: 11, opacity: activePanel === key ? 0.7 : 0.75, marginTop: 1 }}>{sub}</div>
              </div>
              <ChevronRight size={14} style={{ marginLeft: 4, opacity: 0.6 }} />
            </button>
          ))}
        </div>
      </div>

      {/* ── Weekly Review Panel ───────────────────────────────────────────── */}
      {activePanel === 'weekly' && (
        <AIPanel onClose={() => setActivePanel(null)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <CalendarDays size={16} style={{ color: '#6366f1' }} />
            <span style={{ fontWeight: 700, fontSize: 14, color: '#3730a3' }}>Weekly Spend Review</span>
            <span style={{ fontSize: 11, color: '#7c3aed', background: '#ede9fe', padding: '2px 8px', borderRadius: 20, fontWeight: 600 }}>Jun 2 – Jun 8</span>
          </div>

          {/* Stats grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginBottom: 18 }}>
            {WEEKLY_INSIGHTS.map(s => (
              <div key={s.label} style={{ background: '#fff', borderRadius: 10, padding: '12px 14px', border: '1px solid #e0e7ff' }}>
                <div style={{ fontSize: 11, color: '#9ca3af', fontWeight: 600, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: 18, color: '#1a1f36' }}>{s.value}</div>
                <div style={{ fontSize: 11, color: s.up ? '#dc2626' : '#059669', marginTop: 3 }}>{s.delta}</div>
              </div>
            ))}
          </div>

          {/* AI Tip carousel */}
          <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #e0e7ff', padding: '14px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <Sparkles size={15} style={{ color: '#6366f1', flexShrink: 0, marginTop: 2 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 12, color: '#4f46e5', marginBottom: 4 }}>AI Suggestion</div>
                <div style={{ fontSize: 13, color: '#374151', lineHeight: 1.6 }}>{AI_WEEKLY_TIPS[weeklyIdx]}</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
              <div style={{ display: 'flex', gap: 4 }}>
                {AI_WEEKLY_TIPS.map((_, i) => (
                  <div key={i} onClick={() => setWeeklyIdx(i)} style={{ width: i === weeklyIdx ? 18 : 6, height: 6, borderRadius: 10, background: i === weeklyIdx ? '#6366f1' : '#e0e7ff', cursor: 'pointer', transition: 'all 0.2s' }} />
                ))}
              </div>
              <button
                onClick={() => setWeeklyIdx(i => (i + 1) % AI_WEEKLY_TIPS.length)}
                style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#6366f1', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Next tip <ArrowRight size={13} />
              </button>
            </div>
          </div>

          <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
            <button className="btn btn-accent btn-sm" onClick={() => setActivePage('spendAnalyser')}>
              View full analysis <ArrowRight size={13} />
            </button>
            <button className="btn btn-outline btn-sm" onClick={() => setActivePanel(null)}>Close</button>
          </div>
        </AIPanel>
      )}

      {/* ── Monthly Review Panel ──────────────────────────────────────────── */}
      {activePanel === 'monthly' && (
        <AIPanel onClose={() => setActivePanel(null)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <BarChart2 size={16} style={{ color: '#6366f1' }} />
            <span style={{ fontWeight: 700, fontSize: 14, color: '#3730a3' }}>Monthly Spend Review</span>
            <span style={{ fontSize: 11, color: '#7c3aed', background: '#ede9fe', padding: '2px 8px', borderRadius: 20, fontWeight: 600 }}>June 2025</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10, marginBottom: 18 }}>
            {MONTHLY_INSIGHTS.map(s => (
              <div key={s.label} style={{ background: '#fff', borderRadius: 10, padding: '12px 14px', border: '1px solid #e0e7ff' }}>
                <div style={{ fontSize: 11, color: '#9ca3af', fontWeight: 600, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{s.label}</div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 700, fontSize: 18, color: '#1a1f36' }}>{s.value}</div>
                <div style={{ fontSize: 11, color: '#059669', marginTop: 3 }}>{s.delta}</div>
              </div>
            ))}
          </div>

          {/* Category bars */}
          <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #e0e7ff', padding: '14px 16px', marginBottom: 14 }}>
            <div style={{ fontWeight: 600, fontSize: 12, color: '#374151', marginBottom: 12 }}>Category breakdown this month</div>
            {BUDGETS.map(b => (
              <div key={b.name} style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4, color: '#374151' }}>
                  <span>{b.icon} {b.name}</span>
                  <span style={{ fontWeight: 600 }}>₹{b.spent.toLocaleString('en-IN')} <span style={{ color: '#9ca3af', fontWeight: 400 }}>/ ₹{b.limit.toLocaleString('en-IN')}</span></span>
                </div>
                <div style={{ height: 6, background: '#f3f4f6', borderRadius: 10, overflow: 'hidden' }}>
                  <div style={{
                    width: `${b.pct}%`, height: '100%', borderRadius: 10,
                    background: b.pct >= 85 ? 'linear-gradient(90deg,#f59e0b,#fbbf24)' : 'linear-gradient(90deg,#10b981,#34d399)',
                  }} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #e0e7ff', padding: '14px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <Sparkles size={15} style={{ color: '#6366f1', flexShrink: 0, marginTop: 2 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 12, color: '#4f46e5', marginBottom: 4 }}>AI Suggestion</div>
                <div style={{ fontSize: 13, color: '#374151', lineHeight: 1.6 }}>{AI_MONTHLY_TIPS[monthlyIdx]}</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
              <div style={{ display: 'flex', gap: 4 }}>
                {AI_MONTHLY_TIPS.map((_, i) => (
                  <div key={i} onClick={() => setMonthlyIdx(i)} style={{ width: i === monthlyIdx ? 18 : 6, height: 6, borderRadius: 10, background: i === monthlyIdx ? '#6366f1' : '#e0e7ff', cursor: 'pointer', transition: 'all 0.2s' }} />
                ))}
              </div>
              <button
                onClick={() => setMonthlyIdx(i => (i + 1) % AI_MONTHLY_TIPS.length)}
                style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#6366f1', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Next tip <ArrowRight size={13} />
              </button>
            </div>
          </div>

          <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
            <button className="btn btn-accent btn-sm" onClick={() => setActivePage('spendAnalyser')}>Full report <ArrowRight size={13} /></button>
            <button className="btn btn-outline btn-sm" onClick={() => setActivePanel(null)}>Close</button>
          </div>
        </AIPanel>
      )}

      {/* ── How Much Did I Save Panel ─────────────────────────────────────── */}
      {activePanel === 'saved' && (
        <AIPanel onClose={() => setActivePanel(null)}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <PiggyBank size={16} style={{ color: '#059669' }} />
            <span style={{ fontWeight: 700, fontSize: 14, color: '#14532d' }}>How Much Did You Save?</span>
            <span style={{ fontSize: 11, color: '#059669', background: '#dcfce7', padding: '2px 8px', borderRadius: 20, fontWeight: 600 }}>June 2025</span>
          </div>

          {/* Savings headline */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 18 }}>
            {[
              { label: 'Saved this month', value: `₹${SAVED_SUMMARY.thisMonth.toLocaleString('en-IN')}`, color: '#059669', bg: '#f0fdf4', border: '#bbf7d0' },
              { label: 'vs Last month',    value: `+₹${(SAVED_SUMMARY.thisMonth - SAVED_SUMMARY.lastMonth).toLocaleString('en-IN')}`, color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0' },
              { label: 'Saved this year',  value: `₹${(SAVED_SUMMARY.thisYear / 100000).toFixed(1)}L`, color: '#7c3aed', bg: '#faf5ff', border: '#e9d5ff' },
            ].map(s => (
              <div key={s.label} style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 10, padding: '14px 16px', textAlign: 'center' }}>
                <div style={{ fontSize: 11, color: '#6b7280', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>{s.label}</div>
                <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 22, color: s.color }}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* Income – Spend breakdown */}
          <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #e0e7ff', padding: '14px 16px', marginBottom: 14 }}>
            <div style={{ fontWeight: 600, fontSize: 12, color: '#374151', marginBottom: 12 }}>This month's money flow</div>
            {SAVED_SUMMARY.breakdown.map((row, i) => (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '9px 0', borderBottom: i < SAVED_SUMMARY.breakdown.length - 1 ? '1px solid #f3f4f6' : 'none',
                background: row.highlight ? '#f0fdf4' : 'transparent',
                borderRadius: row.highlight ? 8 : 0,
                padding: row.highlight ? '9px 10px' : '9px 0',
              }}>
                <span style={{ fontSize: 13, color: row.highlight ? '#14532d' : '#374151', fontWeight: row.highlight ? 700 : 400 }}>{row.label}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: row.amt < 0 ? '#dc2626' : '#059669' }}>
                  {row.amt < 0 ? '−' : '+'}₹{Math.abs(row.amt).toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>

          {/* Goal contribution callout */}
          <div style={{ background: '#fffbeb', border: '1px solid #fcd34d', borderRadius: 10, padding: '12px 16px', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
            <TrendingDown size={16} style={{ color: '#d97706', flexShrink: 0 }} />
            <span style={{ fontSize: 12.5, color: '#92400e' }}>
              <strong>₹{SAVED_SUMMARY.goalContrib.amount.toLocaleString('en-IN')}</strong> of your savings was auto-channelled to <strong>{SAVED_SUMMARY.goalContrib.label}</strong> this month.
            </span>
          </div>

          {/* AI note */}
          <div style={{ background: '#fff', borderRadius: 10, border: '1px solid #e0e7ff', padding: '14px 16px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <Sparkles size={15} style={{ color: '#6366f1', flexShrink: 0, marginTop: 2 }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 12, color: '#4f46e5', marginBottom: 4 }}>AI Take</div>
                <div style={{ fontSize: 13, color: '#374151', lineHeight: 1.6 }}>{SAVED_SUMMARY.aiNote}</div>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
            <button className="btn btn-accent btn-sm" onClick={() => setActivePage('goals')}>See my goals <ArrowRight size={13} /></button>
            <button className="btn btn-outline btn-sm" onClick={() => setActivePanel(null)}>Close</button>
          </div>
        </AIPanel>
      )}

      {/* ── Budget Alert (existing) ────────────────────────────────────────── */}
      <div style={{ background: '#fffbeb', border: '1px solid #fbbf24', borderRadius: 10, padding: '12px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 13.5, color: '#92400e' }}>
          <strong>⚡ Alert:</strong> Your Food budget is 84% used — 9 days left this month.
        </span>
        <button className="btn btn-sm btn-outline" onClick={() => setActivePanel('monthly')}>Review</button>
      </div>

      {/* ── Monthly Budgets ───────────────────────────────────────────────── */}
      <div className="col gap-12">
        <div className="sh">
          <h2>Monthly Budgets</h2>
          <button className="btn btn-accent btn-sm">+ Add Category</button>
        </div>

        <div className="g3">
          {budgets.map((b) => (
            <div className="card col gap-8" key={b.name}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="bold t2">{b.name}</span>
                <span style={{ fontSize: 26, lineHeight: 1 }}>{b.icon}</span>
              </div>
              <span className="sm t3">₹{b.spent.toLocaleString('en-IN')} of ₹{b.limit.toLocaleString('en-IN')}</span>
              <div className="prog-wrap">
                <div className="prog-meta">
                  <span className="xs">{b.pct}% used</span>
                  <span className="xs t3">₹{(b.limit - b.spent).toLocaleString('en-IN')} left</span>
                </div>
                <div className="prog-track">
                  <div className={`prog-fill ${b.fillCls}`} style={{ width: `${b.pct}%` }} />
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className={`pill ${b.statusCls}`}>{b.status}</span>
                <span className="xs" style={{ color: '#6366f1', cursor: 'pointer', textDecoration: 'underline' }}>Edit Limit</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Smart Savings Tips ────────────────────────────────────────────── */}
      <div className="col gap-12">
        <div className="sh"><h2>Smart Savings Tips</h2></div>
        <div className="g2">
          {TIPS.map(({ Icon, title, desc, saving, border }) => (
            <div className="card col gap-8" key={title} style={{ borderLeft: `4px solid ${border}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Icon size={18} style={{ color: border, flexShrink: 0 }} />
                <span className="bold t2">{title}</span>
              </div>
              <span className="sm t3">{desc}</span>
              <span className="sm bold" style={{ color: '#10b981' }}>Potential saving: {saving}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button className="btn btn-accent">+ Add Budget Category</button>
      </div>

    </div>
  );
}
