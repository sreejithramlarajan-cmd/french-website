// pronounsAndPreps.js — pronoun and preposition reference + drills.
import { PRONOUNS_REFERENCE, PREPOSITIONS_REFERENCE, PRONOUN_DRILLS, PREPOSITION_DRILLS } from '../../data/pronounsAndPreps.js';
import { shuffle } from '../utils/srs.js';

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export function renderPronounsAndPrepsMenu(container) {
  container.innerHTML = `
    <div class="breadcrumb"><a href="#/">Syllabus map</a> / Pronouns & Prepositions</div>
    <h1>Pronouns & Prepositions Mastery</h1>
    <p class="section-intro">French pronouns and prepositions are tricky—master them with reference guides and interactive drills.</p>

    <h2>📚 Pronoun Reference</h2>
    ${Object.values(PRONOUNS_REFERENCE)
      .map(
        (pron) => `
      <div class="card">
        <h3>${pron.title}</h3>
        <p><em>${pron.explanation}</em></p>
        <table style="width:100%; border-collapse:collapse; margin:1rem 0;">
          <thead style="border-bottom:2px solid var(--butter);">
            <tr><th style="text-align:left; padding:0.5rem;">Pronoun</th><th style="text-align:left; padding:0.5rem;">English</th></tr>
          </thead>
          <tbody>
            ${pron.table.map((row) => `<tr style="border-bottom:1px solid rgba(255,255,255,0.1);"><td style="padding:0.5rem;">${escapeHtml(row.pronoun)}</td><td style="padding:0.5rem;">${escapeHtml(row.english)}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    `
      )
      .join('')}

    <h2 style="margin-top:2rem;">📚 Preposition Reference</h2>
    ${Object.values(PREPOSITIONS_REFERENCE)
      .map(
        (prep) => `
      <div class="card">
        <h3>${prep.title}</h3>
        <table style="width:100%; border-collapse:collapse; margin:1rem 0;">
          <thead style="border-bottom:2px solid var(--butter);">
            <tr><th style="text-align:left; padding:0.5rem;">Prep</th><th style="text-align:left; padding:0.5rem;">Meaning</th><th style="text-align:left; padding:0.5rem;">Example</th></tr>
          </thead>
          <tbody>
            ${prep.prepositions.map((p) => `<tr style="border-bottom:1px solid rgba(255,255,255,0.1);"><td style="padding:0.5rem; font-weight:600;">${escapeHtml(p.prep)}</td><td style="padding:0.5rem;">${escapeHtml(p.english)}</td><td style="padding:0.5rem;"><em>${escapeHtml(p.example)}</em></td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    `
      )
      .join('')}

    <div style="text-align:center; margin-top:2rem;">
      <a class="btn" href="#/">Back to home</a>
    </div>
  `;
}
