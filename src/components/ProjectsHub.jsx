import React, { useState } from 'react';
import { Download, FileText } from 'lucide-react';
import { CURRICULUM } from '../data/curriculum.js';
import { PROJECTS_DATA } from '../data/projectsData.js';
import { downloadTaskPdf } from '../utils/downloadTaskPdf.js';

const LEVELS = ['All', 'Low', 'Medium', 'High'];

export default function ProjectsHub({ activeModuleId, showAllModules }) {
  const [selectedLevel, setSelectedLevel] = useState('All');

  const activeMod = CURRICULUM.find((m) => m.id === activeModuleId);

  const filteredProjects = PROJECTS_DATA.filter((proj) => {
    const matchMod = showAllModules || proj.moduleId === activeModuleId;
    const matchLevel = selectedLevel === 'All' || proj.level === selectedLevel;
    return matchMod && matchLevel;
  });

  return (
    <div className="hub-container">
      <h1 className="lesson-title">
        {showAllModules
          ? 'Module-Wise Projects'
          : `Module ${activeMod?.number}: ${activeMod?.shortTitle} Projects`}
      </h1>
      <p className="lesson-lead">
        Filter by Low, Medium, or High difficulty — or pick any module from the left sidebar. Click a project card to instantly download its Task PDF.
      </p>

      {/* Level Filter Only (No duplicate Module 0–9 pills) */}
      <div className="filter-row">
        {LEVELS.map((lvl) => (
          <button
            key={lvl}
            className={`filter-pill ${selectedLevel === lvl ? 'active' : ''}`}
            onClick={() => setSelectedLevel(lvl)}
          >
            {lvl === 'All' ? 'All Levels' : `${lvl} Level`}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {filteredProjects.map((proj) => {
          const levelClass = proj.level.toLowerCase();
          return (
            <div
              key={proj.id}
              className="info-card project-card-clickable"
              role="button"
              tabIndex={0}
              onClick={() => downloadTaskPdf(proj)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  downloadTaskPdf(proj);
                }
              }}
              title="Click to download Task PDF"
            >
              <div className="project-card-top">
                <span className="project-mod-label">Module {proj.moduleNumber}</span>
                <span className={`level-badge ${levelClass}`}>{proj.level} Level</span>
              </div>

              <h3 className="project-card-title">{proj.title}</h3>
              <p className="project-card-desc">{proj.description}</p>

              <div className="project-steps-preview">
                <FileText size={14} />
                <span>
                  {proj.steps.length} implementation steps · {proj.deliverables.length} deliverables
                </span>
              </div>

              <button
                type="button"
                className="pdf-download-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  downloadTaskPdf(proj);
                }}
              >
                <Download size={15} />
                Download Task PDF
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
