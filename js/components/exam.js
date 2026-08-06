// exam.js — Exam simulator: TEF/TCF format toggle, timed listening, reading,
// writing, and speaking sections modeled on the A1–A2 band of each exam.
import { examFormats } from '../../data/examSimulator.js';
import { recordExamResult } from '../utils/storage.js';
import { speakFrench, isTTSSupported } from '../utils/tts.js';
import { renderFreeRecordWidget, attachFreeRecordHandlers } from './freeRecord.js';

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

const SPEAKER_SVG = `<svg viewBox="0 0 24 24" class="icon-speaker" aria-hidden="true"><path d="M4 9v6h4l5 5V4L8 9H4z"/><path d="M16.5 12a4.5 4.5 0 0 0-2-3.74v7.48A4.5 4.5 0 0 0 16.5 12z"/><path d="M14.5 5.14v1.94A6.98 6.98 0 0 1 18.5 12a6.98 6.98 0 0 1-4 6.92v1.94A8.98 8.98 0 0 0 20.5 12a8.98 8.98 0 0 0-6-8.86z"/></svg>`;

let activeTimer = null;
function clearActiveTimer() {
  if (activeTimer) {
    clearInterval(activeTimer);
    activeTimer = null;
  }
}

function startTimer(seconds, el, onExpire) {
  clearActiveTimer();
  let remaining = seconds;
  function tick() {
    const m = Math.floor(remaining / 60);
    const s = remaining % 60;
    el.textContent = `⏱️ ${m}:${String(s).padStart(2, '0')}`;
    el.classList.toggle('is-low', remaining <= 30);
    if (remaining <= 0) {
      clearActiveTimer();
      onExpire && onExpire();
      return;
    }
    remaining -= 1;
  }
  tick();
  activeTimer = setInterval(tick, 1000);
}

function formatHeader(formatKey) {
  return `
    <div class="format-toggle" role="group" aria-label="Exam format">
      <button type="button" class="${formatKey === 'TEF' ? 'is-active' : ''}" data-nav="#/exam/TEF">TEF</button>
      <button type="button" class="${formatKey === 'TCF' ? 'is-active' : ''}" data-nav="#/exam/TCF">TCF</button>
    </div>
  `;
}

function sectionNav(formatKey, activeSection) {
  const sections = [
    ['listening', '🎧 Listening'],
    ['reading', '📖 Reading'],
    ['writing', '✍️ Writing'],
    ['speaking', '🗣️ Speaking'],
  ];
  return `
    <div class="exam-section-nav">
      ${sections
        .map(
          ([key, label]) =>
            `<button type="button" class="${activeSection === key ? 'is-active' : ''}" data-nav="#/exam/${formatKey}/${key}">${label}</button>`
        )
        .join('')}
    </div>
  `;
}

function renderOverview(container, formatKey) {
  const format = examFormats[formatKey];
  container.innerHTML = `
    <div class="breadcrumb"><a href="#/">Syllabus map</a> / Exam Simulator</div>
    <h1>Exam Simulator</h1>
    ${formatHeader(formatKey)}
    <div class="card">
      <h3>${format.name} — ${escapeHtml(format.fullName)}</h3>
      <p>${escapeHtml(format.description)}</p>
      <p class="section-intro">This simulator covers the A1–A2 band only, as that's the scope of this app. Pick a section below to begin.</p>
    </div>
    ${sectionNav(formatKey, null)}
    <div class="week-grid">
      <div class="card"><h3>🎧 Listening</h3><p>${format.listening.items.length} items · ~${format.listening.durationMinutes} min</p></div>
      <div class="card"><h3>📖 Reading</h3><p>${format.reading.blocks.length} texts · ~${format.reading.durationMinutes} min</p></div>
      <div class="card"><h3>✍️ Writing</h3><p>${format.writing.tasks.length} task${format.writing.tasks.length > 1 ? 's' : ''}</p></div>
      <div class="card"><h3>🗣️ Speaking</h3><p>${format.speaking.tasks.length} task${format.speaking.tasks.length > 1 ? 's' : ''}</p></div>
    </div>
  `;
  wireNavButtons(container);
}

