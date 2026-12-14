// ============================================================
// MASTER CURRICULUM REGISTRY
// Want to add a new PDF (e.g., Module 10)?
// 1. Copy any file in ./modules/ -> save as module10.js
// 2. Import it below and add it to the CURRICULUM array.
// Everything (Sidebar, Search, Practice, Projects, Progress)
// updates automatically!
// ============================================================

import { module0 } from './modules/module0.js';
import { module1 } from './modules/module1.js';
import { module2 } from './modules/module2.js';
import { module3 } from './modules/module3.js';
import { module4 } from './modules/module4.js';
import { module5 } from './modules/module5.js';
import { module6 } from './modules/module6.js';
import { module7 } from './modules/module7.js';
import { module8 } from './modules/module8.js';
import { module9 } from './modules/module9.js';

export const CURRICULUM = [
  module0,
  module1,
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
  module8,
  module9
];

// Flat list of all topics for Prev/Next lesson navigation & progress tracking
export const ALL_TOPICS = CURRICULUM.flatMap((mod) =>
  mod.topics.map((topic) => ({
    ...topic,
    moduleId: mod.id,
    moduleNumber: mod.number,
    moduleTitle: mod.title,
    moduleShortTitle: mod.shortTitle,
    moduleLevel: mod.level
  }))
);
