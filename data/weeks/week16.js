// Week 16 — Reading Strategy Drills (Phase 3: Exam-Specific Training)
export const week16 = {
  id: 16,
  phase: 3,
  title: 'Reading Strategy Drills',
  frTitle: 'Stratégies de lecture',
  blurb:
    'Practice the two exam reading formats at A1–A2 level: TEF (three text-length blocks) and TCF (progressive-difficulty band, Q1–13 focus).',
  examPrep: true,
  skill: 'reading',
  strategyTips: [
    'Skim the question first, then scan the text for matching words rather than reading every line.',
    'Short texts (signs, notices, texts/emails) are usually literal — watch for one key detail.',
    'For longer texts, the first and last sentence often carry the main idea.',
    'Eliminate obviously wrong options first, even if you\'re unsure of the right one.',
  ],
  drills: [
    {
      format: 'TEF',
      block: 'Short text',
      passageFr: 'Boulangerie fermée le lundi. Ouverte du mardi au samedi, 7h–19h.',
      question: 'Which day is the bakery closed?',
      options: ['Sunday', 'Monday', 'Saturday'],
      answer: 1,
    },
    {
      format: 'TEF',
      block: 'Medium text',
      passageFr:
        "Chère Nadia, merci pour ton message. Je serai à Paris la semaine prochaine pour le travail. Est-ce qu'on pourrait déjeuner ensemble mercredi ? Réponds-moi vite. Amitiés, Karim",
      question: 'What is Karim proposing?',
      options: ['Having lunch together on Wednesday', 'Meeting for dinner on Monday', 'Working together on a project'],
      answer: 0,
    },
    {
      format: 'TEF',
      block: 'Long text',
      passageFr:
        "Le nouveau parc municipal a ouvert ses portes samedi dernier. Situé près de la gare, il propose une aire de jeux pour enfants, des bancs, et un espace pour faire du sport. La mairie espère que les habitants du quartier viendront nombreux le week-end. L'entrée est gratuite et le parc est ouvert tous les jours de 6h à 22h.",
      question: 'Which of these is true about the new park?',
      options: ['Entry costs a small fee', 'It is open every day, 6 a.m.–10 p.m.', 'It has no play area for children'],
      answer: 1,
    },
    {
      format: 'TCF',
      band: 'Q1–13 (A1)',
      passageFr: 'Pharmacie ouverte 24h/24.',
      question: 'What does this sign tell you?',
      options: ['The pharmacy is open 24 hours', 'The pharmacy is closed today', 'The pharmacy moved'],
      answer: 0,
    },
    {
      format: 'TCF',
      band: 'Q1–13 (A1–A2)',
      passageFr: "Salut Léo, on se retrouve devant le cinéma à 20h ce soir ?",
      question: 'Where are they meeting?',
      options: ['In front of the cinema', 'At the restaurant', 'At the station'],
      answer: 0,
    },
    {
      format: 'TCF',
      band: 'Q1–13 (A2)',
      passageFr:
        "L'école sera fermée vendredi pour une réunion des professeurs. Les cours reprendront normalement lundi.",
      question: 'When will classes resume?',
      options: ['Friday', 'Monday', 'They are cancelled permanently'],
      answer: 1,
    },
  ],
};
