import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  Menu,
  X,
  Search,
  Bell,
  Sun,
  Moon,
  Sprout,
  ChevronRight,
} from 'lucide-react';
import { NAV_GROUPS, ALL_ROUTES } from '../data/navigation';
import { IconMapper } from '../components/IconMapper';
import { useTheme } from '../context/ThemeContext';
import { useFarm } from '../context/FarmContext';

export function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { farmProfile, unreadCount } = useFarm();
  const navigate = useNavigate();

  const filteredRoutes = query.trim()
    ? ALL_ROUTES.filter(
        (r) =>
          r.label.toLowerCase().includes(query.toLowerCase()) ||
          r.group.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const initials = (farmProfile.farmerName || 'Farmer')
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  return (
    <div className="app-shell">
      <div
        className={`sidebar-backdrop ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Primary Sidebar Navigation">
        <div className="sidebar-brand">
          <Link to="/" className="brand-link" onClick={() => setSidebarOpen(false)}>
            <div className="brand-mark">
              <Sprout size={21} />
            </div>
            <div>
              <div className="brand-title">AgriSmart</div>
              <div className="brand-sub">Farm Intelligence</div>
            </div>
          </Link>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="nav-group">
              <div className="nav-group-title">{group.title}</div>
              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <IconMapper name={item.icon} size={17} />
                  <span>{item.label}</span>
                  {item.hasBadge && unreadCount > 0 && (
                    <span className="nav-badge">{unreadCount}</span>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <Link to="/my-farm" className="sidebar-farm-pill" onClick={() => setSidebarOpen(false)}>
            <Sprout size={18} color="#D7F36A" />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {farmProfile.farmName}
              </div>
              <div style={{ fontSize: '0.73rem', color: '#A5B9A4' }}>
                {farmProfile.primaryCrop} • {farmProfile.landArea} {farmProfile.areaUnit}
              </div>
            </div>
            <ChevronRight size={15} color="#A5B9A4" />
          </Link>
        </div>
      </aside>

      <div className="main-wrapper">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={20} />
            </button>

            <div className="topbar-search">
              <Search size={16} className="topbar-search-icon" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                placeholder="Search AgriSmart tools (AgriMed, Weather, Mandi...)"
                aria-label="Search AgriSmart tools"
              />
              {searchFocused && query.trim() && (
                <div className="search-dropdown">
                  {filteredRoutes.length > 0 ? (
                    filteredRoutes.map((route) => (
                      <button
                        key={route.path}
                        type="button"
                        className="search-result-item"
                        style={{ width: '100%', background: 'transparent', border: 'none', textAlign: 'left' }}
                        onMouseDown={() => {
                          navigate(route.path);
                          setQuery('');
                        }}
                      >
                        <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <IconMapper name={route.icon} size={16} />
                          <strong>{route.label}</strong>
                        </span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{route.group}</span>
                      </button>
                    ))
                  ) : (
                    <div style={{ padding: 12, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      No matching module found for "{query}"
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <Link to="/notifications" className="icon-btn" aria-label="Notifications">
              <Bell size={18} />
              {unreadCount > 0 && <span className="notif-dot" />}
            </Link>

            <Link to="/my-farm" className="profile-chip">
              <div className="profile-avatar">{initials}</div>
              <div className="profile-text">
                <div style={{ fontSize: '0.82rem', fontWeight: 700, lineHeight: 1.1 }}>
                  {farmProfile.farmerName}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {farmProfile.location}
                </div>
              </div>
            </Link>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  );
}
