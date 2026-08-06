// Week 9 — Getting Around
export const week09 = {
  id: 9,
  phase: 2,
  title: 'Getting Around',
  frTitle: 'Se déplacer',
  blurb: 'Prepositions with places, asking for and giving directions, and the imperative.',
  grammar: [
    {
      title: 'Prepositions with places',
      explanation:
        'Use "à" with cities (à Paris), "au" with masculine countries (au Canada), "en" with feminine countries (en France), and "aux" with plural countries (aux États-Unis).',
      examples: [
        { fr: 'Je vais à Marseille.', en: 'I am going to Marseille.', phon: 'zhuh veh ah mar-SAY', ipa: '/ʒə vɛ a maʁ.sɛj/' },
        { fr: 'Elle habite en France.', en: 'She lives in France.', phon: 'el ah-beet ahn FRAHNS', ipa: '/ɛl a.bit ɑ̃ fʁɑ̃s/' },
      ],
    },
    {
      title: 'The imperative',
      explanation:
        'The imperative gives commands or directions. Drop the subject pronoun and just use the verb form: Tourne(z) (turn), Continue(z) (continue), Prends/Prenez (take). The "tu" form of -er verbs drops the final -s.',
      examples: [
        { fr: 'Tournez à gauche, puis continuez tout droit.', en: 'Turn left, then continue straight ahead.', phon: 'toor-NAY ah GOSH, pwee konh-tee-NWAY too DRWAH', ipa: '/tuʁ.ne a goʃ, pɥi kɔ̃.ti.nɥe tu dʁwa/' },
        { fr: 'Prends la deuxième rue à droite.', en: 'Take the second street on the right.', phon: 'PRAHN lah duh-zyem REW ah DRWAHT', ipa: '/pʁɑ̃ la dø.zjɛm ʁy a dʁwat/' },
      ],
    },
  ],
  vocab: [
    { fr: 'la rue', en: 'the street', phon: 'lah REW', ipa: '/la ʁy/' },
    { fr: 'le carrefour', en: 'the intersection', phon: 'luh kar-FOOR', ipa: '/lə kaʁ.fuʁ/' },
    { fr: 'à gauche', en: 'to the left', phon: 'ah GOSH', ipa: '/a goʃ/' },
    { fr: 'à droite', en: 'to the right', phon: 'ah DRWAHT', ipa: '/a dʁwat/' },
    { fr: 'tout droit', en: 'straight ahead', phon: 'too DRWAH', ipa: '/tu dʁwa/' },
    { fr: 'la gare', en: 'the train station', phon: 'lah GAHR', ipa: '/la gaʁ/' },
    { fr: "l'arrêt de bus", en: 'the bus stop', phon: 'lah-reh duh BEWSS', ipa: '/la.ʁɛ də bys/' },
    { fr: 'le métro', en: 'the subway', phon: 'luh may-TROH', ipa: '/lə me.tʁo/' },
    { fr: 'tourner', en: 'to turn', phon: 'toor-NAY', ipa: '/tuʁ.ne/' },
    { fr: 'continuer', en: 'to continue', phon: 'konh-tee-NWAY', ipa: '/kɔ̃.ti.nɥe/' },
  ],
  exercises: [
    {
      type: 'mcq',
      prompt: 'Which preposition goes with "France" (feminine country)?',
      options: ['à', 'au', 'en'],
      answer: 2,
    },
    {
      type: 'mcq',
      prompt: 'How do you say "turn right" (imperative, vous form)?',
      options: ['Tournez à droite', 'Tourner à droite', 'Vous tournez à droite'],
      answer: 0,
    },
    {
      type: 'fill',
      prompt: 'Complete: "Continuez tout ___." (straight ahead)',
      answer: 'droit',
    },
    {
      type: 'mcq',
      prompt: 'Which word means "the intersection"?',
      options: ['la gare', 'le carrefour', "l'arrêt de bus"],
      answer: 1,
    },
  ],
};
