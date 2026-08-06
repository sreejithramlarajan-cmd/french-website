// Week 12 — Opinions and Connectors
export const week12 = {
  id: 12,
  phase: 2,
  title: 'Opinions and Connectors',
  frTitle: 'Opinions et connecteurs',
  blurb: 'Comparatives and superlatives, connector words, and expressing opinions.',
  grammar: [
    {
      title: 'Comparatives and superlatives',
      explanation:
        'Comparative: plus...que (more...than), moins...que (less...than), aussi...que (as...as). Superlative: le/la plus... (the most), le/la moins... (the least). "Bon" is irregular: meilleur (better), le meilleur (the best).',
      examples: [
        { fr: 'Ce livre est plus intéressant que le film.', en: 'This book is more interesting than the movie.', phon: 'suh LEE-vruh eh plew zanh-tay-reh-SAHN kuh luh FEELM', ipa: '/sə livʁ ɛ ply.z‿ɛ̃.te.ʁɛ.sɑ̃ kə lə film/' },
        { fr: "C'est le meilleur restaurant de la ville.", en: 'It is the best restaurant in town.', phon: 'seh luh meh-YUHR reh-stoh-RAHN duh lah VEEL', ipa: '/sɛ lə mɛ.jœʁ ʁɛs.to.ʁɑ̃ də la vil/' },
      ],
    },
    {
      title: 'Connectors',
      explanation:
        'Link ideas smoothly: mais (but), donc (so/therefore), parce que (because), aussi (also), d\'abord...ensuite...enfin (first...then...finally).',
      examples: [
        { fr: "J'aime ce quartier parce qu'il est calme.", en: 'I like this neighborhood because it is quiet.', phon: 'zhem suh kar-TYAY pars-keel eh KALM', ipa: '/ʒɛm sə kaʁ.tje paʁs.kil ɛ kalm/' },
        { fr: "D'abord je travaille, ensuite je me repose.", en: 'First I work, then I rest.', phon: 'dah-BOR zhuh trah-VAH-yuh, ahn-SWEET zhuh muh ruh-POHZ', ipa: '/da.bɔʁ ʒə tʁa.vaj, ɑ̃.sɥit ʒə mə ʁə.poz/' },
      ],
    },
    {
      title: 'Expressing opinions',
      explanation:
        'Je pense que... (I think that...), je trouve que... (I find that...), à mon avis... (in my opinion...), je suis d\'accord (I agree), je ne suis pas d\'accord (I disagree).',
      examples: [
        { fr: "À mon avis, cette ville est magnifique.", en: 'In my opinion, this city is wonderful.', phon: 'ah monh nah-VEE, set VEEL eh mah-nyee-FEEK', ipa: '/a mɔ̃.n‿a.vi, sɛt vil ɛ ma.ɲi.fik/' },
        { fr: "Je ne suis pas d'accord avec toi.", en: 'I do not agree with you.', phon: 'zhuh nuh swee pah dah-KOR ah-vek TWAH', ipa: '/ʒə nə sɥi pa da.kɔʁ a.vɛk twa/' },
      ],
    },
  ],
  vocab: [
    { fr: 'plus...que', en: 'more...than', phon: 'PLEW...kuh', ipa: '/ply kə/' },
    { fr: 'moins...que', en: 'less...than', phon: 'MWANH...kuh', ipa: '/mwɛ̃ kə/' },
    { fr: 'le meilleur / la meilleure', en: 'the best', phon: 'luh meh-YUHR', ipa: '/lə mɛ.jœʁ/' },
    { fr: 'parce que', en: 'because', phon: 'pars-kuh', ipa: '/paʁs.kə/' },
    { fr: 'donc', en: 'so / therefore', phon: 'DONK', ipa: '/dɔ̃k/' },
    { fr: "à mon avis", en: 'in my opinion', phon: 'ah monh nah-VEE', ipa: '/a mɔ̃ na.vi/' },
    { fr: "je pense que", en: 'I think that', phon: 'zhuh PAHNS kuh', ipa: '/ʒə pɑ̃s kə/' },
    { fr: "d'accord", en: 'agreed / okay', phon: 'dah-KOR', ipa: '/da.kɔʁ/' },
    { fr: 'ensuite', en: 'then / next', phon: 'ahn-SWEET', ipa: '/ɑ̃.sɥit/' },
  ],
  exercises: [
    {
      type: 'mcq',
      prompt: 'Complete: "Ce film est ___ intéressant ___ le livre." (more...than)',
      options: ['plus / que', 'moins / donc', 'aussi / parce que'],
      answer: 0,
    },
    {
      type: 'mcq',
      prompt: 'Which phrase means "in my opinion"?',
      options: ['parce que', 'à mon avis', "d'accord"],
      answer: 1,
    },
    {
      type: 'fill',
      prompt: 'Complete: "Je suis fatigué ___ je vais me coucher." (so/therefore)',
      answer: 'donc',
    },
    {
      type: 'mcq',
      prompt: 'What is the irregular superlative of "bon" (good)?',
      options: ['le plus bon', 'le meilleur', 'le bonest'],
      answer: 1,
    },
  ],
};
