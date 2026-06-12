import { useState, useRef } from 'react';
import {
  User, Building2, Briefcase, Calendar, Hash, Upload, FileText,
  CheckCircle2, Sparkles, X, RefreshCcw, ArrowRight,
  TrendingDown, PiggyBank, CloudUpload, FileBadge,
} from 'lucide-react';

// ── Simulated parsed salary data ─────────────────────────────────────────────
const parseSalary = (name) => ({
  employeeName: name || 'Employee',
  month: 'May 2025',
  earnings: [
    { label: 'Basic Salary',         amount: 55000 },
    { label: 'House Rent Allowance', amount: 22000 },
    { label: 'Special Allowance',    amount: 12000 },
    { label: 'Leave Travel Allow.',  amount:  5000 },
    { label: 'Medical Allowance',    amount:  2500 },
  ],
  deductions: [
    { label: 'Provident Fund',       amount:  6600 },
    { label: 'Professional Tax',     amount:   200 },
    { label: 'Income Tax (TDS)',     amount:  8400 },
  ],
});

// ── Field ─────────────────────────────────────────────────────────────────────
function Field({ label, icon: Icon, value, onChange, placeholder, type = 'text', required }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <label style={{ fontSize: 11.5, fontWeight: 700, color: '#475569', display: 'flex', alignItems: 'center', gap: 5 }}>
        {Icon && <Icon size={11} style={{ color: '#6366f1' }} />}
        {label}{required && <span style={{ color: '#ef4444' }}>*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          padding: '9px 12px', borderRadius: 8,
          border: `1.5px solid ${focused ? '#6366f1' : '#e4e8f0'}`,
          fontSize: 13, color: '#1a1f36', background: '#fff', outline: 'none',
          fontFamily: 'inherit', transition: 'border-color 0.15s',
          boxShadow: focused ? '0 0 0 3px rgba(99,102,241,0.08)' : 'none',
        }}
      />
    </div>
  );
}

