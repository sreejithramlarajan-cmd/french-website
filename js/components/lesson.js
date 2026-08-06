// lesson.js — Lesson view: grammar, vocab (3-part pronunciation), examples,
// practice exercises. Also handles checkpoint self-tests and Phase 3
// exam-prep weeks (drills / templates / mock-exam links), which have a
// different shape than a regular grammar+vocab week.
import { getWeek, WEEKS } from '../../data/index.js';
import { renderPronounceItem, attachPronounceHandlers } from './pronounce.js';
import { renderExercise, attachExerciseHandlers } from './exercises.js';
import { renderFreeRecordWidget, attachFreeRecordHandlers } from './freeRecord.js';
import { setWeekProgress, getWeekProgress } from '../utils/storage.js';
import { speakFrench } from '../utils/tts.js';

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function renderRegularWeek(week) {
  const grammarHtml = (week.grammar || [])
    .map(
      (g) => `
      <div class="grammar-point card">
        <h3>${escapeHtml(g.title)}</h3>
        <p class="grammar-point__explanation">${escapeHtml(g.explanation)}</p>
        <div class="example-list">
          ${g.examples.map((ex) => renderPronounceItem(ex, { size: 'sentence' })).join('')}
        </div>
      </div>
    `
    )
    .join('');

  const vocabHtml = `
    <div class="card">
      <h3>Vocabulary</h3>
      <div class="vocab-list">
        ${week.vocab.map((v) => renderPronounceItem(v, { size: 'word' })).join('')}
      </div>
    </div>
  `;

  const exercisesHtml = `
    <div class="card" id="exercises">
      <h3>Practice</h3>
      ${week.exercises.map((ex, i) => renderExercise(ex, `ex-${i}`)).join('')}
    </div>
  `;

  return `${grammarHtml}${vocabHtml}${exercisesHtml}`;
}

function renderCheckpointWeek(week) {
  const t = week.selfTest;
  const listeningHtml = t.listening
    .map(
      (item, i) => `
      <div class="exercise" data-exercise-key="listen-${i}" data-answer-index="${item.answer}" data-kind="mcq">
        <p class="exercise__prompt">
          <button type="button" class="speak-btn" data-action="speak" data-text="${escapeHtml(item.audioFr)}" aria-label="Play audio">
            <svg viewBox="0 0 24 24" class="icon-speaker" aria-hidden="true"><path d="M4 9v6h4l5 5V4L8 9H4z"/><path d="M16.5 12a4.5 4.5 0 0 0-2-3.74v7.48A4.5 4.5 0 0 0 16.5 12z"/><path d="M14.5 5.14v1.94A6.98 6.98 0 0 1 18.5 12a6.98 6.98 0 0 1-4 6.92v1.94A8.98 8.98 0 0 0 20.5 12a8.98 8.98 0 0 0-6-8.86z"/></svg>
          </button>
          Listening ${i + 1}: ${escapeHtml(item.question)}
        </p>
        <ul class="option-list">
          ${item.options.map((opt, oi) => `<li><button type="button" class="option-btn" data-action="select-option" data-index="${oi}">${escapeHtml(opt)}</button></li>`).join('')}
        </ul>
        <div class="exercise__feedback" aria-live="polite"></div>
      </div>
    `
    )
    .join('');

  const readingHtml = t.reading
    .map(
      (item, i) => `
      <div class="exercise" data-exercise-key="read-${i}" data-answer-index="${item.answer}" data-kind="mcq">
        <p style="font-style:italic;">"${escapeHtml(item.passageFr)}"</p>
        <p class="exercise__prompt">Reading ${i + 1}: ${escapeHtml(item.question)}</p>
        <ul class="option-list">
          ${item.options.map((opt, oi) => `<li><button type="button" class="option-btn" data-action="select-option" data-index="${oi}">${escapeHtml(opt)}</button></li>`).join('')}
        </ul>
        <div class="exercise__feedback" aria-live="polite"></div>
      </div>
    `
    )
    .join('');

  return `
    <div class="card">
      <h3>🎧 Listening (${t.listening.length} items)</h3>
      ${listeningHtml}
    </div>
    <div class="card">
      <h3>📖 Reading (${t.reading.length} items)</h3>
      ${readingHtml}
    </div>
    <div class="card">
      <h3>✍️ Writing prompt</h3>
      <p>${escapeHtml(t.writing.promptFr)}</p>
      <p class="settings-row__desc">${escapeHtml(t.writing.promptEn)}</p>
      <textarea class="writing-area" data-action="writing-area" data-target="${t.writing.targetWords}" placeholder="Écrivez ici..."></textarea>
      <p class="word-count" data-el="word-count">0 / ${t.writing.targetWords} words</p>
      <ul class="tip-list">${t.writing.scaffold.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
    </div>
    <div class="card">
      <h3>🗣️ Speaking prompt</h3>
      <p>${escapeHtml(t.speaking.promptFr)}</p>
      <p class="settings-row__desc">${escapeHtml(t.speaking.promptEn)}</p>
      <ul class="checklist">
        ${t.speaking.bulletPoints.map((b, i) => `<li><input type="checkbox" id="chk-${i}" /><label for="chk-${i}">${escapeHtml(b)}</label></li>`).join('')}
      </ul>
      ${renderFreeRecordWidget()}
    </div>
  `;
}

