import { useState, useEffect } from "react";

// ─── COLOR PALETTE ────────────────────────────────────────────────────────────
const C = {
  primary: "#1976d2",
  primaryDark: "#1565c0",
  primaryLight: "#42a5f5",
  primaryAlpha: "rgba(25,118,210,0.08)",
  success: "#2e7d32",
  successLight: "#c8e6c9",
  error: "#d32f2f",
  errorLight: "#ffcdd2",
  warning: "#f57c00",
  warningLight: "#ffe0b2",
  black: "#212121",
  darkGray: "#424242",
  gray: "#757575",
  lightGray: "#9e9e9e",
  border: "#e0e0e0",
  bg: "#f5f5f5",
  offWhite: "#fafafa",
  white: "#ffffff",
  gold: "#fbc02d",
  infoLight: "#e3f2fd",
};

// ─── ICONS (SVG inline) ──────────────────────────────────────────────────────
const Icon = ({ name, size = 18, color = "currentColor", style = {} }) => {
  const paths = {
    graduation: <><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    trending: <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
    edit: <><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></>,
    trash: <><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></>,
    users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    upload: <><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></>,
    check: <><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></>,
    x: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    trophy: <><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></>,
    info: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>,
    chevron: <polyline points="6 9 12 15 18 9"/>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, ...style }}>
      {paths[name]}
    </svg>
  );
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const INITIAL_ASSIGNMENTS = [
  {
    id: "1", subjectName: "Mathematics", sessionTitle: "Algebra - Linear Equations",
    topics: ["Linear Equations", "Variables", "Solving Equations"],
    mcqs: [
      { id: "m1", question: "Solve for x: 2x + 5 = 15", options: ["5", "10", "7.5", "3"], correctAnswer: 0, marks: 2 },
      { id: "m2", question: "Which of the following is a linear equation?", options: ["x² + 2 = 0", "2x + 3 = 7", "x³ = 8", "√x = 4"], correctAnswer: 1, marks: 2 },
    ],
    duration: 30, totalMarks: 4, isEnabled: true,
    createdDate: "2026-05-14T10:00:00Z", pdfNotes: "algebra-notes.pdf",
  },
  {
    id: "2", subjectName: "Physics", sessionTitle: "Newton's Laws of Motion",
    topics: ["Force", "Mass", "Acceleration", "Momentum"],
    mcqs: [{ id: "m3", question: "Newton's second law states F = ?", options: ["ma", "mv", "m/a", "a/m"], correctAnswer: 0, marks: 2 }],
    duration: 45, totalMarks: 2, isEnabled: false,
    createdDate: "2026-05-13T09:00:00Z", pdfNotes: null,
  },
];

const MOCK_RESULTS = {
  "1": [
    { id: "r1", studentName: "Rahul Sharma", rollNumber: "BS2024001", score: 18, totalMarks: 20, percentage: 90, timeSpent: 25, submittedAt: "2026-05-14T14:30:00Z", status: "passed" },
    { id: "r2", studentName: "Priya Nair", rollNumber: "BS2024002", score: 16, totalMarks: 20, percentage: 80, timeSpent: 28, submittedAt: "2026-05-14T15:00:00Z", status: "passed" },
    { id: "r3", studentName: "Arjun Reddy", rollNumber: "BS2024003", score: 12, totalMarks: 20, percentage: 60, timeSpent: 30, submittedAt: "2026-05-14T15:45:00Z", status: "failed" },
  ],
};