function wireNavButtons(container) {
  container.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.location.hash = btn.dataset.nav;
    });
  });
}

function renderListeningSection(container, formatKey) {
  const format = examFormats[formatKey];
  const items = format.listening.items;
  let score = 0;
  let answeredCount = 0;

  container.innerHTML = `
    <div class="breadcrumb"><a href="#/">Syllabus map</a> / <a href="#/exam/${formatKey}">Exam Simulator</a> / Listening</div>
    <h1>${format.name} Listening</h1>
    ${sectionNav(formatKey, 'listening')}
    <span class="exam-timer" data-el="timer">⏱️</span>
    <p class="section-intro">${escapeHtml(format.listening.instructions)}</p>
    <div id="listening-items"></div>
    <div class="lesson-actions"><button type="button" class="btn" data-action="finish">Finish section</button></div>
  `;
  wireNavButtons(container);

  const listEl = container.querySelector('#listening-items');
  listEl.innerHTML = items
    .map(
      (item, i) => `
      <div class="exercise" data-key="${i}" data-answer-index="${item.answer}">
        <p class="exercise__prompt">
          <button type="button" class="speak-btn" data-action="speak" data-text="${escapeHtml(item.audioFr)}" aria-label="Play audio">${SPEAKER_SVG}</button>
          <span class="badge">${escapeHtml(item.type || '')}</span> ${escapeHtml(item.question)}
        </p>
        <ul class="option-list">
          ${item.options.map((opt, oi) => `<li><button type="button" class="option-btn" data-index="${oi}">${escapeHtml(opt)}</button></li>`).join('')}
        </ul>
        <div class="exercise__feedback" aria-live="polite"></div>
      </div>
    `
    )
    .join('');

  listEl.addEventListener('click', (e) => {
    const speakBtn = e.target.closest('[data-action="speak"]');
    if (speakBtn) {
      if (!isTTSSupported()) return;
      speakFrench(speakBtn.dataset.text);
      return;
    }
    const optBtn = e.target.closest('.option-btn');
    if (optBtn) {
      const exerciseEl = optBtn.closest('.exercise');
      if (exerciseEl.dataset.graded === 'true') return;
      const answerIndex = Number(exerciseEl.dataset.answerIndex);
      const chosen = Number(optBtn.dataset.index);
      exerciseEl.querySelectorAll('.option-btn').forEach((b, i) => {
        b.disabled = true;
        if (i === answerIndex) b.classList.add('is-correct');
        if (i === chosen && i !== answerIndex) b.classList.add('is-incorrect');
      });
      exerciseEl.dataset.graded = 'true';
      if (chosen === answerIndex) score += 1;
      answeredCount += 1;
    }
  });

  function finish() {
    clearActiveTimer();
    recordExamResult({ format: formatKey, section: 'listening', score, total: items.length });
    container.innerHTML = `
      <div class="card empty-state">
        <h2>Listening section complete</h2>
        <p style="font-size:1.4rem;">${score} / ${items.length}</p>
        <div class="lesson-actions" style="justify-content:center;">
          <a class="btn" href="#/exam/${formatKey}/reading">Continue to Reading →</a>
          <a class="btn btn--ghost" href="#/exam/${formatKey}">Back to overview</a>
        </div>
      </div>
    `;
  }

  container.querySelector('[data-action="finish"]').addEventListener('click', finish);
  startTimer(format.listening.durationMinutes * 60, container.querySelector('[data-el="timer"]'), finish);
}

