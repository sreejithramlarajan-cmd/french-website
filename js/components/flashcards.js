// flashcards.js — Flip-card review per week, with lite spaced-repetition:
// "hard" cards resurface sooner within the session, "easy" cards drop out.
import { WEEKS } from '../../data/index.js';
import { getFlashcardState, setFlashcardResult } from '../utils/storage.js';
import { buildSessionQueue, advanceQueue } from '../utils/srs.js';
import { speakFrench, isTTSSupported } from '../utils/tts.js';

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function weeksWithVocab() {
  return WEEKS.filter((w) => Array.isArray(w.vocab) && w.vocab.length > 0);
}

function renderDeckPicker(container) {
  const weeks = weeksWithVocab();
  container.innerHTML = `
    <div class="breadcrumb"><a href="#/">Syllabus map</a> / Flashcards</div>
    <h1>Flashcard decks</h1>
    <p class="section-intro">Pick a week to review. Cards you mark "hard" come back sooner within the session; cards marked "easy" retire for the rest of the round.</p>
    <div class="week-grid">
      ${weeks
        .map(
          (w) => `
        <a class="week-card" href="#/flashcards/${w.id}">
          <span class="week-card__num">WEEK ${String(w.id).padStart(2, '0')}</span>
          <p class="week-card__title">${escapeHtml(w.title)}</p>
          <span class="week-card__status">${w.vocab.length} cards</span>
        </a>
      `
        )
        .join('')}
    </div>
  `;
}

function renderSession(container, week) {
  const cards = week.vocab;
  let queue = buildSessionQueue(cards, (idx) => getFlashcardState(week.id, cards[idx].fr));
  let isFlipped = false;
  let startCount = queue.length;
  let doneCount = 0;

  function cardHtml(card) {
    return `
      <div class="flashcard" tabindex="0" role="button" aria-pressed="false" aria-label="Flashcard, press Enter or Space to flip">
        <div class="flashcard__inner">
          <div class="flashcard__face flashcard__face--front">
            <span class="flashcard__fr">${escapeHtml(card.fr)}</span>
            <span class="flashcard__phon">${escapeHtml(card.phon)}</span>
            <span class="flashcard__ipa">${escapeHtml(card.ipa)}</span>
            <button type="button" class="speak-btn" data-action="card-speak" aria-label="Play pronunciation" style="margin-top:0.75rem;">
              <svg viewBox="0 0 24 24" class="icon-speaker" aria-hidden="true"><path d="M4 9v6h4l5 5V4L8 9H4z"/><path d="M16.5 12a4.5 4.5 0 0 0-2-3.74v7.48A4.5 4.5 0 0 0 16.5 12z"/><path d="M14.5 5.14v1.94A6.98 6.98 0 0 1 18.5 12a6.98 6.98 0 0 1-4 6.92v1.94A8.98 8.98 0 0 0 20.5 12a8.98 8.98 0 0 0-6-8.86z"/></svg>
            </button>
            <span class="flashcard__hint">Click or press Enter to flip</span>
          </div>
          <div class="flashcard__face flashcard__face--back">
            <span class="flashcard__fr" style="font-size:1.3rem;">${escapeHtml(card.en)}</span>
            <span class="flashcard__hint">${escapeHtml(card.fr)}</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderCurrent() {
    if (queue.length === 0) {
      container.innerHTML = `
        <div class="breadcrumb"><a href="#/">Syllabus map</a> / <a href="#/flashcards">Flashcards</a> / Week ${week.id}</div>
        <div class="empty-state card">
          <h2>Session complete! 🎉</h2>
          <p>You reviewed ${startCount} card${startCount === 1 ? '' : 's'} from Week ${week.id}: ${escapeHtml(week.title)}.</p>
          <div class="lesson-actions" style="justify-content:center;">
            <button type="button" class="btn" data-action="restart">Review again</button>
            <a class="btn btn--ghost" href="#/flashcards">Choose another deck</a>
            <a class="btn btn--ghost" href="#/lesson/${week.id}">Back to lesson</a>
          </div>
        </div>
      `;
      const restartBtn = container.querySelector('[data-action="restart"]');
      restartBtn.addEventListener('click', () => {
        queue = buildSessionQueue(cards, (idx) => getFlashcardState(week.id, cards[idx].fr));
        doneCount = 0;
        startCount = queue.length;
        renderCurrent();
      });
      return;
    }

    const cardIdx = queue[0];
    const card = cards[cardIdx];
    isFlipped = false;

    container.innerHTML = `
      <div class="breadcrumb"><a href="#/">Syllabus map</a> / <a href="#/flashcards">Flashcards</a> / Week ${week.id}</div>
      <h1>${escapeHtml(week.title)}</h1>
      <p class="flashcard-progress">Card ${doneCount + 1} of ~${queue.length + doneCount} this session · ${queue.length} remaining</p>
      <div class="flashcard-stage">
        ${cardHtml(card)}
        <div class="flashcard-controls" ${isFlipped ? '' : 'hidden'} data-el="controls">
          <button type="button" class="btn btn--rose" data-action="mark-hard">😅 Hard</button>
          <button type="button" class="btn" data-action="mark-easy">✅ Easy</button>
        </div>
      </div>
    `;

    const flashcardEl = container.querySelector('.flashcard');
    const controls = container.querySelector('[data-el="controls"]');

    function flip() {
      isFlipped = !isFlipped;
      flashcardEl.classList.toggle('is-flipped', isFlipped);
      flashcardEl.setAttribute('aria-pressed', String(isFlipped));
      controls.hidden = !isFlipped;
    }

    flashcardEl.addEventListener('click', (e) => {
      if (e.target.closest('[data-action="card-speak"]')) return;
      flip();
    });
    flashcardEl.addEventListener('keydown', (e) => {
      if (e.target.closest('[data-action="card-speak"]')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flip();
      }
    });

    const speakBtn = container.querySelector('[data-action="card-speak"]');
    speakBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!isTTSSupported()) return;
      speakFrench(card.fr);
    });

    container.querySelector('[data-action="mark-hard"]').addEventListener('click', () => {
      setFlashcardResult(week.id, card.fr, 'hard');
      queue = advanceQueue(queue, 'hard');
      doneCount += 1;
      renderCurrent();
    });
    container.querySelector('[data-action="mark-easy"]').addEventListener('click', () => {
      setFlashcardResult(week.id, card.fr, 'easy');
      queue = advanceQueue(queue, 'easy');
      doneCount += 1;
      renderCurrent();
    });
  }

  renderCurrent();
}

export function renderFlashcards(container, weekId) {
  if (!weekId) {
    renderDeckPicker(container);
    return;
  }
  const week = WEEKS.find((w) => w.id === Number(weekId));
  if (!week || !week.vocab || !week.vocab.length) {
    container.innerHTML = `<div class="empty-state"><h1>No flashcards for this week</h1><a class="btn" href="#/flashcards">Choose another deck</a></div>`;
    return;
  }
  renderSession(container, week);
}