function renderListeningReadingDrillWeek(week) {
  const tips = `<ul class="tip-list">${week.strategyTips.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>`;
  const drills = week.drills
    .map((d, i) => {
      const isListening = week.skill === 'listening';
      const meta = isListening ? `${d.format} · ${d.type}` : `${d.format} · ${d.block || d.band || ''}`;
      const stimulus = isListening
        ? `<button type="button" class="speak-btn" data-action="speak" data-text="${escapeHtml(d.audioFr)}" aria-label="Play audio">
             <svg viewBox="0 0 24 24" class="icon-speaker" aria-hidden="true"><path d="M4 9v6h4l5 5V4L8 9H4z"/><path d="M16.5 12a4.5 4.5 0 0 0-2-3.74v7.48A4.5 4.5 0 0 0 16.5 12z"/><path d="M14.5 5.14v1.94A6.98 6.98 0 0 1 18.5 12a6.98 6.98 0 0 1-4 6.92v1.94A8.98 8.98 0 0 0 20.5 12a8.98 8.98 0 0 0-6-8.86z"/></svg>
           </button> <span class="badge">${meta}</span>`
        : `<p style="font-style:italic;">"${escapeHtml(d.passageFr)}"</p><span class="badge">${meta}</span>`;
      return `
        <div class="exercise" data-exercise-key="drill-${i}" data-answer-index="${d.answer}" data-kind="mcq">
          ${d.instructions ? `<p class="settings-row__desc">${escapeHtml(d.instructions)}</p>` : ''}
          <p class="exercise__prompt">${stimulus}</p>
          <p class="exercise__prompt">${escapeHtml(d.question)}</p>
          <ul class="option-list">
            ${d.options.map((opt, oi) => `<li><button type="button" class="option-btn" data-action="select-option" data-index="${oi}">${escapeHtml(opt)}</button></li>`).join('')}
          </ul>
          <div class="exercise__feedback" aria-live="polite"></div>
        </div>
      `;
    })
    .join('');
  return `
    <div class="card"><h3>Strategy tips</h3>${tips}</div>
    <div class="card"><h3>Drills</h3>${drills}</div>
  `;
}

function renderWritingTemplateWeek(week) {
  const templates = week.templates
    .map(
      (t) => `
      <div class="card">
        <h3>${escapeHtml(t.name)}</h3>
        <p>${escapeHtml(t.promptFr)}</p>
        <p class="settings-row__desc">${escapeHtml(t.promptEn)}</p>
        <ul class="tip-list">${t.scaffold.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
        <textarea class="writing-area" data-action="writing-area" data-target="${t.targetWords}" placeholder="Écrivez ici..."></textarea>
        <p class="word-count" data-el="word-count">0 / ${t.targetWords} words</p>
      </div>
    `
    )
    .join('');
  const phrasebank = week.phrasebank
    ? `<div class="card"><h3>Useful phrases</h3>${week.phrasebank.map((p) => renderPronounceItem(p, { size: 'sentence' })).join('')}</div>`
    : '';
  return templates + phrasebank;
}

function renderSpeakingTemplateWeek(week) {
  const builder = `
    <div class="card">
      <h3>Self-introduction builder</h3>
      <p class="settings-row__desc">${escapeHtml(week.selfIntroBuilder.instructions)}</p>
      ${week.selfIntroBuilder.lines.map((l) => renderPronounceItem(l, { size: 'sentence' })).join('')}
    </div>
  `;
  const rolePlays = week.rolePlays
    .map(
      (rp) => `
      <div class="card">
        <h3>${escapeHtml(rp.title)}</h3>
        <p>${escapeHtml(rp.promptFr)}</p>
        <p class="settings-row__desc">${escapeHtml(rp.promptEn)}</p>
        <div class="vocab-list">${rp.usefulPhrases.map((p) => renderPronounceItem(p, { size: 'sentence' })).join('')}</div>
        ${renderFreeRecordWidget()}
      </div>
    `
    )
    .join('');
  return builder + rolePlays;
}

