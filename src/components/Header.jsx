import React, { useState } from 'react';
import { Atom, Menu, X, Moon, Search, Sun, BookOpen } from 'lucide-react';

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
  const [navOpen, setNavOpen] = useState(false);

  const chooseTab = (tabId) => {
    setActiveTab(tabId);
    setNavOpen(false);
  };

  return (
    <header className={`top-header ${navOpen ? 'mobile-nav-open' : ''}`}>
      <div className="header-left">
        <button
          className="icon-btn mobile-menu-btn"
          onClick={() => setNavOpen((open) => !open)}
          aria-label={navOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={navOpen}
          title={navOpen ? 'Close menu' : 'Open menu'}
        >
          {navOpen ? <X size={19} /> : <Menu size={19} />}
        </button>

        <button className="brand-btn" onClick={() => chooseTab('learn')} aria-label="ReactCraft home">
          <span className="brand-logo"><Atom size={18} /></span>
          <span className="brand-name">ReactCraft</span>
        </button>

        <nav className="header-nav" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              className={`nav-tab ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => chooseTab(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button className="nav-tab mobile-modules-link" onClick={() => { onToggleMobileMenu(); setNavOpen(false); }}>
            <BookOpen size={15} /> Course Modules
          </button>
        </nav>
      </div>

      <div className="header-right">
        <button className="search-trigger" onClick={onOpenSearch} aria-label="Search topics" title="Search topics">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <Search size={16} />
            Search topics...
          </span>
          <span className="kbd-badge">Ctrl K</span>
        </button>

        <button
          className="icon-btn theme-toggle-btn"
          onClick={onToggleTheme}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        </button>
      </div>
    </header>
  );
}
