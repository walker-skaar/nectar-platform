import { useState, useEffect, useRef } from "react";

// ─── DESIGN TOKENS ──────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Mono:wght@300;400;500&family=Sora:wght@300;400;500;600&display=swap');

  :root {
    --bg: #0D0F0E;
    --bg2: #131614;
    --bg3: #1A1D1B;
    --border: #252926;
    --border2: #2E3330;
    --text: #E8EDE9;
    --text2: #8A9690;
    --text3: #5A6460;
    --accent: #B8F5C8;
    --accent2: #7EDCA0;
    --accent-dim: rgba(184,245,200,0.08);
    --accent-dim2: rgba(184,245,200,0.15);
    --amber: #F5D67A;
    --amber-dim: rgba(245,214,122,0.1);
    --red: #F5847A;
    --red-dim: rgba(245,132,122,0.1);
    --blue: #7AB8F5;
    --blue-dim: rgba(122,184,245,0.1);
    --font-display: 'Instrument Serif', serif;
    --font-body: 'Sora', sans-serif;
    --font-mono: 'DM Mono', monospace;
    --radius: 8px;
    --radius2: 12px;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: var(--bg); color: var(--text); font-family: var(--font-body); }

  .app { display: flex; height: 100vh; overflow: hidden; }

  /* SIDEBAR */
  .sidebar {
    width: 240px; min-width: 240px; background: var(--bg2);
    border-right: 1px solid var(--border); display: flex; flex-direction: column;
    padding: 0; overflow: hidden;
  }
  .sidebar-logo {
    padding: 20px 20px 16px;
    border-bottom: 1px solid var(--border);
    font-family: var(--font-display); font-size: 22px; color: var(--accent);
    letter-spacing: -0.5px;
  }
  .sidebar-logo span { color: var(--text2); font-size: 11px; font-family: var(--font-mono); display: block; margin-top: 2px; font-style: italic; }
  .sidebar-section { padding: 16px 12px 8px; }
  .sidebar-label { font-size: 9px; letter-spacing: 2px; text-transform: uppercase; color: var(--text3); font-family: var(--font-mono); padding: 0 8px 8px; }
  .sidebar-item {
    display: flex; align-items: center; gap: 10px; padding: 8px 10px;
    border-radius: var(--radius); cursor: pointer; font-size: 13px; color: var(--text2);
    transition: all 0.15s; margin-bottom: 2px; font-weight: 400;
  }
  .sidebar-item:hover { background: var(--bg3); color: var(--text); }
  .sidebar-item.active { background: var(--accent-dim); color: var(--accent); }
  .sidebar-item .icon { width: 16px; text-align: center; font-size: 14px; }
  .sidebar-item .badge {
    margin-left: auto; background: var(--accent-dim2); color: var(--accent2);
    font-size: 10px; font-family: var(--font-mono); padding: 1px 6px; border-radius: 99px;
  }
  .sidebar-divider { border: none; border-top: 1px solid var(--border); margin: 8px 12px; }
  .sidebar-bottom { margin-top: auto; padding: 16px 12px; border-top: 1px solid var(--border); }
  .user-chip {
    display: flex; align-items: center; gap: 10px; padding: 8px 10px;
    border-radius: var(--radius); background: var(--bg3); cursor: pointer;
  }
  .user-avatar {
    width: 28px; height: 28px; border-radius: 50%; background: var(--accent);
    display: flex; align-items: center; justify-content: center;
    font-size: 11px; font-weight: 600; color: var(--bg); font-family: var(--font-mono);
  }
  .user-name { font-size: 12px; color: var(--text); font-weight: 500; }
  .user-role { font-size: 10px; color: var(--text3); font-family: var(--font-mono); }

  /* MAIN */
  .main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
  .topbar {
    height: 56px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; padding: 0 24px; gap: 16px;
    background: var(--bg2);
  }
  .topbar-title { font-size: 14px; color: var(--text2); font-family: var(--font-mono); }
  .topbar-title b { color: var(--text); font-weight: 500; }
  .topbar-actions { margin-left: auto; display: flex; gap: 8px; }
  .btn {
    display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px;
    border-radius: var(--radius); font-size: 12px; font-weight: 500; cursor: pointer;
    border: none; transition: all 0.15s; font-family: var(--font-body); letter-spacing: 0.2px;
  }
  .btn-primary { background: var(--accent); color: var(--bg); }
  .btn-primary:hover { background: var(--accent2); }
  .btn-ghost { background: transparent; color: var(--text2); border: 1px solid var(--border2); }
  .btn-ghost:hover { background: var(--bg3); color: var(--text); }
  .btn-sm { padding: 5px 10px; font-size: 11px; }
  .btn-amber { background: var(--amber-dim); color: var(--amber); border: 1px solid rgba(245,214,122,0.2); }
  .btn-amber:hover { background: rgba(245,214,122,0.18); }
  .btn-blue { background: var(--blue-dim); color: var(--blue); border: 1px solid rgba(122,184,245,0.2); }
  .btn-blue:hover { background: rgba(122,184,245,0.18); }

  .content { flex: 1; overflow-y: auto; }

  /* PIPELINE VIEW */
  .pipeline-header { padding: 28px 32px 20px; }
  .page-title { font-family: var(--font-display); font-size: 30px; color: var(--text); font-style: italic; margin-bottom: 4px; }
  .page-subtitle { font-size: 12px; color: var(--text3); font-family: var(--font-mono); }

  .stats-row { display: grid; grid-template-columns: repeat(4,1fr); gap: 12px; padding: 0 32px 24px; }
  .stat-card {
    background: var(--bg2); border: 1px solid var(--border);
    border-radius: var(--radius2); padding: 16px 20px;
  }
  .stat-label { font-size: 10px; color: var(--text3); letter-spacing: 1.5px; text-transform: uppercase; font-family: var(--font-mono); margin-bottom: 8px; }
  .stat-value { font-size: 26px; font-family: var(--font-display); color: var(--text); }
  .stat-value.green { color: var(--accent); }
  .stat-sub { font-size: 11px; color: var(--text3); font-family: var(--font-mono); margin-top: 4px; }

  /* KANBAN */
  .kanban { display: flex; gap: 16px; padding: 0 32px 32px; overflow-x: auto; }
  .kanban-col { min-width: 260px; max-width: 260px; }
  .kanban-col-header {
    display: flex; align-items: center; gap: 8px; margin-bottom: 12px;
    font-size: 11px; font-weight: 600; letter-spacing: 0.5px; color: var(--text2);
    font-family: var(--font-mono);
  }
  .kanban-col-header .dot { width: 8px; height: 8px; border-radius: 50%; }
  .kanban-col-header .count { margin-left: auto; color: var(--text3); }

  .deal-card {
    background: var(--bg2); border: 1px solid var(--border);
    border-radius: var(--radius2); padding: 14px 16px; margin-bottom: 8px;
    cursor: pointer; transition: all 0.15s;
  }
  .deal-card:hover { border-color: var(--border2); background: var(--bg3); transform: translateY(-1px); }
  .deal-card.selected { border-color: var(--accent); background: var(--accent-dim); }
  .deal-name { font-size: 13px; font-weight: 500; color: var(--text); margin-bottom: 4px; }
  .deal-entity { font-size: 11px; color: var(--text3); font-family: var(--font-mono); margin-bottom: 10px; }
  .deal-meta { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .deal-amount { font-size: 13px; font-family: var(--font-mono); color: var(--accent); font-weight: 500; }
  .deal-type-badge {
    font-size: 10px; padding: 2px 7px; border-radius: 99px; font-family: var(--font-mono);
  }
  .badge-pref { background: var(--blue-dim); color: var(--blue); }
  .badge-cfa { background: var(--amber-dim); color: var(--amber); }
  .deal-dscr { font-size: 10px; color: var(--text3); font-family: var(--font-mono); margin-left: auto; }
  .deal-dscr.ok { color: var(--accent2); }
  .deal-dscr.warn { color: var(--amber); }

  /* DEAL DETAIL PANEL */
  .detail-panel {
    width: 480px; min-width: 480px; background: var(--bg2);
    border-left: 1px solid var(--border); display: flex; flex-direction: column;
    overflow: hidden;
  }
  .detail-header {
    padding: 20px 24px 16px; border-bottom: 1px solid var(--border);
  }
  .detail-deal-name { font-family: var(--font-display); font-size: 22px; font-style: italic; color: var(--text); margin-bottom: 2px; }
  .detail-meta-row { display: flex; gap: 8px; align-items: center; margin-bottom: 14px; flex-wrap: wrap; }
  .detail-tabs { display: flex; gap: 2px; }
  .detail-tab {
    padding: 6px 14px; border-radius: 6px; font-size: 12px; cursor: pointer;
    color: var(--text3); transition: all 0.15s; font-weight: 400; border: none; background: none;
    font-family: var(--font-body);
  }
  .detail-tab.active { background: var(--bg3); color: var(--text); }
  .detail-content { flex: 1; overflow-y: auto; padding: 20px 24px; }

  /* SECTIONS */
  .section-title {
    font-size: 10px; letter-spacing: 2px; text-transform: uppercase;
    color: var(--text3); font-family: var(--font-mono); margin-bottom: 12px;
    padding-bottom: 8px; border-bottom: 1px solid var(--border);
  }
  .field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; }
  .field-grid-3 { grid-template-columns: 1fr 1fr 1fr; }
  .field { }
  .field-label { font-size: 10px; color: var(--text3); font-family: var(--font-mono); margin-bottom: 4px; letter-spacing: 0.5px; }
  .field-value { font-size: 13px; color: var(--text); font-weight: 400; }
  .field-value.mono { font-family: var(--font-mono); }
  .field-value.green { color: var(--accent); }
  .field-value.amber { color: var(--amber); }
  .field-value.red { color: var(--red); }

  /* METRICS BAR */
  .metrics-bar {
    background: var(--bg3); border: 1px solid var(--border);
    border-radius: var(--radius2); padding: 14px 16px; margin-bottom: 16px;
  }
  .metrics-row { display: flex; gap: 20px; }
  .metric { text-align: center; flex: 1; }
  .metric-val { font-size: 20px; font-family: var(--font-display); color: var(--text); }
  .metric-val.green { color: var(--accent); }
  .metric-val.amber { color: var(--amber); }
  .metric-val.red { color: var(--red); }
  .metric-label { font-size: 9px; color: var(--text3); font-family: var(--font-mono); letter-spacing: 1px; text-transform: uppercase; margin-top: 2px; }
  .metric-divider { width: 1px; background: var(--border); }

  /* STRESS TESTS */
  .stress-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 16px; }
  .stress-item {
    background: var(--bg3); border: 1px solid var(--border);
    border-radius: var(--radius); padding: 10px 14px;
    display: flex; flex-direction: column; gap: 4px;
  }
  .stress-label { font-size: 10px; color: var(--text3); font-family: var(--font-mono); }
  .stress-value { font-size: 14px; font-family: var(--font-mono); font-weight: 500; }
  .stress-result { font-size: 10px; font-family: var(--font-mono); }
  .pass { color: var(--accent); }
  .fail { color: var(--red); }
  .warn-color { color: var(--amber); }

  /* DOCS */
  .doc-list { display: flex; flex-direction: column; gap: 8px; }
  .doc-item {
    display: flex; align-items: center; gap: 10px; padding: 10px 14px;
    background: var(--bg3); border: 1px solid var(--border);
    border-radius: var(--radius); cursor: pointer;
    transition: all 0.15s;
  }
  .doc-item:hover { border-color: var(--border2); }
  .doc-icon { font-size: 16px; }
  .doc-name { font-size: 12px; color: var(--text); flex: 1; }
  .doc-meta { font-size: 10px; color: var(--text3); font-family: var(--font-mono); }
  .doc-status { font-size: 10px; font-family: var(--font-mono); padding: 2px 7px; border-radius: 99px; }
  .status-extracted { background: var(--accent-dim); color: var(--accent); }
  .status-pending { background: var(--amber-dim); color: var(--amber); }
  .status-signed { background: var(--blue-dim); color: var(--blue); }

  /* UPLOAD ZONE */
  .upload-zone {
    border: 1.5px dashed var(--border2); border-radius: var(--radius2);
    padding: 24px; text-align: center; cursor: pointer;
    transition: all 0.15s; margin-bottom: 16px;
  }
  .upload-zone:hover { border-color: var(--accent); background: var(--accent-dim); }
  .upload-zone-icon { font-size: 24px; margin-bottom: 8px; }
  .upload-zone-text { font-size: 12px; color: var(--text2); }
  .upload-zone-sub { font-size: 11px; color: var(--text3); margin-top: 4px; font-family: var(--font-mono); }

  /* QUOTE OPTIONS */
  .quote-option {
    background: var(--bg3); border: 1.5px solid var(--border);
    border-radius: var(--radius2); padding: 16px 18px; margin-bottom: 10px;
    cursor: pointer; transition: all 0.15s;
  }
  .quote-option:hover { border-color: var(--border2); }
  .quote-option.selected { border-color: var(--accent); background: var(--accent-dim); }
  .quote-header { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
  .quote-name { font-size: 14px; font-weight: 600; color: var(--text); flex: 1; }
  .quote-irr { font-family: var(--font-mono); font-size: 14px; color: var(--accent); }
  .quote-details { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; }
  .quote-field-label { font-size: 9px; color: var(--text3); font-family: var(--font-mono); letter-spacing: 0.5px; margin-bottom: 2px; }
  .quote-field-val { font-size: 13px; font-family: var(--font-mono); color: var(--text); }

  /* AI EXTRACT */
  .extract-result {
    background: var(--bg3); border: 1px solid var(--border);
    border-radius: var(--radius2); padding: 16px; margin-bottom: 16px;
  }
  .extract-header { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; }
  .extract-badge {
    font-size: 9px; letter-spacing: 1.5px; text-transform: uppercase;
    color: var(--accent); background: var(--accent-dim); padding: 2px 8px;
    border-radius: 99px; font-family: var(--font-mono);
  }
  .extract-source { font-size: 11px; color: var(--text3); font-family: var(--font-mono); }

  /* ACTIVITY */
  .activity-list { display: flex; flex-direction: column; }
  .activity-item { display: flex; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--border); }
  .activity-item:last-child { border-bottom: none; }
  .activity-dot { width: 8px; height: 8px; border-radius: 50%; margin-top: 4px; flex-shrink: 0; }
  .activity-body { }
  .activity-action { font-size: 12px; color: var(--text); }
  .activity-time { font-size: 10px; color: var(--text3); font-family: var(--font-mono); margin-top: 2px; }

  /* CHECKLIST */
  .checklist { display: flex; flex-direction: column; gap: 6px; margin-bottom: 16px; }
  .check-item { display: flex; align-items: center; gap: 10px; padding: 8px 12px; background: var(--bg3); border-radius: var(--radius); }
  .check-box { width: 16px; height: 16px; border-radius: 4px; border: 1.5px solid var(--border2); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .check-box.done { background: var(--accent); border-color: var(--accent); }
  .check-box.done::after { content: '✓'; font-size: 10px; color: var(--bg); }
  .check-label { font-size: 12px; color: var(--text); }
  .check-label.done { color: var(--text3); text-decoration: line-through; }

  /* PROGRESS BAR */
  .progress-bar { height: 3px; background: var(--border2); border-radius: 99px; margin: 4px 0; }
  .progress-fill { height: 100%; background: var(--accent); border-radius: 99px; transition: width 0.3s; }

  /* STAGE BADGE */
  .stage-badge {
    font-size: 10px; padding: 3px 9px; border-radius: 99px; font-family: var(--font-mono);
    font-weight: 500; letter-spacing: 0.3px;
  }
  .stage-new { background: rgba(90,100,96,0.3); color: var(--text3); }
  .stage-screen { background: var(--amber-dim); color: var(--amber); }
  .stage-uw { background: var(--blue-dim); color: var(--blue); }
  .stage-ic { background: rgba(184,245,200,0.12); color: var(--accent2); }
  .stage-docs { background: rgba(122,184,245,0.12); color: var(--blue); }
  .stage-funded { background: var(--accent-dim2); color: var(--accent); }

  /* MODAL */
  .modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 100;
    display: flex; align-items: center; justify-content: center;
    backdrop-filter: blur(4px);
  }
  .modal {
    background: var(--bg2); border: 1px solid var(--border2);
    border-radius: 16px; width: 540px; max-height: 80vh;
    overflow-y: auto; padding: 28px;
  }
  .modal-title { font-family: var(--font-display); font-size: 24px; font-style: italic; margin-bottom: 4px; color: var(--text); }
  .modal-sub { font-size: 12px; color: var(--text3); font-family: var(--font-mono); margin-bottom: 24px; }
  .input-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px; }
  .input-full { grid-column: 1 / -1; }
  .form-label { font-size: 10px; color: var(--text3); font-family: var(--font-mono); letter-spacing: 0.5px; margin-bottom: 6px; display: block; }
  .form-input {
    width: 100%; background: var(--bg3); border: 1px solid var(--border2);
    border-radius: var(--radius); padding: 8px 12px; color: var(--text);
    font-size: 13px; outline: none; font-family: var(--font-body);
    transition: border-color 0.15s;
  }
  .form-input:focus { border-color: var(--accent); }
  .form-select {
    width: 100%; background: var(--bg3); border: 1px solid var(--border2);
    border-radius: var(--radius); padding: 8px 12px; color: var(--text);
    font-size: 13px; outline: none; font-family: var(--font-body);
    appearance: none; cursor: pointer;
  }
  .modal-actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 20px; }

  /* AI GENERATING */
  .ai-thinking {
    display: flex; align-items: center; gap: 8px;
    padding: 12px 16px; background: var(--accent-dim); border-radius: var(--radius);
    border: 1px solid rgba(184,245,200,0.2); margin-bottom: 12px;
  }
  .ai-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); animation: pulse 1.2s ease-in-out infinite; }
  .ai-dot:nth-child(2) { animation-delay: 0.2s; }
  .ai-dot:nth-child(3) { animation-delay: 0.4s; }
  @keyframes pulse { 0%,100% { opacity: 0.3; } 50% { opacity: 1; } }
  .ai-label { font-size: 11px; color: var(--accent); font-family: var(--font-mono); }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 2px; }

  /* MEMO */
  .memo-section { margin-bottom: 20px; }
  .memo-section h3 { font-family: var(--font-display); font-size: 16px; font-style: italic; color: var(--text); margin-bottom: 8px; }
  .memo-text { font-size: 12px; color: var(--text2); line-height: 1.7; }

  .empty-state {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    padding: 60px 24px; text-align: center;
  }
  .empty-icon { font-size: 32px; margin-bottom: 12px; opacity: 0.4; }
  .empty-text { font-size: 14px; color: var(--text3); font-family: var(--font-mono); }
