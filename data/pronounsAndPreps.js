// pronounsAndPreps.js — pronoun and preposition reference + drill data.
// From "Practice Makes Perfect: French Pronouns and Prepositions" chapters.

export const PRONOUNS_REFERENCE = {
  direct_object: {
    title: 'Direct Object Pronouns',
    explanation: 'Answer "whom" or "what".',
    examples: [
      { fr: 'Je le vois.', en: 'I see him.', pronoun: 'le' },
      { fr: 'Elle la connaît.', en: 'She knows her.', pronoun: 'la' },
      { fr: 'Nous les aimons.', en: 'We love them.', pronoun: 'les' },
    ],
    table: [
      { pronoun: 'me', english: 'me', position: 'before verb' },
      { pronoun: 'te', english: 'you (familiar)', position: 'before verb' },
      { pronoun: 'le/la', english: 'him/her/it', position: 'before verb' },
      { pronoun: 'nous', english: 'us', position: 'before verb' },
      { pronoun: 'vous', english: 'you (formal/plural)', position: 'before verb' },
      { pronoun: 'les', english: 'them', position: 'before verb' },
    ],
  },

  indirect_object: {
    title: 'Indirect Object Pronouns',
    explanation: 'Answer "to whom".',
    examples: [
      { fr: 'Je lui donne un livre.', en: 'I give him a book.', pronoun: 'lui' },
      { fr: 'Elle leur parle.', en: 'She speaks to them.', pronoun: 'leur' },
    ],
    table: [
      { pronoun: 'me', english: 'to me', position: 'before verb' },
      { pronoun: 'te', english: 'to you (familiar)', position: 'before verb' },
      { pronoun: 'lui', english: 'to him/her', position: 'before verb' },
      { pronoun: 'nous', english: 'to us', position: 'before verb' },
      { pronoun: 'vous', english: 'to you (formal/plural)', position: 'before verb' },
      { pronoun: 'leur', english: 'to them', position: 'before verb' },
    ],
  },

  reflexive: {
    title: 'Reflexive Pronouns',
    explanation: 'Used with reflexive verbs (se laver, se lever, etc.).',
    examples: [
      { fr: 'Je me lève à sept heures.', en: 'I get up at seven.', pronoun: 'me' },
      { fr: 'Elle se lave les mains.', en: 'She washes her hands.', pronoun: 'se' },
    ],
    table: [
      { pronoun: 'me', english: 'myself', position: 'before verb' },
      { pronoun: 'te', english: 'yourself (familiar)', position: 'before verb' },
      { pronoun: 'se', english: 'himself/herself', position: 'before verb' },
      { pronoun: 'nous', english: 'ourselves', position: 'before verb' },
      { pronoun: 'vous', english: 'yourselves (formal/plural)', position: 'before verb' },
      { pronoun: 'se', english: 'themselves', position: 'before verb' },
    ],
  },

  tonics: {
    title: 'Tonic (Stressed) Pronouns',
    explanation: 'Used after prepositions or for emphasis.',
    examples: [
      { fr: 'C\'est pour moi.', en: 'It is for me.', pronoun: 'moi' },
      { fr: 'À qui? À lui!', en: 'To whom? To him!', pronoun: 'lui' },
    ],
    table: [
      { pronoun: 'moi', english: 'me', position: 'after preposition' },
      { pronoun: 'toi', english: 'you (familiar)', position: 'after preposition' },
      { pronoun: 'lui', english: 'him', position: 'after preposition' },
      { pronoun: 'elle', english: 'her', position: 'after preposition' },
      { pronoun: 'nous', english: 'us', position: 'after preposition' },
      { pronoun: 'vous', english: 'you (formal/plural)', position: 'after preposition' },
      { pronoun: 'eux', english: 'them (m.)', position: 'after preposition' },
      { pronoun: 'elles', english: 'them (f.)', position: 'after preposition' },
    ],
  },
};

