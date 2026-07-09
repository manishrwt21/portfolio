import { useState, useEffect, useRef, useCallback } from "react";

// ── DATA ──────────────────────────────────────────────────────────────────────
const SKILLS = [
  { icon: "⚛️", name: "React.js" },
  { icon: "🟢", name: "Node.js" },
  { icon: "🍃", name: "MongoDB" },
  { icon: "🌊", name: "Tailwind CSS" },
  { icon: "🟡", name: "JavaScript" },
  { icon: "🌐", name: "HTML5" },
  { icon: "🎨", name: "CSS3" },
  { icon: "🔵", name: "WordPress" },
  { icon: "📱", name: "Responsive" },
  { icon: "⚡", name: "Performance" },
  { icon: "🖥️", name: "cPanel" },
  { icon: "🎯", name: "UI/UX" },
];

const EXPERIENCE = [
  {
    title: "Website Developer (Front-End Focus)",
    period: "Nov 2024 – Present",
    company: "SARC Technology · Dehradun",
    bullets: [
      "Develop pixel-perfect, mobile-first UI from design files",
      "Optimize websites for speed, performance, and SEO",
      "Customize WordPress themes; integrate plugins and APIs",
      "Manage hosting, backups, migrations, and deployments",
      "Coordinate with design and SEO teams for final delivery",
    ],
  },
  {
    title: "Website Developer Intern",
    period: "Aug 2024 – Nov 2024",
    company: "SARC Technology · Dehradun",
    bullets: [
      "Built responsive websites using HTML, CSS & JavaScript",
      "WordPress setup, customization, and UI improvements",
      "Debugged front-end issues and improved load speed",
      "Plugin setup, integration, and cPanel / hosting management",
    ],
  },
];

const PROJECTS = [
  { name: "Gharwaley", url: "https://gharwaley.com/", icon: "🏠" },
  { name: "Vivanta Vacation", url: "https://vivantavacation.com/", icon: "✈️" },
  { name: "Dream Pet World", url: "https://dreampetworld.com/", icon: "🐾" },
  { name: "Upgrade Immigration", url: "https://upgradeimmigration.com/", icon: "🌍" },
  { name: "Giribandhu", url: "https://giribandhu.in/", icon: "⛰️" },
  { name: "Grihasaarthi", url: "https://grihasaarthi.com/", icon: "🏡" },
  { name: "SK Hospital Solution", url: "https://skhospitalsolution.com/", icon: "🏥" },
  { name: "Hotel The Shivaay Rishikesh", url: "https://hoteltheshivaayrishikesh.com/", icon: "🏨" },
  { name: "Astrodoon", url: "https://astrodoon.com/", icon: "🌟" },
  { name: "Adiyogi Holidays", url: "https://adiyogiholidays.in/", icon: "🧘" },
  { name: "FutureNest Property", url: "https://futurenestproperty.in/", icon: "🏗️" },
  { name: "HindTalks", url: "https://hindtalks.com/", icon: "📰" },
  { name: "Gupta Rentals", url: "https://gupta.rentals/", icon: "🔑" },
  { name: "CDUK", url: "https://cduk.org.in/", icon: "🎓" },
  { name: "BIL School for Deaf", url: "https://bilschoolfordeaf.org/", icon: "🤝" },
  { name: "Dog For Sale Dehradun", url: "https://dogforsaledehradun.com/", icon: "🐕" },
  { name: "SARC Technology", url: "https://sarctechnology.com/", icon: "💻" },
];

const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Graphic Era Hill University, Dehradun",
    period: "2022 – 2024",
  },
  {
    degree: "Bachelor of Science in Information Technology",
    school: "SGRR University, Dehradun",
    period: "2018 – 2021",
  },
];

