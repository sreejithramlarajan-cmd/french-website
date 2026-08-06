// Week 1 — Sounds and First Contact
export const week01 = {
  id: 1,
  phase: 1,
  title: 'Sounds and First Contact',
  frTitle: 'Les sons et le premier contact',
  blurb: 'The French alphabet, accents, numbers 0–20, greetings, and how to say "you" politely.',
  grammar: [
    {
      title: 'Tu vs. vous',
      explanation:
        'French has two words for "you". Use "tu" with friends, family, children, and people your own age. Use "vous" with strangers, older people, bosses, or anyone you want to show respect to — and always use "vous" when speaking to more than one person, no matter who they are.',
      examples: [
        { fr: 'Tu parles français ?', en: 'Do you speak French? (casual)', phon: 'tew parl frahn-SEH', ipa: '/ty paʁl fʁɑ̃.sɛ/' },
        { fr: 'Vous parlez français ?', en: 'Do you speak French? (polite/plural)', phon: 'voo par-LAY frahn-SEH', ipa: '/vu paʁ.le fʁɑ̃.sɛ/' },
        { fr: 'Vous êtes en retard.', en: 'You (formal) are late.', phon: 'voo-ZET ahn ruh-TAR', ipa: '/vu.z‿ɛt ɑ̃ ʁə.taʁ/' },
      ],
    },
    {
      title: 'Subject pronouns',
      explanation:
        'The six subject pronouns are je (I), tu (you, casual), il/elle/on (he/she/one), nous (we), vous (you, polite or plural), ils/elles (they, masc./fem.). "Je" shortens to "j\'" before a vowel sound.',
      examples: [
        { fr: "J'habite à Paris.", en: 'I live in Paris.', phon: 'zha-BEET ah pah-REE', ipa: '/ʒa.bit a pa.ʁi/' },
        { fr: 'Elle est étudiante.', en: 'She is a student.', phon: 'el eh-teh-tew-DYAHNT', ipa: '/ɛl ɛ e.ty.djɑ̃t/' },
        { fr: 'Nous sommes ici.', en: 'We are here.', phon: 'noo som ee-SEE', ipa: '/nu sɔm i.si/' },
      ],
    },
  ],
  vocab: [
    { fr: 'Bonjour', en: 'Hello / Good day', phon: 'bonh-ZHOOR', ipa: '/bɔ̃.ʒuʁ/' },
    { fr: 'Bonsoir', en: 'Good evening', phon: 'bon-SWAHR', ipa: '/bɔ̃.swaʁ/' },
    { fr: 'Salut', en: 'Hi / Bye (casual)', phon: 'sah-LEW', ipa: '/sa.ly/' },
    { fr: 'Au revoir', en: 'Goodbye', phon: 'oh ruh-VWAHR', ipa: '/o ʁə.vwaʁ/' },
    { fr: "S'il vous plaît", en: 'Please (formal)', phon: 'seel voo PLEH', ipa: '/sil vu plɛ/' },
    { fr: 'Merci', en: 'Thank you', phon: 'mehr-SEE', ipa: '/mɛʁ.si/' },
    { fr: 'Enchanté(e)', en: 'Nice to meet you', phon: 'ahn-shahn-TAY', ipa: '/ɑ̃.ʃɑ̃.te/' },
    { fr: 'Comment allez-vous ?', en: 'How are you? (formal)', phon: 'koh-mahn-tah-lay-VOO', ipa: '/kɔ.mɑ̃ t‿a.le vu/' },
    { fr: 'Ça va', en: "I'm fine / it's going okay", phon: 'sah VAH', ipa: '/sa va/' },
    { fr: 'zéro à vingt', en: 'zero to twenty (numbers)', phon: 'zeh-ROH ah VANH', ipa: '/ze.ʁo a vɛ̃/' },
    { fr: 'un accent aigu', en: 'an acute accent (é)', phon: 'uhn nak-sahn teh-GEW', ipa: '/œ̃.n‿ak.sɑ̃ te.gy/' },
    { fr: 'la cédille', en: 'the cedilla (ç)', phon: 'lah seh-DEE-yuh', ipa: '/la se.dij/' },
  ],
  exercises: [
    {
      type: 'mcq',
      prompt: 'You are meeting your new boss for the first time. Which greeting should you use?',
      options: ['Salut', 'Bonjour, enchanté(e)', 'Ça va ?'],
      answer: 1,
      explanation: '"Bonjour, enchanté(e)" is polite and appropriate for a first, formal meeting.',
    },
    {
      type: 'mcq',
      prompt: 'Which pronoun would you use to talk to a close friend?',
      options: ['vous', 'tu', 'ils'],
      answer: 1,
    },
    {
      type: 'fill',
      prompt: 'Complete: "___ allez-vous ?" (formal "how are you")',
      answer: 'Comment',
      hint: 'Starts with C…',
    },
    {
      type: 'mcq',
      prompt: 'How do you say "thank you"?',
      options: ['Merci', 'Pardon', 'Salut'],
      answer: 0,
    },
    {
      type: 'fill',
      prompt: 'Complete: "Nous ___ ici." (we are here)',
      answer: 'sommes',
      hint: 'A form of "être"',
    },
  ],
};
