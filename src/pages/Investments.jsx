import { TrendingUp, ArrowUpRight, BarChart2, Activity } from 'lucide-react'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const allocationData = [
  { name: 'Stocks', value: 42 },
  { name: 'MF',     value: 38 },
  { name: 'FD',     value: 12 },
  { name: 'Gold',   value: 5  },
  { name: 'Cash',   value: 3  },
]

const COLORS = ['#6366f1', '#8b5cf6', '#f59e0b', '#f97316', '#94a3b8']

const holdings = [
  { name: 'Reliance',           type: 'Stock', units: 50,  buyPrice: '₹2,400', cmp: '₹2,680', value: '₹1,34,000', pl: '+₹14,000', plPct: '+11.7%', positive: true  },
  { name: 'TCS',                type: 'Stock', units: 30,  buyPrice: '₹3,200', cmp: '₹3,580', value: '₹1,07,400', pl: '+₹11,400', plPct: '+11.9%', positive: true  },
  { name: 'Infosys',            type: 'Stock', units: 40,  buyPrice: '₹1,450', cmp: '₹1,520', value: '₹60,800',   pl: '+₹2,800',  plPct: '+4.8%',  positive: true  },
  { name: 'HDFC Bank',          type: 'Stock', units: 80,  buyPrice: '₹1,680', cmp: '₹1,590', value: '₹1,27,200', pl: '-₹7,200',  plPct: '-4.3%',  positive: false },
  { name: 'Axis Bluechip',      type: 'MF',    units: 500, buyPrice: '₹58',    cmp: '₹72',    value: '₹36,000',   pl: '+₹7,000',  plPct: '+24.1%', positive: true  },
  { name: 'SBI Small Cap',      type: 'MF',    units: 300, buyPrice: '₹98',    cmp: '₹145',   value: '₹43,500',   pl: '+₹14,100', plPct: '+48.1%', positive: true  },
  { name: 'Kotak Emerging',     type: 'MF',    units: 400, buyPrice: '₹72',    cmp: '₹88',    value: '₹35,200',   pl: '+₹6,400',  plPct: '+22.2%', positive: true  },
  { name: 'Parag Parikh Flexi', type: 'MF',    units: 600, buyPrice: '₹55',    cmp: '₹68',    value: '₹40,800',   pl: '+₹7,800',  plPct: '+23.6%', positive: true  },
]

const sips = [
  { fund: 'Axis Bluechip Fund',     amount: '₹5,000/mo', next: '5 Jul 2025' },
  { fund: 'SBI Small Cap Fund',     amount: '₹3,000/mo', next: '5 Jul 2025' },
  { fund: 'Parag Parikh Flexi Cap', amount: '₹2,000/mo', next: '5 Jul 2025' },
]

export default function Investments({ setActivePage }) {
  return (
    <div>
      {/* KPI Row */}
      <div className="kpi-row">
        <div className="kpi">
          <div className="kpi-icon accent">
            <TrendingUp size={18} />
          </div>
          <div>
            <div className="kpi-label">Portfolio Value</div>
            <div className="kpi-value">₹18,20,000</div>
          </div>
        </div>

        <div className="kpi">
          <div className="kpi-icon green">
            <ArrowUpRight size={18} />
          </div>
          <div>
            <div className="kpi-label">Today's P&amp;L</div>
            <div className="kpi-value">+₹14,200</div>
            <div className="kpi-meta">+0.79% today</div>
          </div>
        </div>

        <div className="kpi">
          <div className="kpi-icon purple">
            <BarChart2 size={18} />
          </div>
          <div>
            <div className="kpi-label">Overall Return</div>
            <div className="kpi-value">+₹3,20,000</div>
            <div className="kpi-meta">+21.3% total</div>
          </div>
        </div>

        <div className="kpi">
          <div className="kpi-icon cyan">
            <Activity size={18} />
          </div>
          <div>
            <div className="kpi-label">XIRR</div>
            <div className="kpi-value">18.4%/yr</div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="row gap-8 mb-16">
        <button className="btn btn-accent">Buy / Add</button>
        <button className="btn btn-outline">Manage SIPs</button>
      </div>

      {/* Main 7-3 Grid */}
      <div className="g-7-3 mb-20">

        {/* LEFT — Holdings Table */}
        <div className="card">
          <div className="row-between mb-12">
            <span className="bold">Holdings</span>
            <span className="pill accent">{holdings.length} positions</span>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table className="tbl w100">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Units</th>
                  <th>Buy Price</th>
                  <th>CMP</th>
                  <th>Value</th>
                  <th>P&amp;L</th>
                  <th>P&amp;L%</th>
                </tr>
              </thead>
              <tbody>
                {holdings.map((h) => (
                  <tr key={h.name}>
                    <td className="bold">{h.name}</td>
                    <td>
                      <span className={h.type === 'Stock' ? 'pill accent' : 'pill purple'}>
                        {h.type}
                      </span>
                    </td>
                    <td className="mono">{h.units}</td>
                    <td className="mono">{h.buyPrice}</td>
                    <td className="mono">{h.cmp}</td>
                    <td className="mono">{h.value}</td>
                    <td
                      className="mono bold"
                      style={{ color: h.positive ? '#16a34a' : '#dc2626' }}
                    >
                      {h.pl}
                    </td>
                    <td
                      className="mono"
                      style={{ color: h.positive ? '#16a34a' : '#dc2626' }}
                    >
                      {h.plPct}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT — Allocation + Performance */}
        <div className="col gap-16">

          {/* Allocation Pie */}
          <div className="card">
            <div className="bold mb-12">Allocation</div>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={allocationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {allocationData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Performance vs Benchmark */}
          <div className="card">
            <div className="bold mb-12">Performance vs Benchmark</div>
            <div className="col gap-12">

              <div>
                <div className="row-between mb-8">
                  <span className="sm">Portfolio</span>
                  <span className="sm bold" style={{ color: '#16a34a' }}>+21.3%</span>
                </div>
                <div
                  style={{
                    width: '100%',
                    height: '6px',
                    borderRadius: '3px',
                    backgroundColor: '#6366f1',
                  }}
                />
              </div>

              <div>
                <div className="row-between mb-8">
                  <span className="sm">Nifty 50</span>
                  <span className="sm bold">+18.2%</span>
                </div>
                <div
                  style={{
                    width: '100%',
                    height: '6px',
                    borderRadius: '3px',
                    backgroundColor: '#f0f0f0',
                  }}
                >
                  <div
                    style={{
                      width: '86%',
                      height: '6px',
                      borderRadius: '3px',
                      backgroundColor: '#f59e0b',
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="row-between mb-8">
                  <span className="sm">FD</span>
                  <span className="sm bold">7.0%</span>
                </div>
                <div
                  style={{
                    width: '100%',
                    height: '6px',
                    borderRadius: '3px',
                    backgroundColor: '#f0f0f0',
                  }}
                >
                  <div
                    style={{
                      width: '33%',
                      height: '6px',
                      borderRadius: '3px',
                      backgroundColor: '#94a3b8',
                    }}
                  />
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Active SIPs */}
      <div className="t2 bold mb-12">Active SIPs</div>
      <div className="g3">
        {sips.map((sip) => (
          <div className="card" key={sip.fund}>
            <div className="col gap-8">
              <div className="bold">{sip.fund}</div>
              <div className="t2">{sip.amount}</div>
              <div className="sm" style={{ color: '#64748b' }}>Next: {sip.next}</div>
              <div className="row-between" style={{ marginTop: '8px' }}>
                <span className="pill green">Active</span>
                <button className="btn btn-ghost btn-sm">Pause</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