// ─── UTILITIES ────────────────────────────────────────────────────────────────
const uid = () => Math.random().toString(36).slice(2, 9);
const fmtDate = (iso) => {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};
const fmtDateTime = (iso) => {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) + ", " +
    d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
};

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { font-family: 'Segoe UI', 'Roboto', sans-serif; background: ${C.bg}; color: ${C.black}; }
    ::-webkit-scrollbar { width: 8px; height: 8px; }
    ::-webkit-scrollbar-track { background: ${C.bg}; }
    ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: ${C.lightGray}; }
    input::-webkit-outer-spin-button, input::-webkit-inner-spin-button { -webkit-appearance: none; }
    input[type=number] { -moz-appearance: textfield; }
    @keyframes fadeInScale { from { opacity:0; transform:scale(0.88); } to { opacity:1; transform:scale(1); } }
    @keyframes slideDown { from { opacity:0; transform:translateY(-12px); } to { opacity:1; transform:translateY(0); } }
    @keyframes chipIn { from { opacity:0; transform:scale(0); } to { opacity:1; transform:scale(1); } }
    @keyframes checkBounce { 0%{transform:scale(0)} 60%{transform:scale(1.15)} 100%{transform:scale(1)} }
    @keyframes progressSlide { 0%{transform:translateX(-100%)} 100%{transform:translateX(200%)} }
    @keyframes spin { to { transform: rotate(360deg); } }
    .card-hover { transition: transform 0.3s cubic-bezier(0.4,0,0.6,1), box-shadow 0.3s cubic-bezier(0.4,0,0.6,1), border-color 0.3s ease; }
    .card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,0.15) !important; border-color: ${C.primary} !important; }
    .btn-hover { transition: all 0.2s ease; cursor: pointer; }
    .btn-hover:hover { background: ${C.primaryAlpha}; }
    .stat-card-hover { transition: transform 0.3s ease, box-shadow 0.3s ease; cursor: default; }
    .stat-card-hover:hover { transform: translateY(-2px); box-shadow: 0 4px 8px rgba(0,0,0,0.16) !important; }
    select { cursor: pointer; }
    textarea { resize: vertical; font-family: inherit; }
  `}</style>
);

// ─── REUSABLE COMPONENTS ──────────────────────────────────────────────────────
const TextField = ({ label, value, onChange, type = "text", required, disabled, multiline, rows = 3, min, placeholder, helperText, error }) => {
  const [focused, setFocused] = useState(false);
  const hasVal = value !== "" && value !== undefined && value !== null;
  const floatLabel = focused || hasVal;
  const baseStyle = {
    position: "relative", width: "100%",
  };
  const inputStyle = {
    width: "100%", height: multiline ? "auto" : 56, padding: multiline ? "24px 14px 8px" : "20px 14px 8px",
    border: `${focused ? 2 : 1}px solid ${error ? C.error : focused ? C.primary : C.border}`,
    borderRadius: 8, fontSize: 16, color: disabled ? C.gray : C.black,
    background: disabled ? C.bg : C.white, outline: "none", fontFamily: "inherit",
    transition: "border 0.2s ease", display: "block", minHeight: multiline ? rows * 28 + 32 : "auto",
  };
  const labelStyle = {
    position: "absolute", left: 14, top: floatLabel ? 7 : 18, fontSize: floatLabel ? 11 : 16,
    color: error ? C.error : focused ? C.primary : C.gray, transition: "all 0.2s cubic-bezier(0,0,0.2,1)",
    pointerEvents: "none", background: disabled ? C.bg : C.white, padding: "0 2px",
    fontFamily: "inherit", lineHeight: 1,
  };
  return (
    <div style={baseStyle}>
      <label style={labelStyle}>{label}{required && <span style={{ color: C.error }}> *</span>}</label>
      {multiline
        ? <textarea value={value} onChange={e => onChange(e.target.value)} rows={rows} style={inputStyle} placeholder={focused ? placeholder : ""} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} disabled={disabled} />
        : <input type={type} value={value} onChange={e => onChange(e.target.value)} style={inputStyle} min={min} placeholder={focused ? placeholder : ""} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} disabled={disabled} />
      }
      {helperText && <div style={{ fontSize: 12, color: error ? C.error : C.gray, marginTop: 4, marginLeft: 14 }}>{helperText}</div>}
    </div>
  );
};

const SelectField = ({ label, value, onChange, options }) => {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <label style={{ position: "absolute", left: 14, top: value ? 7 : 18, fontSize: value ? 11 : 16, color: focused ? C.primary : C.gray, transition: "all 0.2s", pointerEvents: "none", background: C.white, padding: "0 2px", zIndex: 1, lineHeight: 1 }}>{label}</label>
      <select value={value} onChange={e => onChange(Number(e.target.value))} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{ width: "100%", height: 56, padding: "20px 36px 8px 14px", border: `${focused ? 2 : 1}px solid ${focused ? C.primary : C.border}`, borderRadius: 8, fontSize: 16, color: C.black, background: C.white, outline: "none", appearance: "none", fontFamily: "inherit" }}>
        {options.map((o, i) => <option key={i} value={i}>{o}</option>)}
      </select>
      <div style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}><Icon name="chevron" size={16} color={C.gray} /></div>
    </div>
  );
};

const Btn = ({ children, onClick, variant = "contained", color = "primary", size = "md", disabled, icon, style: s = {} }) => {
  const [hovered, setHov] = useState(false);
  const [pressed, setPrs] = useState(false);
  const heights = { sm: 36, md: 40, lg: 42 };
  const h = heights[size];
  const base = { display: "inline-flex", alignItems: "center", gap: 6, height: h, padding: `0 ${size === "sm" ? 14 : 20}px`, borderRadius: 8, fontSize: size === "sm" ? 13 : 14, fontWeight: 600, cursor: disabled ? "not-allowed" : "pointer", border: "none", fontFamily: "inherit", transition: "all 0.2s ease", transform: pressed ? "scale(0.96)" : hovered ? "translateY(-1px)" : "none", userSelect: "none" };
  const variants = {
    contained: { background: disabled ? C.border : hovered ? C.primaryDark : C.primary, color: disabled ? C.lightGray : C.white, boxShadow: disabled ? "none" : hovered ? "0 4px 8px rgba(25,118,210,0.4)" : "0 2px 4px rgba(25,118,210,0.3)" },
    outlined: { background: hovered ? C.primaryAlpha : "transparent", color: C.primary, border: `1.5px solid ${hovered ? C.primary : "rgba(25,118,210,0.5)"}` },
    text: { background: hovered ? C.primaryAlpha : "transparent", color: C.primary, border: "none" },
    ghost: { background: hovered ? "rgba(0,0,0,0.06)" : "transparent", color: C.gray, border: "none" },
    danger: { background: hovered ? "rgba(211,47,47,0.12)" : "transparent", color: C.error, border: "none" },
    "danger-outlined": { background: disabled ? C.border : hovered ? C.primaryDark : C.primary, color: C.white, boxShadow: "0 2px 4px rgba(0,0,0,0.2)" },
    white: { background: hovered ? "rgba(255,255,255,0.18)" : "transparent", color: C.white, border: "1px solid rgba(255,255,255,0.7)" },
  };
  return (
    <button style={{ ...base, ...variants[variant], ...s }} onClick={disabled ? undefined : onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => { setHov(false); setPrs(false); }} onMouseDown={() => setPrs(true)} onMouseUp={() => setPrs(false)} disabled={disabled}>
      {icon && <Icon name={icon} size={size === "sm" ? 14 : 16} color="currentColor" />}
      {children}
    </button>
  );
};

const Toggle = ({ checked, onChange }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div onClick={() => onChange(!checked)} style={{ position: "relative", width: 52, height: 28, background: checked ? "#81c784" : C.lightGray, borderRadius: 14, cursor: "pointer", transition: "background 0.2s ease", flexShrink: 0 }}>
        <div style={{ position: "absolute", top: 4, left: checked ? 28 : 4, width: 20, height: 20, borderRadius: "50%", background: C.white, transition: "left 0.2s cubic-bezier(0.4,0,0.2,1)", boxShadow: "0 2px 4px rgba(0,0,0,0.2)" }} />
      </div>
      <span style={{ fontSize: 13, fontWeight: 600, color: checked ? C.success : C.gray, minWidth: 28 }}>{checked ? "ON" : "OFF"}</span>
    </div>
  );
};

const Chip = ({ label, onDelete, variant = "outlined" }) => {
  const [hov, setHov] = useState(false);
  if (variant === "filled") return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 8, height: 32, padding: "0 12px", background: C.primary, color: C.white, borderRadius: 16, fontSize: 14, fontWeight: 500, animation: "chipIn 0.2s ease" }}>
      {label}
      {onDelete && <div onClick={onDelete} style={{ cursor: "pointer", opacity: hov ? 1 : 0.7, transition: "opacity 0.2s", display: "flex" }} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}><Icon name="x" size={14} color={C.white} /></div>}
    </div>
  );
  return (
    <div style={{ display: "inline-flex", alignItems: "center", height: 28, padding: "0 12px", background: "transparent", border: `1.5px solid ${C.primary}`, borderRadius: 14, fontSize: 13, fontWeight: 500, color: C.primary, animation: "chipIn 0.2s ease", transition: "all 0.2s ease" }}>
      {label}
    </div>
  );
};

const Dialog = ({ open, onClose, title, children, maxWidth = 600, actions }) => {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1300, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.5)", backdropFilter: "blur(2px)" }} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ width: `min(${maxWidth}px, calc(100vw - 32px))`, maxHeight: "90vh", background: C.white, borderRadius: 12, boxShadow: "0 11px 15px -7px rgba(0,0,0,0.2), 0 24px 38px 3px rgba(0,0,0,0.14)", display: "flex", flexDirection: "column", animation: "fadeInScale 0.22s ease" }}>
        <div style={{ padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `2px solid ${C.border}`, background: C.offWhite, borderRadius: "12px 12px 0 0", flexShrink: 0 }}>
          <span style={{ fontSize: 20, fontWeight: 600, color: C.black }}>{title}</span>
          <button onClick={onClose} style={{ width: 36, height: 36, borderRadius: "50%", border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: C.gray, transition: "background 0.2s" }} onMouseEnter={e => e.currentTarget.style.background = "rgba(0,0,0,0.08)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
            <Icon name="x" size={20} color={C.gray} />
          </button>
        </div>
        <div style={{ overflowY: "auto", flex: 1, padding: "28px 24px" }}>{children}</div>
        {actions && <div style={{ padding: "14px 24px", borderTop: `2px solid ${C.border}`, background: C.offWhite, borderRadius: "0 0 12px 12px", display: "flex", justifyContent: "flex-end", gap: 10, flexShrink: 0 }}>{actions}</div>}
      </div>
    </div>
  );
};

// ─── MCQ EDITOR ──────────────────────────────────────────────────────────────
const MCQEditor = ({ mcq, index, onChange, onDelete }) => {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ padding: 24, background: C.offWhite, border: `2px solid ${hov ? C.primary : C.border}`, borderRadius: 12, marginBottom: 24, transition: "all 0.3s ease", boxShadow: hov ? "0 4px 12px rgba(0,0,0,0.08)" : "none", animation: "slideDown 0.3s ease" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <span style={{ fontSize: 17, fontWeight: 600, color: C.black }}>Question {index + 1}</span>
        <button onClick={onDelete} style={{ width: 36, height: 36, border: `1px solid #ffcdd2`, borderRadius: 8, background: C.white, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: C.error, transition: "all 0.2s" }} onMouseEnter={e => { e.currentTarget.style.background = "#ffebee"; e.currentTarget.style.borderColor = C.error; }} onMouseLeave={e => { e.currentTarget.style.background = C.white; e.currentTarget.style.borderColor = "#ffcdd2"; }}>
          <Icon name="trash" size={16} color={C.error} />
        </button>
      </div>
      <div style={{ marginBottom: 16 }}>
        <TextField label="Question" value={mcq.question} onChange={v => onChange({ ...mcq, question: v })} multiline rows={3} placeholder="Enter your question here..." />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
        {mcq.options.map((opt, i) => (
          <TextField key={i} label={`Option ${i + 1}`} value={opt} onChange={v => { const opts = [...mcq.options]; opts[i] = v; onChange({ ...mcq, options: opts }); }} placeholder="Enter option text..." />
        ))}
      </div>
      <div style={{ display: "flex", gap: 12 }}>
        <div style={{ flex: 2 }}>
          <SelectField label="Correct Answer" value={mcq.correctAnswer} onChange={v => onChange({ ...mcq, correctAnswer: v })} options={["Option 1", "Option 2", "Option 3", "Option 4"]} />
        </div>
        <div style={{ flex: "0 0 140px" }}>
          <TextField label="Marks" value={mcq.marks} onChange={v => onChange({ ...mcq, marks: Math.max(1, parseInt(v) || 1) })} type="number" min={1} />
        </div>
      </div>
    </div>
  );
};

