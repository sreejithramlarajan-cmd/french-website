// freeRecord.js — an open-ended "record yourself" widget for speaking prompts
// that don't have one exact correct answer (self-introductions, role-plays).
// Unlike pronounce.js's practice panel, this doesn't score against a target —
// it just transcribes so the learner can self-review against a checklist.
import { isASRSupported, listenOnce } from '../utils/asr.js';

let idCounter = 0;

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export function renderFreeRecordWidget() {
  idCounter += 1;
  const id = `free-record-${idCounter}`;
  if (!isASRSupported()) {
    return `
      <div class="practice-panel" id="${id}">
        <p class="practice-panel__unsupported">🎙️ Speech recognition isn't available in this browser. Say your answer out loud on your own, or try Chrome/Edge on desktop.</p>
      </div>`;
  }
  return `
    <div class="practice-panel" id="${id}">
      <button type="button" class="record-btn" data-action="free-record">🔴 Record your answer</button>
      <div class="practice-panel__result" aria-live="polite"></div>
    </div>
  `;
}

/** Call once per container after inserting HTML that contains renderFreeRecordWidget() output. */
export function attachFreeRecordHandlers(root) {
  if (root.__freeRecordAttached) return;
  root.__freeRecordAttached = true;

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="free-record"]');
    if (!btn) return;
    const panel = btn.closest('.practice-panel');
    const resultEl = panel.querySelector('.practice-panel__result');
    btn.disabled = true;
    btn.textContent = '👂 Listening…';
    resultEl.textContent = '';

    listenOnce({
      onResult: (transcript) => {
        resultEl.innerHTML = `<span class="practice-heard">You said: "${escapeHtml(transcript || '(nothing heard)')}"</span>`;
      },
      onError: (err) => {
        let msg = 'Something went wrong with the microphone.';
        if (err === 'not-allowed' || err === 'permission-denied') {
          msg = '🚫 Microphone access was denied. Allow microphone permission to use recording.';
        } else if (err === 'no-speech') {
          msg = "We didn't hear anything — try again.";
        }
        resultEl.innerHTML = `<span class="practice-heard">${msg}</span>`;
      },
      onEnd: () => {
        btn.disabled = false;
        btn.textContent = '🔴 Record your answer';
      },
    });
  });
}
