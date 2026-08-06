// Week 7 — Past Tense I
export const week07 = {
  id: 7,
  phase: 2,
  title: 'Past Tense I',
  frTitle: 'Le passé composé',
  blurb: 'The passé composé with avoir and être, plus common time markers.',
  grammar: [
    {
      title: 'Passé composé with avoir',
      explanation:
        'Most verbs form the passé composé with a present-tense form of "avoir" + past participle. -er verbs → -é (parler → parlé); -ir verbs → -i (finir → fini); -re verbs → -u (attendre → attendu).',
      examples: [
        { fr: "J'ai parlé avec mon collègue.", en: 'I spoke with my colleague.', phon: 'zhay par-LAY ah-vek monh koh-LEG', ipa: '/ʒe paʁ.le a.vɛk mɔ̃ kɔ.lɛg/' },
        { fr: 'Elle a fini ses devoirs.', en: 'She finished her homework.', phon: 'el ah fee-NEE say duh-VWAHR', ipa: '/ɛl a fi.ni se də.vwaʁ/' },
        { fr: 'Nous avons attendu longtemps.', en: 'We waited a long time.', phon: 'noo zah-vonh ah-tahn-DEW lonh-TAHN', ipa: '/nu.z‿a.vɔ̃ a.tɑ̃.dy lɔ̃.tɑ̃/' },
      ],
    },
    {
      title: 'Passé composé with être',
      explanation:
        'A small set of verbs (mostly movement: aller, venir, partir, arriver, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, retourner) use "être" instead of "avoir", and the past participle agrees with the subject in gender/number.',
      examples: [
        { fr: 'Je suis allé au marché.', en: 'I went to the market. (masc.)', phon: 'zhuh swee-zah-LAY oh mar-SHAY', ipa: '/ʒə sɥi.z‿a.le o maʁ.ʃe/' },
        { fr: 'Elle est partie tôt.', en: 'She left early.', phon: 'el eh par-TEE TOH', ipa: '/ɛl ɛ paʁ.ti to/' },
      ],
    },
    {
      title: 'Time markers',
      explanation:
        'Common expressions that signal the past: hier (yesterday), la semaine dernière (last week), il y a deux jours (two days ago), déjà (already).',
      examples: [
        { fr: "Hier, j'ai travaillé toute la journée.", en: 'Yesterday, I worked all day.', phon: 'YAIR, zhay trah-vah-YAY toot lah zhoor-NAY', ipa: '/jɛʁ, ʒe tʁa.va.je tut la ʒuʁ.ne/' },
        { fr: "Il y a deux jours, elle est arrivée.", en: 'Two days ago, she arrived.', phon: 'eel yah duh ZHOOR, el eh-tah-ree-VAY', ipa: '/il.j.a dø ʒuʁ, ɛl ɛ.t‿a.ʁi.ve/' },
      ],
    },
  ],
  vocab: [
    { fr: 'hier', en: 'yesterday', phon: 'YAIR', ipa: '/jɛʁ/' },
    { fr: 'la semaine dernière', en: 'last week', phon: 'lah suh-MEN dair-NYAIR', ipa: '/la sə.mɛn dɛʁ.njɛʁ/' },
    { fr: 'déjà', en: 'already', phon: 'day-ZHAH', ipa: '/de.ʒa/' },
    { fr: 'aller', en: 'to go', phon: 'ah-LAY', ipa: '/a.le/' },
    { fr: 'venir', en: 'to come', phon: 'vuh-NEER', ipa: '/və.niʁ/' },
    { fr: 'arriver', en: 'to arrive', phon: 'ah-ree-VAY', ipa: '/a.ʁi.ve/' },
    { fr: 'partir', en: 'to leave', phon: 'par-TEER', ipa: '/paʁ.tiʁ/' },
    { fr: 'rester', en: 'to stay', phon: 'reh-STAY', ipa: '/ʁɛs.te/' },
    { fr: 'le collègue', en: 'the colleague', phon: 'luh koh-LEG', ipa: '/lə kɔ.lɛg/' },
    { fr: 'le devoir', en: 'the homework/duty', phon: 'luh duh-VWAHR', ipa: '/lə də.vwaʁ/' },
  ],
  exercises: [
    {
      type: 'mcq',
      prompt: 'Complete: "Je ___ parlé avec elle." (I spoke with her)',
      options: ['suis', 'ai', 'a'],
      answer: 1,
    },
    {
      type: 'mcq',
      prompt: 'Which auxiliary does "aller" use in the passé composé?',
      options: ['avoir', 'être', 'either'],
      answer: 1,
    },
    {
      type: 'fill',
      prompt: 'Complete: "Elle est ___ tôt." (she left, past participle of partir)',
      answer: 'partie',
      hint: 'Feminine agreement of parti',
    },
    {
      type: 'mcq',
      prompt: 'Which word means "already"?',
      options: ['hier', 'déjà', 'demain'],
      answer: 1,
    },
  ],
};