// ─── ASSIGNMENT FORM DIALOG ───────────────────────────────────────────────────
const emptyForm = () => ({ subjectName: "", sessionTitle: "", topics: [], mcqs: [], duration: 30, topicInput: "" });

const AssignmentFormDialog = ({ open, onClose, onSave, editing }) => {
  const [form, setForm] = useState(emptyForm());
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      if (editing) setForm({ ...editing, topicInput: "" });
      else setForm(emptyForm());
      setErrors({});
    }
  }, [open, editing]);

  const totalMarks = form.mcqs.reduce((s, m) => s + (parseInt(m.marks) || 0), 0);

  const addTopic = () => {
    const t = form.topicInput.trim();
    if (t && !form.topics.includes(t)) setForm(f => ({ ...f, topics: [...f.topics, t], topicInput: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.subjectName.trim()) e.subjectName = true;
    if (!form.sessionTitle.trim()) e.sessionTitle = true;
    if (!form.duration || form.duration < 1) e.duration = true;
    if (form.topics.length === 0) e.topics = "Add at least one topic";
    if (form.mcqs.length === 0) e.mcqs = "Add at least one MCQ";
    form.mcqs.forEach((m, i) => {
      if (!m.question.trim() || m.options.some(o => !o.trim())) e[`mcq_${i}`] = true;
    });
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    const now = new Date().toISOString();
    const asgn = { ...form, totalMarks, topicInput: undefined, id: editing ? editing.id : uid(), createdDate: editing ? editing.createdDate : now, isEnabled: editing ? editing.isEnabled : true, pdfNotes: editing ? editing.pdfNotes : null };
    delete asgn.topicInput;
    onSave(asgn);
  };

  return (
    <Dialog open={open} onClose={onClose} title={editing ? "Edit Assignment" : "Create New Assignment"} maxWidth={900}
      actions={<>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={handleSave}>{editing ? "Update Assignment" : "Create Assignment"}</Btn>
      </>}>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <TextField label="Subject Name" value={form.subjectName} onChange={v => setForm(f => ({ ...f, subjectName: v }))} required error={errors.subjectName} />
          <TextField label="Session Title" value={form.sessionTitle} onChange={v => setForm(f => ({ ...f, sessionTitle: v }))} required error={errors.sessionTitle} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <TextField label="Duration (minutes)" value={form.duration} onChange={v => setForm(f => ({ ...f, duration: v }))} type="number" min={1} error={errors.duration} />
          <TextField label="Total Marks" value={totalMarks} onChange={() => {}} disabled helperText="Auto-calculated from MCQs" />
        </div>

        {/* Topics */}
        <div>
          <div style={{ fontSize: 15, fontWeight: 600, color: C.black, marginBottom: 12 }}>Topics</div>
          <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
            <div style={{ flex: 1 }}>
              <TextField label="Add Topic" value={form.topicInput} onChange={v => setForm(f => ({ ...f, topicInput: v }))} />
            </div>
            <Btn icon="plus" variant="outlined" onClick={addTopic} style={{ height: 56, alignSelf: "stretch" }}>Add</Btn>
          </div>
          {errors.topics && <div style={{ color: C.error, fontSize: 12, marginBottom: 8 }}>{errors.topics}</div>}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, minHeight: 44, padding: 12, background: C.offWhite, border: `1px dashed ${C.border}`, borderRadius: 8 }}>
            {form.topics.length === 0 && <span style={{ fontSize: 14, color: C.lightGray, alignSelf: "center" }}>No topics added yet</span>}
            {form.topics.map((t, i) => (
              <Chip key={t} label={t} variant="filled" onDelete={() => setForm(f => ({ ...f, topics: f.topics.filter((_, j) => j !== i) }))} />
            ))}
          </div>
        </div>

        {/* MCQs */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, paddingBottom: 12, borderBottom: `2px solid ${C.border}` }}>
            <span style={{ fontSize: 20, fontWeight: 600, color: C.black }}>MCQs</span>
            <Btn icon="plus" onClick={() => setForm(f => ({ ...f, mcqs: [...f.mcqs, { id: uid(), question: "", options: ["", "", "", ""], correctAnswer: 0, marks: 1 }] }))}>Add MCQ</Btn>
          </div>
          {errors.mcqs && <div style={{ color: C.error, fontSize: 12, marginBottom: 12 }}>{errors.mcqs}</div>}
          {form.mcqs.map((mcq, i) => (
            <MCQEditor key={mcq.id} mcq={mcq} index={i} onChange={updated => setForm(f => ({ ...f, mcqs: f.mcqs.map((m, j) => j === i ? updated : m) }))} onDelete={() => setForm(f => ({ ...f, mcqs: f.mcqs.filter((_, j) => j !== i) }))} />
          ))}
          {form.mcqs.length === 0 && <div style={{ textAlign: "center", color: C.gray, fontSize: 14, padding: "24px 0" }}>No MCQs yet. Click "Add MCQ" to start.</div>}
        </div>
      </div>
    </Dialog>
  );
};

