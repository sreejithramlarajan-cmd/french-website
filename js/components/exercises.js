// exercises.js — shared MCQ / fill-in-the-blank exercise rendering + grading.
// Used by lesson.js, quiz.js, and the checkpoint self-tests.

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function normalizeSimple(s) {
  return String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function checkFillAnswer(input, answer) {
  return normalizeSimple(input) === normalizeSimple(answer);
}

let uid = 0;
function nextUid(prefix) {
  uid += 1;
  return `${prefix}-${uid}`;
}

/** Render a single MCQ exercise block. */
export function renderMCQ(exercise, key) {
  const optionsHtml = exercise.options
    .map((opt, i) => `<li><button type="button" class="option-btn" data-action="select-option" data-index="${i}">${escapeHtml(opt)}</button></li>`)
    .join('');
  return `
    <div class="exercise" data-exercise-key="${key}" data-answer-index="${exercise.answer}" data-kind="mcq">
      <p class="exercise__prompt">${escapeHtml(exercise.prompt || exercise.question)}</p>
      <ul class="option-list">${optionsHtml}</ul>
      <div class="exercise__feedback" aria-live="polite"></div>
    </div>
  `;
}

/** Render a fill-in-the-blank exercise block. */
export function renderFill(exercise, key) {
  const inputId = nextUid('fill');
  return `
    <div class="exercise" data-exercise-key="${key}" data-answer="${escapeHtml(exercise.answer)}" data-kind="fill">
      <p class="exercise__prompt">${escapeHtml(exercise.prompt)}</p>
      <label class="visually-hidden" for="${inputId}">Your answer</label>
      <input type="text" id="${inputId}" class="fill-input" data-action="fill-input" autocomplete="off" spellcheck="false" />
      <div style="margin-top:0.5rem;">
        <button type="button" class="btn btn--ghost" data-action="check-fill">Check</button>
      </div>
      ${exercise.hint ? `<p class="settings-row__desc">Hint: ${escapeHtml(exercise.hint)}</p>` : ''}
      <div class="exercise__feedback" aria-live="polite"></div>
    </div>
  `;
}

export function renderExercise(exercise, key) {
  if (exercise.type === 'fill') return renderFill(exercise, key);
  return renderMCQ(exercise, key);
}

/**
 * Attach delegated handlers for every .exercise inside root.
 * Calls onGraded(key, correct) each time an item is graded, so callers can track scores.
 */
export function attachExerciseHandlers(root, onGraded) {
  if (root.__exerciseHandlersAttached) return;
  root.__exerciseHandlersAttached = true;

  root.addEventListener('click', (e) => {
    const optBtn = e.target.closest('[data-action="select-option"]');
    if (optBtn) {
      const exerciseEl = optBtn.closest('.exercise');
      if (!exerciseEl || exerciseEl.dataset.graded === 'true') return;
      const answerIndex = Number(exerciseEl.dataset.answerIndex);
      const chosenIndex = Number(optBtn.dataset.index);
      const buttons = exerciseEl.querySelectorAll('.option-btn');
      buttons.forEach((b, i) => {
        b.disabled = true;
        if (i === answerIndex) b.classList.add('is-correct');
        if (i === chosenIndex && i !== answerIndex) b.classList.add('is-incorrect');
      });
      exerciseEl.dataset.graded = 'true';
      const correct = chosenIndex === answerIndex;
      const feedback = exerciseEl.querySelector('.exercise__feedback');
      feedback.textContent = correct ? '✅ Correct!' : '❌ Not quite — the correct answer is highlighted.';
      feedback.classList.add(correct ? 'is-correct' : 'is-incorrect');
      onGraded && onGraded(exerciseEl.dataset.exerciseKey, correct);
      return;
    }

    const checkBtn = e.target.closest('[data-action="check-fill"]');
    if (checkBtn) {
      const exerciseEl = checkBtn.closest('.exercise');
      if (!exerciseEl || exerciseEl.dataset.graded === 'true') return;
      const input = exerciseEl.querySelector('[data-action="fill-input"]');
      const correct = checkFillAnswer(input.value, exerciseEl.dataset.answer);
      exerciseEl.dataset.graded = 'true';
      input.disabled = true;
      checkBtn.disabled = true;
      const feedback = exerciseEl.querySelector('.exercise__feedback');
      feedback.textContent = correct
        ? '✅ Correct!'
        : `❌ Not quite — a correct answer: "${exerciseEl.dataset.answer}"`;
      feedback.classList.add(correct ? 'is-correct' : 'is-incorrect');
      onGraded && onGraded(exerciseEl.dataset.exerciseKey, correct);
    }
  });
}
