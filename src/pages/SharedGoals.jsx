import { useState } from "react";
import { Users, Target, Wallet, Mail } from "lucide-react";

/* ─── Avatar color map ────────────────────────────────────── */

const MEMBER_COLORS = {
  Nikhil: "#5B6EF5",
  Priya: "#10B981",
  Rahul: "#F59E0B",
  Meena: "#8B5CF6",
};

function getInitials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

/* ─── Reusable Avatar circle ──────────────────────────────── */

function AvatarCircle({ name, size = 32 }) {
  const bg = MEMBER_COLORS[name] || "#9CA3AF";
  return (
    <div
      className="member-avatar"
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.35,
        fontWeight: 700,
        color: "#fff",
        flexShrink: 0,
      }}
      title={name}
    >
      {getInitials(name)}
    </div>
  );
}

/* ─── Static data ─────────────────────────────────────────── */

const sharedGoals = [
  {
    emoji: "🌍",
    name: "Family Europe Vacation",
    color: "accent",
    members: 4,
    target: "₹3,00,000",
    saved: "₹1,30,000",
    savedRaw: 130000,
    targetRaw: 300000,
    percent: 43,
    lastActivity: "2 days ago",
    contributors: [
      { name: "Nikhil", amount: 45000, display: "₹45,000" },
      { name: "Priya",  amount: 40000, display: "₹40,000" },
      { name: "Rahul",  amount: 25000, display: "₹25,000" },
      { name: "Meena",  amount: 20000, display: "₹20,000" },
    ],
  },
  {
    emoji: "🎁",
    name: "Parents' Anniversary Gift",
    color: "green",
    members: 3,
    target: "₹50,000",
    saved: "₹38,000",
    savedRaw: 38000,
    targetRaw: 50000,
    percent: 76,
    lastActivity: "5 days ago",
    contributors: [
      { name: "Nikhil", amount: 15000, display: "₹15,000" },
      { name: "Rahul",  amount: 13000, display: "₹13,000" },
      { name: "Meena",  amount: 10000, display: "₹10,000" },
    ],
  },
  {
    emoji: "🏠",
    name: "Nikhil & Priya Home Fund",
    color: "purple",
    members: 2,
    target: "₹10,00,000",
    saved: "₹2,69,000",
    savedRaw: 269000,
    targetRaw: 1000000,
    percent: 26.9,
    lastActivity: "1 day ago",
    contributors: [
      { name: "Nikhil", amount: 120000, display: "₹1,20,000" },
      { name: "Priya",  amount: 149000, display: "₹1,49,000" },
    ],
  },
];

const recentActivity = [
  {
    dot: "#5B6EF5",
    actor: "Priya",
    action: "added ₹10,000 to",
    goal: "Family Europe Vacation",
    time: "2 days ago",
  },
  {
    dot: "#F59E0B",
    actor: "Rahul",
    action: "added ₹13,000 to",
    goal: "Parents' Anniversary Gift",
    time: "5 days ago",
  },
  {
    dot: "#5B6EF5",
    actor: "Nikhil",
    action: "added ₹20,000 to",
    goal: "Nikhil & Priya Home Fund",
    time: "1 week ago",
  },
  {
    dot: "#8B5CF6",
    actor: "Meena",
    action: "added ₹5,000 to",
    goal: "Family Europe Vacation",
    time: "1 week ago",
  },
  {
    dot: "#10B981",
    actor: "Priya",
    action: "added ₹1,49,000 to",
    goal: "Nikhil & Priya Home Fund",
    time: "2 weeks ago",
  },
];

/* ─── SharedGoalCard ──────────────────────────────────────── */

