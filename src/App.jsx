import React, { useEffect, useState } from 'react';
import { ALL_TOPICS, CURRICULUM } from './data/curriculum.js';
import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import OnPageTOC from './components/OnPageTOC.jsx';
import LessonView from './components/LessonView.jsx';
import PracticeHub from './components/PracticeHub.jsx';
import ProjectsHub from './components/ProjectsHub.jsx';
import InterviewHub from './components/InterviewHub.jsx';
import SearchModal from './components/SearchModal.jsx';

function loadSaved(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('learn');
  const [activeModuleId, setActiveModuleId] = useState(CURRICULUM[0].id);
  const [activeTopicId, setActiveTopicId] = useState(CURRICULUM[0].topics[0].id);
  const [hubShowAll, setHubShowAll] = useState(true);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const [theme, setTheme] = useState(() => loadSaved('rc_theme', 'light'));
  const [completedTopics, setCompletedTopics] = useState(() =>
    loadSaved('rc_completed_topics', [])
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('rc_theme', JSON.stringify(theme));
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('rc_completed_topics', JSON.stringify(completedTopics));
  }, [completedTopics]);

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const currentModule =
    CURRICULUM.find((m) => m.id === activeModuleId) || CURRICULUM[0];
  const currentTopic =
    currentModule.topics.find((t) => t.id === activeTopicId) ||
    currentModule.topics[0];

  const currentIndex = ALL_TOPICS.findIndex((t) => t.id === currentTopic.id);
  const prevTopic = currentIndex > 0 ? ALL_TOPICS[currentIndex - 1] : null;
  const nextTopic =
    currentIndex < ALL_TOPICS.length - 1 ? ALL_TOPICS[currentIndex + 1] : null;

  const completionPercent = Math.round(
    (completedTopics.length / Math.max(1, ALL_TOPICS.length)) * 100
  );

  const handleChangeTab = (tabId) => {
    setActiveTab(tabId);
    if (tabId === 'projects' || tabId === 'interview') {
      setHubShowAll(true);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTopic = (moduleId, topicId) => {
    setActiveModuleId(moduleId);
    setActiveTopicId(topicId);
    setActiveTab('learn');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectModule = (moduleId) => {
    setActiveModuleId(moduleId);
    setHubShowAll(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAllModules = () => {
    setHubShowAll(true);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleItem = (setter, id) => {
    setter((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="app-shell">
      <Header
        activeTab={activeTab}
        setActiveTab={handleChangeTab}
        completionPercent={completionPercent}
        streakDays={7}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
      />

      <div className="workspace-body">
        <Sidebar
          activeTab={activeTab}
          activeModuleId={currentModule.id}
          activeTopicId={currentTopic.id}
          hubShowAll={hubShowAll}
          completedTopics={completedTopics}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          mobileOpen={mobileMenuOpen}
          onSelectTopic={handleSelectTopic}
          onSelectModule={handleSelectModule}
          onSelectAllModules={handleSelectAllModules}
        />

        {activeTab === 'learn' && (
          <>
            <LessonView
              moduleData={currentModule}
              topic={currentTopic}
              isCompleted={completedTopics.includes(currentTopic.id)}
              onToggleComplete={(id) => toggleItem(setCompletedTopics, id)}
              prevTopic={prevTopic}
              nextTopic={nextTopic}
              onNavigateTopic={handleSelectTopic}
            />
            <OnPageTOC topic={currentTopic} />
          </>
        )}

        {activeTab === 'practice' && (
          <PracticeHub activeModuleId={currentModule.id} />
        )}

        {activeTab === 'projects' && (
          <ProjectsHub
            activeModuleId={currentModule.id}
            showAllModules={hubShowAll}
          />
        )}

        {activeTab === 'interview' && (
          <InterviewHub
            activeModuleId={currentModule.id}
            showAllModules={hubShowAll}
          />
        )}
      </div>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectTopic={handleSelectTopic}
      />
    </div>
  );
}
