// quiz.js — Multiple-choice vocab/grammar quiz drawing from all unlocked
// weeks, with a running score. Keyboard-selectable options.
import { WEEKS, ALL_WEEK_IDS, getAllVocab } from '../../data/index.js';
import { isWeekUnlocked, recordQuizScore } from '../utils/storage.js';
import { shuffle } from '../utils/srs.js';
import { renderPronounceItem, attachPronounceHandlers } from './pronounce.js';

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function getUnlockedWeeks() {
  return WEEKS.filter((w) => isWeekUnlocked(w.id, ALL_WEEK_IDS));
}

function buildVocabQuestions(vocabPool, count) {
  const enPool = [...new Set(vocabPool.map((v) => v.en))];
  const chosen = shuffle(vocabPool).slice(0, count);
  return chosen.map((item) => {
    const distractorPool = enPool.filter((en) => en !== item.en);
    const distractors = shuffle(distractorPool).slice(0, 2);
    const options = shuffle([item.en, ...distractors]);
    return {
      kind: 'vocab',
      prompt: `What does "${item.fr}" mean?`,
      pronounceItem: item,
      options,
      answer: options.indexOf(item.en),
      weekId: item.weekId,
    };
  });
}

function buildGrammarQuestions(weeks, count) {
  const pool = [];
  weeks.forEach((w) => {
    (w.exercises || []).forEach((ex) => {
      if (ex.type === 'mcq') pool.push({ ...ex, weekId: w.id });
    });
  });
  return shuffle(pool)
    .slice(0, count)
    .map((ex) => ({
      kind: 'grammar',
      prompt: ex.prompt,
      options: ex.options,
      answer: ex.answer,
      weekId: ex.weekId,
    }));
}

function buildQuiz(totalQuestions = 10) {
  const unlockedWeeks = getUnlockedWeeks();
  const unlockedIds = unlockedWeeks.map((w) => w.id);
  const vocabPool = getAllVocab(true, unlockedIds);
  const vocabCount = Math.ceil(totalQuestions * 0.6);
  const grammarCount = totalQuestions - vocabCount;
  const questions = shuffle([
    ...buildVocabQuestions(vocabPool, vocabCount),
    ...buildGrammarQuestions(unlockedWeeks, grammarCount),
  ]);
  return questions.slice(0, totalQuestions);
}

function renderStartScreen(container) {
  const unlockedWeeks = getUnlockedWeeks();
  const hasContent = unlockedWeeks.some((w) => w.vocab && w.vocab.length);
  container.innerHTML = `
    <div class="breadcrumb"><a href="#/">Syllabus map</a> / Quiz</div>
    <h1>Quiz mode</h1>
    <p class="section-intro">A mixed multiple-choice quiz drawing on vocabulary and grammar from every week you've unlocked so far (${unlockedWeeks.length} of ${WEEKS.length}).</p>
    ${
      hasContent
        ? `<button type="button" class="btn" data-action="start-quiz">Start quiz (10 questions)</button>`
        : `<p class="empty-state">Complete Week 1 first to unlock quiz content.</p>`
    }
  `;
  const startBtn = container.querySelector('[data-action="start-quiz"]');
  if (startBtn) startBtn.addEventListener('click', () => renderQuizSession(container));
}

function renderQuizSession(container) {
  const questions = buildQuiz(10);
  let index = 0;
  let score = 0;
  const results = [];

  function renderQuestion() {
    if (index >= questions.length) {
      recordQuizScore({ score, total: questions.length, weekIds: [...new Set(questions.map((q) => q.weekId))] });
      renderSummary();
      return;
    }
    const q = questions[index];
    container.innerHTML = `
      <div class="quiz-scorebar">
        <span>Question ${index + 1} / ${questions.length}</span>
        <span>Score: ${score}</span>
      </div>
      <div class="card">
        <span class="badge">Week ${q.weekId}</span>
        <p class="exercise__prompt" style="margin-top:0.6rem;">${escapeHtml(q.prompt)}</p>
        ${q.pronounceItem ? renderPronounceItem(q.pronounceItem, { size: 'word', showEnglish: false }) : ''}
        <ul class="option-list" style="margin-top:0.75rem;">
          ${q.options.map((opt, i) => `<li><button type="button" class="option-btn" data-index="${i}">${escapeHtml(opt)}</button></li>`).join('')}
        </ul>
        <div class="exercise__feedback" aria-live="polite"></div>
        <div class="lesson-actions">
          <button type="button" class="btn" data-action="next" hidden>Next question →</button>
        </div>
      </div>
    `;
    attachPronounceHandlers(container);

    const buttons = container.querySelectorAll('.option-btn');
    const feedback = container.querySelector('.exercise__feedback');
    const nextBtn = container.querySelector('[data-action="next"]');
    let answered = false;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const chosen = Number(btn.dataset.index);
        const correct = chosen === q.answer;
        buttons.forEach((b, i) => {
          b.disabled = true;
          if (i === q.answer) b.classList.add('is-correct');
          if (i === chosen && !correct) b.classList.add('is-incorrect');
        });
        if (correct) score += 1;
        results.push({ q, correct });
        feedback.textContent = correct ? '✅ Correct!' : '❌ Not quite.';
        feedback.classList.add(correct ? 'is-correct' : 'is-incorrect');
        nextBtn.hidden = false;
        nextBtn.focus();
      });
    });

    nextBtn.addEventListener('click', () => {
      index += 1;
      renderQuestion();
    });
  }

  function renderSummary() {
    const pct = Math.round((score / questions.length) * 100);
    container.innerHTML = `
      <div class="card empty-state">
        <h2>Quiz complete! 🎉</h2>
        <p style="font-size:1.4rem;">${score} / ${questions.length} (${pct}%)</p>
        <div class="lesson-actions" style="justify-content:center;">
          <button type="button" class="btn" data-action="retry">Take another quiz</button>
          <a class="btn btn--ghost" href="#/">Back to syllabus map</a>
        </div>
      </div>
    `;
    container.querySelector('[data-action="retry"]').addEventListener('click', () => renderQuizSession(container));
  }

  renderQuestion();
}

export function renderQuiz(container) {
  renderStartScreen(container);
}
