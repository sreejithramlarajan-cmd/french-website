# Le Menu du Français 🥖

A free, self-contained French learning app that takes you from zero to A1–A2,
structured around a 20-week TEF/TCF exam-prep syllabus — with pronunciation
(audio, plain-English phonetics, and IPA) built into every single word and
example sentence.

Inspired by *Practice Makes Perfect: Complete French All-in-One* by Annie
Heminway, this app combines immersive weekly lessons with advanced study tools
for verb conjugation, thematic vocabulary, and exam preparation.

No backend, no accounts, no sign-ups, no tracking. Everything runs in your
browser and your progress is saved to `localStorage` on your own device.

## Core Features

- **20-week syllabus map** across 3 phases (A1 Foundations → A2 Expansion →
  Exam-Specific Training), with a visual progress tracker and week-by-week
  unlocking.
- **Every French word/sentence has three things attached**: a speaker button
  (Web Speech API `SpeechSynthesisUtterance`, `lang="fr-FR"`), an
  always-visible plain-English phonetic guide ("Bonjour" → "bonh-ZHOOR"), and
  an optional IPA transcription (toggle in Settings).
- **Pronunciation practice mode**: record yourself via `SpeechRecognition` /
  `webkitSpeechRecognition`, compared against the target word with a
  Levenshtein-distance similarity score. Gracefully hides itself with an
  explanation on browsers that don't support speech recognition (Firefox,
  many mobile browsers) instead of showing a broken button.
- **Flashcard decks** per week with flip cards and a lightweight
  spaced-repetition scheme: cards marked "hard" resurface sooner within the
  session, "easy" cards retire.
- **Quiz mode**: mixed multiple-choice vocab/grammar quiz drawn from every
  week you've unlocked, with a running score.
- **Exam Simulator** (Phase 3): pick TEF-style or TCF-style format and take
  timed listening, reading, writing (live word count), and speaking (record +
  self-assessment checklist) sections modeled on the real exam structure, at
  A1–A2 difficulty.
- **Settings**: playback speed slider (0.5×–1.2×, defaults to 0.85×), IPA
  visibility toggle, and a reset-progress button with a confirmation step.
- Fully responsive, keyboard-operable (flashcards flip with Enter/Space, quiz
  options are real `<button>`s), visible focus states throughout, and
  respects `prefers-reduced-motion`.

## Enhanced Learning Tools

Beyond the 20-week curriculum, the app now includes advanced tools inspired by
*Practice Makes Perfect*:

### 🔤 **Verb Conjugation Drills**
Master all French tenses with interactive exercises:
- **Fill-in Conjugation**: Given a verb and pronoun, fill in the correct form
  across all tenses (present, passé composé, imparfait, futur simple, futur
  proche, conditionnel).
- **Identify the Tense**: Read a conjugated verb and name which tense it is.
- **Conjugation Table Builder**: Build complete conjugation tables for verbs
  across 6 persons and multiple tenses.
- Covers 10+ core verbs (regular -er/-ir/-re + irregular être/avoir/aller/faire/pouvoir/vouloir/devoir).

