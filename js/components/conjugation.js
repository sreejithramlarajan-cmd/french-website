// conjugation.js — Interactive verb conjugation drills: fill-in, identify tense, match sentences.
import { VERBS, PRONOUNS, PRONOUNS_DISPLAY, TENSE_NAMES } from '../../data/verbs.js';
import { speakFrench, isTTSSupported } from '../utils/tts.js';

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function renderConjugationMenu(container) {
  container.innerHTML = `
    <div class="breadcrumb"><a href="#/">Syllabus map</a> / Conjugation Drills</div>
    <h1>Verb Conjugation Drills</h1>
    <p class="section-intro">Master French verb tenses through interactive exercises. Pick a drill mode to get started.</p>
    <div class="week-grid">
      <div class="card">
        <h3>Fill-in Conjugation</h3>
        <p>Given a verb and pronoun, fill in the correct conjugation.</p>
        <button type="button" class="btn" data-action="start-fillconjug">Start drill →</button>
      </div>
      <div class="card">
        <h3>Identify the Tense</h3>
        <p>Read a conjugated verb and identify which tense it is.</p>
        <button type="button" class="btn" data-action="start-identifytense">Start drill →</button>
      </div>
      <div class="card">
        <h3>Conjugation Table Builder</h3>
        <p>Build the complete conjugation table for a verb across all tenses.</p>
        <button type="button" class="btn" data-action="start-tablebuilder">Start drill →</button>
      </div>
      <div class="card">
        <h3>Sentence Matcher</h3>
        <p>Match sentences to the correct tense they use.</p>
        <button type="button" class="btn" data-action="start-sentencematch">Start drill →</button>
      </div>
    </div>
  `;

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === 'start-fillconjug') renderFillConjugationDrill(container);
    else if (action === 'start-identifytense') renderIdentifyTenseDrill(container);
    else if (action === 'start-tablebuilder') renderTableBuilderDrill(container);
    else if (action === 'start-sentencematch') renderSentenceMatchDrill(container);
  });
}

function renderFillConjugationDrill(container) {
  const verbs = Object.values(VERBS).slice(0, 8); // easier verbs
  const questions = [];
  verbs.forEach((verb) => {
    Object.entries(verb.tenses).forEach(([tenseName, conjugations]) => {
      PRONOUNS.forEach((pron) => {
        questions.push({ verb, tenseName, pronoun: pron, answer: conjugations[pron] });
      });
    });
  });
  const shuffled = shuffle(questions).slice(0, 10);
  let index = 0;
  let score = 0;

  function renderQuestion() {
    if (index >= shuffled.length) {
      renderSummary(score, shuffled.length);
      return;
    }
    const q = shuffled[index];
    const tenseDisplay = TENSE_NAMES[q.tenseName] || q.tenseName;
    container.innerHTML = `
      <div class="quiz-scorebar">
        <span>Question ${index + 1} / ${shuffled.length}</span>
        <span>Score: ${score}</span>
      </div>
      <div class="card">
        <p class="exercise__prompt">
          Conjugate <strong>${escapeHtml(q.verb.infinitive)}</strong> (${tenseDisplay}) for <strong>${PRONOUNS_DISPLAY[q.pronoun]}</strong>
        </p>
        <span class="badge">${escapeHtml(q.verb.type)}</span>
        <input type="text" class="fill-input" id="conj-input" placeholder="Type the conjugation..." autocomplete="off" />
        <div class="lesson-actions">
          <button type="button" class="btn" id="check-btn">Check</button>
          <button type="button" class="btn btn--ghost" id="hint-btn">Hint</button>
        </div>
        <div class="exercise__feedback" aria-live="polite"></div>
      </div>
    `;

    const input = container.querySelector('#conj-input');
    const feedback = container.querySelector('.exercise__feedback');
    const checkBtn = container.querySelector('#check-btn');
    const hintBtn = container.querySelector('#hint-btn');
    let answered = false;

    checkBtn.addEventListener('click', () => {
      if (answered) {
        index += 1;
        renderQuestion();
        return;
      }
      answered = true;
      const userAnswer = input.value.trim().toLowerCase();
      const correctAnswer = q.answer.toLowerCase();
      const isCorrect = userAnswer === correctAnswer;
      input.disabled = true;
      checkBtn.textContent = 'Next →';
      if (isCorrect) {
        score += 1;
        feedback.textContent = '✅ Correct!';
        feedback.classList.add('is-correct');
      } else {
        feedback.textContent = `❌ Incorrect. Correct answer: ${escapeHtml(q.answer)}`;
        feedback.classList.add('is-incorrect');
      }
    });

    hintBtn.addEventListener('click', () => {
      feedback.textContent = `Hint: starts with "${q.answer.slice(0, 2)}..."`;
    });

    input.focus();
  }

  function renderSummary(finalScore, total) {
    const pct = Math.round((finalScore / total) * 100);
    container.innerHTML = `
      <div class="card empty-state">
        <h2>Conjugation drill complete! 🎉</h2>
        <p style="font-size:1.4rem;">${finalScore} / ${total} (${pct}%)</p>
        <div class="lesson-actions" style="justify-content:center;">
          <button type="button" class="btn" id="retry-btn">Try again</button>
          <a class="btn btn--ghost" href="#/">Back home</a>
        </div>
      </div>
    `;
    container.querySelector('#retry-btn').addEventListener('click', () => renderFillConjugationDrill(container));
  }

  renderQuestion();
}

