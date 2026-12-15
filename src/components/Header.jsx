import React from 'react';
import { Atom, Menu, Moon, Search, Sun } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'learn', label: 'Learn' },
  { id: 'practice', label: 'Practice' },
  { id: 'projects', label: 'Projects' },
  { id: 'interview', label: 'Interview Qs' }
];

export default function Header({
  activeTab,
  setActiveTab,
  theme,
  onToggleTheme,
  onOpenSearch,
  onToggleMobileMenu
}) {
  return (
    <header className="top-header">
      <div className="header-left">
        <button
          className="icon-btn mobile-menu-btn"
          onClick={onToggleMobileMenu}
          aria-label="Toggle module sidebar"
        >
          <Menu size={18} />
        </button>

        <button className="brand-btn" onClick={() => setActiveTab('learn')}>
          <span className="brand-logo">
            <Atom size={18} />
          </span>
          <span className="brand-name">ReactCraft</span>
     
        </button>

        <nav className="header-nav" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-tab ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="header-right">
        <button className="search-trigger" onClick={onOpenSearch}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <Search size={15} />
            Search topics...
          </span>
          <span className="kbd-badge">Ctrl K</span>
        </button>

        <button
          className="icon-btn"
          onClick={onToggleTheme}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          aria-label="Toggle color theme"
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>
      </div>
    </header>
  );
}
