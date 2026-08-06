// app.js — hash router + shell wiring for Le Menu du Français.
import { initTTS, setPlaybackRate } from './utils/tts.js';
import { getSettings } from './utils/storage.js';

import { renderHome } from './components/home.js';
import { renderLesson } from './components/lesson.js';
import { renderFlashcards } from './components/flashcards.js';
import { renderQuiz } from './components/quiz.js';
import { renderExam } from './components/exam.js';
import { renderSettings } from './components/settings.js';
import { renderConjugationMenu } from './components/conjugation.js';
import { renderThematicVocabMenu, renderThematicVocabLesson, renderThematicFlashcards } from './components/thematicVocab.js';
import { renderPronounsAndPrepsMenu } from './components/pronounsAndPreps.js';

const appEl = document.getElementById('app');

function applySettingsToDom() {
  const settings = getSettings();
  document.body.classList.toggle('show-ipa', !!settings.showIPA);
  setPlaybackRate(settings.playbackRate || 0.85);
}

function parseHash() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart] = hash.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  return segments;
}

const routes = [
  { pattern: [], render: (el) => renderHome(el) },
  { pattern: ['lesson', ':id'], render: (el, p) => renderLesson(el, p.id) },
  { pattern: ['flashcards'], render: (el) => renderFlashcards(el, null) },
  { pattern: ['flashcards', ':id'], render: (el, p) => renderFlashcards(el, p.id) },
  { pattern: ['quiz'], render: (el) => renderQuiz(el) },
  { pattern: ['exam'], render: (el) => renderExam(el, {}) },
  { pattern: ['exam', ':format'], render: (el, p) => renderExam(el, { format: p.format }) },
  { pattern: ['exam', ':format', ':section'], render: (el, p) => renderExam(el, { format: p.format, section: p.section }) },
  { pattern: ['conjugation'], render: (el) => renderConjugationMenu(el) },
  { pattern: ['thematic-vocab'], render: (el) => renderThematicVocabMenu(el) },
  { pattern: ['thematic-vocab', ':id'], render: (el, p) => renderThematicVocabLesson(el, p.id) },
  { pattern: ['thematic-flashcards', ':id'], render: (el, p) => renderThematicFlashcards(el, p.id) },
  { pattern: ['pronouns-and-preps'], render: (el) => renderPronounsAndPrepsMenu(el) },
  { pattern: ['settings'], render: (el) => renderSettings(el) },
];

function matchRoute(segments) {
  for (const route of routes) {
    if (route.pattern.length !== segments.length) continue;
    const params = {};
    let ok = true;
    for (let i = 0; i < route.pattern.length; i++) {
      const p = route.pattern[i];
      if (p.startsWith(':')) {
        params[p.slice(1)] = decodeURIComponent(segments[i]);
      } else if (p !== segments[i]) {
        ok = false;
        break;
      }
    }
    if (ok) return { route, params };
  }
  return null;
}

function updateActiveNav() {
  const hash = window.location.hash || '#/';
  const top = '/' + (parseHash()[0] || '');
  document.querySelectorAll('[data-route]').forEach((a) => {
    const route = a.getAttribute('data-route');
    const isActive = route === '/' ? top === '/' : top === route;
    a.classList.toggle('is-active', isActive);
  });
}

function render() {
  const segments = parseHash();
  const match = matchRoute(segments);
  appEl.innerHTML = '';
  if (!match) {
    appEl.innerHTML = `
      <div class="empty-state">
        <h1>Page not found</h1>
        <p>Let's get you back to the syllabus map.</p>
        <a class="btn" href="#/">Go home</a>
      </div>`;
    updateActiveNav();
    return;
  }
  try {
    match.route.render(appEl, match.params);
  } catch (err) {
    console.error(err);
    appEl.innerHTML = `<div class="empty-state"><h1>Something went wrong</h1><p>${err.message}</p><a class="btn" href="#/">Go home</a></div>`;
  }
  appEl.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: 'auto' });
  updateActiveNav();
  closeMobileNav();
}

function closeMobileNav() {
  const mobileNav = document.getElementById('main-nav-mobile');
  const toggle = document.querySelector('.nav-toggle');
  if (mobileNav && !mobileNav.hidden) {
    mobileNav.hidden = true;
    toggle && toggle.setAttribute('aria-expanded', 'false');
  }
}

function initNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.getElementById('main-nav-mobile');
  if (!toggle || !mobileNav) return;
  toggle.addEventListener('click', () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    toggle.setAttribute('aria-expanded', String(!isOpen));
  });
}

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', () => {
  initTTS();
  applySettingsToDom();
  initNavToggle();
  render();
});

// Re-apply settings (e.g. after Settings view changes them) without a full route re-render.
export function refreshGlobalSettings() {
  applySettingsToDom();
}
