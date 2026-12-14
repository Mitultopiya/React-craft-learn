import React, { useEffect, useState } from 'react';
import { Award, HelpCircle, RotateCcw } from 'lucide-react';

export default function ExerciseWidget({
  title = 'Exercise',
  questions = [],
  submitLabel = 'Submit Answer'
}) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showHint, setShowHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Reset cleanly whenever the question list changes (e.g., switching modules)
  useEffect(() => {
    setCurrentIdx(0);
    setAnswers({});
    setShowHint(false);
    setSubmitted(false);
  }, [questions]);

  if (!questions.length) {
    return null;
  }

  const total = questions.length;
  const currentQ = questions[currentIdx] || questions[0];
  const selectedOption = answers[currentIdx];
  const isLast = currentIdx === total - 1;
  const progressPercent = Math.round(((currentIdx + 1) / total) * 100);

  const handleSelectOption = (optionIndex) => {
    setAnswers((prev) => ({ ...prev, [currentIdx]: optionIndex }));
  };

  const handleNextOrSubmit = () => {
    if (selectedOption === undefined) return;
    if (isLast) {
      setSubmitted(true);
    } else {
      setCurrentIdx((prev) => prev + 1);
      setShowHint(false);
    }
  };

  const handleRetake = () => {
    setCurrentIdx(0);
    setAnswers({});
    setShowHint(false);
    setSubmitted(false);
  };

  if (submitted) {
    const score = questions.reduce(
      (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
      0
    );
    const percent = Math.round((score / total) * 100);

    let feedback = 'Keep practicing — review the lessons and try again!';
    if (percent >= 90) {
      feedback = 'Outstanding! You have a rock-solid grasp of this module.';
    } else if (percent >= 70) {
      feedback = 'Great work! You nailed most of the concepts.';
    } else if (percent >= 50) {
      feedback = 'Good progress! A quick revision will make these second nature.';
    }

    return (
      <div className="exercise-card exercise-score-card">
        <div className="score-icon-wrap">
          <Award size={36} />
        </div>
        <h3 className="exercise-title">{title} Complete!</h3>
        <div className="score-big-number">
          {score} / {total}
        </div>
        <div className="score-percent-pill">{percent}% Score</div>
        <p className="score-feedback">{feedback}</p>
        <button className="exercise-submit-btn" onClick={handleRetake}>
          <RotateCcw size={16} /> Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="exercise-card">
      <div className="exercise-top-bar">
        <span className="exercise-counter">
          Question {currentIdx + 1} of {total}
        </span>
        <div className="exercise-progress-track">
          <div
            className="exercise-progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      <div className="exercise-header-row">
        <h3 className="exercise-title">{title}</h3>
        <button
          type="button"
          className={`exercise-hint-icon-btn ${showHint ? 'active' : ''}`}
          onClick={() => setShowHint((prev) => !prev)}
          title="Show Hint"
          aria-label="Toggle hint"
        >
          <HelpCircle size={18} />
        </button>
      </div>

      <p className="exercise-prompt">{currentQ.prompt}</p>

      {showHint && currentQ.hint && (
        <div className="exercise-hint-box">
          <strong>Hint:</strong> {currentQ.hint}
        </div>
      )}

      <div className="exercise-options-list" role="radiogroup" aria-label={currentQ.prompt}>
        {currentQ.options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          return (
            <label
              key={idx}
              className={`exercise-option-row ${isSelected ? 'selected' : ''}`}
              onClick={() => handleSelectOption(idx)}
            >
              <input
                type="radio"
                name={`exercise-q-${currentIdx}`}
                checked={isSelected}
                onChange={() => handleSelectOption(idx)}
                className="exercise-radio-input"
              />
              <span className="exercise-radio-dot" aria-hidden="true" />
              <span className="exercise-option-text">{opt}</span>
            </label>
          );
        })}
      </div>

      <div className="exercise-actions">
        <button
          type="button"
          className="exercise-submit-btn"
          disabled={selectedOption === undefined}
          onClick={handleNextOrSubmit}
        >
          {isLast ? `${submitLabel} »` : 'Next »'}
        </button>
      </div>
    </div>
  );
}
