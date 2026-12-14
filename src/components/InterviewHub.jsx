import React from 'react';
import { Building2 } from 'lucide-react';
import { CURRICULUM } from '../data/curriculum.js';
import { ALL_TOP_18_INTERVIEW, INTERVIEW_BY_MODULE } from '../data/interviewData.js';

export default function InterviewHub({ activeModuleId, showAllModules }) {
  const items = showAllModules
    ? ALL_TOP_18_INTERVIEW
    : INTERVIEW_BY_MODULE[activeModuleId] || [];

  const activeModObj = CURRICULUM.find((m) => m.id === activeModuleId);

  return (
    <div className="hub-container">
      <h1 className="lesson-title">
        {showAllModules
          ? 'Interview Preparation (Top 18 Q&As)'
          : `Module ${activeModObj?.number}: ${activeModObj?.shortTitle} Interview Q&As`}
      </h1>
      <p className="lesson-lead">
        {showAllModules
          ? `Top ${ALL_TOP_18_INTERVIEW.length} most frequently asked company interview questions and answers across all React modules. Pick any module in the left sidebar for 25 module-specific Q&As.`
          : `Top ${items.length} most important company-asked interview questions and answers for Module ${activeModObj?.number}.`}
      </p>

      {items.map((item, idx) => (
        <div key={item.id} className="question-card" style={{ padding: '16px 20px' }}>
          <div className="company-tag-row">
            <span className="interview-q-num">Q{idx + 1}</span>
            {item.moduleLabel && (
              <span className="interview-mod-chip">{item.moduleLabel}</span>
            )}
            {(item.companies || []).map((company) => (
              <span key={company} className="company-tag">
                <Building2 size={11} />
                {company}
              </span>
            ))}
          </div>

          <div
            style={{
              fontSize: '1rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginTop: 8,
              lineHeight: 1.45
            }}
          >
            {item.q}
          </div>

          <div className="reveal-box answer" style={{ marginTop: 12 }}>
            <strong style={{ color: 'var(--accent-primary)', marginRight: 6 }}>
              Answer:
            </strong>
            <span>{item.a}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