export const PREPOSITIONS_REFERENCE = {
  place: {
    title: 'Prepositions of Place',
    prepositions: [
      { prep: 'à', english: 'at, to', example: 'Je vais à Paris.', en: 'I go to Paris.' },
      { prep: 'dans', english: 'in, inside', example: 'Je suis dans la maison.', en: 'I am inside the house.' },
      { prep: 'sur', english: 'on', example: 'Le stylo est sur la table.', en: 'The pen is on the table.' },
      { prep: 'sous', english: 'under', example: 'Le chat est sous le lit.', en: 'The cat is under the bed.' },
      { prep: 'devant', english: 'in front of', example: 'Je suis devant l\'école.', en: 'I am in front of the school.' },
      { prep: 'derrière', english: 'behind', example: 'Il est derrière la porte.', en: 'He is behind the door.' },
      { prep: 'à côté de', english: 'next to', example: 'La pharmacie est à côté du restaurant.', en: 'The pharmacy is next to the restaurant.' },
      { prep: 'près de', english: 'near', example: 'Nous vivons près de la mer.', en: 'We live near the sea.' },
      { prep: 'loin de', english: 'far from', example: 'L\'école est loin de la maison.', en: 'The school is far from the house.' },
      { prep: 'entre', english: 'between', example: 'La gare est entre deux routes.', en: 'The station is between two roads.' },
    ],
  },

  time: {
    title: 'Prepositions of Time',
    prepositions: [
      { prep: 'à', english: 'at (time)', example: 'Le cours commence à trois heures.', en: 'The class starts at three o\'clock.' },
      { prep: 'en', english: 'in (month, season, year)', example: 'En mai, il fait beau.', en: 'In May, the weather is nice.' },
      { prep: 'pendant', english: 'during, for', example: 'J\'ai étudié pendant deux heures.', en: 'I studied for two hours.' },
      { prep: 'depuis', english: 'since, for (continuing)', example: 'Je travaille ici depuis un an.', en: 'I have been working here for a year.' },
      { prep: 'avant', english: 'before', example: 'Avant le dîner, je fais une promenade.', en: 'Before dinner, I take a walk.' },
      { prep: 'après', english: 'after', example: 'Après le déjeuner, je me repose.', en: 'After lunch, I rest.' },
      { prep: 'jusqu\'à', english: 'until', example: 'Je travaille jusqu\'à cinq heures.', en: 'I work until five o\'clock.' },
      { prep: 'par', english: 'by, per', example: 'Je me réveille par le bruit.', en: 'I wake up by the noise.' },
    ],
  },

  manner: {
    title: 'Prepositions of Manner',
    prepositions: [
      { prep: 'avec', english: 'with', example: 'Je voyage avec mon ami.', en: 'I travel with my friend.' },
      { prep: 'sans', english: 'without', example: 'Je ne peux pas vivre sans toi.', en: 'I cannot live without you.' },
      { prep: 'comme', english: 'like, as', example: 'Il travaille comme un professionnel.', en: 'He works like a professional.' },
      { prep: 'par', english: 'by, through', example: 'Je suis allé par le train.', en: 'I went by train.' },
      { prep: 'à', english: 'with, in', example: 'Elle écrit à la main.', en: 'She writes by hand.' },
    ],
  },

  agent: {
    title: 'Prepositions Indicating Agent (Passive)',
    prepositions: [
      { prep: 'par', english: 'by', example: 'Le livre a été écrit par l\'auteur.', en: 'The book was written by the author.' },
      { prep: 'de', english: 'by, from', example: 'Elle est respectée de tous.', en: 'She is respected by all.' },
    ],
  },
};

export const PRONOUN_DRILLS = [
  {
    id: 'do-pronouns',
    type: 'fill',
    title: 'Direct Object Pronouns',
    sentences: [
      { fr: 'Je ___ vois.', answer: 'le', english: 'I see him.', options: ['le', 'lui', 'moi'] },
      { fr: 'Elle ___ aime.', answer: 'les', english: 'She loves them.', options: ['les', 'leurs', 'eux'] },
      { fr: 'Nous ___ connaissons.', answer: 'la', english: 'We know her.', options: ['la', 'lui', 'elle'] },
    ],
  },

  {
    id: 'io-pronouns',
    type: 'fill',
    title: 'Indirect Object Pronouns',
    sentences: [
      { fr: 'Je ___ donne un livre.', answer: 'lui', english: 'I give him a book.', options: ['lui', 'le', 'à lui'] },
      { fr: 'Elle ___ parle.', answer: 'leur', english: 'She speaks to them.', options: ['leur', 'les', 'eux'] },
      { fr: 'Vous ___ écrivez une lettre.', answer: 'me', english: 'You write me a letter.', options: ['me', 'moi', 'à moi'] },
    ],
  },
];

export const PREPOSITION_DRILLS = [
  {
    id: 'place-preps',
    type: 'fill',
    title: 'Prepositions of Place',
    sentences: [
      { fr: 'Le stylo est ___ la table.', answer: 'sur', english: 'The pen is on the table.', options: ['sur', 'dans', 'sous'] },
      { fr: 'Le chat est ___ le lit.', answer: 'sous', english: 'The cat is under the bed.', options: ['sur', 'sous', 'derrière'] },
      { fr: 'Je suis ___ l\'école.', answer: 'devant', english: 'I am in front of the school.', options: ['devant', 'dans', 'près de'] },
    ],
  },

  {
    id: 'time-preps',
    type: 'fill',
    title: 'Prepositions of Time',
    sentences: [
      { fr: 'Le cours commence ___ trois heures.', answer: 'à', english: 'The class starts at three.', options: ['à', 'en', 'pendant'] },
      { fr: '___ l\'été, il fait chaud.', answer: 'En', english: 'In summer, it is hot.', options: ['En', 'À', 'Pendant'] },
      { fr: 'J\'ai étudié ___ deux heures.', answer: 'pendant', english: 'I studied for two hours.', options: ['pendant', 'depuis', 'avant'] },
    ],
  },
];