// ─── NOTES UPLOAD DIALOG ──────────────────────────────────────────────────────
const NotesUploadDialog = ({ open, onClose, assignment, onUploaded }) => {
  const [state, setState] = useState("initial"); // initial | selected | uploading | success
  const [file, setFile] = useState(null);

  useEffect(() => { if (open) { setState("initial"); setFile(null); } }, [open]);

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (f && f.type === "application/pdf") { setFile(f); setState("selected"); }
  };

  const handleUpload = () => {
    setState("uploading");
    setTimeout(() => { setState("success"); setTimeout(() => { onUploaded(file.name); onClose(); }, 1500); }, 2000);
  };

  return (
    <Dialog open={open} onClose={onClose} title={`Upload Notes${assignment ? ` — ${assignment.sessionTitle}` : ""}`} maxWidth={520}
      actions={state === "initial" || state === "selected" ? <><Btn variant="ghost" onClick={onClose}>Cancel</Btn>{state === "selected" && <Btn onClick={handleUpload} icon="upload">Upload</Btn>}</> : null}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 240, gap: 20, textAlign: "center" }}>
        {state === "initial" && <>
          <div style={{ color: C.lightGray }}><Icon name="upload" size={56} color={C.lightGray} /></div>
          <div style={{ fontSize: 15, color: C.gray }}>Upload PDF notes for this session</div>
          <label style={{ display: "inline-flex", alignItems: "center", gap: 10, height: 48, padding: "0 32px", background: C.primary, color: C.white, borderRadius: 24, fontSize: 15, fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 8px rgba(25,118,210,0.3)", transition: "all 0.3s ease" }} onMouseEnter={e => { e.currentTarget.style.background = C.primaryDark; e.currentTarget.style.transform = "translateY(-2px)"; }} onMouseLeave={e => { e.currentTarget.style.background = C.primary; e.currentTarget.style.transform = "none"; }}>
            <Icon name="file" size={20} color={C.white} /> Choose PDF File
            <input type="file" accept=".pdf" style={{ display: "none" }} onChange={handleFile} />
          </label>
        </>}
        {state === "selected" && <>
          <div style={{ width: 80, height: 80, borderRadius: "50%", background: C.infoLight, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="file" size={40} color={C.primary} /></div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 600, color: C.black, marginBottom: 4 }}>{file?.name}</div>
            <div style={{ fontSize: 14, color: C.gray }}>{file ? (file.size / 1048576).toFixed(2) + " MB" : ""}</div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <label style={{ display: "inline-flex", alignItems: "center", gap: 6, height: 40, padding: "0 20px", background: C.white, color: C.primary, border: `1.5px solid ${C.primary}`, borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
              Change File <input type="file" accept=".pdf" style={{ display: "none" }} onChange={handleFile} />
            </label>
          </div>
        </>}
        {state === "uploading" && <>
          <div style={{ fontSize: 15, fontWeight: 500, color: C.black, marginBottom: 8 }}>Uploading...</div>
          <div style={{ width: "100%", maxWidth: 360, height: 6, background: C.border, borderRadius: 3, overflow: "hidden" }}>
            <div style={{ height: "100%", width: "40%", background: `linear-gradient(90deg, ${C.primary} 0%, ${C.primaryLight} 100%)`, borderRadius: 3, animation: "progressSlide 1.5s infinite" }} />
          </div>
        </>}
        {state === "success" && <>
          <div style={{ animation: "checkBounce 0.4s ease" }}><Icon name="check" size={56} color={C.success} /></div>
          <div style={{ fontSize: 18, fontWeight: 600, color: C.success }}>Notes uploaded successfully!</div>
        </>}
      </div>
    </Dialog>
  );
};

// ─── RESULTS DIALOG ───────────────────────────────────────────────────────────
const ResultsDialog = ({ open, onClose, assignment }) => {
  const results = assignment ? (MOCK_RESULTS[assignment.id] || []) : [];
  const passed = results.filter(r => r.status === "passed").length;
  const avg = results.length ? Math.round(results.reduce((s, r) => s + r.percentage, 0) / results.length) : 0;

  const pctColor = (p) => p >= 90 ? C.success : p >= 75 ? C.primary : p >= 60 ? C.warning : C.error;

  return (
    <Dialog open={open} onClose={onClose} title={`Student Results${assignment ? ` — ${assignment.sessionTitle}` : ""}`} maxWidth={960}
      actions={<><Btn variant="outlined" icon="download">Export CSV</Btn><Btn onClick={onClose}>Close</Btn></>}>
      {/* Summary */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, padding: 20, background: "linear-gradient(135deg, #f5f5f5 0%, #fafafa 100%)", border: `1px solid ${C.border}`, borderRadius: 8, marginBottom: 24, boxShadow: "inset 0 2px 4px rgba(0,0,0,0.04)" }}>
        {[["Total Attempts", results.length, C.black], ["Passed", passed, C.success], ["Avg Score", avg + "%", C.primary]].map(([label, val, color]) => (
          <div key={label} style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: C.gray, letterSpacing: "0.5px", textTransform: "uppercase", marginBottom: 8 }}>{label}</div>
            <div style={{ fontSize: 40, fontWeight: 300, color, lineHeight: 1 }}>{val}</div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div style={{ border: `1px solid ${C.border}`, borderRadius: 8, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
        <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: 0, background: C.white }}>
          <thead>
            <tr style={{ background: C.offWhite, borderBottom: `2px solid ${C.border}` }}>
              {["Roll No.", "Student Name", "Score", "Percentage", "Time", "Status", "Submitted"].map(h => (
                <th key={h} style={{ padding: "16px 12px", fontSize: 12, fontWeight: 700, color: C.darkGray, textTransform: "uppercase", letterSpacing: "0.5px", textAlign: h === "Roll No." || h === "Student Name" || h === "Submitted" ? "left" : "center", borderBottom: `2px solid ${C.border}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {results.length === 0 ? (
              <tr><td colSpan={7} style={{ padding: "60px 24px", textAlign: "center" }}>
                <div style={{ color: C.lightGray, marginBottom: 12 }}><Icon name="users" size={40} color={C.lightGray} /></div>
                <div style={{ fontSize: 15, color: C.gray, marginBottom: 8 }}>No submissions yet</div>
                <div style={{ fontSize: 13, color: C.lightGray }}>Student results will appear here after they complete the assignment</div>
              </td></tr>
            ) : results.map((r, i) => (
              <tr key={r.id} style={{ borderBottom: `1px solid ${i < results.length - 1 ? C.bg : "transparent"}`, transition: "background 0.2s" }} onMouseEnter={e => e.currentTarget.style.background = C.offWhite} onMouseLeave={e => e.currentTarget.style.background = ""}>
                <td style={{ padding: "16px 12px", fontSize: 14, color: C.black }}>{r.rollNumber}</td>
                <td style={{ padding: "16px 12px", fontSize: 14, fontWeight: 500, color: C.black }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    {r.percentage >= 90 && <Icon name="trophy" size={14} color={C.gold} />}
                    {r.studentName}
                  </div>
                </td>
                <td style={{ padding: "16px 12px", textAlign: "center", fontWeight: 600, fontSize: 14 }}>{r.score}/{r.totalMarks}</td>
                <td style={{ padding: "16px 12px", textAlign: "center", fontSize: 15, fontWeight: 700, color: pctColor(r.percentage) }}>{r.percentage}%</td>
                <td style={{ padding: "16px 12px", textAlign: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 4, fontSize: 13, color: C.gray }}>
                    <Icon name="clock" size={13} color={C.gray} />{r.timeSpent} min
                  </div>
                </td>
                <td style={{ padding: "16px 12px", textAlign: "center" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", height: 26, padding: "0 10px", borderRadius: 13, fontSize: 11, fontWeight: 700, letterSpacing: "0.5px", textTransform: "uppercase", background: r.status === "passed" ? "#c8e6c9" : "#ffcdd2", color: r.status === "passed" ? "#1b5e20" : "#b71c1c", border: `1px solid ${r.status === "passed" ? "#81c784" : "#e57373"}` }}>
                    {r.status}
                  </span>
                </td>
                <td style={{ padding: "16px 12px", fontSize: 13, color: C.gray }}>{fmtDateTime(r.submittedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Dialog>
  );
};

// ─── ASSIGNMENT CARD ──────────────────────────────────────────────────────────
const AssignmentCard = ({ assignment, onEdit, onDelete, onToggle, onUploadNotes, onResults }) => {
  const [delConfirm, setDelConfirm] = useState(false);
  return (
    <div className="card-hover" style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.08)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{ padding: "20px 20px 14px", borderBottom: `1px solid ${C.bg}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 19, fontWeight: 600, color: C.black, marginBottom: 6, lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{assignment.subjectName}</div>
            <div style={{ fontSize: 13, color: C.gray, lineHeight: 1.5 }}>{assignment.sessionTitle}</div>
          </div>
          <Toggle checked={assignment.isEnabled} onChange={() => onToggle(assignment.id)} />
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "14px 20px", flex: 1 }}>
        {/* Topics */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
          {assignment.topics.map(t => <Chip key={t} label={t} />)}
        </div>
        {/* Stats */}
        <div style={{ display: "flex", gap: 24, paddingTop: 14, borderTop: `1px solid ${C.bg}` }}>
          {[
            [assignment.mcqs.length, "Questions"],
            [assignment.duration, "mins"],
            [assignment.totalMarks, "marks"],
          ].map(([num, unit]) => (
            <div key={unit} style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: C.black }}>{num}</span>
              <span style={{ fontSize: 13, color: C.gray }}>{unit}</span>
            </div>
          ))}
        </div>
        {/* Date */}
        <div style={{ fontSize: 12, color: "#9e9e9e", marginTop: 12 }}>Created: {fmtDate(assignment.createdDate)}</div>
        {/* Notes badge */}
        {assignment.pdfNotes && (
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, height: 28, padding: "0 12px", border: `1.5px solid ${C.success}`, borderRadius: 14, color: C.success, fontSize: 13, fontWeight: 500, marginTop: 10 }}>
            <Icon name="file" size={13} color={C.success} /> Notes Uploaded
          </div>
        )}
      </div>

      {/* Actions */}
      <div style={{ padding: "10px 14px 14px", background: C.offWhite, borderTop: `1px solid #f0f0f0`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 6 }}>
          <button onClick={() => onEdit(assignment)} title="Edit" style={{ width: 38, height: 38, borderRadius: "50%", border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: C.primary, transition: "all 0.2s" }} onMouseEnter={e => { e.currentTarget.style.background = C.primaryAlpha; e.currentTarget.style.transform = "scale(1.1)"; }} onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "scale(1)"; }}>
            <Icon name="edit" size={17} color={C.primary} />
          </button>
          {!delConfirm
            ? <button onClick={() => setDelConfirm(true)} title="Delete" style={{ width: 38, height: 38, borderRadius: "50%", border: "none", background: "transparent", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }} onMouseEnter={e => { e.currentTarget.style.background = "rgba(211,47,47,0.08)"; e.currentTarget.style.transform = "scale(1.1)"; }} onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "scale(1)"; }}>
                <Icon name="trash" size={17} color={C.error} />
              </button>
            : <div style={{ display: "flex", alignItems: "center", gap: 4, background: "#fff3e0", borderRadius: 8, padding: "0 8px", height: 38 }}>
                <span style={{ fontSize: 12, color: C.warning }}>Delete?</span>
                <button onClick={() => onDelete(assignment.id)} style={{ fontSize: 12, fontWeight: 700, color: C.error, border: "none", background: "none", cursor: "pointer", padding: "0 4px" }}>Yes</button>
                <button onClick={() => setDelConfirm(false)} style={{ fontSize: 12, color: C.gray, border: "none", background: "none", cursor: "pointer", padding: "0 4px" }}>No</button>
              </div>
          }
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn variant="text" size="sm" icon="file" onClick={() => onUploadNotes(assignment)}>
            {assignment.pdfNotes ? "Update Notes" : "Upload Notes"}
          </Btn>
          <Btn variant="outlined" size="sm" icon="users" onClick={() => onResults(assignment)}>Results</Btn>
        </div>
      </div>
    </div>
  );
};