function renderReadingSection(container, formatKey) {
  const format = examFormats[formatKey];
  const blocks = format.reading.blocks;
  let score = 0;

  container.innerHTML = `
    <div class="breadcrumb"><a href="#/">Syllabus map</a> / <a href="#/exam/${formatKey}">Exam Simulator</a> / Reading</div>
    <h1>${format.name} Reading</h1>
    ${sectionNav(formatKey, 'reading')}
    <span class="exam-timer" data-el="timer">⏱️</span>
    <p class="section-intro">${escapeHtml(format.reading.instructions)}</p>
    <div id="reading-items"></div>
    <div class="lesson-actions"><button type="button" class="btn" data-action="finish">Finish section</button></div>
  `;
  wireNavButtons(container);

  const listEl = container.querySelector('#reading-items');
  listEl.innerHTML = blocks
    .map(
      (b, i) => `
      <div class="exercise" data-key="${i}" data-answer-index="${b.answer}">
        <span class="badge">${escapeHtml(b.label)}</span>
        <p style="font-style:italic; margin-top:0.5rem;">"${escapeHtml(b.passageFr)}"</p>
        <p class="exercise__prompt">${escapeHtml(b.question)}</p>
        <ul class="option-list">
          ${b.options.map((opt, oi) => `<li><button type="button" class="option-btn" data-index="${oi}">${escapeHtml(opt)}</button></li>`).join('')}
        </ul>
        <div class="exercise__feedback" aria-live="polite"></div>
      </div>
    `
    )
    .join('');

  listEl.addEventListener('click', (e) => {
    const optBtn = e.target.closest('.option-btn');
    if (!optBtn) return;
    const exerciseEl = optBtn.closest('.exercise');
    if (exerciseEl.dataset.graded === 'true') return;
    const answerIndex = Number(exerciseEl.dataset.answerIndex);
    const chosen = Number(optBtn.dataset.index);
    exerciseEl.querySelectorAll('.option-btn').forEach((b, i) => {
      b.disabled = true;
      if (i === answerIndex) b.classList.add('is-correct');
      if (i === chosen && i !== answerIndex) b.classList.add('is-incorrect');
    });
    exerciseEl.dataset.graded = 'true';
    if (chosen === answerIndex) score += 1;
  });

  function finish() {
    clearActiveTimer();
    recordExamResult({ format: formatKey, section: 'reading', score, total: blocks.length });
    container.innerHTML = `
      <div class="card empty-state">
        <h2>Reading section complete</h2>
        <p style="font-size:1.4rem;">${score} / ${blocks.length}</p>
        <div class="lesson-actions" style="justify-content:center;">
          <a class="btn" href="#/exam/${formatKey}/writing">Continue to Writing →</a>
          <a class="btn btn--ghost" href="#/exam/${formatKey}">Back to overview</a>
        </div>
      </div>
    `;
  }
  container.querySelector('[data-action="finish"]').addEventListener('click', finish);
  startTimer(format.reading.durationMinutes * 60, container.querySelector('[data-el="timer"]'), finish);
}

function renderWritingSection(container, formatKey) {
  const format = examFormats[formatKey];
  const tasks = format.writing.tasks;
  const totalMinutes = tasks.reduce((sum, t) => sum + t.minutes, 0);

  container.innerHTML = `
    <div class="breadcrumb"><a href="#/">Syllabus map</a> / <a href="#/exam/${formatKey}">Exam Simulator</a> / Writing</div>
    <h1>${format.name} Writing</h1>
    ${sectionNav(formatKey, 'writing')}
    <span class="exam-timer" data-el="timer">⏱️</span>
    <p class="section-intro">Complete each task within the target word count. There's no auto-grading for writing — review your own work against the prompt when you're done.</p>
    ${tasks
      .map(
        (t, i) => `
      <div class="card">
        <h3>${escapeHtml(t.name)}</h3>
        <p>${escapeHtml(t.promptFr)}</p>
        <p class="settings-row__desc">${escapeHtml(t.promptEn)}</p>
        <textarea class="writing-area" data-target="${t.targetWords}" data-key="${i}" placeholder="Écrivez ici..."></textarea>
        <p class="word-count" data-el="wc-${i}">0 / ${t.targetWords} words</p>
      </div>
    `
      )
      .join('')}
    <div class="lesson-actions"><button type="button" class="btn" data-action="finish">Finish section</button></div>
  `;
  wireNavButtons(container);

  container.querySelectorAll('.writing-area').forEach((ta) => {
    const key = ta.dataset.key;
    const counter = container.querySelector(`[data-el="wc-${key}"]`);
    const target = Number(ta.dataset.target);
    ta.addEventListener('input', () => {
      const words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
      counter.textContent = `${words} / ${target} words`;
      counter.classList.toggle('is-under-target', words > 0 && words < target * 0.7);
      counter.classList.toggle('is-at-target', words >= target * 0.7);
    });
  });

  function finish() {
    clearActiveTimer();
    recordExamResult({ format: formatKey, section: 'writing', score: null, total: tasks.length });
    window.location.hash = `#/exam/${formatKey}/speaking`;
  }
  container.querySelector('[data-action="finish"]').addEventListener('click', finish);
  startTimer(totalMinutes * 60, container.querySelector('[data-el="timer"]'), () => {
    container.querySelector('[data-el="timer"]').textContent = "⏱️ Time's up!";
  });
}

