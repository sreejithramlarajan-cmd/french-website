// Week 11 — Future
export const week11 = {
  id: 11,
  phase: 2,
  title: 'Future',
  frTitle: 'Le futur',
  blurb: 'Futur proche, the simple future, and vocabulary for weather and plans.',
  grammar: [
    {
      title: 'Futur proche (near future)',
      explanation:
        'The easiest way to talk about the future: aller (present tense) + infinitive. "Je vais manger" (I am going to eat).',
      examples: [
        { fr: 'Je vais voyager en été.', en: 'I am going to travel in summer.', phon: 'zhuh veh vwah-yah-ZHAY ahn ay-TAY', ipa: '/ʒə vɛ vwa.ja.ʒe ɑ̃.n‿e.te/' },
        { fr: 'Nous allons visiter le musée demain.', en: 'We are going to visit the museum tomorrow.', phon: 'noo zah-lonh vee-zee-TAY luh mew-ZAY duh-MANH', ipa: '/nu.z‿a.lɔ̃ vi.zi.te lə my.ze də.mɛ̃/' },
      ],
    },
    {
      title: 'Futur simple',
      explanation:
        'For most verbs, add these endings to the infinitive: -ai, -as, -a, -ons, -ez, -ont. (Drop the final -e of -re verbs first.) Some verbs have an irregular stem: être → ser-, avoir → aur-, faire → fer-, aller → ir-.',
      examples: [
        { fr: 'Il fera beau demain.', en: 'It will be nice weather tomorrow.', phon: 'eel fuh-RAH BOH duh-MANH', ipa: '/il fə.ʁa bo də.mɛ̃/' },
        { fr: 'Je serai prêt à midi.', en: 'I will be ready at noon.', phon: 'zhuh suh-REH PREH ah mee-DEE', ipa: '/ʒə sə.ʁɛ pʁɛ a mi.di/' },
      ],
    },
  ],
  vocab: [
    { fr: 'demain', en: 'tomorrow', phon: 'duh-MANH', ipa: '/də.mɛ̃/' },
    { fr: 'la semaine prochaine', en: 'next week', phon: 'lah suh-MEN proh-SHEN', ipa: '/la sə.mɛn pʁɔ.ʃɛn/' },
    { fr: 'voyager', en: 'to travel', phon: 'vwah-yah-ZHAY', ipa: '/vwa.ja.ʒe/' },
    { fr: 'il fait beau', en: "it's nice weather", phon: 'eel feh BOH', ipa: '/il fɛ bo/' },
    { fr: 'il pleut', en: "it's raining", phon: 'eel PLUH', ipa: '/il plø/' },
    { fr: 'il fait froid', en: "it's cold", phon: 'eel feh FRWAH', ipa: '/il fɛ fʁwa/' },
    { fr: 'il fait chaud', en: "it's hot", phon: 'eel feh SHOH', ipa: '/il fɛ ʃo/' },
    { fr: 'le projet', en: 'the plan / project', phon: 'luh proh-ZHEH', ipa: '/lə pʁɔ.ʒɛ/' },
    { fr: 'espérer', en: 'to hope', phon: 'ess-pay-RAY', ipa: '/ɛs.pe.ʁe/' },
  ],
  exercises: [
    {
      type: 'mcq',
      prompt: 'Complete with futur proche: "Je ___ manger." (I am going to eat)',
      options: ['vais', 'vas', 'va'],
      answer: 0,
    },
    {
      type: 'fill',
      prompt: 'Complete: "Il ___ beau demain." (futur simple of faire)',
      answer: 'fera',
    },
    {
      type: 'mcq',
      prompt: 'How do you say "it\'s raining"?',
      options: ['il fait beau', 'il pleut', 'il fait froid'],
      answer: 1,
    },
    {
      type: 'mcq',
      prompt: 'What is the irregular future stem of "être"?',
      options: ['êtr-', 'ser-', 'ét-'],
      answer: 1,
    },
  ],
};