// ── STYLES (injected once) ────────────────────────────────────────────────────
const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&family=Inter:wght@300;400;500;600;700&display=swap');

  :root {
    --bg:   #0a0e1a;
    --bg2:  #0d1224;
    --bg3:  #111827;
    --card: #131929;
    --border:  #1e2d4a;
    --border2: #243352;
    --cyan:      #00d4ff;
    --cyan-dim:  rgba(0,212,255,0.12);
    --cyan-glow: rgba(0,212,255,0.25);
    --green:     #00ff88;
    --green-dim: rgba(0,255,136,0.1);
    --purple:    #7c3aed;
    --purple-dim:rgba(124,58,237,0.15);
    --text:      #e2e8f0;
    --text-muted:#64748b;
    --text-dim:  #94a3b8;
    --mono: 'JetBrains Mono', monospace;
    --sans: 'Inter', sans-serif;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    overflow-x: hidden;
    cursor: none;
  }

  /* ── CURSOR ── */
  .mr-cursor {
    width:10px;height:10px;
    background:var(--cyan);
    border-radius:50%;
    position:fixed;
    pointer-events:none;
    z-index:9999;
    transform:translate(-50%,-50%);
    transition:width .2s,height .2s,background .2s;
    mix-blend-mode:screen;
  }
  .mr-cursor.hover { width:18px;height:18px;background:var(--green); }
  .mr-cursor-ring {
    width:36px;height:36px;
    border:1.5px solid var(--cyan);
    border-radius:50%;
    position:fixed;
    pointer-events:none;
    z-index:9998;
    transform:translate(-50%,-50%);
    transition:width .25s,height .25s,border-color .2s;
    opacity:.6;
  }
  .mr-cursor-ring.hover { width:52px;height:52px;border-color:var(--green);opacity:.4; }

  /* ── MATRIX ── */
  #mr-matrix {
    position:fixed;top:0;left:0;
    width:100%;height:100%;
    pointer-events:none;z-index:0;
    opacity:.04;
  }

  /* ── NAV ── */
  .mr-nav {
    position:fixed;top:0;left:0;right:0;
    z-index:100;
    padding:16px 0;
    background:rgba(10,14,26,0.88);
    backdrop-filter:blur(16px);
    border-bottom:1px solid var(--border);
    transition:border-color .3s;
  }
  .mr-nav-inner {
    max-width:1100px;margin:0 auto;
    padding:0 32px;
    display:flex;align-items:center;justify-content:space-between;
  }
  .mr-brand {
    font-family:var(--mono);font-size:14px;
    color:var(--cyan);letter-spacing:.05em;
    cursor:pointer;
  }
  .mr-brand span { color:var(--text-muted); }
  .mr-nav-links { display:flex;gap:28px;list-style:none; }
  .mr-nav-links a {
    font-family:var(--mono);font-size:12px;
    color:var(--text-muted);text-decoration:none;
    letter-spacing:.1em;text-transform:uppercase;
    transition:color .2s;position:relative;cursor:none;
  }
  .mr-nav-links a::after {
    content:'';position:absolute;bottom:-3px;left:0;right:0;
    height:1px;background:var(--cyan);
    transform:scaleX(0);transform-origin:left;transition:transform .25s;
  }
  .mr-nav-links a:hover,
  .mr-nav-links a.active { color:var(--cyan); }
  .mr-nav-links a:hover::after,
  .mr-nav-links a.active::after { transform:scaleX(1); }

  /* ── HAMBURGER ── */
  .mr-hamburger {
    display:none;
    flex-direction:column;gap:5px;
    background:transparent;border:none;
    cursor:none;padding:4px;
  }
  .mr-hamburger span {
    display:block;width:22px;height:2px;
    background:var(--text-dim);
    transition:transform .3s,opacity .3s,background .3s;
  }
  .mr-hamburger.open span:nth-child(1){ transform:translateY(7px) rotate(45deg);background:var(--cyan); }
  .mr-hamburger.open span:nth-child(2){ opacity:0; }
  .mr-hamburger.open span:nth-child(3){ transform:translateY(-7px) rotate(-45deg);background:var(--cyan); }

  /* ── MOBILE DRAWER ── */
  .mr-mobile-menu {
    display:none;
    position:fixed;top:57px;left:0;right:0;
    background:rgba(10,14,26,0.97);
    backdrop-filter:blur(20px);
    border-bottom:1px solid var(--border);
    z-index:99;
    transform:translateY(-110%);
    transition:transform .35s cubic-bezier(.4,0,.2,1);
    padding:16px 0;
  }
  .mr-mobile-menu.open { transform:translateY(0); }
  .mr-mobile-menu a {
    display:block;padding:14px 32px;
    font-family:var(--mono);font-size:13px;
    color:var(--text-dim);text-decoration:none;
    letter-spacing:.12em;text-transform:uppercase;
    transition:color .2s,padding-left .2s;
    cursor:none;
  }
  .mr-mobile-menu a:hover { color:var(--cyan);padding-left:40px; }

  /* ── HERO ── */
  .mr-hero {
    min-height:100vh;
    display:flex;align-items:center;
    padding:120px 0 80px;
    position:relative;
  }
  .mr-container {
    max-width:1100px;margin:0 auto;
    padding:0 32px;
    position:relative;z-index:1;
  }
  .mr-hero-grid {
    display:grid;grid-template-columns:1fr 1fr;
    gap:64px;align-items:center;
  }
  .mr-eyebrow {
    font-family:var(--mono);font-size:12px;
    color:var(--cyan);letter-spacing:.2em;text-transform:uppercase;
    margin-bottom:20px;display:flex;align-items:center;gap:10px;
  }
  .mr-eyebrow::before {
    content:'';display:inline-block;
    width:32px;height:1px;background:var(--cyan);
  }
  .mr-h1 {
    font-size:clamp(36px,5vw,58px);
    font-weight:700;line-height:1.1;
    letter-spacing:-.02em;margin-bottom:20px;
  }
  .mr-h1 .name { color:var(--text); }
  .mr-h1 .role {
    background:linear-gradient(135deg,var(--cyan),var(--green));
    -webkit-background-clip:text;-webkit-text-fill-color:transparent;
    background-clip:text;display:block;
  }
  .mr-hero-desc {
    color:var(--text-dim);font-size:15px;
    line-height:1.7;margin-bottom:36px;max-width:480px;
  }
  .mr-hero-cta { display:flex;gap:14px;flex-wrap:wrap; }

  /* ── BUTTONS ── */
  .mr-btn-primary {
    font-family:var(--mono);font-size:12px;letter-spacing:.08em;
    padding:12px 28px;background:var(--cyan);color:var(--bg);
    border:none;border-radius:4px;text-decoration:none;
    font-weight:700;cursor:none;
    transition:box-shadow .25s,transform .2s;text-transform:uppercase;
    display:inline-block;
  }
  .mr-btn-primary:hover { box-shadow:0 0 32px var(--cyan-glow),0 0 8px var(--cyan);transform:translateY(-2px); }
  .mr-btn-ghost {
    font-family:var(--mono);font-size:12px;letter-spacing:.08em;
    padding:12px 28px;background:transparent;color:var(--text-dim);
    border:1px solid var(--border2);border-radius:4px;
    text-decoration:none;cursor:none;
    transition:border-color .25s,color .25s,transform .2s;text-transform:uppercase;
    display:inline-block;
  }
  .mr-btn-ghost:hover { border-color:var(--cyan);color:var(--cyan);transform:translateY(-2px); }

  /* ── TERMINAL ── */
  .mr-terminal {
    background:var(--card);border:1px solid var(--border2);
    border-radius:10px;overflow:hidden;
    box-shadow:0 0 80px rgba(0,212,255,.06),0 20px 60px rgba(0,0,0,.5);
  }
  .mr-terminal-bar {
    background:#1a2235;padding:12px 16px;
    display:flex;align-items:center;gap:8px;
    border-bottom:1px solid var(--border);
  }
  .mr-dot { width:10px;height:10px;border-radius:50%; }
  .mr-dot-r { background:#ff5f57; }
  .mr-dot-y { background:#febc2e; }
  .mr-dot-g { background:#28c840; }
  .mr-terminal-title {
    font-family:var(--mono);font-size:11px;
    color:var(--text-muted);margin:0 auto;
  }
  .mr-terminal-body {
    padding:20px 24px;
    font-family:var(--mono);font-size:12.5px;line-height:1.8;
  }
  .t-comment { color:#4a5568; }
  .t-key    { color:#90cdf4; }
  .t-str    { color:#68d391; }
  .t-num    { color:#f6ad55; }
  .t-bracket{ color:#e2e8f0; }
  .t-fn     { color:var(--cyan); }
  .t-cursor {
    display:inline-block;width:8px;height:14px;
    background:var(--cyan);vertical-align:middle;
    animation:blink 1s step-end infinite;
  }
  @keyframes blink { 0%,100%{opacity:1}50%{opacity:0} }

  /* ── SECTION ── */
  .mr-section { padding:100px 0;position:relative;z-index:1; }
  .mr-section-alt { background:var(--bg2); }
  .mr-section-header { margin-bottom:56px; }
  .mr-section-tag {
    font-family:var(--mono);font-size:11px;
    color:var(--cyan);letter-spacing:.2em;text-transform:uppercase;
    margin-bottom:12px;display:flex;align-items:center;gap:10px;
  }
  .mr-section-tag::before { content:'//';color:var(--text-muted); }
  .mr-section-title { font-size:32px;font-weight:700;letter-spacing:-.02em; }
  .mr-section-line {
    width:48px;height:2px;
    background:linear-gradient(90deg,var(--cyan),transparent);
    margin-top:14px;
  }

  /* ── SKILLS ── */
  .mr-skills-grid {
    display:grid;
    grid-template-columns:repeat(auto-fill,minmax(130px,1fr));
    gap:14px;
  }
  .mr-skill-card {
    background:var(--card);border:1px solid var(--border);
    border-radius:8px;padding:20px 16px;
    text-align:center;cursor:none;
    transition:border-color .25s,transform .25s,box-shadow .25s,background .25s;
    position:relative;overflow:hidden;
  }
  .mr-skill-card::before {
    content:'';position:absolute;inset:0;
    background:linear-gradient(135deg,var(--cyan-dim),transparent);
    opacity:0;transition:opacity .3s;
  }
  .mr-skill-card:hover { border-color:var(--cyan);transform:translateY(-4px);box-shadow:0 8px 32px var(--cyan-dim); }
  .mr-skill-card:hover::before { opacity:1; }
  .mr-skill-icon { font-size:26px;margin-bottom:10px;display:block; }
  .mr-skill-name {
    font-family:var(--mono);font-size:11px;
    color:var(--text-dim);letter-spacing:.05em;text-transform:uppercase;
    position:relative;z-index:1;
  }
  .mr-skill-card:hover .mr-skill-name { color:var(--cyan); }

  /* ── EXPERIENCE ── */
  .mr-timeline { position:relative;padding-left:28px; }
  .mr-timeline::before {
    content:'';position:absolute;left:0;top:8px;bottom:0;
    width:1px;background:linear-gradient(180deg,var(--cyan),var(--purple),transparent);
  }
  .mr-exp-item {
    position:relative;margin-bottom:52px;
    background:var(--card);border:1px solid var(--border);
    border-radius:10px;padding:28px 32px;
    transition:border-color .3s,box-shadow .3s,transform .3s;cursor:none;
  }
  .mr-exp-item::before {
    content:'';position:absolute;left:-34px;top:28px;
    width:12px;height:12px;border-radius:50%;
    background:var(--cyan);border:2px solid var(--bg);
    box-shadow:0 0 12px var(--cyan);
  }
  .mr-exp-item:hover { border-color:var(--cyan);box-shadow:0 0 40px var(--cyan-dim);transform:translateX(4px); }
  .mr-exp-header {
    display:flex;justify-content:space-between;align-items:flex-start;
    flex-wrap:wrap;gap:8px;margin-bottom:6px;
  }
  .mr-exp-title { font-size:18px;font-weight:600; }
  .mr-exp-period {
    font-family:var(--mono);font-size:11px;color:var(--cyan);
    background:var(--cyan-dim);border:1px solid var(--border2);
    padding:4px 10px;border-radius:20px;white-space:nowrap;
  }
  .mr-exp-company { font-family:var(--mono);font-size:12px;color:var(--text-muted);margin-bottom:18px; }
  .mr-exp-bullets { list-style:none;display:flex;flex-direction:column;gap:8px; }
  .mr-exp-bullets li {
    font-size:13.5px;color:var(--text-dim);
    display:flex;gap:10px;line-height:1.6;
    transition:color .2s;
  }
  .mr-exp-bullets li::before { content:'▸';color:var(--cyan);flex-shrink:0;margin-top:1px; }
  .mr-exp-bullets li:hover { color:var(--text); }

  /* ── PROJECTS ── */
  .mr-projects-grid {
    display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:18px;
  }
  .mr-project-card {
    background:var(--card);border:1px solid var(--border);
    border-radius:10px;padding:22px 24px;
    text-decoration:none;display:block;position:relative;overflow:hidden;
    transition:border-color .3s,transform .3s,box-shadow .3s;cursor:none;
  }
  .mr-project-card::before {
    content:'';position:absolute;top:0;left:0;right:0;height:2px;
    background:linear-gradient(90deg,var(--cyan),var(--green));
    transform:scaleX(0);transform-origin:left;transition:transform .35s;
  }
  .mr-project-card:hover { border-color:var(--border2);transform:translateY(-6px);box-shadow:0 20px 60px rgba(0,0,0,.4),0 0 30px var(--cyan-dim); }
  .mr-project-card:hover::before { transform:scaleX(1); }
  .mr-project-top { display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px; }
  .mr-project-icon { font-size:20px;background:var(--cyan-dim);border-radius:6px;padding:6px 10px; }
  .mr-project-arrow { font-size:16px;color:var(--text-muted);transition:color .2s,transform .25s; }
  .mr-project-card:hover .mr-project-arrow { color:var(--cyan);transform:translate(4px,-4px); }
  .mr-project-name { font-weight:600;font-size:15px;margin-bottom:4px;transition:color .2s; }
  .mr-project-card:hover .mr-project-name { color:var(--cyan); }
  .mr-project-url {
    font-family:var(--mono);font-size:10px;color:var(--text-muted);
    letter-spacing:.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  }

  /* ── EDUCATION ── */
  .mr-edu-grid { display:grid;grid-template-columns:1fr 1fr;gap:24px; }
  .mr-edu-card {
    background:var(--card);border:1px solid var(--border);
    border-radius:10px;padding:28px;position:relative;overflow:hidden;
    transition:border-color .3s,box-shadow .3s,transform .3s;cursor:none;
  }
  .mr-edu-card::after {
    content:'';position:absolute;bottom:-40px;right:-40px;
    width:100px;height:100px;border-radius:50%;
    background:var(--cyan-dim);transition:transform .4s;
  }
  .mr-edu-card:hover { border-color:var(--cyan);box-shadow:0 0 40px var(--cyan-dim);transform:translateY(-4px); }
  .mr-edu-card:hover::after { transform:scale(2); }
  .mr-edu-degree { font-size:16px;font-weight:600;margin-bottom:8px; }
  .mr-edu-school { font-family:var(--mono);font-size:12px;color:var(--text-muted);margin-bottom:14px; }
  .mr-edu-period {
    font-family:var(--mono);font-size:11px;color:var(--cyan);
    background:var(--cyan-dim);border:1px solid var(--border2);
    padding:4px 10px;border-radius:20px;display:inline-block;
  }

  /* ── CONTACT ── */
  .mr-contact-inner {
    display:grid;grid-template-columns:1fr 1fr;
    gap:64px;align-items:start;
  }
  .mr-contact-items { display:flex;flex-direction:column;gap:18px;margin-top:32px; }
  .mr-contact-item {
    display:flex;align-items:center;gap:14px;
    background:var(--card);border:1px solid var(--border);
    border-radius:8px;padding:16px 20px;text-decoration:none;
    transition:border-color .25s,transform .25s,box-shadow .25s;cursor:none;
  }
  .mr-contact-item:hover { border-color:var(--cyan);transform:translateX(6px);box-shadow:0 0 24px var(--cyan-dim); }
  .mr-contact-item-icon { font-size:18px;width:36px;text-align:center; }
  .mr-contact-item-label { font-family:var(--mono);font-size:11px;color:var(--text-muted);letter-spacing:.08em;text-transform:uppercase; }
  .mr-contact-item-val { font-size:14px;color:var(--text);margin-top:2px;transition:color .2s; }
  .mr-contact-item:hover .mr-contact-item-val { color:var(--cyan); }

  /* ── STATUS ── */
  .mr-status {
    background:var(--card);border:1px solid var(--border);
    border-radius:10px;padding:28px;margin-top:60px;
  }
  .mr-status-title { font-family:var(--mono);font-size:11px;color:var(--text-muted);letter-spacing:.1em;text-transform:uppercase;margin-bottom:16px; }
  .mr-status-row { display:flex;align-items:center;gap:10px;margin-bottom:10px; }
  .mr-status-dot {
    width:8px;height:8px;border-radius:50%;
    background:var(--green);box-shadow:0 0 8px var(--green);
    animation:pulseGreen 2s ease-in-out infinite;
  }
  @keyframes pulseGreen {
    0%,100%{box-shadow:0 0 8px var(--green)}
    50%{box-shadow:0 0 20px var(--green),0 0 40px rgba(0,255,136,.2)}
  }
  .mr-status-text { font-size:14px;color:var(--text); }
  .mr-status-sub { font-family:var(--mono);font-size:11px;color:var(--text-muted);margin-left:18px; }
  .mr-status-divider { border-top:1px solid var(--border);margin:24px 0 20px; }
  .mr-lang-pills { display:flex;gap:10px; }
  .mr-lang-pill {
    font-family:var(--mono);font-size:11px;color:var(--cyan);
    background:var(--cyan-dim);border:1px solid var(--border2);
    padding:4px 12px;border-radius:20px;
  }

  /* ── FOOTER ── */
  .mr-footer {
    border-top:1px solid var(--border);padding:32px 0;
    text-align:center;position:relative;z-index:1;
  }
  .mr-footer p { font-family:var(--mono);font-size:11px;color:var(--text-muted);letter-spacing:.08em; }
  .mr-footer span { color:var(--cyan); }

  /* ── REVEAL ANIMATION ── */
  .mr-reveal { opacity:0;transform:translateY(28px);transition:opacity .7s ease,transform .7s ease; }
  .mr-reveal.visible { opacity:1;transform:none; }

  /* ── BACK TO TOP ── */
  .mr-top-btn {
    position:fixed;bottom:32px;right:32px;
    width:44px;height:44px;
    background:var(--card);border:1px solid var(--border2);
    border-radius:50%;display:flex;align-items:center;justify-content:center;
    font-size:18px;cursor:none;z-index:200;
    opacity:0;pointer-events:none;
    transition:opacity .3s,border-color .2s,box-shadow .2s,transform .2s;
  }
  .mr-top-btn.visible { opacity:1;pointer-events:all; }
  .mr-top-btn:hover { border-color:var(--cyan);box-shadow:0 0 20px var(--cyan-dim);transform:translateY(-3px); }

  /* ── RESPONSIVE ── */
  @media (max-width:900px) {
    .mr-hero-grid { grid-template-columns:1fr; }
    .mr-terminal { display:none; }
    .mr-edu-grid { grid-template-columns:1fr; }
    .mr-contact-inner { grid-template-columns:1fr;gap:0; }
    .mr-status { margin-top:32px; }
  }
  @media (max-width:768px) {
    .mr-nav-links { display:none; }
    .mr-hamburger { display:flex; }
    .mr-mobile-menu { display:block; }
    .mr-container { padding:0 20px; }
    .mr-nav-inner { padding:0 20px; }
    .mr-section { padding:70px 0; }
    .mr-section-title { font-size:26px; }
    .mr-exp-item { padding:20px; }
    .mr-exp-title { font-size:16px; }
    .mr-projects-grid { grid-template-columns:1fr; }
    .mr-skills-grid { grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:10px; }
    .mr-top-btn { bottom:20px;right:20px; }
    .mr-h1 { font-size:clamp(30px,8vw,48px); }
    .mr-hero { padding:100px 0 60px; }
  }
  @media (max-width:480px) {
    .mr-hero-cta { flex-direction:column; }
    .mr-btn-primary,.mr-btn-ghost { text-align:center; }
    .mr-edu-card { padding:20px; }
    .mr-contact-inner { gap:0; }
  }
  @media (prefers-reduced-motion:reduce) {
    *,*::before,*::after { animation-duration:.01ms !important;transition-duration:.01ms !important; }
  }
`;

// ── HOOKS ────────────────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add("visible"), i * 60);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".mr-reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  });
}

function useCursor() {
  useEffect(() => {
    const cursor = document.getElementById("mr-cursor");
    const ring = document.getElementById("mr-cursor-ring");
    if (!cursor || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    const onMove = (e) => { mx = e.clientX; my = e.clientY; };
    document.addEventListener("mousemove", onMove);

    let raf;
    const animate = () => {
      cursor.style.left = mx + "px";
      cursor.style.top = my + "px";
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const add = (el) => {
      el.addEventListener("mouseenter", () => {
        cursor.classList.add("hover");
        ring.classList.add("hover");
      });
      el.addEventListener("mouseleave", () => {
        cursor.classList.remove("hover");
        ring.classList.remove("hover");
      });
    };
    const targets = document.querySelectorAll(
      "a, button, .mr-skill-card, .mr-exp-item, .mr-project-card, .mr-edu-card, .mr-contact-item"
    );
    targets.forEach(add);

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  });
}

function useMatrix() {
  useEffect(() => {
    const canvas = document.getElementById("mr-matrix");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const chars = "01アイウエオカキクケコ{}[]<>/\\*&^%$#@!";
    let drops = Array(Math.floor(canvas.width / 18)).fill(1);

    const draw = () => {
      ctx.fillStyle = "rgba(10,14,26,0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#00d4ff";
      ctx.font = "13px 'JetBrains Mono', monospace";
      drops.forEach((y, i) => {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(ch, i * 18, y * 18);
        if (y * 18 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      });
    };

    const interval = setInterval(draw, 50);
    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, []);
}

function useActiveSection(sections) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const onScroll = () => {
      let cur = "";
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 130) cur = id;
      });
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);
  return active;
}

function useBackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return show;
}

// ── SUB-COMPONENTS ───────────────────────────────────────────────────────────
const NAV_SECTIONS = ["skills", "experience", "projects", "education", "contact"];

function Navbar() {
  const active = useActiveSection(NAV_SECTIONS);
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav className="mr-nav">
        <div className="mr-nav-inner">
          <div className="mr-brand" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <span>./</span>manish-rawat
          </div>
          <ul className="mr-nav-links">
            {NAV_SECTIONS.map((s) => (
              <li key={s}>
                <a
                  href={`#${s}`}
                  className={active === s ? "active" : ""}
                  onClick={(e) => { e.preventDefault(); scrollTo(s); }}
                >
                  {s}
                </a>
              </li>
            ))}
          </ul>
          <button className={`mr-hamburger${open ? " open" : ""}`} onClick={() => setOpen((v) => !v)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <div className={`mr-mobile-menu${open ? " open" : ""}`}>
        {NAV_SECTIONS.map((s) => (
          <a key={s} href={`#${s}`} onClick={(e) => { e.preventDefault(); scrollTo(s); }}>
            {s}
          </a>
        ))}
      </div>
    </>
  );
}

function Terminal() {
  return (
    <div className="mr-terminal">
      <div className="mr-terminal-bar">
        <div className="mr-dot mr-dot-r" />
        <div className="mr-dot mr-dot-y" />
        <div className="mr-dot mr-dot-g" />
        <div className="mr-terminal-title">manish@dev ~ portfolio.js</div>
      </div>
      <div className="mr-terminal-body">
        <div className="t-comment">// Manish Rawat — Full Stack Developer</div>
        <div>&nbsp;</div>
        <div><span className="t-key">const</span> <span className="t-fn">developer</span> <span className="t-bracket">= {"{"}</span></div>
        <div>&nbsp; <span className="t-key">name</span><span className="t-bracket">:</span> <span className="t-str">"Manish Rawat"</span><span className="t-bracket">,</span></div>
        <div>&nbsp; <span className="t-key">role</span><span className="t-bracket">:</span> <span className="t-str">"Full Stack Developer"</span><span className="t-bracket">,</span></div>
        <div>&nbsp; <span className="t-key">location</span><span className="t-bracket">:</span> <span className="t-str">"Dehradun, India"</span><span className="t-bracket">,</span></div>
        <div>&nbsp; <span className="t-key">stack</span><span className="t-bracket">: [</span></div>
        <div>&nbsp;&nbsp;&nbsp; <span className="t-str">"React"</span><span className="t-bracket">,</span> <span className="t-str">"Node.js"</span><span className="t-bracket">,</span></div>
        <div>&nbsp;&nbsp;&nbsp; <span className="t-str">"MongoDB"</span><span className="t-bracket">,</span> <span className="t-str">"Tailwind"</span></div>
        <div>&nbsp; <span className="t-bracket">],</span></div>
        <div>&nbsp; <span className="t-key">projects</span><span className="t-bracket">:</span> <span className="t-num">17</span><span className="t-bracket">,</span></div>
        <div>&nbsp; <span className="t-key">available</span><span className="t-bracket">:</span> <span className="t-fn">true</span></div>
        <div><span className="t-bracket">{"}"}</span>;</div>
        <div>&nbsp;</div>
        <div>
          <span className="t-fn">console</span><span className="t-bracket">.</span>
          <span className="t-fn">log</span><span className="t-bracket">(</span>
          <span className="t-str">"Ready to build 🚀"</span>
          <span className="t-bracket">);</span>{" "}
          <span className="t-cursor" />
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="hero" className="mr-hero">
      <div className="mr-container">
        <div className="mr-hero-grid">
          <div>
            <div className="mr-eyebrow">Available for opportunities</div>
            <h1 className="mr-h1">
              <span className="name">Manish Rawat</span>
              <span className="role">Full Stack Developer</span>
            </h1>
            <p className="mr-hero-desc">
              Building responsive, fast, and user-friendly web experiences. Proficient in React,
              Node.js, Tailwind CSS, MongoDB, and WordPress. Based in Dehradun — delivering
              pixel-perfect interfaces since 2024.
            </p>
            <div className="mr-hero-cta">
              <a
                href="#projects"
                className="mr-btn-primary"
                onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="mr-btn-ghost"
                onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
              >
                Get in Touch
              </a>
            </div>
          </div>
          <div>
            <Terminal />
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="mr-section mr-section-alt">
      <div className="mr-container">
        <div className="mr-section-header mr-reveal">
          <div className="mr-section-tag">Tech Stack</div>
          <div className="mr-section-title">Skills & Technologies</div>
          <div className="mr-section-line" />
        </div>
        <div className="mr-skills-grid">
          {SKILLS.map((s) => (
            <div key={s.name} className="mr-skill-card mr-reveal">
              <span className="mr-skill-icon">{s.icon}</span>
              <div className="mr-skill-name">{s.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="mr-section">
      <div className="mr-container">
        <div className="mr-section-header mr-reveal">
          <div className="mr-section-tag">Career</div>
          <div className="mr-section-title">Work Experience</div>
          <div className="mr-section-line" />
        </div>
        <div className="mr-timeline">
          {EXPERIENCE.map((exp) => (
            <div key={exp.title} className="mr-exp-item mr-reveal">
              <div className="mr-exp-header">
                <div className="mr-exp-title">{exp.title}</div>
                <div className="mr-exp-period">{exp.period}</div>
              </div>
              <div className="mr-exp-company">{exp.company}</div>
              <ul className="mr-exp-bullets">
                {exp.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="mr-section mr-section-alt">
      <div className="mr-container">
        <div className="mr-section-header mr-reveal">
          <div className="mr-section-tag">Portfolio</div>
          <div className="mr-section-title">Live Projects</div>
          <div className="mr-section-line" />
        </div>
        <div className="mr-projects-grid">
          {PROJECTS.map((p) => {
            const domain = p.url.replace("https://", "").replace(/\/$/, "");
            return (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mr-project-card mr-reveal"
              >
                <div className="mr-project-top">
                  <div className="mr-project-icon">{p.icon}</div>
                  <div className="mr-project-arrow">↗</div>
                </div>
                <div className="mr-project-name">{p.name}</div>
                <div className="mr-project-url">{domain}</div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="mr-section">
      <div className="mr-container">
        <div className="mr-section-header mr-reveal">
          <div className="mr-section-tag">Academia</div>
          <div className="mr-section-title">Education</div>
          <div className="mr-section-line" />
        </div>
        <div className="mr-edu-grid">
          {EDUCATION.map((e) => (
            <div key={e.degree} className="mr-edu-card mr-reveal">
              <div className="mr-edu-degree">{e.degree}</div>
              <div className="mr-edu-school">{e.school}</div>
              <div className="mr-edu-period">{e.period}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mr-section mr-section-alt">
      <div className="mr-container">
        <div className="mr-contact-inner">
          <div>
            <div className="mr-section-header mr-reveal">
              <div className="mr-section-tag">Connect</div>
              <div className="mr-section-title">Get In Touch</div>
              <div className="mr-section-line" />
            </div>
            <div className="mr-contact-items">
              <a href="tel:+919897870600" className="mr-contact-item mr-reveal">
                <div className="mr-contact-item-icon">📞</div>
                <div>
                  <div className="mr-contact-item-label">Phone</div>
                  <div className="mr-contact-item-val">+91-98978 70600</div>
                </div>
              </a>
              <a href="mailto:manish21rwt@gmail.com" className="mr-contact-item mr-reveal">
                <div className="mr-contact-item-icon">✉️</div>
                <div>
                  <div className="mr-contact-item-label">Email</div>
                  <div className="mr-contact-item-val">manish21rwt@gmail.com</div>
                </div>
              </a>
              <div className="mr-contact-item mr-reveal">
                <div className="mr-contact-item-icon">📍</div>
                <div>
                  <div className="mr-contact-item-label">Location</div>
                  <div className="mr-contact-item-val">Dehradun, Uttarakhand</div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="mr-status mr-reveal">
              <div className="mr-status-title">Current Status</div>
              <div className="mr-status-row">
                <div className="mr-status-dot" />
                <div className="mr-status-text">Available for new projects</div>
              </div>
              <div className="mr-status-sub">Open to freelance & full-time roles</div>
              <div className="mr-status-divider" />
              <div className="mr-status-title">Languages</div>
              <div className="mr-lang-pills">
                <span className="mr-lang-pill">English</span>
                <span className="mr-lang-pill">Hindi</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mr-footer">
      <p>
        Built by <span>Manish Rawat</span> · Full Stack Developer · Dehradun
      </p>
    </footer>
  );
}

// ── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const showTop = useBackToTop();

  // Inject styles once
  useEffect(() => {
    const id = "mr-global-styles";
    if (!document.getElementById(id)) {
      const style = document.createElement("style");
      style.id = id;
      style.textContent = GLOBAL_STYLES;
      document.head.appendChild(style);
    }
    return () => {
      // leave styles as-is for hot reload convenience
    };
  }, []);

  useMatrix();
  useCursor();
  useReveal();

  return (
    <>
      {/* Background effects */}
      <canvas id="mr-matrix" />
      <div id="mr-cursor" className="mr-cursor" />
      <div id="mr-cursor-ring" className="mr-cursor-ring" />

      {/* App */}
      <Navbar />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      <Footer />

      {/* Back-to-top */}
      <button
        className={`mr-top-btn${showTop ? " visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
      >
        ↑
      </button>
    </>
  );
}
