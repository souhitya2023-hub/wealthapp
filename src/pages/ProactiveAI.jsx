import { useState } from 'react';
import {
  Sparkles, TrendingUp, TrendingDown, Target, ShieldCheck, Zap, BookOpen,
  AlertTriangle, CheckCircle2, Clock, X, ArrowRight, RefreshCcw, Brain,
  Wallet, PiggyBank, BarChart2, CreditCard, Bell, Lightbulb, ChevronDown,
  ChevronRight, Star, BadgePercent, ToggleLeft, ToggleRight,
} from 'lucide-react';

// ── Recommendation data ───────────────────────────────────────────────────────
const RECS = [
  {
    id: 1, category: 'Savings Boost', priority: 'HIGH', urgency: '#ef4444',
    icon: PiggyBank, iconColor: '#059669', bg: '#ecfdf5',
    title: 'Move idle cash to Liquid Fund',
    insight: 'You have ₹28,000 sitting in your savings account earning 3.5% p.a. Transferring to a liquid mutual fund would earn ~6.8% p.a. with same-day withdrawal.',
    evidence: ['SB balance: ₹28,000 (avg 45-day idle)', 'Current yield: 3.5%', 'Liquid fund yield: 6.8% (7-day avg)'],
    impact: '+₹940/yr', impactColor: '#059669',
    confidence: 93, page: 'investments', actionLabel: 'Explore Funds',
    dismissed: false, applied: false,
  },
  {
    id: 2, category: 'Tax Opportunity', priority: 'URGENT', urgency: '#dc2626',
    icon: ShieldCheck, iconColor: '#7c3aed', bg: '#f5f3ff',
    title: '₹62,000 untapped 80C room — act before March',
    insight: 'Your 80C utilisation is at ₹88,000 of ₹1,50,000. Investing the remaining ₹62,000 in ELSS before March saves ₹18,600 in income tax at 30% bracket.',
    evidence: ['80C used: ₹88,000 / ₹1,50,000', 'Tax bracket: 30%', 'Days remaining: 286'],
    impact: 'Save ₹18,600 tax', impactColor: '#7c3aed',
    confidence: 99, page: 'taxInsurance', actionLabel: 'View 80C Tracker',
    dismissed: false, applied: false,
  },
  {
    id: 3, category: 'Insurance Gap', priority: 'URGENT', urgency: '#dc2626',
    icon: ShieldCheck, iconColor: '#ef4444', bg: '#fef2f2',
    title: 'No term life cover detected',
    insight: 'Based on your income and liabilities, a ₹1 Crore term plan is recommended. A 30-year plan costs ~₹800/month and provides comprehensive coverage for dependents.',
    evidence: ['Annual income: ₹12L+', 'Active liabilities: Home loan ₹0 (none on file)', 'Dependents: Not specified'],
    impact: '₹1Cr coverage', impactColor: '#ef4444',
    confidence: 87, page: 'taxInsurance', actionLabel: 'View Insurance',
    dismissed: false, applied: false,
  },
  {
    id: 4, category: 'Goal Acceleration', priority: 'HIGH', urgency: '#f59e0b',
    icon: Target, iconColor: '#f59e0b', bg: '#fffbeb',
    title: 'Boost Emergency Fund SIP by ₹2,000/mo',
    insight: 'You\'re 68% toward your Emergency Fund goal (₹1,02,000 of ₹1,50,000). Increasing SIP from ₹3,000 to ₹5,000/month closes the gap 4 months earlier — by October 2025 instead of February 2026.',
    evidence: ['Current SIP: ₹3,000/mo', 'Goal completion: 68%', 'Projected close: Feb 2026'],
    impact: '4 months faster', impactColor: '#f59e0b',
    confidence: 96, page: 'goals', actionLabel: 'Edit Goal',
    dismissed: false, applied: false,
  },
  {
    id: 5, category: 'Spending Alert', priority: 'MEDIUM', urgency: '#f59e0b',
    icon: TrendingUp, iconColor: '#ef4444', bg: '#fef2f2',
    title: 'Entertainment spend up 15.6% this month',
    insight: 'Your entertainment spending hit ₹3,424 this month vs ₹2,960 last month. The spike is from 3 extra OTT subscriptions (Netflix, Prime, Hotstar) plus 2 BookMyShow bookings.',
    evidence: ['This month: ₹3,424', 'Last month: ₹2,960 (+15.6%)', 'Identified: 3 OTT subs + 2 bookings'],
    impact: 'Save ₹600/mo', impactColor: '#059669',
    confidence: 91, page: 'spendAnalyser', actionLabel: 'Analyse Spend',
    dismissed: false, applied: false,
  },
  {
    id: 6, category: 'Investment Gap', priority: 'MEDIUM', urgency: '#f59e0b',
    icon: BarChart2, iconColor: '#6366f1', bg: '#eef2ff',
    title: 'No equity SIP — portfolio skewed conservative',
    insight: 'Your current portfolio is 85% debt and 15% equity. Based on your age (30s) and risk profile, a balanced 60:40 equity-debt split is recommended. Starting a ₹5,000/month equity SIP would rebalance over 12 months.',
    evidence: ['Current equity: 15%', 'Recommended equity: 60%', 'Monthly investable surplus: ~₹12,000'],
    impact: '+3.2% annual return', impactColor: '#6366f1',
    confidence: 84, page: 'investments', actionLabel: 'View Portfolio',
    dismissed: false, applied: false,
  },
  {
    id: 7, category: 'Savings Boost', priority: 'LOW', urgency: '#6b7280',
    icon: CreditCard, iconColor: '#06b6d4', bg: '#ecfeff',
    title: '₹780 in cashback rewards expiring in 12 days',
    insight: 'You have accumulated ₹780 in cashback rewards that expire on June 24. Redeem now against your next purchase or transfer to your linked account.',
    evidence: ['Cashback balance: ₹780', 'Expiry: June 24, 2025', 'Source: 6 qualifying transactions'],
    impact: '₹780 in value', impactColor: '#06b6d4',
    confidence: 100, page: 'dashboard', actionLabel: 'Redeem Now',
    dismissed: false, applied: false,
  },
  {
    id: 8, category: 'Spending Alert', priority: 'LOW', urgency: '#6b7280',
    icon: Bell, iconColor: '#8b5cf6', bg: '#f5f3ff',
    title: 'Subscription audit — 2 potentially unused services',
    insight: 'You\'re paying for 6 subscriptions totalling ₹2,480/month. Hotstar (₹299/mo) has had 0 streams in the last 30 days and Notion (₹480/mo) was last accessed 47 days ago.',
    evidence: ['Total subs: ₹2,480/mo', 'Unused: Hotstar (₹299) + Notion (₹480)', 'Potential saving: ₹779/mo'],
    impact: 'Save ₹779/mo', impactColor: '#059669',
    confidence: 89, page: 'spendSmart', actionLabel: 'Review Budgets',
    dismissed: false, applied: false,
  },
];