function renderIdentifyTenseDrill(container) {
  const verbs = Object.values(VERBS).slice(0, 6);
  const questions = [];
  verbs.forEach((verb) => {
    Object.entries(verb.tenses).slice(0, 3).forEach(([tenseName, conjugations]) => {
      const pronoun = PRONOUNS[Math.floor(Math.random() * PRONOUNS.length)];
      questions.push({ verb, tenseName, conjugation: conjugations[pronoun], answer: TENSE_NAMES[tenseName] || tenseName });
    });
  });
  const shuffled = shuffle(questions).slice(0, 8);
  let index = 0;
  let score = 0;

  function renderQuestion() {
    if (index >= shuffled.length) {
      container.innerHTML = `
        <div class="card empty-state">
          <h2>Tense identification complete! 🎉</h2>
          <p style="font-size:1.4rem;">${score} / ${shuffled.length}</p>
          <div class="lesson-actions" style="justify-content:center;">
            <button type="button" class="btn" id="retry-btn">Try again</button>
            <a class="btn btn--ghost" href="#/">Back home</a>
          </div>
        </div>
      `;
      container.querySelector('#retry-btn').addEventListener('click', () => renderIdentifyTenseDrill(container));
      return;
    }

    const q = shuffled[index];
    const tenseOptions = shuffle(Object.values(TENSE_NAMES)).slice(0, 4);
    if (!tenseOptions.includes(q.answer)) tenseOptions[Math.floor(Math.random() * 4)] = q.answer;
    const finalOptions = shuffle(tenseOptions);

    container.innerHTML = `
      <div class="quiz-scorebar">
        <span>Question ${index + 1} / ${shuffled.length}</span>
        <span>Score: ${score}</span>
      </div>
      <div class="card">
        <p class="exercise__prompt">What tense is this conjugation?</p>
        <p style="font-size:1.3rem; font-weight:700; color:var(--butter);">${escapeHtml(q.conjugation)}</p>
        <ul class="option-list">
          ${finalOptions.map((opt) => `<li><button type="button" class="option-btn" data-answer="${opt === q.answer}">${escapeHtml(opt)}</button></li>`).join('')}
        </ul>
        <div class="exercise__feedback" aria-live="polite"></div>
      </div>
    `;

    const buttons = container.querySelectorAll('.option-btn');
    const feedback = container.querySelector('.exercise__feedback');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => (b.disabled = true));
        const isCorrect = btn.dataset.answer === 'true';
        if (isCorrect) {
          score += 1;
          btn.classList.add('is-correct');
          feedback.textContent = '✅ Correct!';
          feedback.classList.add('is-correct');
        } else {
          btn.classList.add('is-incorrect');
          const correct = buttons.find((b) => b.dataset.answer === 'true');
          if (correct) correct.classList.add('is-correct');
          feedback.textContent = '❌ Not quite.';
          feedback.classList.add('is-incorrect');
        }
        setTimeout(() => {
          index += 1;
          renderQuestion();
        }, 1200);
      });
    });
  }

  renderQuestion();
}

