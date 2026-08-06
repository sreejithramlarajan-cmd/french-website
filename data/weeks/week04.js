// Week 4 — People and Places
export const week04 = {
  id: 4,
  phase: 1,
  title: 'People and Places',
  frTitle: 'Les gens et les lieux',
  blurb: 'Adjective agreement, family vocabulary, prepositions of place, and question words.',
  grammar: [
    {
      title: 'Adjective agreement',
      explanation:
        'French adjectives change form to match the gender and number of the noun they describe. Most add "-e" for feminine and "-s" for plural (adding both for feminine plural). Adjectives usually come after the noun.',
      examples: [
        { fr: 'un frère patient, une sœur patiente', en: 'a patient brother, a patient sister', phon: 'uhn frair pah-SYAHN, ewn suhr pah-SYAHNT', ipa: '/œ̃ fʁɛʁ pa.sjɑ̃, yn sœʁ pa.sjɑ̃t/' },
        { fr: 'des enfants heureux', en: 'happy children', phon: 'day zahn-fahn uh-RUH', ipa: '/de.z‿ɑ̃.fɑ̃ ø.ʁø/' },
      ],
    },
    {
      title: 'Prepositions of place',
      explanation:
        '"à" (at/in/to), "dans" (in/inside), "sur" (on), "sous" (under), "devant" (in front of), "derrière" (behind), "à côté de" (next to) locate people and things.',
      examples: [
        { fr: 'Le chat est sous la table.', en: 'The cat is under the table.', phon: 'luh shah eh soo lah TAH-bluh', ipa: '/lə ʃa ɛ su la tabl/' },
        { fr: "J'habite à côté de la gare.", en: 'I live next to the train station.', phon: 'zhah-beet ah koh-tay duh lah GAHR', ipa: '/ʒa.bit a ko.te də la gaʁ/' },
      ],
    },
    {
      title: 'Question words',
      explanation:
        'Qui (who), que/quoi (what), où (where), quand (when), pourquoi (why), comment (how), combien (how much/many) — put at the start or end of a spoken question.',
      examples: [
        { fr: 'Où habites-tu ?', en: 'Where do you live?', phon: 'oo ah-BEET-tew', ipa: '/u a.bit ty/' },
        { fr: "Pourquoi tu es en retard ?", en: 'Why are you late?', phon: 'poor-KWAH tew eh ahn ruh-TAR', ipa: '/puʁ.kwa ty ɛ ɑ̃ ʁə.taʁ/' },
      ],
    },
  ],
  vocab: [
    { fr: 'la famille', en: 'the family', phon: 'lah fah-MEE-yuh', ipa: '/la fa.mij/' },
    { fr: 'le père', en: 'the father', phon: 'luh PAIR', ipa: '/lə pɛʁ/' },
    { fr: 'la mère', en: 'the mother', phon: 'lah MAIR', ipa: '/la mɛʁ/' },
    { fr: 'le frère', en: 'the brother', phon: 'luh FRAIR', ipa: '/lə fʁɛʁ/' },
    { fr: 'la sœur', en: 'the sister', phon: 'lah SUHR', ipa: '/la sœʁ/' },
    { fr: 'les enfants', en: 'the children', phon: 'lay zahn-FAHN', ipa: '/le.z‿ɑ̃.fɑ̃/' },
    { fr: 'où', en: 'where', phon: 'OO', ipa: '/u/' },
    { fr: 'quand', en: 'when', phon: 'KAHN', ipa: '/kɑ̃/' },
    { fr: 'pourquoi', en: 'why', phon: 'poor-KWAH', ipa: '/puʁ.kwa/' },
    { fr: 'devant', en: 'in front of', phon: 'duh-VAHN', ipa: '/də.vɑ̃/' },
    { fr: 'derrière', en: 'behind', phon: 'deh-RYAIR', ipa: '/dɛ.ʁjɛʁ/' },
    { fr: 'à côté de', en: 'next to', phon: 'ah koh-TAY duh', ipa: '/a ko.te də/' },
  ],
  exercises: [
    {
      type: 'mcq',
      prompt: 'Choose the correct agreement: "ma sœur est ___" (patient)',
      options: ['patient', 'patiente', 'patients'],
      answer: 1,
    },
    {
      type: 'mcq',
      prompt: 'Which word means "where"?',
      options: ['quand', 'où', 'pourquoi'],
      answer: 1,
    },
    {
      type: 'fill',
      prompt: 'Complete: "Le chien est ___ la maison." (in front of the house)',
      answer: 'devant',
    },
    {
      type: 'mcq',
      prompt: 'How do you say "my brother" in French?',
      options: ['ma frère', 'mon frère', 'mes frère'],
      answer: 1,
    },
  ],
};
