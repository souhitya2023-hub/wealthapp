import { useState, useEffect, useRef } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  PieChart, Pie, Cell, Legend, ResponsiveContainer,
} from 'recharts';
import {
  ShoppingCart, Home, Car, Utensils, Tv, Heart, MoreHorizontal,
  TrendingUp, TrendingDown, Bot, Sparkles, CheckCircle2, XCircle,
  ChevronDown, ChevronRight, Zap, RefreshCcw, BookOpen, Trash2,
  Plus, AlertTriangle, Clock, Shield, RotateCcw,
} from 'lucide-react';

// ── Analytics data ────────────────────────────────────────────────────────────
const PERIODS = ['This Month', 'Last Month', 'Last 3M', 'Last 6M', 'This Year'];

const DAILY_DATA = [
  { day: '1', amt: 1200 }, { day: '2', amt: 980 },  { day: '3', amt: 2100 },
  { day: '4', amt: 750  }, { day: '5', amt: 4200 }, { day: '6', amt: 1850 },
  { day: '7', amt: 3100 }, { day: '8', amt: 620  }, { day: '9', amt: 1400 },
  { day: '10',amt: 2300 }, { day: '11',amt: 900  }, { day: '12',amt: 1750 },
  { day: '13',amt: 3400 }, { day: '14',amt: 500  }, { day: '15',amt: 1100 },
  { day: '16',amt: 2800 }, { day: '17',amt: 670  }, { day: '18',amt: 1950 },
  { day: '19',amt: 1300 }, { day: '20',amt: 3600 }, { day: '21',amt: 840  },
  { day: '22',amt: 1600 }, { day: '23',amt: 2450 }, { day: '24',amt: 560  },
  { day: '25',amt: 1800 }, { day: '26',amt: 3200 }, { day: '27',amt: 720  },
  { day: '28',amt: 1500 }, { day: '29',amt: 2700 }, { day: '30',amt: 990  },
];
const PIE_COLORS = ['#f59e0b','#7c3aed','#ec4899','#06b6d4','#10b981','#ef4444','#8b5cf6'];
const PIE_DATA = [
  { name: 'Food', value: 28 }, { name: 'Housing', value: 22 },
  { name: 'Shopping', value: 18 }, { name: 'Transport', value: 12 },
  { name: 'Entertainment', value: 8 }, { name: 'Health', value: 6 }, { name: 'Others', value: 6 },
];
const CATEGORY_ROWS = [
  { icon: <Utensils size={15}/>,        name: 'Food',          spent: 11984, pct: 28, vsNum:  3.2, vsLast: '+3.2%', txns: 47 },
  { icon: <Home size={15}/>,            name: 'Housing',       spent:  9416, pct: 22, vsNum:  0.0, vsLast: '0.0%',  txns:  2 },
  { icon: <ShoppingCart size={15}/>,    name: 'Shopping',      spent:  7704, pct: 18, vsNum:-12.1, vsLast:'-12.1%', txns: 23 },
  { icon: <Car size={15}/>,             name: 'Transport',     spent:  5136, pct: 12, vsNum: -8.4, vsLast:'-8.4%',  txns: 31 },
  { icon: <Tv size={15}/>,              name: 'Entertainment', spent:  3424, pct:  8, vsNum: 15.6, vsLast:'+15.6%', txns: 12 },
  { icon: <Heart size={15}/>,           name: 'Health',        spent:  2568, pct:  6, vsNum: -2.1, vsLast:'-2.1%',  txns:  8 },
  { icon: <MoreHorizontal size={15}/>,  name: 'Others',        spent:  2568, pct:  6, vsNum:  1.4, vsLast:'+1.4%',  txns: 19 },
];
const MERCHANTS = [
  { emoji:'🛒', name:'BigBasket',       category:'Groceries',     visits: 8, amount: 3200 },
  { emoji:'🍕', name:'Zomato',          category:'Food Delivery', visits:12, amount: 2800 },
  { emoji:'🏥', name:'Apollo Pharmacy', category:'Health',        visits: 4, amount: 2400 },
  { emoji:'🚇', name:'Metro Card',      category:'Transport',     visits:22, amount: 1800 },
  { emoji:'🎬', name:'BookMyShow',      category:'Entertainment', visits: 3, amount: 1600 },
  { emoji:'☕', name:'Starbucks',        category:'Café',          visits: 6, amount: 1400 },
  { emoji:'🛍️', name:'Amazon',          category:'Shopping',      visits: 5, amount: 3900 },
  { emoji:'⚡', name:'BESCOM',           category:'Utilities',     visits: 1, amount: 2100 },
];
const vsColor = (n) => n > 0 ? '#ef4444' : n < 0 ? '#10b981' : '#6b7280';

