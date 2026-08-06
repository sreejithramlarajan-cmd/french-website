// pronounce.js — the reusable "3-part pronunciation treatment" required for
// every French word/sentence in the app:
//   1. a speaker button that plays audio via the Web Speech API
//   2. an always-visible plain-English phonetic guide
//   3. an optional/toggleable real-IPA transcription
// Plus an inline "Practice" panel that uses SpeechRecognition to score the
// user's attempt against the target text.

import { speakFrench, isTTSSupported } from '../utils/tts.js';
import { isASRSupported, listenOnce, scoreAttempt } from '../utils/asr.js';

let idCounter = 0;
function nextId(prefix) {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));
}

/**
 * Render a pronunciation item: French text + English gloss + phonetics + controls.
 * @param {{fr:string, en?:string, phon:string, ipa:string}} item
 * @param {{size?: 'word'|'sentence', showEnglish?: boolean}} [opts]
 * @returns {string} HTML
 */
export function renderPronounceItem(item, opts = {}) {
  const { size = 'word', showEnglish = true } = opts;
  const panelId = nextId('practice-panel');
  const fr = escapeHtml(item.fr);
  const en = item.en ? escapeHtml(item.en) : '';
  const phon = escapeHtml(item.phon || '');
  const ipa = escapeHtml(item.ipa || '');

  return `
    <div class="pron-item pron-item--${size}" data-fr="${fr}">
      <div class="pron-item__row">
        <button type="button" class="speak-btn" data-action="speak" data-text="${fr}" aria-label="Play pronunciation of ${fr}">
          <svg viewBox="0 0 24 24" class="icon-speaker" aria-hidden="true"><path d="M4 9v6h4l5 5V4L8 9H4z"/><path d="M16.5 12a4.5 4.5 0 0 0-2-3.74v7.48A4.5 4.5 0 0 0 16.5 12z"/><path d="M14.5 5.14v1.94A6.98 6.98 0 0 1 18.5 12a6.98 6.98 0 0 1-4 6.92v1.94A8.98 8.98 0 0 0 20.5 12a8.98 8.98 0 0 0-6-8.86z"/></svg>
        </button>
        <div class="pron-item__text">
          <span class="pron-item__fr">${fr}</span>
          ${showEnglish && en ? `<span class="pron-item__en">${en}</span>` : ''}
          <span class="pron-item__phon">${phon}</span>
          <span class="pron-item__ipa ipa-text">${ipa}</span>
        </div>
        <button type="button" class="practice-btn" data-action="practice" data-target="${panelId}" aria-expanded="false" aria-controls="${panelId}">
          🎤 Practice
        </button>
      </div>
      <div class="practice-panel" id="${panelId}" hidden></div>
    </div>
  `;
}

/**
 * Attach delegated click handlers for every .pron-item control inside `root`.
 * Call this once per view render (root = the container you just injected HTML into).
 */
export function attachPronounceHandlers(root) {
  if (!root || root.__pronHandlersAttached) return;
  root.__pronHandlersAttached = true;

  root.addEventListener('click', (e) => {
    const speakBtn = e.target.closest('[data-action="speak"]');
    if (speakBtn && root.contains(speakBtn)) {
      if (!isTTSSupported()) {
        flashUnsupported(speakBtn, 'Speech playback is not supported in this browser.');
        return;
      }
      speakBtn.classList.add('is-playing');
      speakFrench(speakBtn.dataset.text, {
        onEnd: () => speakBtn.classList.remove('is-playing'),
      });
      return;
    }

    const practiceBtn = e.target.closest('[data-action="practice"]');
    if (practiceBtn && root.contains(practiceBtn)) {
      togglePracticePanel(practiceBtn);
    }
  });
}

function flashUnsupported(btn, message) {
  btn.title = message;
  btn.classList.add('is-unsupported');
  setTimeout(() => btn.classList.remove('is-unsupported'), 1500);
}

function togglePracticePanel(btn) {
  const panelId = btn.dataset.target;
  const panel = document.getElementById(panelId);
  const item = btn.closest('.pron-item');
  const target = item ? item.dataset.fr : '';
  if (!panel) return;

  const isOpen = !panel.hidden;
  if (isOpen) {
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    return;
  }

  panel.hidden = false;
  btn.setAttribute('aria-expanded', 'true');
  renderPracticePanel(panel, target);
}

function renderPracticePanel(panel, targetText) {
  if (!isASRSupported()) {
    panel.innerHTML = `
      <p class="practice-panel__unsupported">
        🎙️ Speech recognition isn't available in this browser (this is common in Firefox and
        some mobile browsers). Try Chrome or Edge on desktop to use pronunciation practice —
        you can still listen and repeat aloud on your own!
      </p>`;
    return;
  }

  panel.innerHTML = `
    <div class="practice-panel__inner">
      <button type="button" class="record-btn" data-action="record">🔴 Record yourself saying it</button>
      <div class="practice-panel__result" aria-live="polite"></div>
    </div>
  `;

  const recordBtn = panel.querySelector('[data-action="record"]');
  const resultEl = panel.querySelector('.practice-panel__result');

  recordBtn.addEventListener('click', () => {
    recordBtn.disabled = true;
    recordBtn.textContent = '👂 Listening…';
    resultEl.textContent = '';
    resultEl.className = 'practice-panel__result';

    listenOnce({
      onResult: (transcript) => {
        const { pass, score, label } = scoreAttempt(targetText, transcript);
        resultEl.classList.add(pass ? 'result-pass' : 'result-fail');
        resultEl.innerHTML = `
          <strong>${label}</strong>
          <span class="practice-heard">You said: "${escapeHtml(transcript || '(nothing heard)')}"</span>
          <span class="practice-score">Match: ${Math.round(score * 100)}%</span>
        `;
      },
      onError: (err) => {
        let msg = 'Something went wrong with the microphone. Please try again.';
        if (err === 'not-allowed' || err === 'permission-denied') {
          msg = '🚫 Microphone access was denied. Please allow microphone permission in your browser to practice pronunciation.';
        } else if (err === 'no-speech') {
          msg = "We didn't hear anything — try again a bit louder or closer to the mic.";
        } else if (err === 'unsupported') {
          msg = 'Speech recognition is not supported in this browser.';
        }
        resultEl.classList.add('result-fail');
        resultEl.textContent = msg;
      },
      onEnd: () => {
        recordBtn.disabled = false;
        recordBtn.textContent = '🔴 Record yourself saying it';
      },
    });
  });
}
