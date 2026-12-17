import React, { useEffect, useState } from 'react';
import { Check, ChevronDown, ChevronRight, Layers, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { CURRICULUM } from '../data/curriculum.js';

export default function Sidebar({
  activeTab,
  activeModuleId,
  activeTopicId,
  hubShowAll,
  completedTopics,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onSelectTopic,
  onSelectModule, 
  onSelectAllModules
}) {
  const [openModules, setOpenModules] = useState([activeModuleId]);

  useEffect(() => {
    setOpenModules((prev) => (prev.includes(activeModuleId) ? prev : [...prev, activeModuleId]));
  }, [activeModuleId]);

  const toggleDropdown = (modId) => {
    setOpenModules((prev) =>
      prev.includes(modId) ? prev.filter((id) => id !== modId) : [...prev, modId]
    );
  };

  const isLearnMode = activeTab === 'learn';
  const showAllOption = activeTab === 'projects' || activeTab === 'interview';

  const allOpen = openModules.length === CURRICULUM.length;
  const toggleAll = () => {
    setOpenModules(allOpen ? [activeModuleId] : CURRICULUM.map((m) => m.id));
  };

  const handleModuleClick = (modId) => {
    if (isLearnMode) {
      toggleDropdown(modId);
    } else {
      onSelectModule(modId);
    }
  };

  return (
    <aside className={`left-sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      {!collapsed && (
        <>
          <div className="sidebar-head">
            <span>React Course (0–9)</span>
            {isLearnMode && (
              <button
                onClick={toggleAll}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--accent-primary)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  padding: '2px 4px'
                }}
              >
                {allOpen ? 'Close All' : 'Expand All'}
              </button>
            )}
          </div>

          <div className="sidebar-scroll">
            {showAllOption && (
              <div className="mod-group">
                <button
                  className={`mod-trigger ${hubShowAll ? 'active' : ''}`}
                  onClick={onSelectAllModules}
                >
                  <span className="mod-trigger-left">
                    <Layers size={14} color={hubShowAll ? 'var(--accent-primary)' : 'var(--text-muted)'} />
                    <span className="mod-title-text">
                      {activeTab === 'interview' ? 'All Modules (Top 18)' : 'All Modules (30 Projects)'}
                    </span>
                  </span>
                </button>
              </div>
            )}

            {CURRICULUM.map((mod) => {
              const isOpen = isLearnMode && openModules.includes(mod.id);
              const isActive = (!showAllOption || !hubShowAll) && activeModuleId === mod.id;
              const isModuleDone =
                mod.topics.length > 0 &&
                mod.topics.every((t) => completedTopics.includes(t.id));

              return (
                <div className="mod-group" key={mod.id}>
                  <button
                    className={`mod-trigger ${isActive ? 'active' : ''} ${
                      isModuleDone ? 'done' : ''
                    }`}
                    onClick={() => handleModuleClick(mod.id)}
                    aria-expanded={isLearnMode ? isOpen : undefined}
                  >
                    <span className="mod-trigger-left">
                      <span className="mod-dot" />
                      <span className="mod-title-text">
                        Module {mod.number}: {mod.shortTitle}
                      </span>
                    </span>

                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                      <span
                        style={{
                          fontSize: '0.7rem',
                          padding: '1px 6px',
                          borderRadius: 999,
                          background: 'var(--bg-canvas)',
                          border: '1px solid var(--border-light)',
                          color: 'var(--text-muted)'
                        }}
                      >
                        {isLearnMode
                          ? mod.topics.length
                          : activeTab === 'practice'
                            ? '50'
                            : activeTab === 'projects'
                              ? '3'
                              : '25'}
                      </span>
                      {isLearnMode ? (
                        isModuleDone ? (
                          <Check size={15} color="var(--accent-primary)" />
                        ) : isOpen ? (
                          <ChevronDown size={15} />
                        ) : (
                          <ChevronRight size={15} />
                        )
                      ) : null}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="topic-list">
                      {mod.topics.map((topic) => {
                        const isDone = completedTopics.includes(topic.id);
                        return (
                          <button
                            key={topic.id}
                            className={`topic-btn ${activeTopicId === topic.id ? 'active' : ''}`}
                            onClick={() => onSelectTopic(mod.id, topic.id)}
                          >
                            <span style={{ textAlign: 'left', lineHeight: 1.35 }}>{topic.title}</span>
                            {isDone && <Check size={14} color="var(--accent-primary)" style={{ flexShrink: 0 }} />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      <div className="sidebar-footer">
        <button className="collapse-btn" onClick={onToggleCollapse} title="Collapse or expand sidebar">
          {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
          {!collapsed && <span>Collapse Sidebar</span>}
        </button>
      </div>
    </aside>
  );
}