// ── AI Agent data ─────────────────────────────────────────────────────────────
const ALL_CATEGORIES = ['Food & Dining','Groceries','Transport','Shopping','Health','Utilities','Entertainment','Finance','Travel','Education','Others'];

const INITIAL_QUEUE = [
  { id: 1, merchant: 'Swiggy #9482',         amount: 580,  date: 'Today, 1:14 PM',       suggested: 'Food & Dining',  confidence: 97, reason: 'Swiggy is a food delivery platform. Past 12 Swiggy transactions all tagged Food & Dining.',        status: 'pending',  emoji: '🍕' },
  { id: 2, merchant: 'NEFT - Raj Kumar',      amount: 5000, date: 'Today, 11:00 AM',      suggested: 'Finance',        confidence: 61, reason: 'P2P bank transfer. Could be rent, loan repayment, or personal. Flagged for review.',                status: 'pending',  emoji: '🏦' },
  { id: 3, merchant: 'Uber #TL2948',          amount: 340,  date: 'Yesterday, 9:30 PM',   suggested: 'Transport',      confidence: 99, reason: 'Uber is a ride-hailing service. Category is deterministic.',                                           status: 'pending',  emoji: '🚗' },
  { id: 4, merchant: 'Amazon #112-8821',      amount: 1299, date: 'Yesterday, 3:05 PM',   suggested: 'Shopping',       confidence: 88, reason: 'Amazon order. Could be electronics, books or groceries. Defaulting to Shopping based on order value.', status: 'pending',  emoji: '📦' },
  { id: 5, merchant: 'HDFC CC Autopay',       amount: 8420, date: '2 days ago, 10:00 AM', suggested: 'Finance',        confidence: 95, reason: 'Credit card autopay transaction. Recurring on 5th of every month. Tagged Finance.',                  status: 'pending',  emoji: '💳' },
  { id: 6, merchant: 'Cult.fit #GYM',         amount: 1800, date: '2 days ago, 8:00 AM',  suggested: 'Health',         confidence: 92, reason: 'Cult.fit is a fitness platform. Likely monthly gym membership subscription.',                         status: 'pending',  emoji: '💪' },
  { id: 7, merchant: 'PVR Cinemas',           amount: 940,  date: '3 days ago, 7:45 PM',  suggested: 'Entertainment',  confidence: 99, reason: 'PVR is a cinema chain. Deterministic Entertainment categorisation.',                                   status: 'pending',  emoji: '🎬' },
];

const INITIAL_DONE = [
  { id: 101, merchant: 'BigBasket',          amount: 2840, date: 'Jun 8',  category: 'Groceries',     emoji: '🛒', rule: 'Rule: BigBasket → Groceries' },
  { id: 102, merchant: 'Zomato #7761',       amount: 650,  date: 'Jun 7',  category: 'Food & Dining', emoji: '🍕', rule: 'Rule: Zomato → Food & Dining' },
  { id: 103, merchant: 'Metro Card Recharge',amount: 500,  date: 'Jun 7',  category: 'Transport',     emoji: '🚇', rule: 'Rule: Metro Card → Transport' },
  { id: 104, merchant: 'BESCOM Bill',        amount: 2100, date: 'Jun 6',  category: 'Utilities',     emoji: '⚡', rule: 'Rule: BESCOM → Utilities' },
  { id: 105, merchant: 'Starbucks Indiranagar',amount:480, date: 'Jun 5',  category: 'Food & Dining', emoji: '☕', rule: 'Learnt: Starbucks → Food & Dining' },
];

