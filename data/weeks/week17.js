// Week 17 — Writing Templates (Phase 3: Exam-Specific Training)
export const week17 = {
  id: 17,
  phase: 3,
  title: 'Writing Templates',
  frTitle: "Modèles d'écriture",
  blurb:
    'Scaffolded templates for the two writing tasks you\'ll meet at A1–A2 level: a short message (~60–80 words) and a formal letter (~120–200 words).',
  examPrep: true,
  skill: 'writing',
  templates: [
    {
      name: 'Short message (TCF-style, ~60–80 words)',
      targetWords: 70,
      promptFr: 'Écrivez un message à un(e) collègue pour annuler un rendez-vous et en proposer un autre.',
      promptEn: 'Write a message to a colleague cancelling an appointment and proposing another one.',
      scaffold: [
        'Salut / Bonjour [nom],',
        "Je suis désolé(e) mais je ne peux pas... (venir à / assister à)",
        'Est-ce qu\'on pourrait plutôt... (day/time)?',
        'Merci de ta compréhension.',
        'À bientôt, [ton nom]',
      ],
    },
    {
      name: 'Formal letter (TEF/TCF-style, ~120–200 words)',
      targetWords: 150,
      promptFr: 'Écrivez une lettre formelle à votre mairie pour signaler un problème dans votre quartier (bruit, éclairage, propreté).',
      promptEn: 'Write a formal letter to your town hall reporting a problem in your neighborhood (noise, lighting, cleanliness).',
      scaffold: [
        'Madame, Monsieur,',
        "Je me permets de vous écrire au sujet de... (the problem)",
        "Depuis quelques semaines, je constate que... (describe the situation)",
        'Je vous serais reconnaissant(e) de bien vouloir... (what you want done)',
        'Dans l\'attente de votre réponse, je vous prie d\'agréer, Madame, Monsieur, mes salutations distinguées.',
        '[Votre nom]',
      ],
    },
  ],
  phrasebank: [
    { fr: 'Je vous écris pour...', en: 'I am writing to you to...', phon: 'zhuh voo zay-KREE poor', ipa: '/ʒə vu.z‿e.kʁi puʁ/' },
    { fr: "Je vous serais reconnaissant(e) de...", en: 'I would be grateful if you would...', phon: 'zhuh voo suh-REH ruh-koh-neh-SAHN duh', ipa: '/ʒə vu sə.ʁɛ ʁə.kɔ.nɛ.sɑ̃ də/' },
    { fr: "Dans l'attente de votre réponse", en: 'Looking forward to your reply', phon: 'dahn lah-TAHNT duh voh-truh ray-PONHS', ipa: '/dɑ̃ la.tɑ̃t də vɔ.tʁə ʁe.pɔ̃s/' },
    { fr: 'Veuillez agréer mes salutations distinguées.', en: 'Yours sincerely. (formal closing)', phon: 'vuh-YAY ah-gray-AY may sah-lew-tah-syonh dee-stanh-GAY', ipa: '/vø.je a.gʁe.e me sa.ly.ta.sjɔ̃ dis.tɛ̃.ge/' },
  ],
};
