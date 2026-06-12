import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Target,
  PiggyBank,
  Flag,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/* ─── Static Data ─────────────────────────────────────────── */

const savingsGrowthData = [
  { month: "Jan", value: 250000 },
  { month: "Feb", value: 290000 },
  { month: "Mar", value: 340000 },
  { month: "Apr", value: 375000 },
  { month: "May", value: 415000 },
  { month: "Jun", value: 455000 },
  { month: "Jul", value: 495000 },
  { month: "Aug", value: 540000 },
  { month: "Sep", value: 585000 },
  { month: "Oct", value: 625000 },
  { month: "Nov", value: 685000 },
  { month: "Dec", value: 745000 },
];

const goals = [
  {
    emoji: "🛡️",
    name: "Emergency Fund",
    emojiBg: "#D1FAE5",
    target: "₹5,00,000",
    saved: "₹3,45,000",
    percent: 69,
    color: "green",
    pillLabel: "On Track",
    pillClass: "pill green",
    sip: "₹8,000",
    deadline: "Dec 2025",
  },
  {
    emoji: "✈️",
    name: "Europe Trip",
    emojiBg: "#EEF0FF",
    target: "₹2,00,000",
    saved: "₹85,000",
    percent: 42.5,
    color: "accent",
    pillLabel: "In Progress",
    pillClass: "pill accent",
    sip: "₹5,000",
    deadline: "Jun 2026",
  },
  {
    emoji: "🚗",
    name: "New Car",
    emojiBg: "#FEF3C7",
    target: "₹8,00,000",
    saved: "₹1,20,000",
    percent: 15,
    color: "amber",
    pillLabel: "Behind",
    pillClass: "pill amber",
    sip: "₹10,000",
    deadline: "Mar 2027",
  },
  {
    emoji: "🏠",
    name: "Home Down Payment",
    emojiBg: "#EDE9FE",
    target: "₹15,00,000",
    saved: "₹1,95,000",
    percent: 13,
    color: "purple",
    pillLabel: "Just Started",
    pillClass: "pill purple",
    sip: "₹15,000",
    deadline: "Jan 2029",
  },
];

const completedGoals = [
  {
    name: "House Renovation",
    amount: "₹2,50,000",
    date: "Completed Mar 2024",
  },
  {
    name: "Emergency Corpus",
    amount: "₹1,00,000",
    date: "Completed Aug 2023",
  },
];

/* ─── Custom Tooltip ──────────────────────────────────────── */

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const val = payload[0].value;
    const formatted =
      val >= 100000
        ? `₹${(val / 100000).toFixed(2)}L`
        : `₹${(val / 1000).toFixed(0)}k`;
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip-label">{label}</p>
        <p className="chart-tooltip-value">{formatted}</p>
      </div>
    );
  }
  return null;
};

/* ─── Component ───────────────────────────────────────────── */

export default function GoalSavings({ setActivePage }) {
  const [completedOpen, setCompletedOpen] = useState(false);

  return (
    <div className="page-content">

      {/* ── Page Header ── */}
      <div className="page-header row-between">
        <h1 className="ph">Goal Savings</h1>
        <button className="btn-accent">New Goal +</button>
      </div>

      {/* ── KPI Row ── */}
      <div className="kpi-row">
        <div className="card kpi-card">
          <div className="kpi-icon accent">
            <Target size={20} />
          </div>
          <div className="kpi-body">
            <p className="kpi-value">4</p>
            <p className="kpi-label">Active Goals</p>
          </div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-icon green">
            <PiggyBank size={20} />
          </div>
          <div className="kpi-body">
            <p className="kpi-value">₹7,45,000</p>
            <p className="kpi-label">Total Saved</p>
          </div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-icon amber">
            <Flag size={20} />
          </div>
          <div className="kpi-body">
            <p className="kpi-value">₹55,000 away</p>
            <p className="kpi-label">Next Milestone</p>
            <p className="kpi-sub">Emergency Fund</p>
          </div>
        </div>
      </div>

      {/* ── Goals Grid ── */}
      <div className="g2">
        {goals.map((goal) => (
          <div className="card goal-card" key={goal.name}>

            {/* Top row: emoji, name, pill */}
            <div className="row-between goal-card-header">
              <div className="goal-title-row">
                <span
                  className="emoji-circle"
                  style={{ background: goal.emojiBg }}
                >
                  {goal.emoji}
                </span>
                <span className="goal-name bold">{goal.name}</span>
              </div>
              <span className={goal.pillClass}>{goal.pillLabel}</span>
            </div>

            {/* Target / Saved */}
            <p className="goal-amounts sm grey">
              Target: {goal.target}&nbsp;&nbsp;|&nbsp;&nbsp;Saved: {goal.saved}
            </p>

            {/* Progress Bar */}
            <div className="prog-wrap">
              <div className="prog-track">
                <div
                  className={`prog-fill ${goal.color}`}
                  style={{ width: `${goal.percent}%` }}
                />
              </div>
              <div className="prog-meta">{goal.percent}%</div>
            </div>

            {/* Meta */}
            <p className="goal-meta xs grey">
              Monthly SIP {goal.sip}&nbsp;&nbsp;·&nbsp;&nbsp;Deadline: {goal.deadline}
            </p>

            {/* Action buttons */}
            <div className="row-between goal-actions">
              <button className="btn-add-funds">
                <span className="btn-add-funds-face">＋ Add Funds</span>
              </button>
              <button className="btn-outline btn-sm">Details</button>
            </div>

          </div>
        ))}
      </div>

      {/* ── Completed Goals Collapsible ── */}
      <div className="card completed-section">
        <button
          className="completed-toggle row-between"
          onClick={() => setCompletedOpen((v) => !v)}
        >
          <span className="sh">Completed Goals</span>
          {completedOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>

        {completedOpen && (
          <div className="completed-list">
            {completedGoals.map((cg) => (
              <div className="completed-item" key={cg.name}>
                <CheckCircle2 size={18} color="#10B981" />
                <div className="completed-info">
                  <span className="completed-name bold">{cg.name}</span>
                  <span className="completed-amount">{cg.amount}</span>
                </div>
                <span className="completed-date xs grey">{cg.date}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Savings Growth Chart ── */}
      <div className="card chart-card">
        <h2 className="sh chart-title">Savings Growth</h2>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart
            data={savingsGrowthData}
            margin={{ top: 10, right: 20, left: 10, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F5" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: "#9CA3AF" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={(v) =>
                v >= 100000
                  ? `₹${(v / 100000).toFixed(1)}L`
                  : `₹${v / 1000}k`
              }
              tick={{ fontSize: 11, fill: "#9CA3AF" }}
              axisLine={false}
              tickLine={false}
              width={55}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#5B6EF5"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: "#5B6EF5" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
