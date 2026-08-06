// Week 13 — Requests and Advice
export const week13 = {
  id: 13,
  phase: 2,
  title: 'Requests and Advice',
  frTitle: 'Demandes et conseils',
  blurb: 'Polite imperatives, il faut / devoir, and vocabulary for health and services.',
  grammar: [
    {
      title: 'Polite requests',
      explanation:
        'Soften a request with "Pourriez-vous..." (Could you...) or "J\'aimerais..." (I would like...) instead of a bare imperative.',
      examples: [
        { fr: 'Pourriez-vous répéter, s\'il vous plaît ?', en: 'Could you repeat that, please?', phon: 'poo-ryay-VOO ray-pay-TAY, seel voo PLEH', ipa: '/pu.ʁje vu ʁe.pe.te, sil vu plɛ/' },
        { fr: "J'aimerais prendre rendez-vous.", en: 'I would like to make an appointment.', phon: 'zhem-REH prahn-druh rahn-day-VOO', ipa: '/ʒɛm.ʁɛ pʁɑ̃dʁ ʁɑ̃.de.vu/' },
      ],
    },
    {
      title: 'Il faut / devoir',
      explanation:
        '"Il faut + infinitive" means "one must / it is necessary to". "Devoir + infinitive" means "must/should" and conjugates with the subject: je dois, tu dois, il doit, nous devons, vous devez, ils doivent.',
      examples: [
        { fr: 'Il faut boire beaucoup d\'eau.', en: 'You must drink a lot of water.', phon: 'eel FOH bwahr boh-KOO DOH', ipa: '/il fo bwaʁ bo.ku do/' },
        { fr: 'Vous devez consulter un médecin.', en: 'You should see a doctor.', phon: 'voo duh-VAY konh-sewl-TAY uhn mayd-SANH', ipa: '/vu də.ve kɔ̃.syl.te œ̃ mɛd.sɛ̃/' },
      ],
    },
  ],
  vocab: [
    { fr: 'la pharmacie', en: 'the pharmacy', phon: 'lah far-mah-SEE', ipa: '/la faʁ.ma.si/' },
    { fr: 'le rendez-vous', en: 'the appointment', phon: 'luh rahn-day-VOO', ipa: '/lə ʁɑ̃.de.vu/' },
    { fr: 'avoir mal à', en: 'to have pain in', phon: 'ah-vwahr MAHL ah', ipa: '/a.vwaʁ mal a/' },
    { fr: 'la tête', en: 'the head', phon: 'lah TEHT', ipa: '/la tɛt/' },
    { fr: 'le ventre', en: 'the stomach', phon: 'luh VAHN-truh', ipa: '/lə vɑ̃tʁ/' },
    { fr: 'malade', en: 'sick', phon: 'mah-LAHD', ipa: '/ma.lad/' },
    { fr: 'devoir', en: 'must / to have to', phon: 'duh-VWAHR', ipa: '/də.vwaʁ/' },
    { fr: 'il faut', en: 'it is necessary to', phon: 'eel FOH', ipa: '/il fo/' },
    { fr: 'le conseil', en: 'the advice', phon: 'luh konh-SAY', ipa: '/lə kɔ̃.sɛj/' },
  ],
  exercises: [
    {
      type: 'mcq',
      prompt: 'Complete: "Vous ___ consulter un médecin." (should)',
      options: ['devez', 'devoir', 'doit'],
      answer: 0,
    },
    {
      type: 'mcq',
      prompt: 'How do you politely say "Could you repeat that?"',
      options: ['Répète !', 'Pourriez-vous répéter ?', 'Tu répètes ?'],
      answer: 1,
    },
    {
      type: 'fill',
      prompt: "Complete: \"J'ai mal à la ___.\" (my head hurts)",
      answer: 'tête',
    },
    {
      type: 'mcq',
      prompt: 'Which phrase means "it is necessary to"?',
      options: ['il faut', 'il fait', 'il pleut'],
      answer: 0,
    },
  ],
};
