// home.js — Home / syllabus map view: 20-week progress tracker grouped by phase.
import { WEEKS, PHASES, ALL_WEEK_IDS } from '../../data/index.js';
import { getWeekProgress, isWeekUnlocked } from '../utils/storage.js';

function weekStatus(week) {
  const progress = getWeekProgress(week.id);
  if (progress.lessonComplete) return { label: 'Complete', cls: 'is-done', icon: '✅' };
  if (progress.quizBest !== null || progress.exercisesComplete) return { label: 'In progress', cls: '', icon: '📖' };
  return { label: 'Not started', cls: '', icon: '·' };
}

function computeOverallProgress() {
  const done = WEEKS.filter((w) => getWeekProgress(w.id).lessonComplete).length;
  return { done, total: WEEKS.length, pct: Math.round((done / WEEKS.length) * 100) };
}

export function renderHome(container) {
  const overall = computeOverallProgress();

  const phaseHtml = PHASES.map((phase) => {
    const weeksHtml = phase.weeks
      .map((id) => WEEKS.find((w) => w.id === id))
      .filter(Boolean)
      .map((week) => {
        const unlocked = isWeekUnlocked(week.id, ALL_WEEK_IDS);
        const status = weekStatus(week);
        const href = week.isMockLink || week.isRepairWeek ? '#/lesson/' + week.id : '#/lesson/' + week.id;
        return `
          <a class="week-card ${unlocked ? '' : 'is-locked'}" href="${unlocked ? href : '#'}" ${unlocked ? '' : 'aria-disabled="true" tabindex="-1"'}>
            <span class="week-card__num">WEEK ${String(week.id).padStart(2, '0')}${unlocked ? '' : ' · 🔒 locked'}</span>
            <p class="week-card__title">${week.title}</p>
            <span class="week-card__status ${status.cls}">${status.icon} ${status.label}</span>
          </a>
        `;
      })
      .join('');
    return `
      <section class="phase-block">
        <div class="phase-block__header">
          <h2>Phase ${phase.id} — ${phase.title}</h2>
          <span class="phase-block__fr">${phase.frTitle}</span>
        </div>
        <div class="week-grid">${weeksHtml}</div>
      </section>
    `;
  }).join('');

  container.innerHTML = `
    <h1>Le Menu du Français</h1>
    <p class="section-intro">A 20-week tasting menu from zero French to A1–A2, built for the TEF and TCF exams. Every word comes with a speaker button, a plain-English phonetic guide, and optional IPA — plus a pronunciation practice mode.</p>

    <div class="overall-progress" role="group" aria-label="Overall progress">
      <div class="overall-progress__track">
        <div class="overall-progress__fill" style="width: ${overall.pct}%"></div>
      </div>
      <span class="overall-progress__label">${overall.done} / ${overall.total} weeks complete</span>
    </div>

    <section class="card">
      <h2 style="margin-top:0;">🚀 Enhanced Learning Tools</h2>
      <p>Explore these interactive features to master French faster:</p>
      <div class="lesson-actions" style="flex-wrap:wrap;">
        <a href="#/conjugation" class="btn btn--rose">Verb Conjugation Drills</a>
        <a href="#/thematic-vocab" class="btn btn--rose">Vocabulary by Theme</a>
        <a href="#/settings" class="btn btn--ghost">Settings & Progress</a>
      </div>
    </section>

    ${phaseHtml}
  `;
}
