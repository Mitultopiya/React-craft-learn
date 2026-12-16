import React from 'react';
import { CheckSquare } from 'lucide-react';

export default function OnPageTOC({ topic }) {
  return (
    <aside className="right-toc">
      <div className="toc-heading">On This Page</div>
      <nav className="toc-links" aria-label="On this page">
        <a className="toc-link" href="#overview">Overview &amp; Analogy</a>
        <a className="toc-link" href="#playground">Interactive Playground</a>
        {topic.sections.map((sec) => (
          <a key={sec.id} className="toc-link" href={`#${sec.id}`}>
            {sec.heading}
          </a>
        ))}
        {topic.commonMistake && (
          <a className="toc-link" href="#common-mistake">Broken vs. Fixed</a>
        )}
        <a className="toc-link" href="#exercise">Exercise (3 Questions)</a>
      </nav>

      {topic.challengeGoal && (
        <div className="goal-card">
          <h4>Challenge Goal</h4>
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', color: 'var(--text-secondary)' }}>
            <CheckSquare size={16} color="var(--accent-primary)" style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{topic.challengeGoal}</span>
          </div>
        </div>
      )}
    </aside>
  );
}
