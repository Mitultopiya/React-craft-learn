import React, { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ALL_TOPICS } from '../data/curriculum.js';

export default function SearchModal({ isOpen, onClose, onSelectTopic }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matches = ALL_TOPICS.filter(
    (t) =>
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.summary.toLowerCase().includes(q) ||
      t.moduleTitle.toLowerCase().includes(q)
  );

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-wrap">
          <Search size={18} color="var(--text-muted)" />
          <input
            ref={inputRef}
            className="search-input"
            placeholder="Search React topics, hooks, JSX, forms, Zod..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="icon-btn" onClick={onClose} aria-label="Close search">
            <X size={16} />
          </button>
        </div>

        <div className="search-results">
          {matches.length === 0 ? (
            <p style={{ padding: '14px', color: 'var(--text-muted)', margin: 0 }}>
              No matching topics found for "{query}".
            </p>
          ) : (
            matches.map((topic) => (
              <button
                key={topic.id}
                className="search-item"
                onClick={() => {
                  onSelectTopic(topic.moduleId, topic.id);
                  onClose();
                }}
              >
                <strong style={{ fontSize: '0.92rem' }}>{topic.title}</strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {topic.moduleTitle} — {topic.summary}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
