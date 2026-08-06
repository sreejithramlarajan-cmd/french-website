// Week 5 — Routines
export const week05 = {
  id: 5,
  phase: 1,
  title: 'Routines',
  frTitle: 'Les routines',
  blurb: '-ir/-re verbs, reflexive verbs, telling time, and numbers 21–100.',
  grammar: [
    {
      title: '-ir and -re verbs',
      explanation:
        'Regular -ir verbs like "finir" (to finish): je finis, tu finis, il finit, nous finissons, vous finissez, ils finissent. Regular -re verbs like "attendre" (to wait): j\'attends, tu attends, il attend, nous attendons, vous attendez, ils attendent.',
      examples: [
        { fr: 'Je finis à dix-huit heures.', en: 'I finish at 6 p.m.', phon: 'zhuh fee-NEE ah dee-zweet UHR', ipa: '/ʒə fi.ni a diz.ɥit œʁ/' },
        { fr: "Elle attend le bus.", en: 'She is waiting for the bus.', phon: 'el ah-TAHN luh BEWSS', ipa: '/ɛl a.tɑ̃ lə bys/' },
      ],
    },
    {
      title: 'Reflexive verbs',
      explanation:
        'Many daily-routine verbs are reflexive: se lever (to get up), se laver (to wash oneself), se coucher (to go to bed). They use a reflexive pronoun that matches the subject: je me lève, tu te lèves, il se lève, nous nous levons, vous vous levez, ils se lèvent.',
      examples: [
        { fr: 'Je me lève à sept heures.', en: 'I get up at 7 o\'clock.', phon: 'zhuh muh LEV ah seh-TUHR', ipa: '/ʒə mə lɛv a sɛ.tœʁ/' },
        { fr: 'Ils se couchent tard.', en: 'They go to bed late.', phon: 'eel suh KOOSH TAR', ipa: '/il sə kuʃ taʁ/' },
      ],
    },
    {
      title: 'Telling time',
      explanation:
        'Use "Il est ... heure(s)" to say the time. Add "et quart" (quarter past), "et demie" (half past), "moins le quart" (quarter to).',
      examples: [
        { fr: 'Il est huit heures et demie.', en: 'It is half past eight.', phon: 'eel eh wee-TUHR ay duh-MEE', ipa: '/il ɛ ɥi.tœʁ e də.mi/' },
        { fr: 'Il est midi.', en: 'It is noon.', phon: 'eel eh mee-DEE', ipa: '/il ɛ mi.di/' },
      ],
    },
  ],
  vocab: [
    { fr: 'se lever', en: 'to get up', phon: 'suh luh-VAY', ipa: '/sə lə.ve/' },
    { fr: 'se laver', en: 'to wash oneself', phon: 'suh lah-VAY', ipa: '/sə la.ve/' },
    { fr: 'se coucher', en: 'to go to bed', phon: 'suh koo-SHAY', ipa: '/sə ku.ʃe/' },
    { fr: 'petit-déjeuner', en: 'breakfast', phon: 'puh-tee-day-zhuh-NAY', ipa: '/pə.ti.de.ʒœ.ne/' },
    { fr: 'travailler', en: 'to work', phon: 'trah-vah-YAY', ipa: '/tʁa.va.je/' },
    { fr: 'finir', en: 'to finish', phon: 'fee-NEER', ipa: '/fi.niʁ/' },
    { fr: 'attendre', en: 'to wait', phon: 'ah-TAHN-druh', ipa: '/a.tɑ̃dʁ/' },
    { fr: 'vingt et un', en: 'twenty-one', phon: 'vanh-tay-UHN', ipa: '/vɛ̃.te.œ̃/' },
    { fr: 'trente', en: 'thirty', phon: 'TRAHNT', ipa: '/tʁɑ̃t/' },
    { fr: 'cinquante', en: 'fifty', phon: 'sank-AHNT', ipa: '/sɛ̃.kɑ̃t/' },
    { fr: 'quatre-vingts', en: 'eighty', phon: 'kah-truh-VANH', ipa: '/ka.tʁə.vɛ̃/' },
    { fr: 'cent', en: 'one hundred', phon: 'SAHN', ipa: '/sɑ̃/' },
  ],
  exercises: [
    {
      type: 'mcq',
      prompt: 'Complete: "Je ___ à sept heures." (I get up)',
      options: ['me lève', 'te lève', 'se lève'],
      answer: 0,
    },
    {
      type: 'fill',
      prompt: 'Write the number 80 in French.',
      answer: 'quatre-vingts',
    },
    {
      type: 'mcq',
      prompt: 'How do you say "half past eight"?',
      options: ['huit heures et quart', 'huit heures et demie', 'huit heures moins le quart'],
      answer: 1,
    },
    {
      type: 'mcq',
      prompt: 'Which verb group does "attendre" belong to?',
      options: ['-er', '-ir', '-re'],
      answer: 2,
    },
  ],
};
