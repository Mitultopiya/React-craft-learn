import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Clock, Copy, Lightbulb } from 'lucide-react';
import LivePlayground, { HighlightedCode } from './LivePlayground.jsx';
import ExerciseWidget from './ExerciseWidget.jsx';
import { TOPIC_EXERCISES } from '../data/topicExercises.js';
import { TOPIC_ENHANCEMENTS } from '../data/topicEnhancements.js';

function SectionCodeExample({ title, code, accent = 'primary', topicTitle = 'React practice' }) {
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
  const enhancement = TOPIC_ENHANCEMENTS[topic.id];

  // Show exactly three topic-specific questions for each lesson.
  const exerciseQuestions = useMemo(() => {
    return (
      (TOPIC_EXERCISES[topic.id] || []).slice(0, 3)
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

      {topic.learningGuide && (
        <section className="learning-guide-card" aria-label="Learning guide">
          <div className="learning-guide-heading">
            <span className="learning-guide-kicker">STUDY GUIDE</span>
            <h2>Understand {topic.title.replace(/^\\d+(?:\\.\\d+)*\\s*/, '')}</h2>
          </div>
          <p>{topic.learningGuide.overview}</p>
          <div className="learning-guide-why">
            <strong>Why this matters</strong>
            <p>{topic.learningGuide.whyItMatters}</p>
          </div>
          <h3>How to learn this topic</h3>
          <ol>
            {topic.learningGuide.studySteps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </section>
      )}

      {enhancement && (
        <section className="deep-dive-card" aria-label="Detailed lesson explanation">
          <div className="deep-dive-kicker">DETAILED EXPLANATION</div>
          <h2>{topic.title}: simple explanation</h2>
          <p>{enhancement.deepExplanation}</p>
          <h3>Key points to remember</h3>
          <ul>{enhancement.keyTakeaways.map((point, index) => <li key={index}>{point}</li>)}</ul>
        </section>
      )}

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

      {/* Lesson code examples */}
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
              topicTitle={topic.title}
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
            topicTitle={topic.title}
          />
        </section>
      )}

      {/* Topic-wise 3-question exercise */}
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
