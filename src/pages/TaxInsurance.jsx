import { useState } from 'react'
import {
  ShieldCheck,
  AlertCircle,
  Percent,
  Lightbulb,
  Home,
  TrendingUp,
  Heart,
  Shield,
  Truck,
  AlertTriangle,
  UserCheck,
} from 'lucide-react'

// ─── Tax Tab Data ─────────────────────────────────────────────────────────────

const investments80C = [
  { name: 'PPF',         invested: '₹1,50,000', limit: '₹1,50,000', status: 'Done',        statusPill: 'pill green'  },
  { name: 'ELSS',        invested: '₹0',         limit: '₹1,50,000', status: 'Not Started', statusPill: 'pill red'    },
  { name: 'NPS (80CCD)', invested: '₹50,000',    limit: '₹50,000',   status: 'Done',        statusPill: 'pill green'  },
  { name: 'LIC Premium', invested: '₹48,000',    limit: '—',         status: 'Active',      statusPill: 'pill green'  },
]

const taxOpportunities = [
  {
    icon: Lightbulb,
    title: 'HRA Exemption',
    desc: 'Optimize rent receipts to maximize HRA exemption benefit',
    pill: 'pill accent',
    pillLabel: 'Save ₹18,000',
  },
  {
    icon: Home,
    title: 'Home Loan Interest (80EEA)',
    desc: 'Deduction up to ₹1.5L on home loan interest for affordable housing',
    pill: 'pill cyan',
    pillLabel: 'Up to ₹1,50,000',
  },
  {
    icon: TrendingUp,
    title: 'Capital Gains Harvesting',
    desc: 'Book long-term gains under ₹1L limit to save on capital gains tax',
    pill: 'pill purple',
    pillLabel: 'Save ₹12,000',
  },
]

const taxDeadlines = [
  { date: '31 Jul 2025', event: 'ITR Filing — FY 2024-25',        pill: 'pill amber', label: 'Upcoming' },
  { date: '15 Jun 2025', event: 'Advance Tax — Q1 installment',   pill: 'pill green', label: 'Done'     },
  { date: '15 Sep 2025', event: 'Advance Tax — Q2 installment',   pill: 'pill amber', label: 'Upcoming' },
  { date: '31 Mar 2026', event: '80C Investments deadline',        pill: 'pill grey',  label: 'Upcoming' },
]

// ─── Insurance Tab Data ───────────────────────────────────────────────────────

const coverageStats = [
  { label: 'Life cover', value: '₹1Cr' },
  { label: 'Health',     value: '₹10L' },
  { label: 'Vehicle',    value: 'Active' },
]

const policies = [
  {
    icon: Heart,
    name: 'Health Insurance',
    pill: 'pill green',
    pillLabel: 'Active',
    provider: 'HDFC ERGO',
    details: [
      { label: 'Sum Insured', value: '₹10,00,000' },
      { label: 'Premium',     value: '₹12,000/yr' },
      { label: 'Renewal',     value: 'Oct 2025'   },
    ],
    action: null,
  },
  {
    icon: Shield,
    name: 'Term Life Insurance',
    pill: 'pill green',
    pillLabel: 'Active',
    provider: 'LIC e-Term',
    details: [
      { label: 'Cover',      value: '₹1,00,00,000' },
      { label: 'Premium',    value: '₹8,400/yr'    },
      { label: 'Valid till', value: '2045'          },
    ],
    action: null,
  },
  {
    icon: Truck,
    name: 'Vehicle Insurance',
    pill: 'pill red',
    pillLabel: 'Expiring Soon',
    provider: 'ICICI Lombard',
    details: [
      { label: 'Status', value: 'Expiring in 12 days' },
    ],
    action: { label: 'Renew Now', cls: 'btn btn-accent btn-sm' },
  },
  {
    icon: Home,
    name: 'Home Insurance',
    pill: 'pill grey',
    pillLabel: 'Not Active',
    provider: 'Not insured',
    details: [
      { label: 'Note', value: 'Protect your home against fire, flood & theft' },
    ],
    action: { label: 'Get Quote', cls: 'btn btn-accent btn-sm' },
  },
]