// ─── STAT CARD ────────────────────────────────────────────────────────────────
const StatCard = ({ label, value, iconBg, iconColor, valueColor }) => (
  <div className="stat-card-hover" style={{ background: C.white, borderRadius: 8, boxShadow: "0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)", height: 112, padding: 20, display: "flex", alignItems: "center", gap: 16 }}>
    <div style={{ width: 56, height: 56, borderRadius: "50%", background: iconBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <Icon name="trending" size={26} color={iconColor} />
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ fontSize: 13, color: C.gray, letterSpacing: "0.25px" }}>{label}</div>
      <div style={{ fontSize: 36, fontWeight: 400, color: valueColor, lineHeight: 1.1, letterSpacing: "-0.5px", transition: "all 0.3s ease" }}>{value}</div>
    </div>
  </div>
);

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [assignments, setAssignments] = useState(INITIAL_ASSIGNMENTS);
  const [tab, setTab] = useState(0);
  const [formOpen, setFormOpen] = useState(false);
  const [editingAsgn, setEditingAsgn] = useState(null);
  const [notesAsgn, setNotesAsgn] = useState(null);
  const [resultsAsgn, setResultsAsgn] = useState(null);

  const total = assignments.length;
  const activeCount = assignments.filter(a => a.isEnabled).length;
  const inactiveCount = total - activeCount;

  const filtered = assignments.filter(a => tab === 0 ? true : tab === 1 ? a.isEnabled : !a.isEnabled);

  const openCreate = () => { setEditingAsgn(null); setFormOpen(true); };
  const openEdit = (a) => { setEditingAsgn(a); setFormOpen(true); };
  const handleSave = (a) => {
    if (editingAsgn) setAssignments(prev => prev.map(x => x.id === a.id ? a : x));
    else setAssignments(prev => [a, ...prev]);
    setFormOpen(false);
  };
  const handleDelete = (id) => setAssignments(prev => prev.filter(a => a.id !== id));
  const handleToggle = (id) => setAssignments(prev => prev.map(a => a.id === id ? { ...a, isEnabled: !a.isEnabled } : a));
  const handleUploaded = (filename) => setAssignments(prev => prev.map(a => a.id === notesAsgn?.id ? { ...a, pdfNotes: filename } : a));

  return (
    <>
      <GlobalStyle />

      {/* App Bar */}
      <header style={{ position: "fixed", top: 0, left: 0, right: 0, height: 64, background: "linear-gradient(135deg, #1976d2 0%, #1565c0 100%)", boxShadow: "0 2px 4px -1px rgba(0,0,0,0.2), 0 4px 5px 0 rgba(0,0,0,0.14)", zIndex: 1100, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Icon name="graduation" size={30} color={C.white} />
          <span style={{ fontSize: 20, fontWeight: 500, color: C.white, letterSpacing: "0.15px" }}>BodhaSoft Admin Panel</span>
        </div>
        <Btn variant="white" icon="plus" onClick={openCreate}>Create Assignment</Btn>
      </header>

      {/* Main */}
      <main style={{ maxWidth: 1536, margin: "0 auto", padding: "88px 24px 40px" }}>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginBottom: 32 }}>
          <StatCard label="Total Assignments" value={total} iconBg="#e3f2fd" iconColor={C.primary} valueColor={C.black} />
          <StatCard label="Active (ON)" value={activeCount} iconBg="#e8f5e9" iconColor={C.success} valueColor={C.success} />
          <StatCard label="Inactive (OFF)" value={inactiveCount} iconBg="#fff3e0" iconColor={C.warning} valueColor="#ed6c02" />
        </div>

        {/* Tabs + Cards */}
        <div style={{ background: C.white, borderRadius: 8, boxShadow: "0 2px 4px rgba(0,0,0,0.1)", overflow: "hidden" }}>
          {/* Tabs */}
          <div style={{ display: "flex", borderBottom: `1px solid ${C.border}`, background: C.white }}>
            {[["All", total], ["Active", activeCount], ["Inactive", inactiveCount]].map(([name, count], i) => (
              <button key={i} onClick={() => setTab(i)} style={{ position: "relative", height: 48, padding: "0 24px", border: "none", background: "transparent", cursor: "pointer", fontSize: 14, fontWeight: tab === i ? 600 : 500, color: tab === i ? C.primary : C.gray, letterSpacing: "0.4px", transition: "all 0.2s", opacity: tab === i ? 1 : 0.8, fontFamily: "inherit" }}
                onMouseEnter={e => { if (tab !== i) e.currentTarget.style.background = "rgba(25,118,210,0.04)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}>
                {name} ({count})
                {tab === i && <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 3, background: C.primary, borderRadius: "3px 3px 0 0" }} />}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div style={{ padding: 28 }}>
            {filtered.length === 0
              ? <div style={{ width: "100%", background: C.infoLight, border: `1px solid #90caf9`, borderLeft: `4px solid ${C.primary}`, borderRadius: 8, padding: "14px 20px", display: "flex", alignItems: "center", gap: 12 }}>
                  <Icon name="info" size={22} color={C.primary} />
                  <span style={{ fontSize: 14, color: "#0d47a1" }}>No assignments found. Click 'Create Assignment' to add one.</span>
                </div>
              : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24, alignItems: "start" }}>
                  {filtered.map(a => (
                    <AssignmentCard key={a.id} assignment={a} onEdit={openEdit} onDelete={handleDelete} onToggle={handleToggle} onUploadNotes={setNotesAsgn} onResults={setResultsAsgn} />
                  ))}
                </div>
            }
          </div>
        </div>
      </main>

      {/* Dialogs */}
      <AssignmentFormDialog open={formOpen} onClose={() => setFormOpen(false)} onSave={handleSave} editing={editingAsgn} />
      <NotesUploadDialog open={!!notesAsgn} onClose={() => setNotesAsgn(null)} assignment={notesAsgn} onUploaded={handleUploaded} />
      <ResultsDialog open={!!resultsAsgn} onClose={() => setResultsAsgn(null)} assignment={resultsAsgn} />
    </>
  );
}
