import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Shield, Activity } from 'lucide-react';
import CVEExplorer from './pages/CVEExplorer';
import ThreatOverview from './pages/ThreatOverview';

function NavLink({ to, icon: Icon, children }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isActive
          ? 'bg-blue-600 text-white'
          : 'text-gray-400 hover:text-white hover:bg-slate-800'
        }`}
      style={{
        backgroundColor: isActive ? 'var(--accent-primary)' : 'transparent',
        color: isActive ? 'white' : 'var(--text-secondary)'
      }}
    >
      <Icon size={20} />
      <span>{children}</span>
    </Link>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10" style={{ backgroundColor: 'var(--bg-secondary)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="container flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <Shield className="text-blue-500" size={32} style={{ color: 'var(--accent-primary)' }} />
              <h1 className="text-xl font-bold tracking-tight">CVE Intelligence</h1>
            </div>
            <nav className="flex gap-2">
              <NavLink to="/" icon={Shield}>CVE Explorer</NavLink>
              <NavLink to="/overview" icon={Activity}>Threat Overview</NavLink>
            </nav>
          </div>
        </header>

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<CVEExplorer />} />
            <Route path="/overview" element={<ThreatOverview />} />
          </Routes>
        </main>

        <footer className="py-8 text-center text-slate-600 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <p>Powered by NVD, FIRST EPSS, and CISA KEV</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
