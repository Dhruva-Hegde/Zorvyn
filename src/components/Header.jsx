import { useApp } from '../context/AppContext';
import { Sun, Moon, Menu, Download, Shield, Eye } from 'lucide-react';

const PAGE_TITLES = {
  dashboard: { title: 'Dashboard', subtitle: 'Your financial overview' },
  transactions: { title: 'Transactions', subtitle: 'Manage and track all activity' },
  insights: { title: 'Insights', subtitle: 'Smart financial analysis' },
  analytics: { title: 'Analytics', subtitle: 'Performance trends' },
};

export default function Header({ activePage, setMobileOpen }) {
  const { role, setRole, theme, toggleTheme, exportCSV } = useApp();
  const { title, subtitle } = PAGE_TITLES[activePage] || PAGE_TITLES.dashboard;

  return (
    <header className="header">
      <div className="header-left">
        <button className="mobile-menu-btn" onClick={() => setMobileOpen(v => !v)}>
          <Menu size={20} />
        </button>
        <div>
          <div className="header-title">{title}</div>
          <div className="header-subtitle">{subtitle}</div>
        </div>
      </div>

      <div className="header-right">
        {/* Role Switcher */}
        <div className="role-selector" title="Switch role for demo">
          {role === 'admin' ? <Shield size={14} color="var(--accent)" /> : <Eye size={14} color="var(--green)" />}
          <span className={`role-pill ${role}`}>{role}</span>
          <select
            value={role}
            onChange={e => setRole(e.target.value)}
            title="Switch role"
          >
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
        </div>

        {/* Export CSV */}
        <button className="header-btn" onClick={exportCSV} title="Export CSV">
          <Download size={16} />
        </button>

        {/* Theme Toggle */}
        <button className="header-btn" onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  );
}
