// data/index.js — aggregates every week module into one ordered list.
// To add a new week: create data/weeks/weekNN.js following the same shape
// as the others, then import + add it to WEEKS below. See README.md.

import { week01 } from './weeks/week01.js';
import { week02 } from './weeks/week02.js';
import { week03 } from './weeks/week03.js';
import { week04 } from './weeks/week04.js';
import { week05 } from './weeks/week05.js';
import { week06 } from './weeks/week06.js';
import { week07 } from './weeks/week07.js';
import { week08 } from './weeks/week08.js';
import { week09 } from './weeks/week09.js';
import { week10 } from './weeks/week10.js';
import { week11 } from './weeks/week11.js';
import { week12 } from './weeks/week12.js';
import { week13 } from './weeks/week13.js';
import { week14 } from './weeks/week14.js';
import { week15 } from './weeks/week15.js';
import { week16 } from './weeks/week16.js';
import { week17 } from './weeks/week17.js';
import { week18 } from './weeks/week18.js';
import { week19 } from './weeks/week19.js';
import { week20 } from './weeks/week20.js';

export const WEEKS = [
  week01, week02, week03, week04, week05, week06,
  week07, week08, week09, week10, week11, week12, week13, week14,
  week15, week16, week17, week18, week19, week20,
];

export const PHASES = [
  { id: 1, title: 'A1 Foundations', frTitle: 'Fondations A1', weeks: [1, 2, 3, 4, 5, 6] },
  { id: 2, title: 'A2 Expansion', frTitle: 'Extension A2', weeks: [7, 8, 9, 10, 11, 12, 13, 14] },
  { id: 3, title: 'Exam-Specific Training', frTitle: "Entraînement à l'examen", weeks: [15, 16, 17, 18, 19, 20] },
];

export function getWeek(id) {
  return WEEKS.find((w) => w.id === Number(id));
}

export const ALL_WEEK_IDS = WEEKS.map((w) => w.id);

/** All vocab items from lesson weeks (1-13), flattened, tagged with their week id — used by Quiz mode & Flashcards "all weeks" view. */
export function getAllVocab(unlockedOnly, unlockedIds) {
  const list = [];
  WEEKS.forEach((w) => {
    if (!w.vocab) return;
    if (unlockedOnly && !unlockedIds.includes(w.id)) return;
    w.vocab.forEach((v) => list.push({ ...v, weekId: w.id, weekTitle: w.title }));
  });
  return list;
}
