import { useApp } from '../context/AppContext';
import {
  LayoutDashboard, ArrowLeftRight, Lightbulb,
  TrendingUp, Sun, Moon, Menu, Bell, Download
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
];

export default function Sidebar({ activePage, setActivePage, mobileOpen, setMobileOpen }) {
  const { role } = useApp();

  const initial = role === 'admin' ? 'A' : 'V';
  const roleLabel = role === 'admin' ? 'Administrator' : 'Viewer';

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`sidebar-overlay ${mobileOpen ? 'visible' : ''}`}
        onClick={() => setMobileOpen(false)}
      />

      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">💹</div>
          <span className="sidebar-logo-text">FinDash</span>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <div className="nav-section-label">Main Menu</div>
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <div
              key={id}
              className={`nav-item ${activePage === id ? 'active' : ''}`}
              onClick={() => { setActivePage(id); setMobileOpen(false); }}
            >
              <Icon className="nav-item-icon" size={18} />
              {label}
            </div>
          ))}

          <div className="nav-section-label" style={{ marginTop: 16 }}>Performance</div>
          <div
            className={`nav-item ${activePage === 'analytics' ? 'active' : ''}`}
            onClick={() => { setActivePage('analytics'); setMobileOpen(false); }}
          >
            <TrendingUp className="nav-item-icon" size={18} />
            Analytics
          </div>
        </nav>

        {/* User role badge */}
        <div className="sidebar-footer">
          <div className="role-badge-wrapper">
            <div className="role-avatar">{initial}</div>
            <div className="role-info">
              <div className="role-name">Dhruva Hegde</div>
              <div className="role-label">{roleLabel}</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