### 🗂️ **Vocabulary by Theme**
Learn vocabulary organized by real-life context (inspired by the book's thematic approach):
- **Home & Family** (19 vocab items)
- **Food & Drink** (20 items)
- **Travel & Places** (20 items)
- **Work & Professions** (20 items)
- **Health & Wellness** (20 items)
- **School & Education** (20 items)

Each theme includes flashcard sessions with spaced-repetition tracking.

### 🔤 **Pronouns & Prepositions Mastery**
Comprehensive reference guides + drills for French pronouns and prepositions
(a notorious pain point for learners, per the book):
- **Pronoun Reference**: Direct object, indirect object, reflexive, and tonic
  (stressed) pronouns with usage examples.
- **Preposition Reference**: Prepositions of place (à, dans, sur, sous, devant,
  derrière, à côté de, près de, loin de, entre), time (à, en, pendant, depuis,
  avant, après, jusqu'à, par), and manner (avec, sans, comme, par, à).
- Example sentences showing real usage in context.

## Running locally

This is a static site with ES modules — no build step, no `npm install`.
You do need to serve it over `http://` (not open `index.html` directly via
`file://`), because browsers block ES module imports from the `file:`
protocol.

Pick whichever local server you have handy:

```bash
python -m http.server 5173
```

```bash
npx serve .
```

Then open `http://localhost:5173` in Chrome or Edge (see the browser support
note below).

## Deploying for free

Because it's a static site with no build step, any static host works:

**GitHub Pages**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
Then in your repo: Settings → Pages → Deploy from branch → `main` / `/ (root)`.

**Netlify** — drag-and-drop the project folder onto [app.netlify.com/drop](https://app.netlify.com/drop),
or connect the repo with build command left empty and publish directory `.`.

**Cloudflare Pages** — connect the repo, leave the build command empty, set
the output directory to `.`.

No environment variables, no API keys, and no server config are needed
anywhere.

## Adding new vocabulary or weeks

All lesson content lives in plain JS data modules under `data/`, separate
from the app logic — you never need to touch anything in `js/` to add
content.

**To add vocabulary or an example sentence to an existing week:** open
`data/weeks/weekNN.js` and add an object to the `vocab` or an `examples`
array:

```js
{ fr: 'le fromage', en: 'cheese', phon: 'luh froh-MAHZH', ipa: '/lə fʁɔ.maʒ/' }
```

- `fr` — the French text (what gets spoken and searched for pronunciation practice)
- `en` — English gloss
- `phon` — plain-English phonetic guide (always visible)
- `ipa` — real IPA (only shown when "Show IPA" is on in Settings)

**To add a whole new week:** copy the shape of an existing week file (e.g.
`data/weeks/week05.js` for a regular grammar+vocab week, `week06.js` for a
checkpoint, or `week15.js`/`week17.js` for Phase 3 drill/template weeks),
save it as `data/weeks/weekNN.js`, then register it in `data/index.js`:

```js
import { week21 } from './weeks/week21.js';
// ...
export const WEEKS = [..., week21];
```

Add it to a phase's `weeks` array in the same file so it shows up on the
syllabus map.

**To add more verbs to the conjugation drills**, edit `data/verbs.js`. Each
verb needs an `infinitive`, `en` (English gloss), `phon`, `type` (e.g. "-er
regular", "irregular"), and a `tenses` object with conjugation tables for
each tense.

**To add more thematic vocabulary**, edit `data/thematicVocab.js`. Add a new
object to the `THEMES` array with an `id`, `title`, `frTitle`, and `vocab`
array. The thematic-vocab and thematic-flashcards views automatically discover
new themes.

**To add pronoun/preposition drills**, edit `data/pronounsAndPreps.js`. The
reference tables are static; drill data can be added to `PRONOUN_DRILLS` and
`PREPOSITION_DRILLS` arrays (though the current UI only displays reference
guides — interactive drills are scaffolded for future expansion).

**To edit the exam simulator content**, edit `data/examSimulator.js` — it has
one object per format (`TEF`, `TCF`), each with `listening`, `reading`,
`writing`, and `speaking` sections.

No other file needs to change — the Lesson, Flashcard, Quiz, Conjugation,
Thematic Vocabulary, and Exam views all read from these data modules
automatically.

## About the enhancements

The enhanced tools (verb conjugation drills, thematic vocabulary, pronouns &
prepositions reference) were inspired by the structure and pedagogy of
*Practice Makes Perfect: Complete French All-in-One* by Annie Heminway
(McGraw-Hill, 2018 Premium Second Edition). This comprehensive reference book
covers 37 chapters of French grammar, vocabulary, and conversation suitable for
foundational through intermediate learners.

The app synthesizes this book's pedagogical strengths—particularly its emphasis
on verb tenses, thematic vocabulary organization, and the often-overlooked-but-crucial
mastery of pronouns and prepositions—into an interactive, personalized learning
experience. All original content (vocabulary lists, example sentences, grammar
explanations, conjugation tables, drill exercises) was written specifically for
this app; no copyrighted material is reproduced.

## Browser support notes

- **Text-to-speech** (`SpeechSynthesisUtterance`) is broadly supported in
  modern Chrome, Edge, Safari, and Firefox. Voice quality/availability of a
  French voice varies by OS — Windows and macOS both ship at least one French
  system voice.
- **Speech recognition** (pronunciation practice mode) is well supported in
  Chrome and Edge, but weak or absent in Firefox and many mobile browsers.
  The app detects this with a feature check and shows an explanatory message
  instead of a non-functional button — it never fails silently.
- Recording requires microphone permission; a denial is handled with a clear
  inline message, not a silent failure.

## Design decisions not fully specified in the brief

- **No framework / no build step.** The app is vanilla HTML/CSS/JS with ES
  modules and a small hash-based router (`js/app.js`). Given the "deployable
  as-is" requirement and no need for a component ecosystem beyond what a
  dozen small render functions provide, a build step (React/Vite/etc.) would
  have added complexity without a real benefit here. Every view is a
  `render(container, params)` function that sets `innerHTML` and wires up
  delegated event listeners — see `js/components/`.
- **Visual identity.** No previous version of this site existed in the
  working directory, so I designed the theme from scratch — but I kept the
  bistro-chalkboard direction the brief described in detail (dark chalkboard
  green, chalk-white text, butter-yellow and dusty-rose accents), because it
  fits the "Le Menu du Français" name and the menu/courses metaphor
  perfectly: weeks read like dishes on a chalkboard menu, phases read like
  courses. Headings use a hand-written "chalk script" font stack, body copy a
  clean grotesque, and phonetics/IPA a monospace stack.
- **No font CDN.** Rather than pulling Caveat / Work Sans / IBM Plex Mono
  from Google Fonts (a third-party network dependency, however free), the
  CSS uses those names at the front of system font stacks with solid
  fallbacks (`cursive`, system sans-serif, `ui-monospace`/`Consolas`). The
  app looks right out of the box and works fully offline with zero external
  requests. If you'd like the exact webfonts, it's a one-line `@import`
  addition in `css/style.css` — ask me and I can add it.
- **Spaced repetition is intentionally "lite".** There's no backend or
  concept of "today" beyond `localStorage`, so this isn't a full
  multi-day SM-2-style scheduler. Instead, each flashcard session builds a
  shuffled queue weighted toward cards you've historically marked "hard";
  marking a card "hard" re-inserts it 2–4 cards ahead in the *current*
  session's queue, and marking it "easy" retires it for that session. See
  `js/utils/srs.js`.
- **IPA source.** IPA transcriptions were written by hand based on standard
  French phonology (not pulled from a dictionary API/library, to avoid a
  third-party dependency) — they're close approximations suitable for a
  beginner-facing app, not a phonetics reference.
- **Fill-in-the-blank grading** is intentionally forgiving: answers are
  normalized (lowercase, accents stripped, punctuation collapsed to spaces)
  before comparison, so accidental capitalization or missing accents don't
  fail a otherwise-correct answer.
- **Week unlocking** is soft: a week unlocks once the previous week has
  either been marked complete, had its exercises completed, or been quizzed.
  Flashcards and the Quiz pool only ever draw from unlocked weeks; the Exam
  Simulator (Phase 3) is not gated by week-unlocking since it's meant to be
  revisited freely.
- **No paid APIs, analytics, or third-party services** are used anywhere in
  this app, per your instruction — text-to-speech and speech recognition are
  both built into the browser at no cost. If you'd ever want nicer/more
  natural TTS voices, that would require a paid cloud TTS API — I did not add
  one, and would ask first before doing so.

## Project structure

```
index.html                     shell: header/nav + #app mount point
css/style.css                  bistro-chalkboard theme
js/app.js                      hash router
js/components/
  ├─ home.js                   syllabus map + enhanced tools section
  ├─ lesson.js                 weekly lessons + checkpoints + drills
  ├─ flashcards.js             flip-card sessions per week (SRS-lite)
  ├─ quiz.js                   mixed vocab/grammar quizzes
  ├─ exam.js                   TEF/TCF mock exams (timed)
  ├─ conjugation.js            verb conjugation drills (4 modes)
  ├─ thematicVocab.js          thematic vocab browser + flashcards
  ├─ pronounsAndPreps.js       pronoun/preposition reference
  ├─ settings.js               playback speed, IPA toggle, reset
  ├─ exercises.js              MCQ/fill-in-the-blank shared component
  ├─ pronounce.js              3-part pronunciation (audio+phonetic+IPA)
  └─ freeRecord.js             open-ended speech recording widget
js/utils/
  ├─ tts.js                    Web Speech API wrapper (TTS)
  ├─ asr.js                    Speech Recognition + Levenshtein scoring
  ├─ storage.js                localStorage persistence
  └─ srs.js                    spaced-repetition queue builder
data/
  ├─ weeks/week01..20.js       grammar + vocab + exercises per week
  ├─ verbs.js                  conjugation tables for 10+ verbs
  ├─ thematicVocab.js          5 thematic vocab clusters
  ├─ pronounsAndPreps.js       pronoun/preposition reference data
  ├─ examSimulator.js          TEF/TCF mock exam content
  └─ index.js                  week aggregator + phase groupings
```
