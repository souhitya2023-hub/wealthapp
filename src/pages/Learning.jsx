import { useState } from "react";
import {
  BookOpen,
  Clock,
  Trophy,
  Users,
  ThumbsUp,
  MessageCircle,
  Flame,
  Award,
  FileText,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const COURSES = [
  {
    id: 1,
    title: "Personal Finance 101",
    description: "Master the fundamentals of budgeting, saving, and spending.",
    level: "Beginner",
    levelPill: "green",
    duration: "45 min",
    rating: 4.8,
    progress: 72,
    strip: "linear-gradient(90deg,#22c55e,#16a34a)",
  },
  {
    id: 2,
    title: "Stock Market Basics",
    description: "Understand how equity markets work before you invest.",
    level: "Beginner",
    levelPill: "green",
    duration: "2h",
    rating: 4.6,
    progress: 0,
    strip: "linear-gradient(90deg,#3b82f6,#2563eb)",
  },
  {
    id: 3,
    title: "Tax Planning Masterclass",
    description: "Legally reduce your tax outgo with proven Section 80 hacks.",
    level: "Intermediate",
    levelPill: "amber",
    duration: "3h",
    rating: 4.9,
    progress: 35,
    strip: "linear-gradient(90deg,#f59e0b,#d97706)",
  },
  {
    id: 4,
    title: "SIP & Mutual Funds",
    description: "Pick the right funds and automate your wealth building.",
    level: "Beginner",
    levelPill: "green",
    duration: "1.5h",
    rating: 4.7,
    progress: 0,
    strip: "linear-gradient(90deg,#a855f7,#7c3aed)",
  },
  {
    id: 5,
    title: "Real Estate Investing",
    description: "Evaluate properties, REITs, and rental yield like a pro.",
    level: "Advanced",
    levelPill: "red",
    duration: "4h",
    rating: 4.5,
    progress: 0,
    strip: "linear-gradient(90deg,#ef4444,#dc2626)",
  },
  {
    id: 6,
    title: "Retirement Planning",
    description: "Build a corpus that lets you retire on your own terms.",
    level: "Intermediate",
    levelPill: "amber",
    duration: "2.5h",
    rating: 4.8,
    progress: 0,
    strip: "linear-gradient(90deg,#14b8a6,#0d9488)",
  },
];

const ARTICLES = [
  {
    id: 1,
    title: "5 Tax-Saving Moves Before March 31",
    category: "Tax",
    categoryPill: "red",
    readMin: 8,
    author: "Priya Sharma",
    date: "Mar 10, 2025",
    excerpt:
      "With the financial year ending soon, these five proven strategies can shrink your tax liability and max out your Section 80C limit before the deadline.",
  },
  {
    id: 2,
    title: "How to Pick the Right SIP in 2025",
    category: "Investing",
    categoryPill: "accent",
    readMin: 6,
    author: "Rohit Gupta",
    date: "Feb 28, 2025",
    excerpt:
      "Fund houses keep launching new NFOs, but the right SIP for you depends on just three metrics. Learn how to cut through the noise and invest with conviction.",
  },
  {
    id: 3,
    title: "Zero-Based Budgeting Explained",
    category: "Budgeting",
    categoryPill: "cyan",
    readMin: 5,
    author: "Ananya Patel",
    date: "Feb 20, 2025",
    excerpt:
      "Every rupee gets a job — that's the core idea behind zero-based budgeting. This guide walks you through setting one up from scratch in under an hour.",
  },
  {
    id: 4,
    title: "Term vs Whole Life Insurance",
    category: "Insurance",
    categoryPill: "purple",
    readMin: 7,
    author: "Vikram Singh",
    date: "Feb 15, 2025",
    excerpt:
      "Both products promise protection, but only one gives you real value for money. We break down costs, benefits, and which suits your stage of life.",
  },
  {
    id: 5,
    title: "Understanding Capital Gains Tax",
    category: "Tax",
    categoryPill: "red",
    readMin: 10,
    author: "Meera Nair",
    date: "Feb 8, 2025",
    excerpt:
      "STCG, LTCG, indexation — capital gains rules changed again in Budget 2025. Here's a plain-language explainer with worked examples for equity and debt.",
  },
  {
    id: 6,
    title: "The 50/30/20 Budget Rule",
    category: "Budgeting",
    categoryPill: "cyan",
    readMin: 4,
    author: "Aditya Kumar",
    date: "Feb 1, 2025",
    excerpt:
      "Split income into needs, wants, and savings automatically. The 50/30/20 rule is the simplest budgeting framework that actually sticks long term.",
  },
];

const COMMUNITY_POSTS = [
  {
    id: 1,
    initials: "RK",
    name: "Raj K.",
    badge: "Expert",
    badgePill: "accent",
    ago: "2h ago",
    text: "Started investing at 22 with just ₹500/month in a small-cap SIP. Now at 32, that corpus is ₹8.2 lakhs. Start early, stay consistent! 💪",
    likes: 34,
    comments: 8,
  },
  {
    id: 2,
    initials: "PM",
    name: "Priya M.",
    badge: "Premium Member",
    badgePill: "purple",
    ago: "5h ago",
    text: "Does anyone use NPS for tax saving? Thinking of starting 80CCD contributions this year — would love to hear real experiences before I commit.",
    likes: 12,
    comments: 15,
  },
  {
    id: 3,
    initials: "AS",
    name: "Amit S.",
    badge: "Expert",
    badgePill: "accent",
    ago: "1d ago",
    text: "PSA: Vehicle insurance renewal trap — always compare on Policybazaar before renewing with the same insurer. Saved ₹4,200 this year by switching.",
    likes: 67,
    comments: 22,
  },
  {
    id: 4,
    initials: "SR",
    name: "Sunita R.",
    badge: "Premium Member",
    badgePill: "purple",
    ago: "2d ago",
    text: "Hit my emergency fund goal today! 6 months of expenses saved in a liquid fund. Feels amazing 🎉 — now moving on to step up my SIP amount.",
    likes: 89,
    comments: 31,
  },
];

const LEADERBOARD = [
  { rank: 1, initials: "PS", name: "Priya S.",   rate: "52%", amount: "₹55,200", streak: "14w" },
  { rank: 2, initials: "RG", name: "Rohit G.",   rate: "48%", amount: "₹48,900", streak: "11w" },
  { rank: 3, initials: "MN", name: "Meera N.",   rate: "45%", amount: "₹43,500", streak: "9w"  },
  { rank: 4, initials: "NK", name: "Nikhil K.",  rate: "42%", amount: "₹38,800", streak: "7w", isYou: true },
  { rank: 5, initials: "AP", name: "Ananya P.",  rate: "39%", amount: "₹34,200", streak: "6w"  },
  { rank: 6, initials: "VS", name: "Vikram S.",  rate: "36%", amount: "₹30,500", streak: "5w"  },
  { rank: 7, initials: "SJ", name: "Shreya J.",  rate: "34%", amount: "₹27,100", streak: "4w"  },
  { rank: 8, initials: "AK", name: "Aditya K.",  rate: "32%", amount: "₹23,800", streak: "3w"  },
  { rank: 9, initials: "PR", name: "Pooja R.",   rate: "30%", amount: "₹21,400", streak: "3w"  },
  { rank: 10, initials: "KM", name: "Karan M.",  rate: "28%", amount: "₹18,300", streak: "2w"  },
];

const RANK_EMOJI = { 1: "🥇", 2: "🥈", 3: "🥉" };

// ─── Shared helpers ───────────────────────────────────────────────────────────

function ProgressBar({ pct, color = "var(--accent)" }) {
  return (
    <div style={{ background: "#e5e7eb", borderRadius: 4, height: 6, overflow: "hidden" }}>
      <div
        style={{
          width: `${pct}%`,
          height: "100%",
          background: color,
          borderRadius: 4,
          transition: "width .4s",
        }}
      />
    </div>
  );
}

// ─── Courses Tab ─────────────────────────────────────────────────────────────

function CoursesTab() {
  return (
    <div className="col gap-16">
      {/* My Learning summary */}
      <div className="card">
        <div className="sh row-between">
          <div>
            <h2>My Learning</h2>
            <p className="sm" style={{ marginTop: 2, color: "var(--t2)" }}>
              Keep going — you're more than halfway there!
            </p>
          </div>
          <Award size={28} color="var(--accent)" strokeWidth={1.8} />
        </div>
        <div style={{ padding: "0 20px 18px" }}>
          <div className="row gap-16 mb-12">
            <div className="card" style={{ flex: 1, padding: "12px 16px", textAlign: "center" }}>
              <div className="bold" style={{ fontSize: 22, color: "var(--accent)" }}>2</div>
              <div className="xs" style={{ color: "var(--t2)", marginTop: 2 }}>In Progress</div>
            </div>
            <div className="card" style={{ flex: 1, padding: "12px 16px", textAlign: "center" }}>
              <div className="bold" style={{ fontSize: 22, color: "#16a34a" }}>3</div>
              <div className="xs" style={{ color: "var(--t2)", marginTop: 2 }}>Completed</div>
            </div>
            <div className="card" style={{ flex: 1, padding: "12px 16px", textAlign: "center" }}>
              <div className="bold" style={{ fontSize: 22, color: "#d97706" }}>1</div>
              <div className="xs" style={{ color: "var(--t2)", marginTop: 2 }}>Certificate</div>
            </div>
          </div>
          <div className="row-between mb-8">
            <span className="xs" style={{ color: "var(--t2)" }}>Overall completion</span>
            <span className="xs bold" style={{ color: "var(--accent)" }}>58%</span>
          </div>
          <ProgressBar pct={58} />
        </div>
      </div>

      {/* Course grid */}
      <div className="g3">
        {COURSES.map((c) => (
          <div
            key={c.id}
            className="card"
            style={{ overflow: "hidden", padding: 0 }}
          >
            {/* Colored strip */}
            <div style={{ height: 6, background: c.strip }} />

            {/* Body */}
            <div style={{ padding: "16px 18px 18px" }}>
              <div className="row-between mb-8">
                <span className={`pill ${c.levelPill}`}>{c.level}</span>
              </div>

              <div className="bold mb-8" style={{ fontSize: 15, lineHeight: 1.35 }}>
                {c.title}
              </div>

              <p className="sm mb-8" style={{ color: "var(--t2)", lineHeight: 1.5 }}>
                {c.description}
              </p>

              <div className="row gap-12 mb-12" style={{ color: "var(--t2)" }}>
                <span className="row gap-8 xs">
                  <Clock size={13} strokeWidth={2} />
                  {c.duration}
                </span>
                <span className="row gap-8 xs">
                  <BookOpen size={13} strokeWidth={2} />
                  ⭐ {c.rating}
                </span>
              </div>

              {/* Progress bar — always shown */}
              <div className="mb-8">
                <div className="row-between" style={{ marginBottom: 4 }}>
                  <span className="xs" style={{ color: "var(--t2)" }}>Progress</span>
                  <span className="xs bold" style={{ color: "var(--accent)" }}>{c.progress}%</span>
                </div>
                <ProgressBar pct={c.progress} />
              </div>

              <button
                className={`btn w100 ${c.progress > 0 ? "btn-accent" : "btn-outline"}`}
                style={{ marginTop: 4 }}
              >
                {c.progress > 0 ? "Continue" : "Start Learning"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Articles Tab ─────────────────────────────────────────────────────────────

const ARTICLE_FILTERS = ["All", "Tax", "Investing", "Budgeting", "Insurance"];

function ArticlesTab() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? ARTICLES : ARTICLES.filter((a) => a.category === active);

  return (
    <div className="col gap-16">
      {/* Filter chips */}
      <div className="chip-row">
        {ARTICLE_FILTERS.map((f) => (
          <button
            key={f}
            className={`chip${active === f ? " on" : ""}`}
            onClick={() => setActive(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Article cards */}
      <div className="g2">
        {filtered.map((a) => (
          <div key={a.id} className="card" style={{ padding: "20px 22px" }}>
            <div className="row-between mb-8">
              <span className={`pill ${a.categoryPill}`}>{a.category}</span>
              <span className="xs row gap-8" style={{ color: "var(--t2)" }}>
                <Clock size={12} strokeWidth={2} />
                {a.readMin} min read
              </span>
            </div>

            <div className="bold mb-8" style={{ fontSize: 15, lineHeight: 1.4 }}>
              {a.title}
            </div>

            <p className="sm mb-12" style={{ color: "var(--t2)", lineHeight: 1.6 }}>
              {a.excerpt}
            </p>

            <div className="row-between">
              <span className="xs" style={{ color: "var(--t2)" }}>
                {a.author} · {a.date}
              </span>
              <button className="btn btn-ghost btn-sm">Read Article →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Community Tab ────────────────────────────────────────────────────────────

const TRENDING = ["Tax Tips", "SIP", "Emergency Fund", "Budgeting"];

function CommunityTab() {
  const [draft, setDraft] = useState("");

  return (
    <div className="col gap-16">
      {/* Post composer */}
      <div className="card" style={{ padding: "18px 20px" }}>
        <div className="row gap-12 mb-12">
          <div className="ava" style={{ background: "var(--accent)", flexShrink: 0 }}>NK</div>
          <input
            className="input w100"
            placeholder="Share a financial tip..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <button
            className="btn btn-accent btn-sm"
            onClick={() => setDraft("")}
          >
            Post
          </button>
        </div>
      </div>

      {/* Feed */}
      {COMMUNITY_POSTS.map((p, i) => (
        <div key={p.id} className="card" style={{ padding: "18px 20px" }}>
          <div className="row gap-12 mb-12">
            <div
              className="ava"
              style={{ background: "var(--accent)", flexShrink: 0 }}
            >
              {p.initials}
            </div>
            <div style={{ flex: 1 }}>
              <div className="row gap-8">
                <span className="bold" style={{ fontSize: 14 }}>{p.name}</span>
                <span className={`pill ${p.badgePill}`}>{p.badge}</span>
              </div>
              <span className="xs" style={{ color: "var(--t2)" }}>{p.ago}</span>
            </div>
          </div>

          <p className="sm mb-12" style={{ lineHeight: 1.65 }}>{p.text}</p>

          {/* Divider */}
          <div style={{ height: 1, background: "#e5e7eb", marginBottom: 12 }} />

          <div className="row gap-16">
            <button className="btn btn-ghost btn-xs row gap-8">
              <ThumbsUp size={13} strokeWidth={2} />
              {p.likes}
            </button>
            <button className="btn btn-ghost btn-xs row gap-8">
              <MessageCircle size={13} strokeWidth={2} />
              {p.comments}
            </button>
          </div>
        </div>
      ))}

      {/* Trending topics */}
      <div className="card" style={{ padding: "16px 20px" }}>
        <div className="bold mb-8" style={{ fontSize: 13, color: "var(--t2)" }}>
          TRENDING TOPICS
        </div>
        <div className="chip-row">
          {TRENDING.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Leaderboard Tab ──────────────────────────────────────────────────────────

function LeaderboardTab() {
  return (
    <div className="col gap-16">
      {/* Header */}
      <div className="sh row-between">
        <div>
          <h2 className="row gap-8">
            <Trophy size={20} strokeWidth={2} color="var(--accent)" />
            Monthly Savings Champions
          </h2>
          <p className="sm" style={{ color: "var(--t2)", marginTop: 2 }}>
            Top performers ranked by savings rate — June 2025
          </p>
        </div>
        <span className="pill accent">June 2025</span>
      </div>

      {/* Table */}
      <div className="card" style={{ padding: 0, overflow: "hidden" }}>
        <table className="tbl w100">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Member</th>
              <th>Savings Rate</th>
              <th>Amount Saved</th>
              <th>Streak</th>
            </tr>
          </thead>
          <tbody>
            {LEADERBOARD.map((row) => (
              <tr
                key={row.rank}
                style={
                  row.isYou
                    ? {
                        background: "var(--accent-bg, #ede9fe)",
                        fontWeight: 600,
                      }
                    : {}
                }
              >
                <td>
                  <span className="bold" style={{ fontSize: 15 }}>
                    {RANK_EMOJI[row.rank] ?? row.rank}
                  </span>
                </td>
                <td>
                  <div className="row gap-8">
                    <div
                      className="ava"
                      style={{
                        width: 30,
                        height: 30,
                        fontSize: 11,
                        background: "var(--accent)",
                        flexShrink: 0,
                      }}
                    >
                      {row.initials}
                    </div>
                    <span>{row.name}</span>
                    {row.isYou && <span className="pill accent">YOU</span>}
                  </div>
                </td>
                <td>
                  <span className="pill green">{row.rate}</span>
                </td>
                <td className="bold" style={{ color: "#16a34a" }}>
                  {row.amount}
                </td>
                <td>
                  <span className="row gap-8 xs" style={{ color: "var(--t2)" }}>
                    <Flame size={13} color="#ef4444" strokeWidth={2} />
                    {row.streak}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Your Stats summary card */}
      <div className="card">
        <div className="sh row-between">
          <h2>Your Stats</h2>
          <Award size={20} color="var(--accent)" strokeWidth={1.8} />
        </div>
        <div className="row gap-12" style={{ padding: "0 20px 18px" }}>
          <div
            className="card"
            style={{ flex: 1, padding: "14px 16px", textAlign: "center" }}
          >
            <div className="bold" style={{ fontSize: 22, color: "var(--accent)" }}>
              #4
            </div>
            <div className="xs" style={{ color: "var(--t2)", marginTop: 3 }}>
              Current Rank
            </div>
          </div>
          <div
            className="card"
            style={{ flex: 1, padding: "14px 16px", textAlign: "center" }}
          >
            <div className="bold row gap-8" style={{ fontSize: 22, color: "#ef4444", justifyContent: "center" }}>
              <Flame size={18} strokeWidth={2} />7
            </div>
            <div className="xs" style={{ color: "var(--t2)", marginTop: 3 }}>
              Week Streak
            </div>
          </div>
          <div
            className="card"
            style={{ flex: 1, padding: "14px 16px", textAlign: "center" }}
          >
            <div className="bold" style={{ fontSize: 22, color: "#16a34a" }}>
              ₹54,200
            </div>
            <div className="xs" style={{ color: "var(--t2)", marginTop: 3 }}>
              Best Month
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const TABS = [
  { id: "Courses",      label: "Courses",     Icon: BookOpen      },
  { id: "Articles",     label: "Articles",    Icon: FileText      },
  { id: "Community",    label: "Community",   Icon: Users         },
  { id: "Leaderboard",  label: "Leaderboard", Icon: Trophy        },
];

export default function Learning({ setActivePage }) {
  const [activeTab, setActiveTab] = useState("Courses");

  return (
    <div className="ph" style={{ paddingTop: 32, paddingBottom: 48 }}>
      {/* Page header */}
      <div className="mb-20">
        <h1 className="t2 bold">Learning &amp; Community</h1>
        <p className="sm" style={{ color: "var(--t2)", marginTop: 4 }}>
          Grow your financial knowledge and connect with fellow learners
        </p>
      </div>

      {/* Tabs */}
      <div className="tabs mb-20">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            className={`tab${activeTab === id ? " on" : ""}`}
            onClick={() => setActiveTab(id)}
          >
            <Icon size={15} strokeWidth={2} style={{ marginRight: 6 }} />
            {label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "Courses"     && <CoursesTab />}
      {activeTab === "Articles"    && <ArticlesTab />}
      {activeTab === "Community"   && <CommunityTab />}
      {activeTab === "Leaderboard" && <LeaderboardTab />}
    </div>
  );
}