function renderTableBuilderDrill(container) {
  const verbs = Object.values(VERBS).slice(0, 5);
  const verb = verbs[Math.floor(Math.random() * verbs.length)];
  const tenseName = Object.keys(verb.tenses)[0];
  const conjugations = verb.tenses[tenseName];

  container.innerHTML = `
    <div class="breadcrumb"><a href="#/">Syllabus map</a> / <a href="#/">Conjugation Drills</a></div>
    <h1>Build the conjugation table</h1>
    <p class="section-intro">Fill in all six conjugations for <strong>${escapeHtml(verb.infinitive)}</strong> in the <strong>${TENSE_NAMES[tenseName] || tenseName}</strong> tense.</p>
    <div class="card">
      <table style="width:100%; border-collapse:collapse;">
        <thead>
          <tr style="border-bottom:2px solid var(--butter);">
            <th style="text-align:left; padding:0.75rem;">Pronoun</th>
            <th style="text-align:left; padding:0.75rem;">Conjugation</th>
          </tr>
        </thead>
        <tbody>
          ${PRONOUNS.map((pron, i) => `
            <tr style="border-bottom:1px solid rgba(255,255,255,0.1);">
              <td style="padding:0.75rem; font-weight:600;">${PRONOUNS_DISPLAY[pron]}</td>
              <td style="padding:0.75rem;">
                <input type="text" class="fill-input" data-pronoun="${pron}" data-answer="${escapeHtml(conjugations[pron])}" style="width:100%; max-width:none;" />
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <div class="lesson-actions" style="margin-top:1.5rem;">
        <button type="button" class="btn" id="check-table">Check all</button>
        <button type="button" class="btn btn--ghost" id="show-all">Show answers</button>
      </div>
      <div class="exercise__feedback" aria-live="polite"></div>
    </div>
  `;

  const inputs = container.querySelectorAll('input[data-pronoun]');
  const feedback = container.querySelector('.exercise__feedback');
  const checkBtn = container.querySelector('#check-table');
  const showBtn = container.querySelector('#show-all');

  checkBtn.addEventListener('click', () => {
    let correct = 0;
    inputs.forEach((input) => {
      const userAnswer = input.value.trim().toLowerCase();
      const correctAnswer = input.dataset.answer.toLowerCase();
      if (userAnswer === correctAnswer) {
        correct += 1;
        input.style.borderColor = 'var(--success)';
      } else {
        input.style.borderColor = 'var(--error)';
        input.placeholder = `Correct: ${input.dataset.answer}`;
      }
    });
    feedback.textContent = `You got ${correct} / ${PRONOUNS.length} correct!`;
    feedback.classList.add(correct === PRONOUNS.length ? 'is-correct' : 'is-incorrect');
  });

  showBtn.addEventListener('click', () => {
    inputs.forEach((input) => {
      input.value = input.dataset.answer;
      input.disabled = true;
    });
  });
}

function renderSentenceMatchDrill(container) {
  container.innerHTML = `
    <div class="card empty-state">
      <h2>Sentence Matcher (Coming soon)</h2>
      <p>Match sentences to the tense they use.</p>
      <a class="btn" href="#/">Back home</a>
    </div>
  `;
}
