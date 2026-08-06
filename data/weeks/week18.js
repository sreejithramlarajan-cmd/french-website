// Week 18 — Speaking Templates (Phase 3: Exam-Specific Training)
export const week18 = {
  id: 18,
  phase: 3,
  title: 'Speaking Templates',
  frTitle: 'Modèles de production orale',
  blurb: 'A self-introduction builder and information-gathering role-play prompts, with pronunciation practice on every line.',
  examPrep: true,
  skill: 'speaking',
  selfIntroBuilder: {
    instructions: 'Fill in the blanks to build your own 30–45 second self-introduction, then use Practice mode to say it aloud.',
    lines: [
      { fr: "Bonjour, je m'appelle ___.", en: 'Hello, my name is ___.', phon: 'bonh-ZHOOR, zhuh mah-PEL', ipa: '/bɔ̃.ʒuʁ, ʒə ma.pɛl/' },
      { fr: "J'ai ___ ans.", en: 'I am ___ years old.', phon: 'zhay ___ AHN', ipa: '/ʒe ___ ɑ̃/' },
      { fr: 'Je suis ___ (nationalité).', en: 'I am ___ (nationality).', phon: 'zhuh swee', ipa: '/ʒə sɥi/' },
      { fr: "J'habite à ___.", en: 'I live in ___.', phon: 'zhah-BEET ah', ipa: '/ʒa.bit a/' },
      { fr: 'Je suis ___ (métier / étudiant).', en: 'I am a ___ (job / student).', phon: 'zhuh swee', ipa: '/ʒə sɥi/' },
      { fr: "J'aime ___ pendant mon temps libre.", en: 'I like ___ in my free time.', phon: 'zhem ___ pahn-dahn monh tahn LEE-bruh', ipa: '/ʒɛm ___ pɑ̃.dɑ̃ mɔ̃ tɑ̃ libʁ/' },
    ],
  },
  rolePlays: [
    {
      title: 'Information-gathering: booking a hotel room',
      promptFr: "Vous téléphonez à un hôtel pour réserver une chambre. Demandez le prix, les dates disponibles, et si le petit-déjeuner est inclus.",
      promptEn: 'You are calling a hotel to book a room. Ask about the price, available dates, and whether breakfast is included.',
      usefulPhrases: [
        { fr: "Je voudrais réserver une chambre.", en: 'I would like to book a room.', phon: 'zhuh voo-DREH ray-zair-VAY ewn SHAHM-bruh', ipa: '/ʒə vu.dʁɛ ʁe.zɛʁ.ve yn ʃɑ̃bʁ/' },
        { fr: "Quel est le prix par nuit ?", en: 'What is the price per night?', phon: 'kel eh luh PREE par NWEE', ipa: '/kɛl ɛ lə pʁi paʁ nɥi/' },
        { fr: 'Le petit-déjeuner est-il inclus ?', en: 'Is breakfast included?', phon: 'luh puh-tee-day-zhuh-NAY eh-teel anh-KLEW', ipa: '/lə pə.ti.de.ʒœ.ne ɛ.til ɛ̃.kly/' },
      ],
    },
    {
      title: 'Information-gathering: at the tourist office',
      promptFr: "Vous êtes à l'office de tourisme. Demandez des informations sur les visites de la ville et les horaires d'ouverture des musées.",
      promptEn: 'You are at the tourist office. Ask for information about city tours and museum opening hours.',
      usefulPhrases: [
        { fr: "Qu'est-ce qu'il y a à visiter ici ?", en: 'What is there to visit here?', phon: 'kes-keel yah ah vee-zee-TAY ee-SEE', ipa: '/kɛs.kil.j.a a vi.zi.te i.si/' },
        { fr: 'Quels sont les horaires du musée ?', en: "What are the museum's opening hours?", phon: 'kel sonh lay zoh-RAIR dew mew-ZAY', ipa: '/kɛl sɔ̃ le.z‿ɔ.ʁɛʁ dy my.ze/' },
      ],
    },
  ],
};
