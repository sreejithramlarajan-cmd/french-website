// Week 8 — Shopping and Food
export const week08 = {
  id: 8,
  phase: 2,
  title: 'Shopping and Food',
  frTitle: 'Les courses et la nourriture',
  blurb: 'Partitive articles, quantities, numbers 100+, and talking about prices.',
  grammar: [
    {
      title: 'Partitive articles',
      explanation:
        'Use "du" (masc.), "de la" (fem.), "de l\'" (before a vowel), and "des" (plural) to talk about "some" of an uncountable or plural item — very common with food.',
      examples: [
        { fr: 'Je voudrais du pain et de la confiture.', en: 'I would like some bread and some jam.', phon: 'zhuh voo-DREH dew PANH ay duh lah konh-fee-TEWR', ipa: '/ʒə vu.dʁɛ dy pɛ̃ e də la kɔ̃.fi.tyʁ/' },
        { fr: "Il y a de l'eau dans le frigo.", en: 'There is some water in the fridge.', phon: 'eel yah duh LOH dahn luh free-GOH', ipa: '/il.j.a də.lo dɑ̃ lə fʁi.go/' },
      ],
    },
    {
      title: 'Quantities and prices',
      explanation:
        'Expressions of quantity (un peu de, beaucoup de, un kilo de, une bouteille de) are followed directly by "de/d\'" — no article. Numbers 100+: cent, cent un, deux cents, mille.',
      examples: [
        { fr: "Je voudrais un kilo de pommes, s'il vous plaît.", en: "I'd like a kilo of apples, please.", phon: 'zhuh voo-DREH uhn kee-LOH duh POM', ipa: '/ʒə vu.dʁɛ œ̃ ki.lo də pɔm/' },
        { fr: 'Ça coûte quinze euros.', en: 'That costs fifteen euros.', phon: 'sah KOOT kanz UH-roh', ipa: '/sa kut kɛ̃z ø.ʁo/' },
      ],
    },
  ],
  vocab: [
    { fr: 'le pain', en: 'bread', phon: 'luh PANH', ipa: '/lə pɛ̃/' },
    { fr: 'le fromage', en: 'cheese', phon: 'luh froh-MAHZH', ipa: '/lə fʁɔ.maʒ/' },
    { fr: 'le lait', en: 'milk', phon: 'luh LEH', ipa: '/lə lɛ/' },
    { fr: "l'eau", en: 'water', phon: 'LOH', ipa: '/lo/' },
    { fr: 'les pommes', en: 'apples', phon: 'lay POM', ipa: '/le pɔm/' },
    { fr: 'la viande', en: 'meat', phon: 'lah VYAHND', ipa: '/la vjɑ̃d/' },
    { fr: 'le marché', en: 'the market', phon: 'luh mar-SHAY', ipa: '/lə maʁ.ʃe/' },
    { fr: 'un kilo de', en: 'a kilo of', phon: 'uhn kee-LOH duh', ipa: '/œ̃ ki.lo də/' },
    { fr: 'combien ça coûte ?', en: 'how much does it cost?', phon: 'konh-BYANH sah KOOT', ipa: '/kɔ̃.bjɛ̃ sa kut/' },
    { fr: 'cent', en: 'one hundred', phon: 'SAHN', ipa: '/sɑ̃/' },
    { fr: 'deux cents', en: 'two hundred', phon: 'duh SAHN', ipa: '/dø sɑ̃/' },
    { fr: 'mille', en: 'one thousand', phon: 'MEEL', ipa: '/mil/' },
  ],
  exercises: [
    {
      type: 'mcq',
      prompt: 'Complete: "Je voudrais ___ pain." (some bread, masculine)',
      options: ['du', 'de la', 'des'],
      answer: 0,
    },
    {
      type: 'mcq',
      prompt: 'How do you ask "how much does it cost?"',
      options: ['Combien ça coûte ?', 'Où est le marché ?', "Qu'est-ce que c'est ?"],
      answer: 0,
    },
    {
      type: 'fill',
      prompt: 'Complete: "un kilo ___ pommes" (of apples)',
      answer: 'de',
      hint: 'No article after expressions of quantity',
    },
    {
      type: 'fill',
      prompt: 'Write the number 200 in French.',
      answer: 'deux cents',
    },
  ],
};
