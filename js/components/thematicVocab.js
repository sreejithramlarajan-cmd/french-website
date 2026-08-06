// thematicVocab.js — browse and learn vocabulary by topic/theme.
import { THEMES } from '../../data/thematicVocab.js';
import { renderPronounceItem, attachPronounceHandlers } from './pronounce.js';
import { buildSessionQueue, advanceQueue } from '../utils/srs.js';
import { getFlashcardState, setFlashcardResult } from '../utils/storage.js';

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export function renderThematicVocabMenu(container) {
  container.innerHTML = `
    <div class="breadcrumb"><a href="#/">Syllabus map</a> / Thematic Vocabulary</div>
    <h1>Vocabulary by Theme</h1>
    <p class="section-intro">Learn French vocabulary organized by real-life topics. Pick a theme and study vocabulary in context.</p>
    <div class="week-grid">
      ${THEMES.map((theme) => `
        <a class="week-card" href="#/thematic-vocab/${theme.id}">
          <span class="week-card__num">${theme.vocab.length} words</span>
          <p class="week-card__title">${theme.title}</p>
          <span class="week-card__status">${escapeHtml(theme.frTitle)}</span>
        </a>
      `).join('')}
    </div>
  `;
}

export function renderThematicVocabLesson(container, themeId) {
  const theme = THEMES.find((t) => t.id === themeId);
  if (!theme) {
    container.innerHTML = `<div class="empty-state"><h1>Theme not found</h1><a class="btn" href="#/thematic-vocab">Back</a></div>`;
    return;
  }

  container.innerHTML = `
    <div class="breadcrumb"><a href="#/">Syllabus map</a> / <a href="#/thematic-vocab">Thematic Vocabulary</a> / ${theme.title}</div>
    <h1>${theme.title}</h1>
    <p class="section-intro">${escapeHtml(theme.frTitle)}</p>
    <div class="lesson-actions">
      <a class="btn btn--rose" href="#/thematic-flashcards/${theme.id}">🗂️ Study with flashcards</a>
      <button type="button" class="btn" data-action="scroll-vocab">See all vocabulary below</button>
    </div>
    <div class="card">
      <h3>Vocabulary list</h3>
      <div class="vocab-list">
        ${theme.vocab.map((v) => renderPronounceItem(v, { size: 'word' })).join('')}
      </div>
    </div>
    <div class="lesson-actions">
      <a class="btn" href="#/thematic-vocab">← Back to themes</a>
      <a class="btn btn--rose" href="#/thematic-flashcards/${theme.id}">Study flashcards →</a>
    </div>
  `;

  attachPronounceHandlers(container);
}

export function renderThematicFlashcards(container, themeId) {
  const theme = THEMES.find((t) => t.id === themeId);
  if (!theme) {
    container.innerHTML = `<div class="empty-state"><h1>Theme not found</h1><a class="btn" href="#/thematic-vocab">Back</a></div>`;
    return;
  }

  const cards = theme.vocab;
  let queue = buildSessionQueue(cards, (idx) => getFlashcardState(`theme-${themeId}`, cards[idx].fr));
  let isFlipped = false;
  let doneCount = 0;
  let startCount = queue.length;

  function cardHtml(card) {
    return `
      <div class="flashcard" tabindex="0" role="button" aria-pressed="false">
        <div class="flashcard__inner">
          <div class="flashcard__face flashcard__face--front">
            <span class="flashcard__fr">${escapeHtml(card.fr)}</span>
            <span class="flashcard__phon">${escapeHtml(card.phon)}</span>
            <span class="flashcard__hint">Click or press Enter to flip</span>
          </div>
          <div class="flashcard__face flashcard__face--back">
            <span class="flashcard__fr" style="font-size:1.3rem;">${escapeHtml(card.en)}</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderCurrent() {
    if (queue.length === 0) {
      container.innerHTML = `
        <div class="breadcrumb"><a href="#/">Syllabus map</a> / <a href="#/thematic-vocab">Themes</a> / ${theme.title}</div>
        <div class="empty-state card">
          <h2>Session complete! 🎉</h2>
          <p>You reviewed ${startCount} vocabulary item${startCount === 1 ? '' : 's'} from <strong>${escapeHtml(theme.title)}</strong>.</p>
          <div class="lesson-actions" style="justify-content:center;">
            <button type="button" class="btn" data-action="restart">Study again</button>
            <a class="btn btn--ghost" href="#/thematic-vocab/${themeId}">View vocabulary list</a>
            <a class="btn btn--ghost" href="#/thematic-vocab">Choose another theme</a>
          </div>
        </div>
      `;
      const restartBtn = container.querySelector('[data-action="restart"]');
      if (restartBtn) {
        restartBtn.addEventListener('click', () => {
          queue = buildSessionQueue(cards, (idx) => getFlashcardState(`theme-${themeId}`, cards[idx].fr));
          doneCount = 0;
          startCount = queue.length;
          renderCurrent();
        });
      }
      return;
    }

    const cardIdx = queue[0];
    const card = cards[cardIdx];
    isFlipped = false;

    container.innerHTML = `
      <div class="breadcrumb"><a href="#/">Syllabus map</a> / <a href="#/thematic-vocab">Themes</a> / ${theme.title}</div>
      <h1>${escapeHtml(theme.title)}</h1>
      <p class="flashcard-progress">Card ${doneCount + 1} of ~${queue.length + doneCount} · ${queue.length} remaining</p>
      <div class="flashcard-stage">
        ${cardHtml(card)}
        <div class="flashcard-controls" hidden data-el="controls">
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

    flashcardEl.addEventListener('click', flip);
    flashcardEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flip();
      }
    });

    container.querySelector('[data-action="mark-hard"]').addEventListener('click', () => {
      setFlashcardResult(`theme-${themeId}`, card.fr, 'hard');
      queue = advanceQueue(queue, 'hard');
      doneCount += 1;
      renderCurrent();
    });
    container.querySelector('[data-action="mark-easy"]').addEventListener('click', () => {
      setFlashcardResult(`theme-${themeId}`, card.fr, 'easy');
      queue = advanceQueue(queue, 'easy');
      doneCount += 1;
      renderCurrent();
    });
  }

  renderCurrent();
}