const PRIORITY_ORDER = { URGENT: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
const PRIORITY_COLORS = { URGENT: '#dc2626', HIGH: '#f59e0b', MEDIUM: '#6366f1', LOW: '#6b7280' };
const PRIORITY_BG    = { URGENT: '#fef2f2', HIGH: '#fffbeb', MEDIUM: '#eef2ff', LOW: '#f9fafb' };

const FILTERS = ['All', 'URGENT', 'HIGH', 'Savings Boost', 'Spending Alert', 'Investment Gap', 'Tax Opportunity', 'Insurance Gap', 'Goal Acceleration'];

// ── Confidence bar ────────────────────────────────────────────────────────────
function ConfRow({ pct }) {
  const color = pct >= 90 ? '#10b981' : pct >= 75 ? '#f59e0b' : '#ef4444';
  return (
    <div style={{ display:'flex', alignItems:'center', gap:6, marginTop:6 }}>
      <span style={{ fontSize:10, color:'#9ca3af', width:64, flexShrink:0 }}>Confidence</span>
      <div style={{ flex:1, height:4, background:'#f3f4f6', borderRadius:10 }}>
        <div style={{ width:`${pct}%`, height:'100%', background:color, borderRadius:10 }} />
      </div>
      <span style={{ fontSize:10, fontWeight:700, color, width:28, textAlign:'right' }}>{pct}%</span>
    </div>
  );
}

// ── Rec Card ─────────────────────────────────────────────────────────────────
function RecCard({ rec, onDismiss, onApply, setActivePage }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = rec.icon;
  const pColor = PRIORITY_COLORS[rec.priority];
  const pBg    = PRIORITY_BG[rec.priority];

  return (
    <div style={{
      background:'#fff', border:'1px solid #e4e8f0', borderRadius:14,
      overflow:'hidden', transition:'box-shadow 0.15s',
    }}>
      {/* Priority stripe */}
      <div style={{ height:3, background:pColor }} />

      <div style={{ padding:'16px 18px' }}>
        {/* Header row */}
        <div style={{ display:'flex', alignItems:'flex-start', gap:12 }}>
          <div style={{ width:40, height:40, borderRadius:10, background:rec.bg, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
            <Icon size={18} style={{ color: rec.iconColor }} />
          </div>
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ display:'flex', alignItems:'center', gap:6, flexWrap:'wrap', marginBottom:3 }}>
              <span style={{ fontSize:10, fontWeight:800, letterSpacing:'0.08em', color:pColor, background:pBg, padding:'2px 8px', borderRadius:20, border:`1px solid ${pColor}30` }}>
                {rec.priority}
              </span>
              <span style={{ fontSize:10, color:'#9ca3af', background:'#f3f4f6', padding:'2px 8px', borderRadius:20 }}>{rec.category}</span>
            </div>
            <div style={{ fontWeight:700, fontSize:14, color:'#1a1f36', lineHeight:1.4 }}>{rec.title}</div>
          </div>
          <div style={{ textAlign:'right', flexShrink:0 }}>
            <div style={{ fontWeight:800, fontSize:15, color: rec.impactColor }}>{rec.impact}</div>
            <div style={{ fontSize:10, color:'#9ca3af', marginTop:1 }}>potential impact</div>
          </div>
        </div>

        {/* Insight */}
        <div style={{ fontSize:13, color:'#475569', lineHeight:1.65, margin:'12px 0 6px' }}>
          {rec.insight}
        </div>

        {/* Confidence */}
        <ConfRow pct={rec.confidence} />

        {/* Evidence expand */}
        <button onClick={() => setExpanded(e => !e)} style={{ display:'flex', alignItems:'center', gap:4, background:'none', border:'none', color:'#6366f1', fontSize:12, fontWeight:600, cursor:'pointer', padding:'6px 0', marginTop:4 }}>
          {expanded ? <ChevronDown size={13}/> : <ChevronRight size={13}/>}
          Data evidence ({rec.evidence.length} signals)
        </button>
        {expanded && (
          <div style={{ background:'#f8fafc', borderRadius:8, padding:'10px 14px', marginBottom:8 }}>
            {rec.evidence.map((e,i) => (
              <div key={i} style={{ display:'flex', alignItems:'center', gap:7, fontSize:12, color:'#374151', marginBottom: i < rec.evidence.length-1 ? 5 : 0 }}>
                <span style={{ width:5, height:5, borderRadius:'50%', background:'#6366f1', flexShrink:0 }} />
                {e}
              </div>
            ))}
          </div>
        )}

        {/* Actions */}
        <div style={{ display:'flex', gap:8, marginTop:8 }}>
          <button onClick={() => { setActivePage(rec.page); onApply(rec.id); }} style={{
            flex:1, display:'flex', alignItems:'center', justifyContent:'center', gap:6,
            padding:'9px 14px', borderRadius:8, border:'none',
            background:`linear-gradient(135deg,${rec.iconColor},${rec.iconColor}cc)`,
            color:'#fff', fontWeight:700, fontSize:12, cursor:'pointer',
          }}>
            {rec.actionLabel} <ArrowRight size={13} />
          </button>
          <button onClick={() => onDismiss(rec.id)} style={{ display:'flex', alignItems:'center', gap:5, padding:'9px 13px', borderRadius:8, border:'1px solid #e4e8f0', background:'#fff', color:'#6b7280', fontWeight:600, fontSize:12, cursor:'pointer' }}>
            <X size={13} /> Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function ProactiveAI({ setActivePage }) {
  const [recs, setRecs] = useState(RECS);
  const [filter, setFilter] = useState('All');
  const [autoPilot, setAutoPilot] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [dismissed, setDismissed] = useState([]);
  const [applied, setApplied] = useState([]);
  const [showDismissed, setShowDismissed] = useState(false);

  const active = recs.filter(r => !r.dismissed && !r.applied);
  const visible = active.filter(r => {
    if (filter === 'All')    return true;
    if (filter === 'URGENT') return r.priority === 'URGENT';
    if (filter === 'HIGH')   return r.priority === 'HIGH';
    return r.category === filter;
  }).sort((a,b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);

  const urgentCount  = active.filter(r => r.priority==='URGENT').length;
  const highCount    = active.filter(r => r.priority==='HIGH').length;
  const totalSavings = active.reduce((sum, r) => {
    const m = r.impact.match(/[\d,]+/);
    return m ? sum + parseInt(m[0].replace(',','')) : sum;
  }, 0);

  const dismiss = (id) => {
    const rec = recs.find(r => r.id === id);
    setDismissed(d => [rec, ...d]);
    setRecs(r => r.map(x => x.id===id ? {...x, dismissed:true} : x));
  };
  const applyAction = (id) => {
    const rec = recs.find(r => r.id === id);
    setApplied(a => [rec, ...a]);
    setRecs(r => r.map(x => x.id===id ? {...x, applied:true} : x));
  };
  const rescan = () => {
    setScanning(true);
    setTimeout(() => setScanning(false), 2200);
  };
  const restore = (id) => {
    setDismissed(d => d.filter(r => r.id !== id));
    setRecs(r => r.map(x => x.id===id ? {...x, dismissed:false} : x));
  };

  return (
    <div className="col gap-18">

      {/* ── Engine Status Banner ── */}
      <div style={{ background:'linear-gradient(135deg,#0f172a 0%,#1e1b4b 60%,#312e81 100%)', borderRadius:16, padding:'22px 26px', color:'#fff', position:'relative', overflow:'hidden' }}>
        {/* decorative blobs */}
        <div style={{ position:'absolute', top:-30, right:80, width:160, height:160, borderRadius:'50%', background:'rgba(99,102,241,0.15)', filter:'blur(30px)', pointerEvents:'none' }} />
        <div style={{ position:'absolute', bottom:-20, right:20, width:100, height:100, borderRadius:'50%', background:'rgba(168,85,247,0.1)', filter:'blur(20px)', pointerEvents:'none' }} />

        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:16, position:'relative' }}>
          <div style={{ display:'flex', alignItems:'center', gap:16 }}>
            <div style={{ width:52, height:52, borderRadius:14, background:'rgba(99,102,241,0.3)', border:'1px solid rgba(99,102,241,0.5)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <Brain size={26} style={{ color:'#a5b4fc' }} />
            </div>
            <div>
              <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:5 }}>
                <span style={{ fontWeight:800, fontSize:18 }}>Proactive AI — Recommendation Engine</span>
                <span style={{ display:'flex', alignItems:'center', gap:5, background:'rgba(16,185,129,0.2)', border:'1px solid rgba(16,185,129,0.4)', borderRadius:20, padding:'2px 10px', fontSize:11, fontWeight:700, color:'#34d399' }}>
                  <span style={{ width:6, height:6, borderRadius:'50%', background:'#34d399', animation:'pulse 1.5s infinite' }} />
                  Running
                </span>
              </div>
              <div style={{ fontSize:12.5, color:'#94a3b8', lineHeight:1.6 }}>
                Continuously scans your spending, portfolio, goals, and tax position to surface actionable improvements.
                Last scan: <strong style={{ color:'#c7d2fe' }}>2 minutes ago</strong>
              </div>
            </div>
          </div>

          <div style={{ display:'flex', gap:22, flexWrap:'wrap' }}>
            {[
              { label:'Open Recommendations', value: active.length, color:'#fbbf24' },
              { label:'Urgent',               value: urgentCount,   color:'#f87171' },
              { label:'Potential Impact',      value:`₹${(totalSavings/1000).toFixed(0)}k+`, color:'#34d399' },
              { label:'Signals Analysed',      value:'1,284',        color:'#a5b4fc' },
            ].map(s => (
              <div key={s.label} style={{ textAlign:'center' }}>
                <div style={{ fontFamily:"'Outfit',sans-serif", fontWeight:800, fontSize:22, color:s.color }}>{s.value}</div>
                <div style={{ fontSize:10, color:'#64748b', marginTop:2, textTransform:'uppercase', letterSpacing:'0.06em' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Auto-pilot row */}
        <div style={{ marginTop:18, paddingTop:16, borderTop:'1px solid rgba(255,255,255,0.08)', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <button onClick={() => setAutoPilot(p => !p)} style={{ background:'none', border:'none', cursor:'pointer', color: autoPilot ? '#34d399':'#64748b', display:'flex', alignItems:'center', gap:7, fontSize:13, fontWeight:600, padding:0 }}>
              {autoPilot ? <ToggleRight size={22}/> : <ToggleLeft size={22}/>}
              Auto-pilot mode
            </button>
            <span style={{ fontSize:11, color:'#64748b' }}>
              {autoPilot ? 'Auto-applying low-risk recommendations (cashback, subscriptions)' : 'Off — all recommendations need manual review'}
            </span>
          </div>
          <button onClick={rescan} disabled={scanning} style={{ display:'flex', alignItems:'center', gap:7, padding:'8px 16px', borderRadius:9, border:'1px solid rgba(255,255,255,0.15)', background:'rgba(255,255,255,0.07)', color:'#c7d2fe', fontWeight:600, fontSize:12, cursor: scanning ? 'wait':'pointer' }}>
            <RefreshCcw size={13} style={{ animation: scanning ? 'spin 1s linear infinite' : 'none' }} />
            {scanning ? 'Scanning…' : 'Re-scan now'}
          </button>
        </div>
      </div>

      {/* ── Filter chips ── */}
      <div style={{ display:'flex', gap:6, flexWrap:'wrap', alignItems:'center' }}>
        <span style={{ fontSize:11, fontWeight:700, color:'#9ca3af', textTransform:'uppercase', letterSpacing:'0.06em', marginRight:4 }}>Filter:</span>
        {FILTERS.map(f => {
          const isActive = filter === f;
          const cnt = f === 'All'    ? active.length
                    : f === 'URGENT' ? active.filter(r=>r.priority==='URGENT').length
                    : f === 'HIGH'   ? active.filter(r=>r.priority==='HIGH').length
                    : active.filter(r=>r.category===f).length;
          return (
            <button key={f} onClick={() => setFilter(f)} style={{
              display:'flex', alignItems:'center', gap:5, padding:'6px 13px',
              borderRadius:20, border:`1.5px solid ${isActive ? '#6366f1' : '#e4e8f0'}`,
              background: isActive ? '#6366f1' : '#fff',
              color: isActive ? '#fff' : '#475569',
              fontWeight: isActive ? 700 : 500, fontSize:12, cursor:'pointer',
            }}>
              {f}
              {cnt > 0 && <span style={{ background: isActive ? 'rgba(255,255,255,0.25)' : '#f3f4f6', color: isActive ? '#fff' : '#6b7280', fontSize:10, fontWeight:700, padding:'1px 6px', borderRadius:20 }}>{cnt}</span>}
            </button>
          );
        })}
      </div>

      {/* ── Recommendation cards ── */}
      {visible.length === 0 ? (
        <div className="card" style={{ textAlign:'center', padding:'50px 20px' }}>
          <CheckCircle2 size={44} style={{ color:'#10b981', margin:'0 auto 14px' }} />
          <div style={{ fontWeight:700, fontSize:16, color:'#1a1f36', marginBottom:6 }}>All caught up!</div>
          <div style={{ fontSize:13, color:'#6b7280' }}>No open recommendations for this filter. Check back after the next scan.</div>
        </div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(400px,1fr))', gap:14 }}>
          {visible.map(rec => (
            <RecCard key={rec.id} rec={rec} onDismiss={dismiss} onApply={applyAction} setActivePage={setActivePage} />
          ))}
        </div>
      )}

      {/* ── Applied history ── */}
      {applied.length > 0 && (
        <div>
          <div className="sh mb-12"><h2>Acted On ({applied.length})</h2></div>
          <div className="col gap-8">
            {applied.map(r => (
              <div key={r.id} style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 16px', background:'#f0fdf4', border:'1px solid #bbf7d0', borderRadius:12 }}>
                <CheckCircle2 size={16} style={{ color:'#10b981', flexShrink:0 }} />
                <div style={{ flex:1 }}>
                  <span style={{ fontWeight:600, fontSize:13, color:'#14532d' }}>{r.title}</span>
                  <span style={{ fontSize:11, color:'#6b7280', marginLeft:10 }}>Navigated to action</span>
                </div>
                <span style={{ fontWeight:700, fontSize:13, color:'#059669' }}>{r.impact}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Dismissed history ── */}
      {dismissed.length > 0 && (
        <div>
          <button onClick={() => setShowDismissed(v => !v)} style={{ display:'flex', alignItems:'center', gap:6, background:'none', border:'none', cursor:'pointer', color:'#9ca3af', fontWeight:600, fontSize:13, padding:0, marginBottom: showDismissed ? 10 : 0 }}>
            {showDismissed ? <ChevronDown size={14}/> : <ChevronRight size={14}/>}
            Dismissed ({dismissed.length})
          </button>
          {showDismissed && (
            <div className="col gap-6">
              {dismissed.map(r => (
                <div key={r.id} style={{ display:'flex', alignItems:'center', gap:12, padding:'11px 16px', background:'#f9fafb', border:'1px solid #e4e8f0', borderRadius:10, opacity:0.75 }}>
                  <X size={14} style={{ color:'#9ca3af', flexShrink:0 }} />
                  <span style={{ flex:1, fontSize:13, color:'#6b7280' }}>{r.title}</span>
                  <button onClick={() => restore(r.id)} style={{ fontSize:11, fontWeight:600, color:'#6366f1', background:'none', border:'none', cursor:'pointer' }}>Restore</button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes spin   { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
      `}</style>
    </div>
  );
}