function SharedGoalCard({ goal }) {
  const maxContrib = Math.max(...goal.contributors.map((c) => c.amount));

  return (
    <div className="card shared-goal-card">

      {/* Header: emoji + name + members chip */}
      <div className="row-between sg-card-header">
        <div className="sg-title-row">
          <span className="sg-emoji">{goal.emoji}</span>
          <span className="t2 bold sg-name">{goal.name}</span>
        </div>
        <span className={`pill ${goal.color} members-chip`}>
          {goal.members} members
        </span>
      </div>

      {/* Progress bar */}
      <div className="prog-wrap">
        <div className="prog-track">
          <div
            className={`prog-fill ${goal.color}`}
            style={{ width: `${goal.percent}%` }}
          />
        </div>
        <div className="prog-meta">{goal.percent}%</div>
      </div>

      {/* Savings row */}
      <p className="sm sg-savings-row">
        {goal.saved} saved of {goal.target} target
      </p>

      {/* Members contributions */}
      <div className="sg-members-section">
        {goal.contributors.map((c) => {
          const relPct = Math.round((c.amount / maxContrib) * 100);
          return (
            <div className="sg-member-row" key={c.name}>
              <AvatarCircle name={c.name} size={32} />
              <span className="sg-member-name sm">{c.name}</span>
              <span className="sg-member-amount bold sm">{c.display}</span>
              <div className="sg-mini-track">
                <div
                  className={`sg-mini-fill ${goal.color}`}
                  style={{ width: `${relPct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom row */}
      <div className="row-between sg-card-footer">
        <button className="btn-accent btn-sm">Add My Contribution</button>
        <span className="xs grey">Last activity: {goal.lastActivity}</span>
      </div>

    </div>
  );
}

/* ─── Main Component ──────────────────────────────────────── */

export default function SharedGoals({ setActivePage }) {
  const [inviteEmail, setInviteEmail] = useState("");

  return (
    <div className="page-content">

      {/* ── Page Header ── */}
      <div className="page-header row-between">
        <h1 className="ph">Shared Goals</h1>
        <button className="btn-accent">Create Shared Goal +</button>
      </div>

      {/* ── KPI Row ── */}
      <div className="kpi-row">
        <div className="card kpi-card">
          <div className="kpi-icon accent">
            <Target size={20} />
          </div>
          <div className="kpi-body">
            <p className="kpi-value">3</p>
            <p className="kpi-label">Active Shared Goals</p>
          </div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-icon purple">
            <Users size={20} />
          </div>
          <div className="kpi-body">
            <p className="kpi-value">7</p>
            <p className="kpi-label">Total Contributors</p>
          </div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-icon green">
            <Wallet size={20} />
          </div>
          <div className="kpi-body">
            <p className="kpi-value">₹4,17,000</p>
            <p className="kpi-label">Combined Pool</p>
          </div>
        </div>
      </div>

      {/* ── Shared Goal Cards (g2 grid) ── */}
      <div className="g2">
        {sharedGoals.map((goal) => (
          <SharedGoalCard key={goal.name} goal={goal} />
        ))}
      </div>

      {/* ── Recent Activity Feed ── */}
      <div className="card activity-feed">
        <h2 className="sh activity-title">Recent Activity</h2>
        <div className="activity-list">
          {recentActivity.map((item, idx) => (
            <div className="activity-item row-between" key={idx}>
              <div className="activity-left">
                <span
                  className="activity-dot"
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: item.dot,
                    flexShrink: 0,
                    display: "inline-block",
                  }}
                />
                <div className="activity-text-block">
                  <span className="activity-actor bold">{item.actor}</span>
                  <span className="activity-desc xs grey">
                    &nbsp;{item.action}&nbsp;
                    <span className="activity-goal-name">{item.goal}</span>
                  </span>
                </div>
              </div>
              <span className="activity-time xs grey">{item.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Invite Section ── */}
      <div className="card invite-card">
        <h2 className="sh invite-title">Invite to a Goal</h2>
        <p className="xs grey invite-sub">
          Add friends or family to collaborate on any shared goal
        </p>
        <div className="invite-row">
          <input
            type="email"
            className="input"
            placeholder="friend@email.com"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            style={{ flex: 1 }}
          />
          <button
            className="btn-accent"
            onClick={() => setInviteEmail("")}
          >
            Send Invite
          </button>
        </div>
      </div>

    </div>
  );
}