const INITIAL_RULES = [
  { id: 'r1', pattern: 'Swiggy / Zomato / Dunzo',  category: 'Food & Dining', trigger: 'Merchant name', count: 24, locked: false },
  { id: 'r2', pattern: 'BigBasket / Zepto / Blinkit',category:'Groceries',    trigger: 'Merchant name', count: 12, locked: false },
  { id: 'r3', pattern: 'Uber / Ola / Rapido',       category: 'Transport',    trigger: 'Merchant name', count: 31, locked: false },
  { id: 'r4', pattern: 'HDFC CC Autopay',           category: 'Finance',      trigger: 'Exact match',   count:  6, locked: true  },
  { id: 'r5', pattern: 'Amazon orders < ₹500',      category: 'Shopping',     trigger: 'Amount rule',   count:  8, locked: false },
];

const AGENT_LOG = [
  { time: '2m ago',  type: 'cat',     msg: 'Auto-categorised Swiggy #9481 → Food & Dining (97%)' },
  { time: '5m ago',  type: 'rule',    msg: 'New rule learned: Starbucks → Food & Dining (from 6 confirmed transactions)' },
  { time: '12m ago', type: 'flag',    msg: 'Flagged NEFT Transfer ₹5,000 as ambiguous — needs manual review' },
  { time: '18m ago', type: 'cat',     msg: 'Batch processed 14 transactions from yesterday in 0.3s' },
  { time: '1h ago',  type: 'insight', msg: 'Pattern detected: You spend on Uber every Mon & Wed evening — likely commute' },
  { time: '2h ago',  type: 'cat',     msg: 'Auto-categorised Metro Card Recharge → Transport (99%)' },
  { time: '3h ago',  type: 'insight', msg: 'Food & Dining up 3.2% vs last month — 3 extra Zomato orders this week' },
];

const LOG_COLORS = { cat:'#6366f1', rule:'#059669', flag:'#d97706', insight:'#7c3aed' };
const LOG_ICONS  = { cat: Zap, rule: BookOpen, flag: AlertTriangle, insight: Sparkles };

// ── Confidence ring helper ────────────────────────────────────────────────────
function ConfBar({ pct }) {
  const color = pct >= 90 ? '#10b981' : pct >= 70 ? '#f59e0b' : '#ef4444';
  return (
    <div style={{ display:'flex', alignItems:'center', gap:7 }}>
      <div style={{ width:60, height:6, background:'#f3f4f6', borderRadius:10, overflow:'hidden' }}>
        <div style={{ width:`${pct}%`, height:'100%', background:color, borderRadius:10 }} />
      </div>
      <span style={{ fontSize:11, fontWeight:700, color }}>{pct}%</span>
    </div>
  );
}