const coverageGaps = [
  {
    icon: AlertTriangle,
    iconColor: '#dc2626',
    title: 'Critical Illness Cover',
    desc: 'Cover for 36 critical illnesses — not in your current plan',
    pill: 'pill red',
    pillLabel: 'Not Covered',
  },
  {
    icon: UserCheck,
    iconColor: '#f59e0b',
    title: 'Personal Accident',
    desc: 'Accidental disability and death coverage',
    pill: 'pill amber',
    pillLabel: 'Not Covered',
  },
]

// ─── Component ────────────────────────────────────────────────────────────────

export default function TaxInsurance({ setActivePage }) {
  const [activeTab, setActiveTab] = useState('tax')

  return (
    <div>
      {/* Tab Bar */}
      <div className="tabs mb-20">
        <button
          className={activeTab === 'tax' ? 'tab on' : 'tab'}
          onClick={() => setActiveTab('tax')}
        >
          Tax Planning
        </button>
        <button
          className={activeTab === 'insurance' ? 'tab on' : 'tab'}
          onClick={() => setActiveTab('insurance')}
        >
          Insurance
        </button>
      </div>

      {/* ══════════════════ TAX PLANNING TAB ══════════════════ */}
      {activeTab === 'tax' && (
        <div>

          {/* KPI Row */}
          <div className="kpi-row mb-20">
            <div className="kpi">
              <div className="kpi-icon green">
                <ShieldCheck size={18} />
              </div>
              <div>
                <div className="kpi-label">Tax Saved</div>
                <div className="kpi-value">₹1,24,500</div>
              </div>
            </div>

            <div className="kpi">
              <div className="kpi-icon amber">
                <AlertCircle size={18} />
              </div>
              <div>
                <div className="kpi-label">Remaining 80C</div>
                <div className="kpi-value">₹52,000</div>
              </div>
            </div>

            <div className="kpi">
              <div className="kpi-icon accent">
                <Percent size={18} />
              </div>
              <div>
                <div className="kpi-label">Effective Tax Rate</div>
                <div className="kpi-value">18.4%</div>
              </div>
            </div>
          </div>

          {/* 80C Investment Tracker */}
          <div className="card mb-20">
            <div className="row-between mb-12">
              <span className="bold">80C Investment Tracker</span>
              <span className="sm" style={{ color: '#64748b' }}>Max Limit: ₹1,50,000</span>
            </div>

            <div className="prog-wrap mb-12">
              <div className="prog-meta">
                <span>₹98,000 / ₹1,50,000 (65%)</span>
                <span>65.3%</span>
              </div>
              <div className="prog-track">
                <div className="prog-fill accent" style={{ width: '65.3%' }} />
              </div>
            </div>

            <table className="tbl w100">
              <thead>
                <tr>
                  <th>Instrument</th>
                  <th>Invested</th>
                  <th>Limit</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {investments80C.map((row) => (
                  <tr key={row.name}>
                    <td className="bold">{row.name}</td>
                    <td className="mono">{row.invested}</td>
                    <td className="mono">{row.limit}</td>
                    <td>
                      <span className={row.statusPill}>{row.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Tax-Saving Opportunities */}
          <div className="bold mb-12">Tax-Saving Opportunities</div>
          <div className="g3 mb-20">
            {taxOpportunities.map((opp) => {
              const Icon = opp.icon
              return (
                <div className="card" key={opp.title}>
                  <div className="row-between mb-12">
                    <Icon size={20} style={{ color: '#6366f1' }} />
                    <span className={opp.pill}>{opp.pillLabel}</span>
                  </div>
                  <div className="bold mb-8">{opp.title}</div>
                  <div className="sm" style={{ color: '#64748b', lineHeight: '1.6' }}>{opp.desc}</div>
                </div>
              )
            })}
          </div>

          {/* Tax Calendar */}
          <div className="card">
            <div className="bold mb-12">Upcoming Tax Deadlines</div>
            <div className="col">
              {taxDeadlines.map((item, idx) => (
                <div key={idx}>
                  <div className="row-between" style={{ padding: '10px 0' }}>
                    <div className="col gap-8">
                      <span className="bold sm">{item.event}</span>
                      <span className="xs" style={{ color: '#64748b' }}>{item.date}</span>
                    </div>
                    <span className={item.pill}>{item.label}</span>
                  </div>
                  {idx < taxDeadlines.length - 1 && <div className="div" />}
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ══════════════════ INSURANCE TAB ══════════════════ */}
      {activeTab === 'insurance' && (
        <div>

          {/* Coverage Summary */}
          <div className="card mb-20">
            <div className="bold" style={{ fontSize: '1.25rem', marginBottom: '4px' }}>
              You are 68% covered
            </div>
            <div className="sm mb-12" style={{ color: '#64748b' }}>
              Based on your income, dependents and assets
            </div>
            <div className="prog-track mb-12">
              <div
                className="prog-fill accent"
                style={{ width: '68%', height: '12px', borderRadius: '6px' }}
              />
            </div>
            <div className="row gap-8" style={{ flexWrap: 'wrap' }}>
              {coverageStats.map((stat) => (
                <div
                  key={stat.label}
                  className="card"
                  style={{
                    padding: '6px 14px',
                    display: 'inline-flex',
                    flexDirection: 'column',
                    gap: '2px',
                    minWidth: '90px',
                  }}
                >
                  <span className="xs" style={{ color: '#64748b' }}>{stat.label}</span>
                  <span className="bold sm">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Active Policies 2x2 Grid */}
          <div className="bold mb-12">Active Policies</div>
          <div className="g2 mb-20">
            {policies.map((pol) => {
              const Icon = pol.icon
              return (
                <div className="card" key={pol.name}>
                  <div className="row-between mb-12">
                    <div className="row gap-8">
                      <Icon size={20} style={{ color: '#6366f1' }} />
                      <span className="bold">{pol.name}</span>
                    </div>
                    <span className={pol.pill}>{pol.pillLabel}</span>
                  </div>
                  <div className="sm bold mb-8" style={{ color: '#475569' }}>{pol.provider}</div>
                  {pol.details.map((d) => (
                    <div key={d.label} className="row-between">
                      <span className="sm" style={{ color: '#64748b' }}>{d.label}</span>
                      <span className="sm">{d.value}</span>
                    </div>
                  ))}
                  {pol.action && (
                    <div style={{ marginTop: '12px' }}>
                      <button className={pol.action.cls}>{pol.action.label}</button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Coverage Gaps */}
          <div className="card">
            <div className="bold mb-12">Coverage Gaps</div>
            <div className="col">
              {coverageGaps.map((gap, idx) => {
                const Icon = gap.icon
                return (
                  <div key={gap.title}>
                    <div className="row-between" style={{ padding: '12px 0', gap: '12px' }}>
                      <div className="row gap-12" style={{ flex: 1, alignItems: 'flex-start' }}>
                        <Icon size={20} style={{ color: gap.iconColor, flexShrink: 0, marginTop: '2px' }} />
                        <div className="col gap-8">
                          <span className="bold">{gap.title}</span>
                          <span className="sm" style={{ color: '#64748b', lineHeight: '1.5' }}>{gap.desc}</span>
                        </div>
                      </div>
                      <div className="col gap-8" style={{ alignItems: 'flex-end', flexShrink: 0 }}>
                        <span className={gap.pill}>{gap.pillLabel}</span>
                        <button className="btn btn-outline btn-sm">Explore Plans</button>
                      </div>
                    </div>
                    {idx < coverageGaps.length - 1 && <div className="div" />}
                  </div>
                )
              })}
            </div>
          </div>

        </div>
      )}
    </div>
  )
}
