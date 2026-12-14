import React from 'react';
import { CURRICULUM } from '../data/curriculum.js';
import { PRACTICE_QUIZZES } from '../data/practiceQuizzes.js';
import ExerciseWidget from './ExerciseWidget.jsx';

export default function PracticeHub({ activeModuleId }) {
  const activeMod =
    CURRICULUM.find((m) => m.id === activeModuleId) || CURRICULUM[0];
  const quizQuestions = PRACTICE_QUIZZES[activeMod.id] || [];

  return (
    <div className="hub-container practice-quiz-only">
      <ExerciseWidget
        key={activeMod.id}
        title={`Module ${activeMod.number}: ${activeMod.shortTitle} Quiz`}
        questions={quizQuestions}
        submitLabel="Submit Quiz"
      />
    </div>
  );
}