// ── AI Agent Tab ──────────────────────────────────────────────────────────────
function AIAgentTab() {
  const [queue,      setQueue]      = useState(INITIAL_QUEUE);
  const [done,       setDone]       = useState(INITIAL_DONE);
  const [rules,      setRules]      = useState(INITIAL_RULES);
  const [expanded,   setExpanded]   = useState(null);
  const [overrides,  setOverrides]  = useState({});
  const [running,    setRunning]    = useState(false);
  const [log,        setLog]        = useState(AGENT_LOG);
  const [activeSection, setActiveSection] = useState('queue'); // queue | done | rules | log
  const logRef = useRef(null);

  const pending = queue.filter(t => t.status === 'pending');
  const highConf = pending.filter(t => t.confidence >= 90);

  const accept = (id) => {
    const tx = queue.find(t => t.id === id);
    setDone(d => [{ id: tx.id, merchant: tx.merchant, amount: tx.amount, date: tx.date.split(',')[0], category: overrides[id] || tx.suggested, emoji: tx.emoji, rule: 'AI categorised' }, ...d]);
    setQueue(q => q.filter(t => t.id !== id));
    setLog(l => [{ time: 'just now', type: 'cat', msg: `Accepted: ${tx.merchant} → ${overrides[id] || tx.suggested}` }, ...l]);
  };

  const reject = (id) => {
    setQueue(q => q.map(t => t.id === id ? { ...t, status: 'rejected' } : t));
  };

  const approveAll = () => {
    setRunning(true);
    setTimeout(() => {
      highConf.forEach(tx => {
        setDone(d => [{ id: tx.id, merchant: tx.merchant, amount: tx.amount, date: 'Today', category: tx.suggested, emoji: tx.emoji, rule: 'Bulk approved' }, ...d]);
      });
      setQueue(q => q.filter(t => t.confidence < 90 || t.status !== 'pending'));
      setLog(l => [{ time: 'just now', type: 'cat', msg: `Bulk approved ${highConf.length} high-confidence transactions` }, ...l]);
      setRunning(false);
    }, 1200);
  };

  const deleteRule = (id) => setRules(r => r.filter(x => x.id !== id));

  const SECTIONS = [
    { key: 'queue', label: `Pending Review`, count: pending.length, color: '#f59e0b' },
    { key: 'done',  label: 'Auto-Categorised', count: done.length,  color: '#10b981' },
    { key: 'rules', label: 'Smart Rules',      count: rules.length, color: '#6366f1' },
    { key: 'log',   label: 'Agent Activity',   count: log.length,   color: '#7c3aed' },
  ];

  return (
    <div className="col gap-16">

      {/* ── Agent Status Banner ─── */}
      <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1e1b4b 100%)', borderRadius:14, padding:'20px 24px', color:'#fff' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:14 }}>
          <div style={{ display:'flex', alignItems:'center', gap:14 }}>
            <div style={{ width:48, height:48, borderRadius:12, background:'rgba(99,102,241,0.3)', border:'1px solid rgba(99,102,241,0.5)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Bot size={24} style={{ color:'#a5b4fc' }} />
            </div>
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:3 }}>
                <span style={{ fontWeight:700, fontSize:16 }}>Agentic AI — Spend Categorizer</span>
                <span style={{ display:'flex', alignItems:'center', gap:5, background:'rgba(16,185,129,0.2)', border:'1px solid rgba(16,185,129,0.4)', borderRadius:20, padding:'2px 10px', fontSize:11, fontWeight:700, color:'#34d399' }}>
                  <span style={{ width:6, height:6, borderRadius:'50%', background:'#34d399', animation:'pulse 1.5s infinite' }} />
                  Active
                </span>
              </div>
              <div style={{ fontSize:12, color:'#94a3b8' }}>
                Monitors every transaction · Auto-learns merchant patterns · Flags ambiguous entries for review
              </div>
            </div>
          </div>
          <div style={{ display:'flex', gap:20 }}>
            {[
              { label:'Auto-categorised', value: done.length + 231, color:'#34d399' },
              { label:'Pending review',   value: pending.length,    color:'#fbbf24' },
              { label:'Rules learned',    value: rules.length,      color:'#a5b4fc' },
              { label:'Accuracy',         value:'96.4%',            color:'#f9a8d4' },
            ].map(s => (
              <div key={s.label} style={{ textAlign:'center' }}>
                <div style={{ fontFamily:"'Outfit',sans-serif", fontWeight:800, fontSize:20, color:s.color }}>{s.value}</div>
                <div style={{ fontSize:10, color:'#64748b', marginTop:2, textTransform:'uppercase', letterSpacing:'0.06em' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Section tabs ─── */}
      <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
        {SECTIONS.map(s => (
          <button key={s.key} onClick={() => setActiveSection(s.key)} style={{
            display:'flex', alignItems:'center', gap:7, padding:'8px 16px',
            borderRadius:9, border:`1.5px solid ${activeSection===s.key ? s.color : '#e4e8f0'}`,
            background: activeSection===s.key ? s.color+'18' : '#fff',
            color: activeSection===s.key ? s.color : '#475569',
            fontWeight:600, fontSize:13, cursor:'pointer', transition:'all 0.15s',
          }}>
            {s.label}
            <span style={{ background: s.color, color:'#fff', borderRadius:20, fontSize:10, fontWeight:700, padding:'1px 7px', minWidth:20, textAlign:'center' }}>{s.count}</span>
          </button>
        ))}
        {activeSection === 'queue' && pending.length > 0 && (
          <button onClick={approveAll} disabled={running || highConf.length === 0} style={{
            marginLeft:'auto', display:'flex', alignItems:'center', gap:7,
            padding:'8px 16px', borderRadius:9, border:'none',
            background: running ? '#e5e7eb' : 'linear-gradient(135deg,#10b981,#059669)',
            color: running ? '#9ca3af' : '#fff', fontWeight:700, fontSize:13, cursor: running ? 'wait' : 'pointer',
          }}>
            {running ? <><RefreshCcw size={13} style={{ animation:'spin 1s linear infinite' }} /> Processing…</> : <><Zap size={13} /> Approve all high-confidence ({highConf.length})</>}
          </button>
        )}
      </div>

      {/* ── Pending Review Queue ─── */}
      {activeSection === 'queue' && (
        <div className="col gap-8">
          {pending.length === 0 && (
            <div className="card" style={{ textAlign:'center', padding:'40px 20px', color:'#6b7280' }}>
              <CheckCircle2 size={40} style={{ color:'#10b981', margin:'0 auto 12px' }} />
              <div style={{ fontWeight:700, fontSize:15 }}>All caught up!</div>
              <div style={{ fontSize:13, marginTop:4 }}>No transactions pending review.</div>
            </div>
          )}
          {pending.map(tx => (
            <div key={tx.id} style={{
              background:'#fff', border:`1px solid ${expanded===tx.id ? '#a5b4fc' : '#e4e8f0'}`,
              borderRadius:12, overflow:'hidden', transition:'border-color 0.15s',
            }}>
              {/* Row */}
              <div style={{ display:'flex', alignItems:'center', gap:12, padding:'14px 16px' }}>
                <span style={{ fontSize:22, flexShrink:0 }}>{tx.emoji}</span>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
                    <span style={{ fontWeight:700, fontSize:13 }}>{tx.merchant}</span>
                    <span style={{ fontSize:11, color:'#9ca3af' }}>{tx.date}</span>
                  </div>
                  <div style={{ fontSize:12, color:'#475569', marginTop:2 }}>
                    Suggested: <strong style={{ color:'#4f46e5' }}>{overrides[tx.id] || tx.suggested}</strong>
                  </div>
                </div>
                <div style={{ textAlign:'right', flexShrink:0 }}>
                  <div style={{ fontWeight:700, fontSize:14, color:'#1a1f36' }}>−₹{tx.amount.toLocaleString('en-IN')}</div>
                  <ConfBar pct={tx.confidence} />
                </div>
                <button onClick={() => setExpanded(e => e===tx.id ? null : tx.id)} style={{ background:'none', border:'none', cursor:'pointer', color:'#9ca3af', padding:4, marginLeft:4 }}>
                  {expanded===tx.id ? <ChevronDown size={16}/> : <ChevronRight size={16}/>}
                </button>
              </div>

              {/* Expanded reasoning */}
              {expanded===tx.id && (
                <div style={{ background:'#f8fafc', borderTop:'1px solid #e4e8f0', padding:'14px 16px' }}>
                  <div style={{ display:'flex', alignItems:'flex-start', gap:8, marginBottom:14 }}>
                    <Sparkles size={14} style={{ color:'#6366f1', marginTop:2, flexShrink:0 }} />
                    <div>
                      <div style={{ fontSize:11, fontWeight:700, color:'#4f46e5', marginBottom:3 }}>Agent Reasoning</div>
                      <div style={{ fontSize:12.5, color:'#374151', lineHeight:1.6 }}>{tx.reason}</div>
                    </div>
                  </div>
                  <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
                    <span style={{ fontSize:12, color:'#475569', fontWeight:600 }}>Override category:</span>
                    <select
                      value={overrides[tx.id] || tx.suggested}
                      onChange={e => setOverrides(o => ({ ...o, [tx.id]: e.target.value }))}
                      style={{ padding:'5px 10px', borderRadius:7, border:'1px solid #e4e8f0', fontSize:12, background:'#fff', color:'#1a1f36', outline:'none', cursor:'pointer' }}
                    >
                      {ALL_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <button onClick={() => accept(tx.id)} style={{ display:'flex', alignItems:'center', gap:5, padding:'6px 14px', borderRadius:7, border:'none', background:'#10b981', color:'#fff', fontWeight:700, fontSize:12, cursor:'pointer' }}>
                      <CheckCircle2 size={13} /> Accept
                    </button>
                    <button onClick={() => reject(tx.id)} style={{ display:'flex', alignItems:'center', gap:5, padding:'6px 12px', borderRadius:7, border:'1px solid #fca5a5', background:'#fff', color:'#dc2626', fontWeight:600, fontSize:12, cursor:'pointer' }}>
                      <XCircle size={13} /> Reject
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Rejected */}
          {queue.filter(t=>t.status==='rejected').map(tx => (
            <div key={tx.id} style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 16px', background:'#fef2f2', border:'1px solid #fecaca', borderRadius:12, opacity:0.7 }}>
              <span style={{ fontSize:20 }}>{tx.emoji}</span>
              <div style={{ flex:1 }}>
                <span style={{ fontWeight:600, fontSize:13, color:'#7f1d1d' }}>{tx.merchant}</span>
                <span style={{ fontSize:11, color:'#9ca3af', marginLeft:8 }}>Rejected</span>
              </div>
              <span style={{ fontWeight:700, fontSize:13, color:'#dc2626' }}>−₹{tx.amount.toLocaleString('en-IN')}</span>
              <button onClick={() => setQueue(q => q.map(t => t.id===tx.id ? {...t, status:'pending'} : t))} style={{ background:'none', border:'none', cursor:'pointer', color:'#6b7280', fontSize:11, display:'flex', alignItems:'center', gap:4 }}>
                <RotateCcw size={12} /> Undo
              </button>
            </div>
          ))}
        </div>
      )}

      {/* ── Auto-Categorised ─── */}
      {activeSection === 'done' && (
        <div className="card" style={{ padding:0 }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ background:'#f8fafc' }}>
                {['Merchant','Date','Category','Amount','Applied Rule'].map(h => (
                  <th key={h} style={{ padding:'11px 16px', textAlign:h==='Amount'?'right':'left', fontSize:11, fontWeight:700, color:'#9ca3af', textTransform:'uppercase', letterSpacing:'0.06em', borderBottom:'1px solid #e4e8f0' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {done.map(tx => (
                <tr key={tx.id} style={{ borderBottom:'1px solid #f3f4f6' }}>
                  <td style={{ padding:'11px 16px' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:9 }}>
                      <span style={{ fontSize:18 }}>{tx.emoji}</span>
                      <span style={{ fontWeight:600, fontSize:13 }}>{tx.merchant}</span>
                    </div>
                  </td>
                  <td style={{ padding:'11px 16px', fontSize:12, color:'#6b7280' }}>{tx.date}</td>
                  <td style={{ padding:'11px 16px' }}>
                    <span style={{ background:'#eff6ff', color:'#2563eb', fontSize:11, fontWeight:600, padding:'3px 10px', borderRadius:20 }}>{tx.category}</span>
                  </td>
                  <td style={{ padding:'11px 16px', textAlign:'right', fontWeight:700, fontSize:13, color:'#dc2626' }}>−₹{tx.amount.toLocaleString('en-IN')}</td>
                  <td style={{ padding:'11px 16px', fontSize:11, color:'#6b7280' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:5 }}>
                      <Shield size={11} style={{ color:'#10b981' }} />
                      {tx.rule}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Smart Rules ─── */}
      {activeSection === 'rules' && (
        <div className="col gap-10">
          {rules.map(r => (
            <div key={r.id} style={{ background:'#fff', border:'1px solid #e4e8f0', borderRadius:12, padding:'14px 18px', display:'flex', alignItems:'center', gap:14 }}>
              <div style={{ width:36, height:36, borderRadius:9, background:'#eff6ff', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                <BookOpen size={16} style={{ color:'#6366f1' }} />
              </div>
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:3 }}>
                  <span style={{ fontWeight:700, fontSize:13, color:'#1a1f36' }}>{r.pattern}</span>
                  {r.locked && <span style={{ background:'#fef3c7', color:'#92400e', fontSize:10, fontWeight:700, padding:'1px 7px', borderRadius:20 }}>System</span>}
                </div>
                <div style={{ fontSize:12, color:'#6b7280' }}>
                  → <strong style={{ color:'#4f46e5' }}>{r.category}</strong>
                  <span style={{ marginLeft:10 }}>Trigger: {r.trigger}</span>
                  <span style={{ marginLeft:10 }}>Applied {r.count}× </span>
                </div>
              </div>
              {!r.locked && (
                <button onClick={() => deleteRule(r.id)} style={{ background:'none', border:'none', cursor:'pointer', color:'#9ca3af', padding:4 }}>
                  <Trash2 size={15} />
                </button>
              )}
            </div>
          ))}
          <button style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, padding:'11px', borderRadius:10, border:'2px dashed #c7d2fe', background:'#f5f3ff', color:'#6366f1', fontWeight:700, fontSize:13, cursor:'pointer', width:'100%' }}>
            <Plus size={15} /> Add Custom Rule
          </button>
        </div>
      )}

      {/* ── Agent Activity Log ─── */}
      {activeSection === 'log' && (
        <div className="card" style={{ padding:'4px 0' }}>
          {log.map((entry, i) => {
            const Icon = LOG_ICONS[entry.type] || Zap;
            const color = LOG_COLORS[entry.type] || '#6366f1';
            return (
              <div key={i} style={{ display:'flex', alignItems:'flex-start', gap:12, padding:'12px 18px', borderBottom: i < log.length-1 ? '1px solid #f3f4f6':'none' }}>
                <div style={{ width:30, height:30, borderRadius:8, background:color+'18', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, marginTop:2 }}>
                  <Icon size={14} style={{ color }} />
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, color:'#374151', lineHeight:1.5 }}>{entry.msg}</div>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:4, flexShrink:0 }}>
                  <Clock size={11} style={{ color:'#9ca3af' }} />
                  <span style={{ fontSize:11, color:'#9ca3af' }}>{entry.time}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <style>{`
        @keyframes spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
      `}</style>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function SpendAnalyser({ setActivePage }) {
  const [activeTab, setActiveTab] = useState('This Month');
  const isAI = activeTab === '🤖 AI Agent';
  const TABS = [...PERIODS, '🤖 AI Agent'];

  return (
    <div className="col gap-16">

      {/* Tab bar */}
      <div className="tabs">
        {TABS.map(t => (
          <button key={t} className={activeTab===t ? 'tab on' : 'tab'} onClick={() => setActiveTab(t)}>{t}</button>
        ))}
      </div>

      {isAI ? <AIAgentTab /> : (
        <>
          {/* KPI Row */}
          <div className="kpi-row">
            <div className="kpi">
              <span className="kpi-icon accent" style={{ fontWeight:700, fontSize:15 }}>₹</span>
              <div><div className="kpi-label">Total Spent</div><div className="kpi-value">₹42,800</div><div className="kpi-meta" style={{ color:'#10b981' }}>-6.9% vs last period</div></div>
            </div>
            <div className="kpi">
              <span className="kpi-icon accent" style={{ fontWeight:700, fontSize:15 }}>~</span>
              <div><div className="kpi-label">Avg Daily Spend</div><div className="kpi-value">₹1,380</div><div className="kpi-meta">30 day average</div></div>
            </div>
            <div className="kpi">
              <span className="kpi-icon amber" style={{ fontWeight:700, fontSize:15 }}>↑</span>
              <div><div className="kpi-label">Highest Day</div><div className="kpi-value">₹4,200</div><div className="kpi-meta">Jun 5, 2025</div></div>
            </div>
            <div className="kpi">
              <span className="kpi-icon green" style={{ fontSize:16 }}>🍽</span>
              <div><div className="kpi-label">Top Category</div><div className="kpi-value">Food</div><div className="kpi-meta">28% of total spend</div></div>
            </div>
          </div>

          {/* Charts */}
          <div className="g2">
            <div className="card">
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
                <div>
                  <div style={{ fontFamily:"'Outfit',sans-serif", fontWeight:800, fontSize:17, color:'#1a1f36', lineHeight:1.2 }}>Daily Spending</div>
                  <div style={{ fontSize:11, color:'#9ca3af', marginTop:2 }}>Day-by-day breakdown</div>
                </div>
                <span style={{ background:'linear-gradient(135deg,#6366f1,#4f46e5)', color:'#fff', fontSize:12, fontWeight:700, padding:'4px 13px', borderRadius:20, letterSpacing:'0.01em', boxShadow:'0 2px 8px rgba(99,102,241,0.35)' }}>
                  {activeTab}
                </span>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={DAILY_DATA} barCategoryGap="25%">
                  <XAxis dataKey="day" tick={{ fontSize:11 }} tickLine={false} axisLine={false} interval={4} />
                  <YAxis tick={{ fontSize:11 }} tickLine={false} axisLine={false} tickFormatter={v => `₹${(v/1000).toFixed(1)}k`} width={52} />
                  <Tooltip formatter={v => [`₹${v.toLocaleString('en-IN')}`, 'Spent']} labelFormatter={l => `Day ${l}`} />
                  <Bar dataKey="amt" fill="#6366f1" radius={[4,4,0,0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
                <div>
                  <div style={{ fontFamily:"'Outfit',sans-serif", fontWeight:800, fontSize:17, color:'#1a1f36', lineHeight:1.2 }}>Category Breakdown</div>
                  <div style={{ fontSize:11, color:'#9ca3af', marginTop:2 }}>Share by category</div>
                </div>
                <span style={{ background:'linear-gradient(135deg,#6366f1,#4f46e5)', color:'#fff', fontSize:12, fontWeight:700, padding:'4px 13px', borderRadius:20, letterSpacing:'0.01em', boxShadow:'0 2px 8px rgba(99,102,241,0.35)' }}>
                  {activeTab}
                </span>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={PIE_DATA} cx="50%" cy="45%" outerRadius={80} paddingAngle={3} dataKey="value">
                    {PIE_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} stroke="transparent" />)}
                  </Pie>
                  <Legend iconType="circle" iconSize={8} formatter={v => <span style={{ fontSize:'12px' }}>{v}</span>} />
                  <Tooltip formatter={v => [`${v}%`, 'Share']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category table */}
          <div className="card">
            <div className="sh mb-12"><h2>Category Details</h2></div>
            <table style={{ width:'100%', borderCollapse:'collapse' }}>
              <thead>
                <tr style={{ borderBottom:'1px solid #e5e7eb' }}>
                  {['Category','Spent (₹)','% of Total','vs Last Month','Transactions'].map((h,i) => (
                    <th key={h} style={{ textAlign:i>0?'right':'left', padding:'8px 10px', fontSize:11, color:'#6b7280', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.05em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CATEGORY_ROWS.map(row => (
                  <tr key={row.name} style={{ borderBottom:'1px solid #f3f4f6' }}>
                    <td style={{ padding:'10px 10px', display:'flex', alignItems:'center', gap:8 }}>
                      <span style={{ color:'#6366f1' }}>{row.icon}</span>
                      <span className="bold">{row.name}</span>
                    </td>
                    <td style={{ textAlign:'right', padding:'10px 10px' }}>₹{row.spent.toLocaleString('en-IN')}</td>
                    <td style={{ textAlign:'right', padding:'10px 10px' }}>{row.pct}%</td>
                    <td style={{ textAlign:'right', padding:'10px 10px', color:vsColor(row.vsNum), fontWeight:600 }}>
                      <span style={{ display:'inline-flex', alignItems:'center', gap:3 }}>
                        {row.vsNum > 0 && <TrendingUp size={13}/>}{row.vsNum < 0 && <TrendingDown size={13}/>}{row.vsLast}
                      </span>
                    </td>
                    <td style={{ textAlign:'right', padding:'10px 10px', color:'#6b7280' }} className="sm">{row.txns} txns</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Merchants */}
          <div className="col gap-12">
            <div className="sh"><h2>Top Merchants</h2></div>
            <div className="g2">
              {MERCHANTS.map(m => (
                <div className="card" key={m.name} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                    <span style={{ fontSize:26, lineHeight:1, flexShrink:0 }}>{m.emoji}</span>
                    <div>
                      <div className="bold">{m.name}</div>
                      <div className="sm t3">{m.category} · {m.visits} {m.visits===1?'visit':'visits'}</div>
                    </div>
                  </div>
                  <div className="bold" style={{ whiteSpace:'nowrap' }}>₹{m.amount.toLocaleString('en-IN')}</div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