// ── Parsed Slip Card ──────────────────────────────────────────────────────────
function SlipCard({ data }) {
  const gross = data.earnings.reduce((s, e) => s + e.amount, 0);
  const deductions = data.deductions.reduce((s, d) => s + d.amount, 0);
  const net = gross - deductions;
  return (
    <div style={{ border: '1.5px solid #e4e8f0', borderRadius: 12, overflow: 'hidden', background: '#fff' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#0f172a,#1e1b4b)', padding: '14px 18px', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 14 }}>{data.employeeName}</div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>Salary Slip — {data.month}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 10, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Net Take-Home</div>
          <div style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 20, color: '#34d399', marginTop: 1 }}>
            ₹{net.toLocaleString('en-IN')}
          </div>
        </div>
      </div>
      {/* Breakdown grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
        <div style={{ padding: '12px 16px', borderRight: '1px solid #f0f2f7' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Earnings</div>
          {data.earnings.map(e => (
            <div key={e.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
              <span style={{ fontSize: 11, color: '#475569' }}>{e.label}</span>
              <span style={{ fontSize: 11, fontWeight: 600 }}>₹{e.amount.toLocaleString('en-IN')}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px dashed #e4e8f0', paddingTop: 7, marginTop: 5, display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#059669' }}>Gross</span>
            <span style={{ fontSize: 12, fontWeight: 800, color: '#059669' }}>₹{gross.toLocaleString('en-IN')}</span>
          </div>
        </div>
        <div style={{ padding: '12px 16px' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#dc2626', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Deductions</div>
          {data.deductions.map(d => (
            <div key={d.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
              <span style={{ fontSize: 11, color: '#475569' }}>{d.label}</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#dc2626' }}>−₹{d.amount.toLocaleString('en-IN')}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px dashed #e4e8f0', paddingTop: 7, marginTop: 5, display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#dc2626' }}>Total</span>
            <span style={{ fontSize: 12, fontWeight: 800, color: '#dc2626' }}>−₹{deductions.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>
      {/* Net footer */}
      <div style={{ background: '#f0fdf4', borderTop: '1px solid #bbf7d0', padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <PiggyBank size={14} style={{ color: '#059669' }} />
          <span style={{ fontWeight: 700, fontSize: 12, color: '#14532d' }}>Net Take-Home Pay</span>
        </div>
        <span style={{ fontFamily: "'Outfit',sans-serif", fontWeight: 800, fontSize: 16, color: '#059669' }}>₹{net.toLocaleString('en-IN')}</span>
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────
export default function Setup({ setActivePage }) {
  // Employee fields
  const [empName,     setEmpName]     = useState('');
  const [empId,       setEmpId]       = useState('');
  const [company,     setCompany]     = useState('');
  const [department,  setDepartment]  = useState('');
  const [designation, setDesignation] = useState('');
  const [doj,         setDoj]         = useState('');

  // Salary slip
  const [dragOver, setDragOver] = useState(false);
  const [file,     setFile]     = useState(null);
  const [parsing,  setParsing]  = useState(false);
  const [parsed,   setParsed]   = useState(null);
  const fileRef = useRef(null);

  const [saved, setSaved] = useState(false);

  const canSave = empName.trim().length > 1 && !!parsed;

  const handleFile = (f) => {
    if (!f) return;
    setFile(f);
    setParsing(true);
    setParsed(null);
    setTimeout(() => {
      setParsed(parseSalary(empName || f.name.split('.')[0]));
      setParsing(false);
    }, 1800);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  };

  // ── Success screen ──
  if (saved) {
    const slip = parsed;
    const net = slip.earnings.reduce((s,e)=>s+e.amount,0) - slip.deductions.reduce((s,d)=>s+d.amount,0);
    return (
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minHeight:'60vh', gap:24, textAlign:'center' }}>
        <div style={{ width:72, height:72, borderRadius:'50%', background:'linear-gradient(135deg,#10b981,#059669)', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 8px 24px rgba(16,185,129,0.35)' }}>
          <CheckCircle2 size={36} style={{ color:'#fff' }} />
        </div>
        <div>
          <div style={{ fontFamily:"'Outfit',sans-serif", fontWeight:800, fontSize:22, color:'#1a1f36' }}>Setup Complete!</div>
          <div style={{ fontSize:14, color:'#6b7280', marginTop:6 }}>
            Welcome, <strong>{empName}</strong>! Net take-home ₹{net.toLocaleString('en-IN')}/mo synced to SalarySync.
          </div>
        </div>
        <div style={{ display:'flex', gap:10 }}>
          <button onClick={() => setActivePage('dashboard')} style={{ display:'flex', alignItems:'center', gap:7, padding:'11px 24px', borderRadius:10, border:'none', background:'linear-gradient(135deg,#6366f1,#4f46e5)', color:'#fff', fontWeight:700, fontSize:14, cursor:'pointer', boxShadow:'0 4px 14px rgba(99,102,241,0.4)' }}>
            Go to Dashboard <ArrowRight size={15} />
          </button>
          <button onClick={() => setSaved(false)} style={{ padding:'11px 18px', borderRadius:10, border:'1.5px solid #e4e8f0', background:'#fff', color:'#475569', fontWeight:600, fontSize:13, cursor:'pointer' }}>
            Edit Setup
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="col gap-20" style={{ maxWidth:900, margin:'0 auto' }}>

      {/* ── Page header ── */}
      <div style={{ background:'linear-gradient(135deg,#0f172a,#1e1b4b)', borderRadius:14, padding:'22px 26px', color:'#fff' }}>
        <div style={{ display:'flex', alignItems:'center', gap:14 }}>
          <div style={{ width:48, height:48, borderRadius:12, background:'rgba(99,102,241,0.3)', border:'1px solid rgba(99,102,241,0.5)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
            <FileBadge size={24} style={{ color:'#a5b4fc' }} />
          </div>
          <div>
            <div style={{ fontWeight:800, fontSize:18 }}>Account Setup</div>
            <div style={{ fontSize:12.5, color:'#94a3b8', marginTop:3 }}>
              Enter your employee details and upload your latest salary slip — SalarySync uses this to personalise your financial tracking.
            </div>
          </div>
        </div>
      </div>

      {/* ── Two-column layout ── */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:18, alignItems:'start' }}>

        {/* Left — Employee Details */}
        <div className="card col gap-16">
          <div style={{ display:'flex', alignItems:'center', gap:9, paddingBottom:12, borderBottom:'1px solid #f0f2f7' }}>
            <div style={{ width:32, height:32, borderRadius:8, background:'#eef2ff', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <User size={16} style={{ color:'#6366f1' }} />
            </div>
            <div>
              <div style={{ fontWeight:700, fontSize:14, color:'#1a1f36' }}>Employee Details</div>
              <div style={{ fontSize:11, color:'#9ca3af', marginTop:1 }}>Your personal & work information</div>
            </div>
          </div>

          <Field label="Full Name"       icon={User}      value={empName}     onChange={setEmpName}     placeholder="e.g. Nikhil Kumar"          required />
          <Field label="Employee ID"     icon={Hash}      value={empId}       onChange={setEmpId}       placeholder="e.g. EMP-00421" />
          <Field label="Company"         icon={Building2} value={company}     onChange={setCompany}     placeholder="e.g. Intellimation Pvt Ltd" />
          <Field label="Department"      icon={Briefcase} value={department}  onChange={setDepartment}  placeholder="e.g. Engineering" />
          <Field label="Designation"     icon={Briefcase} value={designation} onChange={setDesignation} placeholder="e.g. Senior Developer" />
          <Field label="Date of Joining" icon={Calendar}  value={doj}         onChange={setDoj}         placeholder="DD/MM/YYYY" />

          {/* Name completion indicator */}
          {empName.trim().length > 1 && (
            <div style={{ display:'flex', alignItems:'center', gap:7, padding:'9px 12px', background:'#f0fdf4', borderRadius:8, border:'1px solid #bbf7d0' }}>
              <CheckCircle2 size={14} style={{ color:'#10b981' }} />
              <span style={{ fontSize:12, fontWeight:600, color:'#059669' }}>Employee name saved — now upload your salary slip</span>
            </div>
          )}
        </div>

        {/* Right — Salary Slip Upload */}
        <div className="card col gap-16">
          <div style={{ display:'flex', alignItems:'center', gap:9, paddingBottom:12, borderBottom:'1px solid #f0f2f7' }}>
            <div style={{ width:32, height:32, borderRadius:8, background:'#f0fdf4', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <FileText size={16} style={{ color:'#059669' }} />
            </div>
            <div>
              <div style={{ fontWeight:700, fontSize:14, color:'#1a1f36' }}>Monthly Salary Slip</div>
              <div style={{ fontSize:11, color:'#9ca3af', marginTop:1 }}>PDF or image — AI extracts all figures</div>
            </div>
          </div>

          {/* Drop zone — shown when no file yet */}
          {!file && (
            <div
              onDragOver={e => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current.click()}
              style={{
                border: `2px dashed ${dragOver ? '#6366f1' : '#c7d2fe'}`,
                borderRadius: 14, padding: '36px 20px', textAlign: 'center', cursor: 'pointer',
                background: dragOver ? '#eef2ff' : '#f8f9ff',
                transition: 'all 0.18s',
              }}
            >
              <input ref={fileRef} type="file" accept=".pdf,.png,.jpg,.jpeg" style={{ display:'none' }} onChange={e => handleFile(e.target.files[0])} />

              {/* Upload icon with pulse ring */}
              <div style={{ position:'relative', width:64, height:64, margin:'0 auto 16px' }}>
                <div style={{ position:'absolute', inset:0, borderRadius:'50%', background: dragOver ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.08)', animation: dragOver ? 'none' : 'uploadPulse 2s ease-in-out infinite' }} />
                <div style={{ width:64, height:64, borderRadius:'50%', background: dragOver ? '#6366f1' : '#eef2ff', display:'flex', alignItems:'center', justifyContent:'center', position:'relative', transition:'background 0.18s' }}>
                  <CloudUpload size={28} style={{ color: dragOver ? '#fff' : '#6366f1', transition:'color 0.18s' }} />
                </div>
              </div>

              <div style={{ fontWeight:700, fontSize:14.5, color: dragOver ? '#4f46e5' : '#1a1f36', marginBottom:5, transition:'color 0.18s' }}>
                {dragOver ? 'Release to upload' : 'Drag & drop your salary slip here'}
              </div>
              <div style={{ fontSize:12.5, color:'#9ca3af', marginBottom:16 }}>or click to browse from your device</div>

              <div style={{ display:'inline-flex', gap:7 }}>
                {['PDF', 'PNG', 'JPG', 'JPEG'].map(t => (
                  <span key={t} style={{ background:'#e0e7ff', color:'#4f46e5', fontSize:10.5, fontWeight:700, padding:'3px 9px', borderRadius:20, letterSpacing:'0.04em' }}>{t}</span>
                ))}
              </div>
            </div>
          )}

          {/* Parsing state */}
          {file && parsing && (
            <div style={{ border:'1.5px solid #e0e7ff', borderRadius:12, padding:'28px 20px', textAlign:'center', background:'#f8f9ff' }}>
              <div style={{ width:48, height:48, borderRadius:'50%', background:'#eef2ff', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 12px', animation:'spin 1.4s linear infinite' }}>
                <Sparkles size={22} style={{ color:'#6366f1' }} />
              </div>
              <div style={{ fontWeight:700, fontSize:14, color:'#1a1f36', marginBottom:4 }}>AI is reading your slip…</div>
              <div style={{ fontSize:12, color:'#6b7280' }}>Extracting earnings, deductions & net pay</div>
              <div style={{ marginTop:14, height:4, background:'#e0e7ff', borderRadius:10, overflow:'hidden' }}>
                <div style={{ height:'100%', background:'linear-gradient(90deg,#6366f1,#818cf8)', borderRadius:10, animation:'parseProgress 1.8s ease-in-out forwards' }} />
              </div>
            </div>
          )}

          {/* Parsed result */}
          {file && !parsing && parsed && (
            <div className="col gap-10">
              {/* File badge + re-upload */}
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'9px 12px', background:'#f0fdf4', border:'1px solid #bbf7d0', borderRadius:9 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <CheckCircle2 size={15} style={{ color:'#10b981' }} />
                  <div>
                    <div style={{ fontSize:12.5, fontWeight:700, color:'#059669' }}>Slip parsed successfully</div>
                    <div style={{ fontSize:11, color:'#6b7280', marginTop:1 }}>{file.name}</div>
                  </div>
                </div>
                <button
                  onClick={() => { setFile(null); setParsed(null); }}
                  style={{ display:'flex', alignItems:'center', gap:5, background:'none', border:'1px solid #d1fae5', borderRadius:7, padding:'5px 10px', color:'#6b7280', cursor:'pointer', fontSize:11.5, fontWeight:600 }}
                >
                  <RefreshCcw size={11} /> Replace
                </button>
              </div>
              <SlipCard data={parsed} />
            </div>
          )}
        </div>
      </div>

      {/* ── Save button — full width, only enabled when name + slip done ── */}
      <div style={{ background:'#fff', border:'1px solid #e4e8f0', borderRadius:14, padding:'18px 24px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:16, flexWrap:'wrap' }}>
        <div>
          <div style={{ fontWeight:700, fontSize:14, color: canSave ? '#1a1f36' : '#9ca3af' }}>
            {canSave ? 'Ready to activate!' : 'Complete both sections to continue'}
          </div>
          <div style={{ fontSize:12, color:'#9ca3af', marginTop:2 }}>
            {!empName.trim() && 'Enter your full name · '}
            {!parsed && 'Upload your salary slip'}
            {canSave && 'SalarySync will personalise your financial dashboard using your salary data.'}
          </div>
        </div>
        <button
          onClick={() => canSave && setSaved(true)}
          disabled={!canSave}
          style={{
            display:'flex', alignItems:'center', gap:9, padding:'13px 32px',
            borderRadius:11, border:'none', flexShrink:0,
            background: canSave
              ? 'linear-gradient(135deg,#10b981,#059669)'
              : '#e5e7eb',
            color: canSave ? '#fff' : '#9ca3af',
            fontWeight:700, fontSize:15, cursor: canSave ? 'pointer' : 'not-allowed',
            boxShadow: canSave ? '0 4px 18px rgba(16,185,129,0.4)' : 'none',
            transition:'all 0.2s',
          }}
        >
          <CheckCircle2 size={17} /> Save & Activate SalarySync
        </button>
      </div>

      <style>{`
        @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes uploadPulse { 0%,100%{transform:scale(1);opacity:0.6} 50%{transform:scale(1.18);opacity:1} }
        @keyframes parseProgress { from{width:0%} to{width:100%} }
      `}</style>
    </div>
  );
}