`;

// ─── DATA ────────────────────────────────────────────────────────────────────
const STAGES = [
  { id: "screen", label: "Pre-Screen", color: "#F5D67A" },
  { id: "uw", label: "Underwriting", color: "#7AB8F5" },
  { id: "ic", label: "IC Review", color: "#B8F5C8" },
  { id: "docs", label: "Contracts", color: "#7AB8F5" },
  { id: "funded", label: "Funded", color: "#B8F5C8" },
];

const INITIAL_DEALS = [
  {
    id: 1, name: "Elmwood Apartments", entity: "Elmwood Holdings LLC",
    type: "Pref", stage: "uw",
    amount: 850000, term: 36, irr: 21.5,
    dscr: 1.18, cltv: 72, noi: 142000, capRate: 6.2,
    property: { type: "Multifamily", units: 24, address: "415 Elmwood Ave, Charlotte, NC 28204", value: 2100000 },
    sponsor: { name: "Marcus Johnson", fico: 742, entity: "Elmwood Holdings LLC" },
    docs: [
      { name: "Rent Roll Q4 2024", status: "extracted", icon: "📊" },
      { name: "2023 P&L Statement", status: "extracted", icon: "📄" },
      { name: "Operating Agreement", status: "pending", icon: "📝" },
    ],
    checks: [
      { label: "FICO Pull (742 – Good)", done: true },
      { label: "OFAC Search", done: true },
      { label: "KYB / Background Check", done: true },
      { label: "UCC Lien Search", done: false },
      { label: "Entity Auth Review", done: false },
      { label: "Site Visit Scheduled", done: false },
    ],
    activity: [
      { action: "DSCR calculated: 1.18x — passes minimum", time: "2h ago", color: "#B8F5C8" },
      { action: "P&L extracted — 3 fields flagged for review", time: "3h ago", color: "#F5D67A" },
      { action: "Application submitted by sponsor", time: "Yesterday", color: "#7AB8F5" },
    ],
  },
  {
    id: 2, name: "Sunset Self-Storage", entity: "Desert Sun Storage LLC",
    type: "CFA", stage: "screen",
    amount: 350000, term: 24, irr: 22.1,
    dscr: 1.09, cltv: 68, noi: 87000, capRate: 7.1,
    property: { type: "Self-Storage", units: 0, address: "2200 Sunset Blvd, Phoenix, AZ 85001", value: 1100000 },
    sponsor: { name: "Elena Vasquez", fico: 718, entity: "Desert Sun Storage LLC" },
    docs: [
      { name: "Bank Statements (6mo)", status: "extracted", icon: "🏦" },
    ],
    checks: [
      { label: "FICO Pull (718 – Good)", done: true },
      { label: "OFAC Search", done: false },
      { label: "KYB / Background Check", done: false },
      { label: "UCC Lien Search", done: false },
      { label: "Entity Auth Review", done: false },
      { label: "Site Visit Scheduled", done: false },
    ],
    activity: [
      { action: "Pre-screen initiated", time: "1d ago", color: "#7AB8F5" },
    ],
  },
  {
    id: 3, name: "Riverfront Hotel Portfolio", entity: "RFH Capital Group LLC",
    type: "Pref", stage: "ic",
    amount: 2500000, term: 60, irr: 19.8,
    dscr: 1.22, cltv: 78, noi: 680000, capRate: 5.8,
    property: { type: "Hotel", units: 0, address: "88 Riverwalk Dr, Nashville, TN 37201", value: 8200000 },
    sponsor: { name: "Thomas & Rachel Briggs", fico: 789, entity: "RFH Capital Group LLC" },
    docs: [
      { name: "3yr Financials", status: "extracted", icon: "📊" },
      { name: "Appraisal Report", status: "extracted", icon: "🏘" },
      { name: "Operating Agreement", status: "extracted", icon: "📝" },
      { name: "Guaranty", status: "pending", icon: "✍️" },
    ],
    checks: [
      { label: "FICO Pull (789 – Very Good)", done: true },
      { label: "OFAC Search", done: true },
      { label: "KYB / Background Check", done: true },
      { label: "UCC Lien Search", done: true },
      { label: "Entity Auth Review", done: true },
      { label: "Site Visit Complete", done: true },
    ],
    activity: [
      { action: "Investment memo sent to IC", time: "4h ago", color: "#B8F5C8" },
      { action: "Site visit completed — favorable", time: "3d ago", color: "#B8F5C8" },
      { action: "Quote #2 selected by sponsor", time: "5d ago", color: "#7AB8F5" },
    ],
  },
  {
    id: 4, name: "Lakeview Short-Term Rentals", entity: "Lake Group Vacations LLC",
    type: "CFA", stage: "docs",
    amount: 175000, term: 18, irr: 23.4,
    dscr: 1.31, cltv: 61, noi: 52000, capRate: 7.8,
    property: { type: "Short Term Rental", units: 4, address: "12 Lake Shore Rd, Lake Tahoe, CA 96150", value: 1900000 },
    sponsor: { name: "Priya Mehta", fico: 801, entity: "Lake Group Vacations LLC" },
    docs: [
      { name: "CFA Agreement", status: "signed", icon: "✍️" },
      { name: "Guaranty", status: "signed", icon: "✍️" },
      { name: "UCC Filing", status: "pending", icon: "📋" },
    ],
    checks: [
      { label: "FICO Pull (801 – Excellent)", done: true },
      { label: "OFAC Search", done: true },
      { label: "KYB / Background Check", done: true },
      { label: "UCC Lien Search", done: true },
      { label: "Entity Auth Review", done: true },
      { label: "Site Visit (waived <$500k)", done: true },
    ],
    activity: [
      { action: "CFA Agreement signed via DocuSign", time: "1d ago", color: "#B8F5C8" },
      { action: "Contracts sent for signature", time: "3d ago", color: "#7AB8F5" },
    ],
  },
];

// ─── QUOTE GENERATOR ─────────────────────────────────────────────────────────
function generateQuotes(deal) {
  const base = deal.amount;
  const noi = deal.noi;
  return [
    {
      name: "Conservative", irr: 19.5,
      amount: base, term: deal.term,
      monthly: Math.round((base * 0.0162)),
      buyback12: Math.round(base * 1.18),
      cltv: deal.cltv,
      dscr: (noi / (Math.round(base * 0.0162) * 12)).toFixed(2),
    },
    {
      name: "Base Case", irr: deal.irr,
      amount: base, term: deal.term,
      monthly: Math.round((base * 0.017)),
      buyback12: Math.round(base * 1.22),
      cltv: deal.cltv,
      dscr: (noi / (Math.round(base * 0.017) * 12)).toFixed(2),
    },
    {
      name: "Aggressive", irr: 24.5,
      amount: Math.round(base * 1.1), term: deal.term,
      monthly: Math.round((base * 1.1 * 0.0185)),
      buyback12: Math.round(base * 1.1 * 1.28),
      cltv: Math.min(deal.cltv + 6, 85),
      dscr: (noi / (Math.round(base * 1.1 * 0.0185) * 12)).toFixed(2),
    },
  ];
}

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const fmt = (n) => n >= 1000000 ? `$${(n/1000000).toFixed(2)}M` : `$${(n/1000).toFixed(0)}K`;
const fmtFull = (n) => `$${n.toLocaleString()}`;
const pct = (n) => `${n}%`;

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function StressTests({ deal }) {
  const monthly = Math.round(deal.amount * 0.017);
  const annualDebt = monthly * 12;
  const revenueStress = ((deal.noi * 0.95) / annualDebt).toFixed(2);
  const noiStress = ((deal.noi * 0.9) / annualDebt).toFixed(2);
  const capStress = ((deal.noi / ((deal.capRate + 1) / 100)) / (deal.amount / (deal.cltv / 100))).toFixed(2);
  return (
    <div className="stress-grid">
      {[
        { label: "Revenue −5%", val: revenueStress + "x DSCR", pass: parseFloat(revenueStress) >= 1.0, threshold: "≥1.0x" },
        { label: "NOI −10%", val: noiStress + "x DSCR", pass: parseFloat(noiStress) >= 1.0, threshold: "≥1.0x" },
        { label: "Cap Rate +100bps", val: parseFloat(capStress) <= 0.95 ? "≤95% CLTV ✓" : ">95% CLTV", pass: parseFloat(capStress) <= 0.95, threshold: "≤95%" },
        { label: "Base DSCR", val: deal.dscr + "x", pass: deal.dscr >= 1.05, threshold: "≥1.05x" },
      ].map((t) => (
        <div key={t.label} className="stress-item">
          <div className="stress-label">{t.label}</div>
          <div className={`stress-value ${t.pass ? "pass" : "fail"}`}>{t.val}</div>
          <div className={`stress-result ${t.pass ? "pass" : "fail"}`}>{t.pass ? "PASS" : "FAIL"} · Threshold {t.threshold}</div>
        </div>
      ))}
    </div>
  );
}

function DealDetail({ deal, onClose }) {
  const [tab, setTab] = useState("overview");
  const [selectedQuote, setSelectedQuote] = useState(1);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const quotes = generateQuotes(deal);

  const simulate = (label, cb) => {
    setGenerating(label);
    setTimeout(() => { setGenerating(false); cb && cb(); }, 1800);
  };

  const stageClass = {
    screen: "stage-screen", uw: "stage-uw", ic: "stage-ic",
    docs: "stage-docs", funded: "stage-funded"
  }[deal.stage] || "stage-new";
  const stageLabel = STAGES.find(s => s.id === deal.stage)?.label || deal.stage;

  return (
    <div className="detail-panel">
      <div className="detail-header">
        <div className="detail-deal-name">{deal.name}</div>
        <div className="detail-meta-row">
          <span className={`deal-type-badge ${deal.type === "Pref" ? "badge-pref" : "badge-cfa"}`}>{deal.type}</span>
          <span className={`stage-badge ${stageClass}`}>{stageLabel}</span>
          <span style={{fontSize:12,fontFamily:"var(--font-mono)",color:"var(--accent)",marginLeft:4}}>{fmt(deal.amount)}</span>
        </div>
        <div className="detail-tabs">
          {["overview","financials","documents","quotes","kyc","memo"].map(t => (
            <button key={t} className={`detail-tab ${tab===t?"active":""}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase()+t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="detail-content">
        {tab === "overview" && (
          <>
            <div className="metrics-bar">
              <div className="metrics-row">
                <div className="metric">
                  <div className={`metric-val ${deal.dscr >= 1.05 ? "green" : "red"}`}>{deal.dscr}x</div>
                  <div className="metric-label">DSCR</div>
                </div>
                <div className="metric-divider" />
                <div className="metric">
                  <div className={`metric-val ${deal.cltv <= 85 ? "green" : "red"}`}>{deal.cltv}%</div>
                  <div className="metric-label">CLTV</div>
                </div>
                <div className="metric-divider" />
                <div className="metric">
                  <div className={`metric-val ${deal.irr >= 18 ? "green" : "amber"}`}>{deal.irr}%</div>
                  <div className="metric-label">IRR</div>
                </div>
                <div className="metric-divider" />
                <div className="metric">
                  <div className="metric-val">{deal.capRate}%</div>
                  <div className="metric-label">Cap Rate</div>
                </div>
              </div>
            </div>

            <div className="section-title">Property</div>
            <div className="field-grid" style={{marginBottom:20}}>
              <div className="field"><div className="field-label">Asset Type</div><div className="field-value">{deal.property.type}</div></div>
              <div className="field"><div className="field-label">Estimated Value</div><div className="field-value mono green">{fmt(deal.property.value)}</div></div>
              <div className="field" style={{gridColumn:"1/-1"}}><div className="field-label">Address</div><div className="field-value">{deal.property.address}</div></div>
            </div>

            <div className="section-title">Sponsor</div>
            <div className="field-grid" style={{marginBottom:20}}>
              <div className="field"><div className="field-label">Principal</div><div className="field-value">{deal.sponsor.name}</div></div>
              <div className="field"><div className="field-label">FICO Score</div><div className={`field-value mono ${deal.sponsor.fico >= 740 ? "green" : deal.sponsor.fico >= 670 ? "amber" : "red"}`}>{deal.sponsor.fico}</div></div>
              <div className="field" style={{gridColumn:"1/-1"}}><div className="field-label">Entity</div><div className="field-value">{deal.sponsor.entity}</div></div>
            </div>

            <div className="section-title">Due Diligence Checklist</div>
            <div className="checklist">
              {deal.checks.map((c, i) => (
                <div key={i} className="check-item">
                  <div className={`check-box ${c.done ? "done" : ""}`} />
                  <span className={`check-label ${c.done ? "done" : ""}`}>{c.label}</span>
                </div>
              ))}
            </div>

            <div className="section-title">Recent Activity</div>
            <div className="activity-list">
              {deal.activity.map((a, i) => (
                <div key={i} className="activity-item">
                  <div className="activity-dot" style={{background:a.color}} />
                  <div className="activity-body">
                    <div className="activity-action">{a.action}</div>
                    <div className="activity-time">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "financials" && (
          <>
            <div className="section-title">Income Analysis</div>
            <div className="field-grid field-grid-3" style={{marginBottom:20}}>
              <div className="field"><div className="field-label">Base Case NOI</div><div className="field-value mono green">{fmtFull(deal.noi)}</div></div>
              <div className="field"><div className="field-label">Investment Amount</div><div className="field-value mono">{fmtFull(deal.amount)}</div></div>
              <div className="field"><div className="field-label">Property Value</div><div className="field-value mono">{fmtFull(deal.property.value)}</div></div>
              <div className="field"><div className="field-label">Annual Debt Service</div><div className="field-value mono">{fmtFull(Math.round(deal.amount * 0.017 * 12))}</div></div>
              <div className="field"><div className="field-label">Senior Debt Est.</div><div className="field-value mono">{fmtFull(Math.round(deal.property.value * 0.55))}</div></div>
              <div className="field"><div className="field-label">Market Cap Rate</div><div className="field-value mono">{deal.capRate}%</div></div>
            </div>

            <div className="section-title">Stress Tests</div>
            <StressTests deal={deal} />

            <div className="section-title">Credit Metrics vs Thresholds</div>
            <div style={{marginBottom:8}}>
              {[
                { label: "DSCR", val: deal.dscr, min: 1.05, max: 2.5, suffix: "x", pass: deal.dscr >= 1.05 },
                { label: "CLTV", val: deal.cltv, min: 0, max: 100, suffix: "%", pass: deal.cltv <= 85, invert: true },
                { label: "IRR", val: deal.irr, min: 0, max: 30, suffix: "%", pass: deal.irr >= 18 },
              ].map(m => (
                <div key={m.label} style={{marginBottom:12}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                    <span style={{fontSize:11,fontFamily:"var(--font-mono)",color:"var(--text2)"}}>{m.label}</span>
                    <span style={{fontSize:11,fontFamily:"var(--font-mono)",color:m.pass?"var(--accent)":"var(--red)"}}>{m.val}{m.suffix}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{
                      width: `${Math.min(((m.val-m.min)/(m.max-m.min))*100,100)}%`,
                      background: m.pass ? "var(--accent)" : "var(--red)"
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "documents" && (
          <>
            <div className="upload-zone" onClick={() => simulate("Extracting document data...")}>
              <div className="upload-zone-icon">📎</div>
              <div className="upload-zone-text">Drop files or click to upload</div>
              <div className="upload-zone-sub">PDF, XLSX, DOCX · Rent Rolls, P&L, Bank Statements, OA</div>
            </div>

            {generating && (
              <div className="ai-thinking">
                <div className="ai-dot" /><div className="ai-dot" /><div className="ai-dot" />
                <span className="ai-label">{generating}</span>
              </div>
            )}

            <div className="section-title">Uploaded Documents</div>
            <div className="doc-list">
              {deal.docs.map((d, i) => (
                <div key={i} className="doc-item">
                  <span className="doc-icon">{d.icon}</span>
                  <span className="doc-name">{d.name}</span>
                  <span className={`doc-status ${d.status === "extracted" ? "status-extracted" : d.status === "signed" ? "status-signed" : "status-pending"}`}>
                    {d.status}
                  </span>
                </div>
              ))}
            </div>

            {deal.docs.some(d => d.status === "extracted") && (
              <>
                <div className="section-title" style={{marginTop:16}}>AI-Extracted Data</div>
                <div className="extract-result">
                  <div className="extract-header">
                    <span className="extract-badge">AI Extract</span>
                    <span className="extract-source">from {deal.docs[0].name}</span>
                  </div>
                  <div className="field-grid">
                    <div className="field"><div className="field-label">Gross Revenue</div><div className="field-value mono">{fmtFull(Math.round(deal.noi * 1.42))}</div></div>
                    <div className="field"><div className="field-label">Operating Expenses</div><div className="field-value mono">{fmtFull(Math.round(deal.noi * 0.42))}</div></div>
                    <div className="field"><div className="field-label">Net Operating Income</div><div className="field-value mono green">{fmtFull(deal.noi)}</div></div>
                    <div className="field"><div className="field-label">Occupancy</div><div className="field-value mono">93.5%</div></div>
                  </div>
                </div>
              </>
            )}
          </>
        )}

        {tab === "quotes" && (
          <>
            <div className="section-title">Quote Options</div>
            {quotes.map((q, i) => (
              <div
                key={i}
                className={`quote-option ${selectedQuote === i ? "selected" : ""}`}
                onClick={() => setSelectedQuote(i)}
              >
                <div className="quote-header">
                  <span className="quote-name">{q.name}</span>
                  <span className="quote-irr">{q.irr}% IRR</span>
                  {selectedQuote === i && <span style={{fontSize:10,color:"var(--accent)",fontFamily:"var(--font-mono)"}}>SELECTED</span>}
                </div>
                <div className="quote-details">
                  <div><div className="quote-field-label">Amount</div><div className="quote-field-val">{fmt(q.amount)}</div></div>
                  <div><div className="quote-field-label">Monthly</div><div className="quote-field-val">{fmtFull(q.monthly)}</div></div>
                  <div><div className="quote-field-label">Term</div><div className="quote-field-val">{q.term} mo</div></div>
                  <div><div className="quote-field-label">DSCR</div><div className="quote-field-val">{q.dscr}x</div></div>
                  <div><div className="quote-field-label">CLTV</div><div className="quote-field-val">{q.cltv}%</div></div>
                  <div><div className="quote-field-label">12mo Buyback</div><div className="quote-field-val">{fmt(q.buyback12)}</div></div>
                </div>
              </div>
            ))}
            <div style={{display:"flex",gap:8,marginTop:8}}>
              <button className="btn btn-ghost" style={{flex:1}} onClick={() => simulate("Generating quote letter...")}>
                📧 Send to Sponsor
              </button>
              <button className="btn btn-primary" style={{flex:1}} onClick={() => simulate("Locking terms...")}>
                ✓ Lock Terms
              </button>
            </div>
          </>
        )}

        {tab === "kyc" && (
          <>
            <div className="section-title">KYC / KYB Status</div>
            <div className="field-grid" style={{marginBottom:20}}>
              <div className="field"><div className="field-label">FICO Score</div><div className={`field-value mono ${deal.sponsor.fico >= 740 ? "green" : "amber"}`}>{deal.sponsor.fico} – {deal.sponsor.fico >= 800 ? "Excellent" : deal.sponsor.fico >= 740 ? "Very Good" : deal.sponsor.fico >= 670 ? "Good" : "Fair"}</div></div>
              <div className="field"><div className="field-label">OFAC Result</div><div className="field-value mono green">Clear</div></div>
              <div className="field"><div className="field-label">Adverse Media</div><div className="field-value mono green">No Results</div></div>
              <div className="field"><div className="field-label">Open Lawsuits</div><div className="field-value mono green">None Found</div></div>
              <div className="field"><div className="field-label">UCC Liens</div><div className="field-value mono amber">1 – Permitted</div></div>
              <div className="field"><div className="field-label">KYB Risk Rating</div><div className="field-value mono green">Low</div></div>
            </div>

            <div className="section-title">Entity Review</div>
            <div className="field-grid" style={{marginBottom:20}}>
              <div className="field"><div className="field-label">Entity Type</div><div className="field-value">LLC</div></div>
              <div className="field"><div className="field-label">State of Formation</div><div className="field-value">Delaware</div></div>
              <div className="field"><div className="field-label">Signing Authority</div><div className="field-value mono green">Confirmed</div></div>
              <div className="field"><div className="field-label">Guaranty (25%+ owners)</div><div className="field-value mono green">Required · 1 PG</div></div>
            </div>

            <div className="section-title">Permitted Liens</div>
            <div style={{background:"var(--bg3)",border:"1px solid var(--border)",borderRadius:"var(--radius)",padding:"12px 14px",fontSize:12,color:"var(--text2)",lineHeight:1.7}}>
              SBA Equipment Lien — $42,000 · First Corporate search confirmed. Does not impair Nectar's position per credit agreement permitted lien policy.
            </div>
          </>
        )}

        {tab === "memo" && (
          <>
            {!generated ? (
              <>
                <div style={{marginBottom:16}}>
                  <div className="section-title">Investment Memo</div>
                  <p style={{fontSize:12,color:"var(--text3)",fontFamily:"var(--font-mono)",lineHeight:1.7,marginBottom:16}}>
                    Generate a full IC-ready investment memo using underwriting data, extracted financials, and deal terms.
                  </p>
                </div>
                {generating ? (
                  <div className="ai-thinking">
                    <div className="ai-dot" /><div className="ai-dot" /><div className="ai-dot" />
                    <span className="ai-label">Generating investment memo…</span>
                  </div>
                ) : (
                  <button className="btn btn-primary" style={{width:"100%"}} onClick={() => simulate("Generating investment memo...", () => setGenerated(true))}>
                    ✦ Generate Investment Memo
                  </button>
                )}
              </>
            ) : (
              <>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:16}}>
                  <span className="extract-badge">AI Generated</span>
                  <span style={{fontSize:11,color:"var(--text3)",fontFamily:"var(--font-mono)"}}>Ready for IC review</span>
                  <button className="btn btn-ghost btn-sm" style={{marginLeft:"auto"}}>📄 Export PDF</button>
                </div>
                <div className="memo-section">
                  <h3>Executive Summary</h3>
                  <p className="memo-text">Nectar proposes a {deal.type === "Pref" ? "Preferred Equity" : "Cash Flow Assignment"} investment of {fmtFull(deal.amount)} in {deal.name}, a {deal.property.type.toLowerCase()} asset located at {deal.property.address}. The investment carries a target IRR of {deal.irr}% over a {deal.term}-month term. Base case DSCR of {deal.dscr}x exceeds Nectar's 1.05x minimum, and CLTV of {deal.cltv}% is within the 85% maximum threshold.</p>
                </div>
                <div className="memo-section">
                  <h3>Sponsor Overview</h3>
                  <p className="memo-text">{deal.sponsor.name} operates through {deal.sponsor.entity}, a U.S.-based LLC with confirmed signing authority. FICO score of {deal.sponsor.fico} indicates {deal.sponsor.fico >= 740 ? "very good" : "good"} credit history. OFAC search returned clear. KYB risk rating: Low. One permitted SBA lien identified — does not impair Nectar's position.</p>
                </div>
                <div className="memo-section">
                  <h3>Property & Financials</h3>
                  <p className="memo-text">The subject property is a {deal.property.type} asset with an estimated value of {fmtFull(deal.property.value)} based on a {deal.capRate}% market cap rate applied to base case NOI of {fmtFull(deal.noi)}. All three stress tests pass at current underwriting levels.</p>
                </div>
                <div className="memo-section">
                  <h3>IC Recommendation</h3>
                  <p className="memo-text">Recommend approval. All credit thresholds met. Sponsor profile strong. Property value supported by market comps. {deal.amount > 500000 ? "Site visit completed with favorable findings." : "Site visit waived per <$500K policy."} Proceed to contract execution pending IC unanimous vote.</p>
                </div>
                <button className="btn btn-primary" style={{width:"100%",marginTop:8}}>
                  📨 Submit to Investment Committee
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function NewDealModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    name: "", entity: "", type: "Pref", amount: "", term: "24",
    propertyType: "Multifamily", address: "", sponsor: "", fico: ""
  });
  const set = (k) => (e) => setForm(f => ({...f,[k]:e.target.value}));

  const submit = () => {
    if (!form.name || !form.amount) return;
    onAdd({
      id: Date.now(), name: form.name, entity: form.entity || form.name + " LLC",
      type: form.type, stage: "screen",
      amount: parseInt(form.amount.replace(/\D/g,"")),
      term: parseInt(form.term), irr: 21.0,
      dscr: 1.12, cltv: 74, noi: Math.round(parseInt(form.amount.replace(/\D/g,"")) * 0.15),
      capRate: 6.5,
      property: { type: form.propertyType, units: 0, address: form.address, value: Math.round(parseInt(form.amount.replace(/\D/g,"")) * 2.8) },
      sponsor: { name: form.sponsor, fico: parseInt(form.fico) || 720, entity: form.entity || form.name + " LLC" },
      docs: [], checks: [
        { label: "FICO Pull", done: false }, { label: "OFAC Search", done: false },
        { label: "KYB / Background Check", done: false }, { label: "UCC Lien Search", done: false },
        { label: "Entity Auth Review", done: false }, { label: "Site Visit", done: false },
      ],
      activity: [{ action: "Deal created — pre-screen initiated", time: "Just now", color: "#7AB8F5" }],
    });
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-title">New Deal</div>
        <div className="modal-sub">Add a new investment opportunity to the pipeline</div>

        <div className="input-row">
          <div className="input-full">
            <label className="form-label">Deal / Property Name</label>
            <input className="form-input" placeholder="e.g. Oakwood Apartments" value={form.name} onChange={set("name")} />
          </div>
          <div>
            <label className="form-label">Sponsor Entity</label>
            <input className="form-input" placeholder="Oakwood Holdings LLC" value={form.entity} onChange={set("entity")} />
          </div>
          <div>
            <label className="form-label">Principal Name</label>
            <input className="form-input" placeholder="Jane Smith" value={form.sponsor} onChange={set("sponsor")} />
          </div>
          <div>
            <label className="form-label">Investment Amount</label>
            <input className="form-input" placeholder="$500,000" value={form.amount} onChange={set("amount")} />
          </div>
          <div>
            <label className="form-label">Product Type</label>
            <select className="form-select" value={form.type} onChange={set("type")}>
              <option value="Pref">Preferred Equity</option>
              <option value="CFA">Cash Flow Assignment</option>
            </select>
          </div>
          <div>
            <label className="form-label">Term (months)</label>
            <select className="form-select" value={form.term} onChange={set("term")}>
              {[6,12,18,24,36,48,60].map(t => <option key={t} value={t}>{t} months</option>)}
            </select>
          </div>
          <div>
            <label className="form-label">Asset Type</label>
            <select className="form-select" value={form.propertyType} onChange={set("propertyType")}>
              {["Multifamily","Single Family","Self-Storage","Hotel","Short Term Rental","Retail","Industrial","Mixed Use","Manufactured Home"].map(t => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="form-label">FICO Score</label>
            <input className="form-input" placeholder="720" value={form.fico} onChange={set("fico")} />
          </div>
          <div className="input-full">
            <label className="form-label">Property Address</label>
            <input className="form-input" placeholder="123 Main St, Atlanta, GA 30301" value={form.address} onChange={set("address")} />
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={submit}>Create Deal</button>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [deals, setDeals] = useState(INITIAL_DEALS);
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [showNewDeal, setShowNewDeal] = useState(false);
  const [activeNav, setActiveNav] = useState("pipeline");

  const totalPipeline = deals.reduce((s, d) => s + d.amount, 0);
  const fundedDeals = deals.filter(d => d.stage === "funded").length;
  const avgDscr = (deals.reduce((s, d) => s + d.dscr, 0) / deals.length).toFixed(2);
  const avgIrr = (deals.reduce((s, d) => s + d.irr, 0) / deals.length).toFixed(1);

  const addDeal = (d) => { setDeals(ds => [...ds, d]); setShowNewDeal(false); setSelectedDeal(d); };

  const navItems = [
    { id: "pipeline", icon: "◈", label: "Pipeline", badge: deals.length },
    { id: "accounts", icon: "⬡", label: "Accounts" },
    { id: "contacts", icon: "○", label: "Contacts" },
    { id: "entities", icon: "□", label: "Entities" },
    { id: "properties", icon: "△", label: "Properties" },
  ];

  return (
    <>
      <style>{styles}</style>
      {showNewDeal && <NewDealModal onClose={() => setShowNewDeal(false)} onAdd={addDeal} />}

      <div className="app">
        {/* SIDEBAR */}
        <div className="sidebar">
          <div className="sidebar-logo">
            Nectar
            <span>Underwriting Platform</span>
          </div>

          <div className="sidebar-section">
            <div className="sidebar-label">Workspace</div>
            {navItems.map(n => (
              <div key={n.id} className={`sidebar-item ${activeNav===n.id?"active":""}`} onClick={() => setActiveNav(n.id)}>
                <span className="icon">{n.icon}</span>
                {n.label}
                {n.badge && <span className="badge">{n.badge}</span>}
              </div>
            ))}
          </div>

          <hr className="sidebar-divider" />

          <div className="sidebar-section">
            <div className="sidebar-label">Tools</div>
            <div className="sidebar-item"><span className="icon">✦</span>AI Extract</div>
            <div className="sidebar-item"><span className="icon">⊞</span>Templates</div>
            <div className="sidebar-item"><span className="icon">✉</span>DocuSign</div>
          </div>

          <div className="sidebar-bottom">
            <div className="user-chip">
              <div className="user-avatar">W</div>
              <div>
                <div className="user-name">Walker</div>
                <div className="user-role">usenectar.com</div>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN */}
        <div className="main">
          <div className="topbar">
            <span className="topbar-title">
              <b>{activeNav === "pipeline" ? "Investment Pipeline" : navItems.find(n=>n.id===activeNav)?.label}</b>
              {activeNav === "pipeline" && ` · ${deals.length} active deals`}
            </span>
            <div className="topbar-actions">
              <button className="btn btn-ghost" onClick={() => {}}>⊞ Filter</button>
              <button className="btn btn-primary" onClick={() => setShowNewDeal(true)}>+ New Deal</button>
            </div>
          </div>

          <div style={{display:"flex",height:"calc(100% - 56px)",overflow:"hidden"}}>
            <div className="content">
              {activeNav === "pipeline" ? (
                <>
                  {/* STATS */}
                  <div className="pipeline-header">
                    <div className="page-title">Investment Pipeline</div>
                    <div className="page-subtitle">nectar · preferred equity & cash flow assignments</div>
                  </div>

                  <div className="stats-row">
                    <div className="stat-card">
                      <div className="stat-label">Total Pipeline</div>
                      <div className="stat-value green">{fmt(totalPipeline)}</div>
                      <div className="stat-sub">{deals.length} active deals</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-label">Avg DSCR</div>
                      <div className="stat-value">{avgDscr}x</div>
                      <div className="stat-sub">min 1.05x required</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-label">Avg IRR</div>
                      <div className="stat-value">{avgIrr}%</div>
                      <div className="stat-sub">target 18–25%</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-label">Funded (YTD)</div>
                      <div className="stat-value green">{fundedDeals}</div>
                      <div className="stat-sub">deals closed</div>
                    </div>
                  </div>

                  {/* KANBAN */}
                  <div className="kanban">
                    {STAGES.map(stage => {
                      const stageDeals = deals.filter(d => d.stage === stage.id);
                      return (
                        <div key={stage.id} className="kanban-col">
                          <div className="kanban-col-header">
                            <div className="dot" style={{background:stage.color}} />
                            {stage.label}
                            <span className="count">{stageDeals.length}</span>
                          </div>
                          {stageDeals.map(deal => (
                            <div
                              key={deal.id}
                              className={`deal-card ${selectedDeal?.id===deal.id?"selected":""}`}
                              onClick={() => setSelectedDeal(selectedDeal?.id===deal.id ? null : deal)}
                            >
                              <div className="deal-name">{deal.name}</div>
                              <div className="deal-entity">{deal.entity}</div>
                              <div className="deal-meta">
                                <span className="deal-amount">{fmt(deal.amount)}</span>
                                <span className={`deal-type-badge ${deal.type==="Pref"?"badge-pref":"badge-cfa"}`}>{deal.type}</span>
                                <span className={`deal-dscr ${deal.dscr >= 1.05 ? "ok" : "warn"}`}>{deal.dscr}x</span>
                              </div>
                            </div>
                          ))}
                          {stageDeals.length === 0 && (
                            <div style={{padding:"12px 0",textAlign:"center",fontSize:11,color:"var(--text3)",fontFamily:"var(--font-mono)"}}>—</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">⬡</div>
                  <div className="empty-text">{navItems.find(n=>n.id===activeNav)?.label} module — coming soon</div>
                </div>
              )}
            </div>

            {/* DETAIL PANEL */}
            {selectedDeal && (
              <DealDetail
                deal={selectedDeal}
                onClose={() => setSelectedDeal(null)}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
