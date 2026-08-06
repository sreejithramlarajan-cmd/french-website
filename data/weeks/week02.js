// Week 2 — Naming the World
export const week02 = {
  id: 2,
  phase: 1,
  title: 'Naming the World',
  frTitle: 'Nommer le monde',
  blurb: 'Gender, definite/indefinite articles, plurals, everyday objects, and colors.',
  grammar: [
    {
      title: 'Gender and articles',
      explanation:
        'Every French noun is either masculine or feminine — there is no neutral "it". The indefinite articles are "un" (masc.) and "une" (fem.), meaning "a/an". The definite articles are "le" (masc.), "la" (fem.), and "l\'" before a vowel sound. Plural definite article is always "les".',
      examples: [
        { fr: 'un livre / le livre', en: 'a book / the book (masc.)', phon: 'uhn LEE-vruh / luh LEE-vruh', ipa: '/œ̃ livʁ / lə livʁ/' },
        { fr: 'une table / la table', en: 'a table / the table (fem.)', phon: 'ewn TAH-bluh / lah TAH-bluh', ipa: '/yn tabl / la tabl/' },
        { fr: "l'ordinateur", en: 'the computer', phon: 'lor-dee-nah-TUHR', ipa: '/lɔʁ.di.na.tœʁ/' },
      ],
    },
    {
      title: 'Plurals',
      explanation:
        'Most French nouns become plural by adding "-s" (silent in speech). Words already ending in -s, -x, or -z don\'t change. Words ending in -eau or -eu usually add "-x".',
      examples: [
        { fr: 'un stylo → des stylos', en: 'a pen → pens', phon: 'uhn stee-LOH / day stee-LOH', ipa: '/œ̃ sti.lo / de sti.lo/' },
        { fr: 'un bureau → des bureaux', en: 'a desk → desks', phon: 'uhn bew-ROH / day bew-ROH', ipa: '/œ̃ by.ʁo / de by.ʁo/' },
      ],
    },
  ],
  vocab: [
    { fr: 'un stylo', en: 'a pen', phon: 'uhn stee-LOH', ipa: '/œ̃ sti.lo/' },
    { fr: 'un cahier', en: 'a notebook', phon: 'uhn kah-YAY', ipa: '/œ̃ ka.je/' },
    { fr: 'une table', en: 'a table', phon: 'ewn TAH-bluh', ipa: '/yn tabl/' },
    { fr: 'une chaise', en: 'a chair', phon: 'ewn SHEZ', ipa: '/yn ʃɛz/' },
    { fr: 'un sac', en: 'a bag', phon: 'uhn SAHK', ipa: '/œ̃ sak/' },
    { fr: 'une fenêtre', en: 'a window', phon: 'ewn fuh-NEH-truh', ipa: '/yn fə.nɛtʁ/' },
    { fr: 'une porte', en: 'a door', phon: 'ewn PORT', ipa: '/yn pɔʁt/' },
    { fr: 'rouge', en: 'red', phon: 'ROOZH', ipa: '/ʁuʒ/' },
    { fr: 'bleu(e)', en: 'blue', phon: 'BLUH', ipa: '/blø/' },
    { fr: 'vert(e)', en: 'green', phon: 'VEHR', ipa: '/vɛʁ/' },
    { fr: 'jaune', en: 'yellow', phon: 'ZHOHN', ipa: '/ʒon/' },
    { fr: 'noir(e)', en: 'black', phon: 'NWAHR', ipa: '/nwaʁ/' },
  ],
  exercises: [
    {
      type: 'mcq',
      prompt: 'Which article goes with "table" (feminine)?',
      options: ['un', 'une', 'des'],
      answer: 1,
    },
    {
      type: 'mcq',
      prompt: 'What is the plural of "un stylo"?',
      options: ['des stylo', 'des stylos', 'les stylo'],
      answer: 1,
    },
    {
      type: 'fill',
      prompt: 'Complete: "___ ordinateur" (the computer — before a vowel)',
      answer: "l'",
      hint: "Contraction of le/la before a vowel",
    },
    {
      type: 'mcq',
      prompt: 'How do you say "a red bag"?',
      options: ['un sac rouge', 'une sac rouge', 'un rouge sac'],
      answer: 0,
    },
  ],
};
