import { Link } from 'react-router-dom';
import { Sprout, Sun, Moon, ArrowRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { OFFICIAL_SOURCES } from '../data/agriData';

export function LandingLayout({ children }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header className="landing-nav">
        <div className="landing-nav-inner">
          <Link to="/" className="brand-link">
            <div className="brand-mark">
              <Sprout size={21} />
            </div>
            <div>
              <div className="brand-title">AgriSmart</div>
              <div className="brand-sub">Intelligent Farming</div>
            </div>
          </Link>

          <nav className="landing-links" aria-label="Landing Navigation">
            <a href="#tools">Tools</a>
            <a href="#crop-protection">AgriMed & AI</a>
            <a href="#weather-market">Weather & Mandi</a>
            <a href="#learning">Knowledge</a>
            <Link to="/dashboard">Dashboard</Link>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              style={{ background: 'rgba(255,255,255,0.08)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.2)' }}
              aria-label="Toggle color mode"
            >
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <Link to="/dashboard" className="btn btn-lime btn-sm">
              Open Dashboard <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </header>

      <main style={{ flex: 1 }}>{children}</main>

      <footer
        style={{
          background: '#102C29',
          color: '#F3F0E7',
          padding: '56px 0 32px',
          borderTop: '1px solid rgba(165, 185, 164, 0.2)',
        }}
      >
        <div className="container">
          <div className="grid grid-4" style={{ gap: 28 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div className="brand-mark">
                  <Sprout size={20} />
                </div>
                <strong style={{ fontSize: '1.2rem' }}>AgriSmart</strong>
              </div>
              <p style={{ fontSize: '0.88rem', color: '#A5B9A4', lineHeight: 1.6 }}>
                Smart Farming. Better Harvests. Stronger Futures. Built with safety-first AgriMed references and transparent demo indicators.
              </p>
            </div>

            <div>
              <h4 style={{ marginBottom: 12, color: '#D7F36A' }}>Core Modules</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.88rem' }}>
                <Link to="/dashboard">My Farm Intelligence</Link>
                <Link to="/agrimed">AgriMed Medicine Database</Link>
                <Link to="/dosage-calculator">Smart Dosage Calculator</Link>
                <Link to="/crop-doctor">AI Crop Doctor</Link>
                <Link to="/label-scanner">Product Label Scanner</Link>
              </div>
            </div>

            <div>
              <h4 style={{ marginBottom: 12, color: '#D7F36A' }}>Planning & Markets</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.88rem' }}>
                <Link to="/weather">Weather Intelligence</Link>
                <Link to="/mandi-prices">Mandi Price Tracker</Link>
                <Link to="/profit-calculator">Farm Profit Calculator</Link>
                <Link to="/schemes">Government Scheme Finder</Link>
                <Link to="/marketplace">Farmer Marketplace</Link>
              </div>
            </div>

            <div>
              <h4 style={{ marginBottom: 12, color: '#D7F36A' }}>Official Indian Sources</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.84rem' }}>
                {OFFICIAL_SOURCES.slice(0, 5).map((src) => (
                  <a
                    key={src.url}
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: '#D9E4DA' }}
                  >
                    {src.name} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 36,
              paddingTop: 20,
              borderTop: '1px solid rgba(165, 185, 164, 0.18)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: 12,
              fontSize: '0.82rem',
              color: '#A5B9A4',
            }}
          >
            <span>© 2026 AgriSmart Platform. Educational & Farm Planning Companion.</span>
            <span>All sample figures are clearly marked DEMO DATA. Always verify official product labels.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
