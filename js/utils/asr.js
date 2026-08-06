// asr.js — French speech-recognition wrapper (pronunciation practice mode).
// Uses SpeechRecognition / webkitSpeechRecognition. Support is inconsistent
// across browsers (weak/absent in Firefox and many mobile browsers), so every
// caller MUST check isASRSupported() first and hide/disable the UI otherwise.

function getRecognitionCtor() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

export function isASRSupported() {
  return typeof window !== 'undefined' && !!getRecognitionCtor();
}

/**
 * Normalize a string for comparison: lowercase, strip accents/punctuation,
 * collapse whitespace. Keeps comparisons forgiving of ASR quirks.
 */
export function normalizeFrench(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // strip accents
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Classic Levenshtein edit distance. */
export function levenshtein(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const prev = new Array(n + 1);
  const curr = new Array(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= n; j++) prev[j] = curr[j];
  }
  return prev[n];
}

/** Similarity ratio in [0, 1], 1 = identical after normalization. */
export function similarity(target, heard) {
  const a = normalizeFrench(target);
  const b = normalizeFrench(heard);
  if (!a && !b) return 1;
  const dist = levenshtein(a, b);
  const maxLen = Math.max(a.length, b.length) || 1;
  return 1 - dist / maxLen;
}

/**
 * Score a pronunciation attempt against a target phrase.
 * Returns { pass, score, label }.
 */
export function scoreAttempt(target, heard) {
  const score = similarity(target, heard);
  if (score >= 0.85) return { pass: true, score, label: 'Nice! 🎉' };
  if (score >= 0.6) return { pass: true, score, label: 'Close enough 👍' };
  return { pass: false, score, label: 'Needs work — try again' };
}

/**
 * Start a single-shot French recognition attempt.
 * @param {object} callbacks
 * @param {(transcript: string) => void} callbacks.onResult
 * @param {(error: string) => void} callbacks.onError
 * @param {() => void} [callbacks.onStart]
 * @param {() => void} [callbacks.onEnd]
 * @returns {{ stop: () => void }|null} handle to abort early, or null if unsupported
 */
export function listenOnce({ onResult, onError, onStart, onEnd }) {
  const Ctor = getRecognitionCtor();
  if (!Ctor) {
    onError && onError('unsupported');
    return null;
  }
  const recognition = new Ctor();
  recognition.lang = 'fr-FR';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => onStart && onStart();
  recognition.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript || '';
    onResult && onResult(transcript);
  };
  recognition.onerror = (event) => {
    // Common event.error values: 'not-allowed', 'no-speech', 'audio-capture', 'network'
    onError && onError(event.error || 'unknown-error');
  };
  recognition.onend = () => onEnd && onEnd();

  try {
    recognition.start();
  } catch (e) {
    onError && onError('start-failed');
    return null;
  }
  return {
    stop: () => {
      try {
        recognition.stop();
      } catch (e) {
        /* no-op */
      }
    },
  };
}