function renderSpeakingSection(container, formatKey) {
  const format = examFormats[formatKey];
  const tasks = format.speaking.tasks;
  let index = 0;

  function renderTask() {
    if (index >= tasks.length) {
      recordExamResult({ format: formatKey, section: 'speaking', score: null, total: tasks.length });
      container.innerHTML = `
        <div class="card empty-state">
          <h2>Mock exam complete! 🎉</h2>
          <p>You've finished all four sections. Check your listening & reading scores, and review your writing and speaking self-assessments.</p>
          <div class="lesson-actions" style="justify-content:center;">
            <a class="btn" href="#/">Back to syllabus map</a>
            <a class="btn btn--ghost" href="#/exam/${formatKey}">Exam overview</a>
          </div>
        </div>
      `;
      return;
    }
    const t = tasks[index];
    container.innerHTML = `
      <div class="breadcrumb"><a href="#/">Syllabus map</a> / <a href="#/exam/${formatKey}">Exam Simulator</a> / Speaking</div>
      <h1>${format.name} Speaking — Task ${index + 1} of ${tasks.length}</h1>
      ${sectionNav(formatKey, 'speaking')}
      <div class="card">
        <h3>${escapeHtml(t.name)}</h3>
        ${t.prepSeconds > 0 ? `<span class="exam-timer" data-el="timer">⏱️</span><p class="settings-row__desc">Preparation time before you answer.</p>` : ''}
        <p>${escapeHtml(t.promptFr)}</p>
        <p class="settings-row__desc">${escapeHtml(t.promptEn)}</p>
        <ul class="checklist">
          ${t.checklist.map((c, i) => `<li><input type="checkbox" id="sk-${i}"/><label for="sk-${i}">${escapeHtml(c)}</label></li>`).join('')}
        </ul>
        <div data-el="record-slot">${t.prepSeconds > 0 ? '' : renderFreeRecordWidget()}</div>
        <div class="lesson-actions">
          <button type="button" class="btn" data-action="next-task">${index === tasks.length - 1 ? 'Finish speaking section' : 'Next task →'}</button>
        </div>
      </div>
    `;
    wireNavButtons(container);
    attachFreeRecordHandlers(container);

    if (t.prepSeconds > 0) {
      const timerEl = container.querySelector('[data-el="timer"]');
      const slot = container.querySelector('[data-el="record-slot"]');
      startTimer(t.prepSeconds, timerEl, () => {
        slot.innerHTML = renderFreeRecordWidget();
        attachFreeRecordHandlers(container);
      });
    }

    container.querySelector('[data-action="next-task"]').addEventListener('click', () => {
      clearActiveTimer();
      index += 1;
      renderTask();
    });
  }

  renderTask();
}

export function renderExam(container, { format, section } = {}) {
  clearActiveTimer();
  const formatKey = format && examFormats[format] ? format : 'TEF';

  if (!section) {
    renderOverview(container, formatKey);
    return;
  }
  if (section === 'listening') renderListeningSection(container, formatKey);
  else if (section === 'reading') renderReadingSection(container, formatKey);
  else if (section === 'writing') renderWritingSection(container, formatKey);
  else if (section === 'speaking') renderSpeakingSection(container, formatKey);
  else renderOverview(container, formatKey);
}