function renderMockOrRepairWeek(week) {
  return `
    <div class="card">
      <h3>What to do this week</h3>
      <ul class="tip-list">${week.instructions.map((i) => `<li>${escapeHtml(i)}</li>`).join('')}</ul>
      <div class="lesson-actions">
        <a class="btn" href="#/exam">Go to Exam Simulator →</a>
        <a class="btn btn--ghost" href="#/">Back to syllabus map</a>
      </div>
    </div>
  `;
}

function wireWritingAreas(container) {
  container.querySelectorAll('[data-action="writing-area"]').forEach((textarea) => {
    const counter = textarea.parentElement.querySelector('[data-el="word-count"]');
    const target = Number(textarea.dataset.target);
    textarea.addEventListener('input', () => {
      const words = textarea.value.trim() ? textarea.value.trim().split(/\s+/).length : 0;
      counter.textContent = `${words} / ${target} words`;
      counter.classList.toggle('is-under-target', words > 0 && words < target * 0.7);
      counter.classList.toggle('is-at-target', words >= target * 0.7);
    });
  });
}

function renderNav(week) {
  const idx = WEEKS.findIndex((w) => w.id === week.id);
  const prev = WEEKS[idx - 1];
  const next = WEEKS[idx + 1];
  return `
    <div class="breadcrumb"><a href="#/">Syllabus map</a> / Week ${week.id}</div>
    <h1>Week ${week.id}: ${escapeHtml(week.title)}</h1>
    <p class="section-intro">${escapeHtml(week.frTitle)} — ${escapeHtml(week.blurb)}</p>
    <div class="lesson-actions">
      ${prev ? `<a class="btn btn--ghost" href="#/lesson/${prev.id}">← Week ${prev.id}</a>` : ''}
      ${week.vocab ? `<a class="btn btn--rose" href="#/flashcards/${week.id}">🗂️ Flashcards for this week</a>` : ''}
      ${next ? `<a class="btn btn--ghost" href="#/lesson/${next.id}">Week ${next.id} →</a>` : ''}
    </div>
  `;
}

export function renderLesson(container, weekId) {
  const week = getWeek(weekId);
  if (!week) {
    container.innerHTML = `<div class="empty-state"><h1>Week not found</h1><a class="btn" href="#/">Back home</a></div>`;
    return;
  }

  let bodyHtml;
  if (week.checkpoint) bodyHtml = renderCheckpointWeek(week);
  else if (week.isMockLink || week.isRepairWeek) bodyHtml = renderMockOrRepairWeek(week);
  else if (week.skill === 'listening' || week.skill === 'reading') bodyHtml = renderListeningReadingDrillWeek(week);
  else if (week.skill === 'writing') bodyHtml = renderWritingTemplateWeek(week);
  else if (week.skill === 'speaking') bodyHtml = renderSpeakingTemplateWeek(week);
  else bodyHtml = renderRegularWeek(week);

  const progress = getWeekProgress(week.id);
  const completeHtml = `
    <div class="card">
      <h3>Finished this week?</h3>
      <p class="settings-row__desc">Marking a week complete unlocks the next one and updates your syllabus map.</p>
      <button type="button" class="btn" data-action="mark-complete" ${progress.lessonComplete ? 'disabled' : ''}>
        ${progress.lessonComplete ? '✅ Marked complete' : 'Mark week complete'}
      </button>
    </div>
  `;

  container.innerHTML = renderNav(week) + bodyHtml + completeHtml;

  attachPronounceHandlers(container);
  attachExerciseHandlers(container);
  attachFreeRecordHandlers(container);
  wireWritingAreas(container);

  const completeBtn = container.querySelector('[data-action="mark-complete"]');
  if (completeBtn) {
    completeBtn.addEventListener('click', () => {
      setWeekProgress(week.id, { lessonComplete: true });
      completeBtn.disabled = true;
      completeBtn.textContent = '✅ Marked complete';
    });
  }

  // Track exercise completion for regular weeks (used as a lightweight unlock signal too).
  if (!week.checkpoint && week.exercises) {
    let gradedCount = 0;
    const total = week.exercises.length;
    const originalAttach = true; // exercises already attached above; hook via re-listen
    container.addEventListener('click', (e) => {
      if (e.target.closest('[data-action="select-option"]') || e.target.closest('[data-action="check-fill"]')) {
        const gradedNow = container.querySelectorAll('.exercise[data-graded="true"]').length;
        if (gradedNow >= total) {
          setWeekProgress(week.id, { exercisesComplete: true });
        }
      }
    });
  }
}
