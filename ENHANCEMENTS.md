# Le Menu du Français — Enhanced Features Summary

Based on *Practice Makes Perfect: Complete French All-in-One* by Annie Heminway, the app has been significantly expanded with advanced learning tools to help beginners achieve A2 level French mastery faster.

## What Was Added

### 1. **Verb Conjugation Drills** (`/conjugation`)
A comprehensive system for mastering French verb tenses across all persons.

**4 Interactive Drill Modes:**
- **Fill-in Conjugation** — given a verb and pronoun, fill in the conjugated form across all tenses
- **Identify the Tense** — read a conjugated verb and name which tense it is
- **Conjugation Table Builder** — build complete tables for a verb across 6 persons and multiple tenses
- **Sentence Matcher** (scaffolded for future expansion)

**Supported Tenses:**
- Present (simple)
- Passé Composé (compound past)
- Imparfait (habitual/descriptive past)
- Futur Proche (near future)
- Futur Simple (simple future)
- Conditionnel (conditional)

**Covered Verbs:**
10+ core verbs including regular patterns (-er, -ir, -re) and major irregulars
(être, avoir, aller, faire, pouvoir, vouloir, devoir)

All verbs include phonetic guides and example sentences with full pronunciation.

### 2. **Vocabulary by Theme** (`/thematic-vocab`)
Context-based vocabulary learning organized by real-life topics — a key strength of the Practice Makes Perfect series.

**5 Thematic Clusters (100+ vocab items):**
1. **Home & Family** (19 items) — rooms, furniture, family relationships
2. **Food & Drink** (20 items) — meals, produce, beverages, dining
3. **Travel & Places** (20 items) — transportation, landmarks, accommodations
4. **Work & Professions** (20 items) — jobs, workplace vocabulary, contracts
5. **Health & Wellness** (20 items) — medical terms, symptoms, wellness

**For Each Theme:**
- Vocabulary list with full 3-part pronunciation (audio + phonetics + IPA)
- Interactive flashcard sessions with spaced-repetition tracking
- Progress saved per theme

### 3. **Pronouns & Prepositions Mastery** (`/pronouns-and-preps`)
Comprehensive reference guides for the "Achilles' heel" of French learners (per the book).

**Pronoun Reference:**
- Direct Object Pronouns (le, la, les, etc.)
- Indirect Object Pronouns (lui, leur, etc.)
- Reflexive Pronouns (me, te, se, etc.)
- Tonic/Stressed Pronouns (moi, toi, lui, etc.)

Each with usage examples and position rules.

**Preposition Reference:**
- **Place** (à, dans, sur, sous, devant, derrière, à côté de, près de, loin de, entre)
- **Time** (à, en, pendant, depuis, avant, après, jusqu'à, par)
- **Manner** (avec, sans, comme, par, à)

Includes real example sentences showing context.

---

## How to Use

**From the Home Page:**
1. Click "Verb Conjugation Drills" to start mastering tenses
2. Click "Vocabulary by Theme" to study by topic
3. Or click on a thematic vocabulary card to start a flashcard session

**Navigation:**
- All new tools are accessible from the main home page
- Each tool has a "Back" button to return to the menu
- Flashcard sessions use spaced repetition (mark "hard" to resurface sooner)

---

## Technical Details

### New Data Files
- `data/verbs.js` — 10+ verbs with full conjugation tables (6 tenses × 6 persons)
- `data/thematicVocab.js` — 5 themes with 100+ vocab items
- `data/pronounsAndPreps.js` — pronoun and preposition reference data

### New Components
- `js/components/conjugation.js` — 4 drill modes + conjugation menu
- `js/components/thematicVocab.js` — theme browser + vocab lessons + flashcards
- `js/components/pronounsAndPreps.js` — reference guide UI

### Router Updates
New routes added to `js/app.js`:
- `#/conjugation` — verb drill menu
- `#/thematic-vocab` — theme picker
- `#/thematic-vocab/:id` — vocabulary lesson for a theme
- `#/thematic-flashcards/:id` — flashcard session for a theme
- `#/pronouns-and-preps` — pronoun/preposition reference

---

## Extending the App

**Add more verbs:** Edit `data/verbs.js`, add a new verb object with conjugation tables for each tense.

**Add more themes:** Edit `data/thematicVocab.js`, add to the `THEMES` array with `id`, `title`, `frTitle`, and `vocab`.

**Add pronoun/preposition drills:** Edit `data/pronounsAndPreps.js` to add interactive drill exercises (currently UI shows references only).

**Connect to existing weeks:** All thematic vocab works alongside the 20-week syllabus — learners can jump to relevant vocabulary by topic anytime.

---

## Why These Tools?

These enhancements directly address the most challenging areas for A1–A2 learners:

1. **Verb tenses** — French has numerous tenses; learners struggle to distinguish when to use which one
2. **Contextual vocabulary** — words learned in themed clusters stick better than random lists
3. **Pronouns & prepositions** — these are often called the "Achilles' heel" of even advanced learners, yet are essential for fluency

By combining the rigorous grammar coverage of *Practice Makes Perfect* with interactive, pronunciation-rich drills, the app creates a comprehensive self-study resource for achieving solid A2 comprehension and production.

---

## Running & Deploying

No changes to deployment — the app remains a static site:

```bash
python -m http.server 5173
# Then visit http://localhost:5173
```

Deploy as-is to GitHub Pages, Netlify, or Cloudflare Pages (no build step, no environment variables).

---

## Browser Notes

- **Text-to-speech & speech recognition** work best in Chrome/Edge on desktop
- Firefox: TTS works, but speech recognition is weak/absent
- Mobile: Check browser compatibility; many mobile browsers lack speech recognition
- The app gracefully degrades and explains when a feature isn't available

---

Enjoy your French learning journey! 🥖 Bon courage!
