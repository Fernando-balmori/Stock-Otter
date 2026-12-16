import { useState } from "react";
import { motion } from "motion/react";
import ActionSearchBar from "./components/kokonutui/action-search-bar";
import {
  Activity, ArrowUpRight, Bell, Bookmark, CandlestickChart, ChevronDown,
  Command, Compass, LayoutDashboard, LineChart, Menu, Search, Settings2,
  ShieldCheck, Sparkles, Star, TrendingUp, Wallet, X
} from "lucide-react";

const nav = [
  ["Overview", LayoutDashboard],
  ["Markets", CandlestickChart],
  ["Watchlist", Bookmark],
  ["Compare", Activity],
  ["Practice portfolio", Wallet],
];

const commandItems = [
  { id: "overview", label: "Open overview", group: "Navigate", keywords: ["home", "dashboard"], shortcut: ["O"], icon: <LayoutDashboard size={16}/> },
  { id: "markets", label: "Browse markets", group: "Navigate", keywords: ["stocks", "quotes", "market"], shortcut: ["M"], icon: <CandlestickChart size={16}/> },
  { id: "watchlist", label: "Open watchlist", group: "Navigate", keywords: ["saved", "favourites"], icon: <Bookmark size={16}/> },
  { id: "compare", label: "Compare stocks", group: "Navigate", keywords: ["comparison"], icon: <Activity size={16}/> },
  { id: "portfolio", label: "Practice portfolio", group: "Navigate", keywords: ["paper", "virtual", "holdings"], icon: <Wallet size={16}/> },
  { id: "terminal", label: "Open classic terminal", group: "Actions", keywords: ["charts", "screener", "news", "alerts"], shortcut: ["↵"], icon: <LineChart size={16}/> },
];

const stats = [
  { label: "Market breadth", value: "—", note: "Awaiting live dashboard data", icon: Activity },
  { label: "Watchlist", value: "Saved locally", note: "Your existing saved symbols stay in the legacy app", icon: Star },
  { label: "Market status", value: "Connected in classic app", note: "Quote coverage and freshness are disclosed there", icon: ShieldCheck },
];

export default function App() {
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [classic, setClassic] = useState(true);

  return (
    <main className="min-h-screen bg-[#070b14] text-slate-100">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="workspace">
        <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
          <div className="brand-lockup">
            <div className="brand-mark">🦦</div>
            <div><div className="brand-name">STOCK OTTER</div><div className="brand-caption">MARKET WORKSPACE</div></div>
            <button className="icon-button mobile-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X size={18}/></button>
          </div>
          <div className="workspace-label">WORKSPACE</div>
          <nav className="side-nav" aria-label="Main navigation">
            {nav.map(([label, Icon]) => (
              <button key={label} onClick={() => { setActive(label); setClassic(true); setMenuOpen(false); }} className={`nav-link ${active === label ? "nav-active" : ""}`}>
                <Icon size={17}/><span>{label}</span>{label === "Overview" && <span className="nav-dot"/>}
              </button>
            ))}
          </nav>
          <div className="sidebar-bottom">
            <div className="plan-card"><Sparkles size={16}/><div><b>Otter intelligence</b><span>Research workspace</span></div></div>
            <button className="nav-link"><Settings2 size={17}/><span>Preferences</span></button>
            <div className="profile"><div className="avatar">SO</div><div><b>Stock Otter</b><span>Personal workspace</span></div><ChevronDown size={15}/></div>
          </div>
        </aside>

        <section className="main-column">
          <header className="topbar">
            <button className="icon-button mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={19}/></button>
            <div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><b>{active}</b></div>
            <div className="top-actions">
              <div className="palette-slot"><ActionSearchBar
                items={commandItems}
                shortcut={true}
                label="Search Stock Otter"
                placeholder="Search markets, pages and actions…"
                onSelect={(item) => {
                  const sections = { overview: "Overview", markets: "Markets", watchlist: "Watchlist", compare: "Compare", portfolio: "Practice portfolio", terminal: active };
                  setActive(sections[item.id] || "Overview");
                  setClassic(true);
                  document.getElementById("classic-dashboard")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              /></div>
              <button className="icon-button" aria-label="Notifications"><Bell size={18}/></button>
              <div className="avatar avatar-small">SO</div>
            </div>
          </header>

          <div className="page-content">
            <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.45}} className="page-heading">
              <div><div className="eyebrow"><span className="live-dot"/> MARKET INTELLIGENCE</div><h1>Your market, <em>in focus.</em></h1><p>A calmer, clearer workspace for tracking the markets that matter.</p></div>
              <button className="primary-button" onClick={() => { setClassic(true); document.getElementById("classic-dashboard")?.scrollIntoView({behavior:"smooth"}); }}><Compass size={16}/> Open dashboard <ArrowUpRight size={16}/></button>
            </motion.div>

            <div className="stat-grid">
              {stats.map((s, i) => <motion.article key={s.label} className="stat-card" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:i*.08,duration:.4}}><div className="stat-top"><span>{s.label}</span><s.icon size={17}/></div><strong>{s.value}</strong><small>{s.note}</small></motion.article>)}
            </div>

            <div className="section-heading"><div><div className="eyebrow">YOUR TERMINAL</div><h2>Market dashboard</h2></div><span className="status-pill"><span className="status-dot"/> Classic dashboard preserved</span></div>
            <motion.section id="classic-dashboard" className="classic-frame" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.2,duration:.45}}>
              <div className="frame-toolbar"><div className="frame-dots"><i/><i/><i/></div><span>Stock Otter · Existing market terminal</span><button onClick={() => setClassic(!classic)}>{classic ? "Collapse" : "Expand"} <ChevronDown size={14}/></button></div>
              {classic && <iframe title="Stock Otter classic market dashboard" src="./legacy.html" loading="eager" />}
              {!classic && <div className="frame-collapsed"><LineChart size={24}/><b>Your existing market dashboard is safely preserved.</b><span>Expand to access charts, screeners, news, alerts and your practice portfolio.</span><button className="primary-button" onClick={() => setClassic(true)}>Expand dashboard</button></div>}
            </motion.section>
            <footer className="footer-note"><ShieldCheck size={14}/> Educational market workspace. Some symbols and historical series are simulated; check the data labels in the classic terminal.</footer>
          </div>
        </section>
      </div>
    </main>
  );
}
