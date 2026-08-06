// tts.js — French text-to-speech wrapper around the Web Speech API.
// No API keys, no network calls: uses the browser's built-in SpeechSynthesis.

const STATE = {
  voice: null,
  voicesLoaded: false,
  rate: 0.85,
};

function pickFrenchVoice() {
  const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  if (!voices.length) return null;
  // Prefer an exact fr-FR voice, then any fr-* voice.
  return (
    voices.find((v) => v.lang === 'fr-FR') ||
    voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('fr')) ||
    null
  );
}

export function isTTSSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
}

export function initTTS() {
  if (!isTTSSupported()) return;
  const load = () => {
    STATE.voice = pickFrenchVoice();
    STATE.voicesLoaded = true;
  };
  load();
  // Some browsers (notably Chrome) populate voices asynchronously.
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = load;
  }
}

export function setPlaybackRate(rate) {
  STATE.rate = rate;
}

export function getPlaybackRate() {
  return STATE.rate;
}

/**
 * Speak a piece of French text aloud.
 * @param {string} text
 * @param {object} [opts]
 * @param {number} [opts.rate] overrides the global playback rate for this utterance
 * @param {() => void} [opts.onStart]
 * @param {() => void} [opts.onEnd]
 */
export function speakFrench(text, opts = {}) {
  if (!isTTSSupported() || !text) return;
  // Cancel anything already queued so clicks feel instant, not stacked.
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'fr-FR';
  utterance.rate = opts.rate ?? STATE.rate;
  utterance.pitch = 1;
  if (STATE.voice) utterance.voice = STATE.voice;
  if (opts.onStart) utterance.onstart = opts.onStart;
  if (opts.onEnd) utterance.onend = opts.onEnd;
  utterance.onerror = () => {
    if (opts.onEnd) opts.onEnd();
  };
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if (isTTSSupported()) window.speechSynthesis.cancel();
}
