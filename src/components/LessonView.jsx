import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Clock, Copy, Lightbulb } from 'lucide-react';
import LivePlayground, { HighlightedCode } from './LivePlayground.jsx';
import ExerciseWidget from './ExerciseWidget.jsx';
import { PRACTICE_QUIZZES } from '../data/practiceQuizzes.js';
import { TOPIC_EXERCISES } from '../data/topicExercises.js';

function SectionCodeExample({ title, code, accent = 'primary' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="example-box-card example-box-compact">
      <div className="example-box-header">
        <span className="example-box-label">Example:</span>
        <button type="button" className="example-copy-btn" onClick={handleCopy}>
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Copied' : 'Copy Code'}
        </button>
      </div>
      <div className="example-file-tab">{title || 'Example.jsx'}</div>
      <div
        className={`example-code-surface ${
          accent === 'danger' ? 'example-code-danger' : ''
        }`}
      >
        <HighlightedCode code={code} />
      </div>
    </div>
  );
}

export default function LessonView({
  moduleData,
  topic,
  isCompleted,
  onToggleComplete,
  prevTopic,
  nextTopic,
  onNavigateTopic
}) {
  const [mistakeMode, setMistakeMode] = useState('broken');

  // Topic-wise 5 questions for every single topic!
  const exerciseQuestions = useMemo(() => {
    return (
      TOPIC_EXERCISES[topic.id] ||
      (PRACTICE_QUIZZES[moduleData.id] || []).slice(0, 5)
    );
  }, [topic.id, moduleData.id]);

  return (
    <article className="main-canvas">
      <div id="overview" className="breadcrumb">
        <span>Learn</span>
        <span>/</span>
        <span>Module {moduleData.number}: {moduleData.shortTitle}</span>
        <span>/</span>
        <span>{topic.title}</span>
      </div>

      <h1 className="lesson-title">{topic.title}</h1>

      <div className="lesson-meta-row">
        <span className="level-pill">
          Module {moduleData.number} · {moduleData.level}
        </span>
        <span className="read-time">
          <Clock size={14} /> {topic.readTime}
        </span>
      </div>

      <p className="lesson-lead">{topic.summary}</p>

      {/* Plain-English Analogy Callout */}
      {topic.analogy && (
        <div className="analogy-box">
          <div className="analogy-title">
            <Lightbulb size={16} />
            <span>{topic.analogy.title}</span>
          </div>
          <p>{topic.analogy.text}</p>
        </div>
      )}

      {/* W3Schools-Style Example Box + Run Example Live Modal */}
      {topic.playground && <LivePlayground playground={topic.playground} />}

      {/* Detailed Topic-Wise Sections (All code blocks in clean W3Schools Example style) */}
      {topic.sections.map((sec) => (
        <section key={sec.id} id={sec.id} className="section-block">
          <h2 className="section-heading">{sec.heading}</h2>
          <p>{sec.body}</p>
          {sec.code && (
            <SectionCodeExample
              title={sec.codeTitle || 'Example.jsx'}
              code={sec.code}
            />
          )}
        </section>
      ))}

      {/* Broken vs Fixed Common Mistake Interactive Toggle (Clean Website-Themed Style) */}
      {topic.commonMistake && (
        <section id="common-mistake" className="bugfix-card">
          <div className="bugfix-header">
            <div>
              <strong style={{ fontSize: '0.96rem' }}>
                Common Mistake: {topic.commonMistake.title}
              </strong>
            </div>
            <div className="toggle-pills">
              <button
                className={`toggle-pill bad ${mistakeMode === 'broken' ? 'active' : ''}`}
                onClick={() => setMistakeMode('broken')}
              >
                See the Bug
              </button>
              <button
                className={`toggle-pill good ${mistakeMode === 'fixed' ? 'active' : ''}`}
                onClick={() => setMistakeMode('fixed')}
              >
                Apply Fix
              </button>
            </div>
          </div>

          <SectionCodeExample
            title={
              mistakeMode === 'broken'
                ? 'BrokenCode.jsx (Avoid)'
                : 'FixedCode.jsx (Recommended)'
            }
            code={
              mistakeMode === 'broken'
                ? topic.commonMistake.brokenCode
                : topic.commonMistake.fixedCode
            }
            accent={mistakeMode === 'broken' ? 'danger' : 'primary'}
          />
        </section>
      )}

      {/* Topic-Wise W3Schools-Style 5-Question Exercise */}
      <section id="exercise" className="questions-section">
        <ExerciseWidget
          key={topic.id}
          title="Exercise"
          questions={exerciseQuestions}
          submitLabel="Submit Answer"
        />
      </section>

      {/* Prev / Mark Complete / Next Footer */}
      <footer className="lesson-footer">
        <div>
          {prevTopic && (
            <button
              className="btn-outline"
              onClick={() => onNavigateTopic(prevTopic.moduleId, prevTopic.id)}
            >
              <ArrowLeft size={15} /> Previous Lesson
            </button>
          )}
        </div>

        <button
          className={isCompleted ? 'btn-outline' : 'btn-primary'}
          onClick={() => onToggleComplete(topic.id)}
        >
          <CheckCircle2 size={16} />
          {isCompleted ? 'Completed (Click to Undo)' : 'Mark Lesson Complete'}
        </button>

        <div>
          {nextTopic && (
            <button
              className="btn-primary"
              onClick={() => onNavigateTopic(nextTopic.moduleId, nextTopic.id)}
            >
              Next Lesson <ArrowRight size={15} />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
