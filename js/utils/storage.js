// storage.js — all localStorage persistence for Le Menu du Français.
// Everything lives under one namespaced key so "reset progress" is a single delete.

const STORAGE_KEY = 'lmdf.v1';

const DEFAULTS = {
  settings: {
    playbackRate: 0.85,
    showIPA: false,
  },
  progress: {
    // weekId -> { lessonComplete: bool, quizBest: number|null, exercisesComplete: bool }
  },
  flashcards: {
    // weekId -> { cardKey -> { easyStreak: number, hardCount: number, lastResult: 'easy'|'hard'|null } }
  },
  quizScores: [
    // { date, weekIds: [], score, total }
  ],
  examResults: [
    // { date, format: 'TEF'|'TCF', section, score, total }
  ],
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredCloneSafe(DEFAULTS);
    const parsed = JSON.parse(raw);
    // Shallow-merge with defaults so new fields introduced later don't crash old saves.
    return {
      settings: { ...DEFAULTS.settings, ...(parsed.settings || {}) },
      progress: parsed.progress || {},
      flashcards: parsed.flashcards || {},
      quizScores: parsed.quizScores || [],
      examResults: parsed.examResults || [],
    };
  } catch (e) {
    console.warn('Could not read saved progress, starting fresh.', e);
    return structuredCloneSafe(DEFAULTS);
  }
}

function structuredCloneSafe(obj) {
  return JSON.parse(JSON.stringify(obj));
}

let state = load();

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Could not save progress (localStorage unavailable?).', e);
  }
}

export function getState() {
  return state;
}

export function getSettings() {
  return state.settings;
}

export function updateSettings(patch) {
  state.settings = { ...state.settings, ...patch };
  save();
  return state.settings;
}

export function getWeekProgress(weekId) {
  return state.progress[weekId] || { lessonComplete: false, quizBest: null, exercisesComplete: false };
}

export function setWeekProgress(weekId, patch) {
  const curr = getWeekProgress(weekId);
  state.progress[weekId] = { ...curr, ...patch };
  save();
  return state.progress[weekId];
}

export function isWeekUnlocked(weekId, allWeekIds) {
  if (weekId === allWeekIds[0]) return true;
  const idx = allWeekIds.indexOf(weekId);
  if (idx <= 0) return true;
  const prevId = allWeekIds[idx - 1];
  const prev = getWeekProgress(prevId);
  return !!(prev.lessonComplete || prev.exercisesComplete || prev.quizBest !== null);
}

export function getFlashcardState(weekId, cardKey) {
  const week = state.flashcards[weekId] || {};
  return week[cardKey] || { easyStreak: 0, hardCount: 0, lastResult: null };
}

export function setFlashcardResult(weekId, cardKey, result) {
  if (!state.flashcards[weekId]) state.flashcards[weekId] = {};
  const curr = getFlashcardState(weekId, cardKey);
  const updated =
    result === 'easy'
      ? { easyStreak: curr.easyStreak + 1, hardCount: curr.hardCount, lastResult: 'easy' }
      : { easyStreak: 0, hardCount: curr.hardCount + 1, lastResult: 'hard' };
  state.flashcards[weekId][cardKey] = updated;
  save();
  return updated;
}

export function recordQuizScore(entry) {
  state.quizScores.push({ date: new Date().toISOString(), ...entry });
  save();
}

export function recordExamResult(entry) {
  state.examResults.push({ date: new Date().toISOString(), ...entry });
  save();
}

export function resetAllProgress() {
  state = structuredCloneSafe(DEFAULTS);
  save();
}
