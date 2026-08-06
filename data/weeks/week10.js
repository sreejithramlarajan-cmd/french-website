// Week 10 — Past Tense II
export const week10 = {
  id: 10,
  phase: 2,
  title: 'Past Tense II',
  frTitle: "L'imparfait",
  blurb: 'The imparfait tense, and how to choose between imparfait and passé composé.',
  grammar: [
    {
      title: 'Forming the imparfait',
      explanation:
        'Take the "nous" form of the present tense, drop "-ons", and add: -ais, -ais, -ait, -ions, -iez, -aient. Used for descriptions, habits, and background in the past. "Être" is irregular: j\'étais, tu étais, il était...',
      examples: [
        { fr: 'Quand j\'étais petit, je jouais dehors.', en: 'When I was little, I used to play outside.', phon: 'kahn zheh-TEH puh-TEE, zhuh zhoo-EH duh-OR', ipa: '/kɑ̃ ʒe.tɛ pə.ti, ʒə ʒu.ɛ də.ɔʁ/' },
        { fr: 'Nous habitions à la campagne.', en: 'We used to live in the countryside.', phon: 'noo zah-bee-SYONH ah lah kahm-PAH-nyuh', ipa: '/nu.z‿a.bi.tjɔ̃ a la kɑ̃.paɲ/' },
      ],
    },
    {
      title: 'Imparfait vs. passé composé',
      explanation:
        'Use the imparfait for ongoing states, habits, and background ("it was raining", "I used to..."). Use the passé composé for completed, one-time actions ("I arrived", "she left"). They often appear together: "Il pleuvait quand je suis sorti" (It was raining when I went out).',
      examples: [
        { fr: 'Il pleuvait quand je suis sorti.', en: 'It was raining when I went out.', phon: 'eel pluh-VEH kahn zhuh swee sor-TEE', ipa: '/il plø.vɛ kɑ̃ ʒə sɥi sɔʁ.ti/' },
        { fr: "J'étudiais quand le téléphone a sonné.", en: 'I was studying when the phone rang.', phon: 'zheh-tew-DYEH kahn luh tay-lay-FON ah soh-NAY', ipa: '/ʒe.ty.djɛ kɑ̃ lə te.le.fɔn a sɔ.ne/' },
      ],
    },
  ],
  vocab: [
    { fr: 'quand', en: 'when', phon: 'KAHN', ipa: '/kɑ̃/' },
    { fr: 'pendant que', en: 'while', phon: 'pahn-DAHN kuh', ipa: '/pɑ̃.dɑ̃ kə/' },
    { fr: 'jouer', en: 'to play', phon: 'zhoo-AY', ipa: '/ʒu.e/' },
    { fr: 'la campagne', en: 'the countryside', phon: 'lah kahm-PAH-nyuh', ipa: '/la kɑ̃.paɲ/' },
    { fr: 'pleuvoir', en: 'to rain', phon: 'pluh-VWAHR', ipa: '/plø.vwaʁ/' },
    { fr: 'sonner', en: 'to ring', phon: 'soh-NAY', ipa: '/sɔ.ne/' },
    { fr: 'petit(e)', en: 'small / young', phon: 'puh-TEE / puh-TEET', ipa: '/pə.ti, pə.tit/' },
    { fr: 'souvent', en: 'often', phon: 'soo-VAHN', ipa: '/su.vɑ̃/' },
    { fr: 'autrefois', en: 'in the past / formerly', phon: 'oh-truh-FWAH', ipa: '/o.tʁə.fwa/' },
  ],
  exercises: [
    {
      type: 'mcq',
      prompt: 'Which tense describes an ongoing habit in the past?',
      options: ['passé composé', 'imparfait', 'futur simple'],
      answer: 1,
    },
    {
      type: 'fill',
      prompt: "Complete: \"Quand j'___ petit, je jouais dehors.\" (imparfait of être)",
      answer: 'étais',
    },
    {
      type: 'mcq',
      prompt: 'Complete: "Il pleuvait quand je ___ sorti." (completed action)',
      options: ['suis', 'étais', 'ai'],
      answer: 0,
    },
    {
      type: 'mcq',
      prompt: 'Which word means "often"?',
      options: ['autrefois', 'souvent', 'quand'],
      answer: 1,
    },
  ],
};
