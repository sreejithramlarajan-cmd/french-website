// examSimulator.js — TEF-style and TCF-style mock exam content, scoped to the
// A1–A2 band as specified in the syllabus brief. Timers are scaled down from
// the real exam's full length to match a realistic A1–A2-only subset.

export const examFormats = {
  TEF: {
    key: 'TEF',
    name: 'TEF',
    fullName: "Test d'évaluation de français",
    description:
      'Self-paced sections — you can revisit and change answers within a section before time runs out.',
    listening: {
      durationMinutes: 10,
      instructions: 'Listen to each short dialogue, message, interview, or sound clip, then choose the best answer. You may replay audio and revisit questions.',
      items: [
        { type: 'Dialogue', audioFr: "— Vous désirez ? — Un thé et un croissant, s'il vous plaît.", question: 'What is being ordered?', options: ['Tea and a croissant', 'Coffee and bread', 'Water and cheese'], answer: 0 },
        { type: 'Message', audioFr: "Bonjour, c'est le dentiste. Votre rendez-vous est confirmé pour vendredi dix heures.", question: 'What is confirmed?', options: ['A dentist appointment, Friday 10am', 'A cancelled meeting', 'A delivery time'], answer: 0 },
        { type: 'Interview', audioFr: "— Depuis quand habitez-vous à Lyon ? — Depuis cinq ans.", question: 'How long has the person lived in Lyon?', options: ['5 days', '5 months', '5 years'], answer: 2 },
        { type: 'Son', audioFr: "Attention à la fermeture des portes.", question: 'Where would you hear this?', options: ['On public transport', 'In a classroom', 'At a restaurant'], answer: 0 },
        { type: 'Dialogue', audioFr: "— Il fait combien aujourd'hui ? — Vingt-cinq degrés, il fait très chaud.", question: "What is today's temperature?", options: ['15°C', '25°C', '5°C'], answer: 1 },
        { type: 'Message', audioFr: "Salut, je serai en retard, commence sans moi.", question: 'What should the listener do?', options: ['Wait', 'Start without the speaker', 'Cancel the plan'], answer: 1 },
        { type: 'Interview', audioFr: "— Qu'est-ce que vous faites comme métier ? — Je suis infirmière à l'hôpital.", question: "What is the person's job?", options: ['Teacher', 'Nurse', 'Engineer'], answer: 1 },
        { type: 'Dialogue', audioFr: "— La bibliothèque ferme à quelle heure ? — À dix-neuf heures.", question: 'When does the library close?', options: ['9 a.m.', '7 p.m.', '9 p.m.'], answer: 1 },
        { type: 'Son', audioFr: "Le vol pour Montréal est retardé de trente minutes.", question: 'What happened?', options: ['A flight is delayed', 'A flight is cancelled', 'A gate has changed'], answer: 0 },
        { type: 'Message', audioFr: "N'oublie pas d'acheter du lait et des œufs en rentrant.", question: 'What should the listener buy?', options: ['Milk and eggs', 'Bread and cheese', 'Fruit and vegetables'], answer: 0 },
      ],
    },
    reading: {
      durationMinutes: 15,
      instructions: 'Read texts of increasing length — short notices, a medium message, then a longer article — and answer the questions.',
      blocks: [
        { label: 'Short text', passageFr: 'Piscine fermée pour travaux du 3 au 10 août.', question: 'Why is the pool closed?', options: ['Renovations', 'Holidays', 'Cleaning'], answer: 0 },
        { label: 'Short text', passageFr: 'Soldes : -30% sur tous les vêtements ce week-end.', question: 'What is on sale?', options: ['Clothes', 'Electronics', 'Food'], answer: 0 },
        { label: 'Medium text', passageFr: "Bonjour Léa, je ne pourrai pas venir au cours de yoga ce soir, j'ai un empêchement. On se voit la semaine prochaine ? Bises, Anaïs", question: 'What is Anaïs telling Léa?', options: ["She can't come to yoga tonight", 'She wants to cancel forever', "She's moving away"], answer: 0 },
        { label: 'Medium text', passageFr: "Cher client, votre commande a été expédiée et arrivera sous 3 à 5 jours ouvrés. Merci de votre confiance.", question: 'What does this message confirm?', options: ['An order has shipped', 'A refund was issued', 'An order was cancelled'], answer: 0 },
        { label: 'Long text', passageFr: "La ville de Tours organise un marché gratuit tous les dimanches matin sur la place centrale. Les habitants peuvent y vendre ou échanger des objets qu'ils n'utilisent plus. L'événement, très populaire, attire aussi des visiteurs des villages voisins. Les organisateurs demandent seulement d'arriver avant neuf heures pour installer son stand.", question: 'What must participants do before 9am?', options: ['Set up their stand', 'Pay an entrance fee', 'Register online'], answer: 0 },
      ],
    },
    writing: {
      tasks: [
        { name: 'Task 1 — Summarize / continue (~80 words)', targetWords: 80, minutes: 15, promptFr: "Un(e) ami(e) vous a envoyé un message pour annuler votre sortie de samedi. Répondez-lui en proposant une nouvelle date.", promptEn: 'A friend messaged you to cancel your Saturday outing. Reply, proposing a new date.' },
        { name: 'Task 2 — Formal argumentative letter (~200 words)', targetWords: 200, minutes: 25, promptFr: "Écrivez une lettre à votre employeur pour demander la possibilité de télétravailler un jour par semaine. Justifiez votre demande.", promptEn: 'Write a letter to your employer requesting to work from home one day a week. Justify your request.' },
      ],
    },
    speaking: {
      tasks: [
        { name: 'Task 1 — Information-gathering role-play', prepSeconds: 60, promptFr: "Vous appelez une agence de voyage pour obtenir des informations sur un séjour à la montagne (prix, dates, activités).", promptEn: 'You call a travel agency for information about a mountain trip (price, dates, activities).', checklist: ['Greeted politely', 'Asked about price', 'Asked about dates or activities'] },
        { name: 'Task 2 — Persuasive/argumentative task', prepSeconds: 60, promptFr: "Convainquez un(e) ami(e) de venir avec vous à un cours de cuisine ce samedi.", promptEn: 'Convince a friend to join you at a cooking class this Saturday.', checklist: ['Stated a clear proposal', 'Gave at least one reason', 'Used a persuasive phrase (e.g. "je suis sûr(e) que...")'] },
      ],
    },
  },

  TCF: {
    key: 'TCF',
    name: 'TCF',
    fullName: 'Test de connaissance du français',
    description:
      'Single-track, progressive difficulty — in the real exam you cannot skip back. This simulator covers the A1–A2 band (roughly items 1–13 of each section).',
    listening: {
      durationMinutes: 8,
      instructions: 'Each item plays once, difficulty increases gradually. Answer and move on — no going back, just like the real TCF.',
      items: [
        { type: 'Q1-13 band', audioFr: 'Il est deux heures.', question: 'What time is it?', options: ['2:00', '12:00', '10:00'], answer: 0 },
        { type: 'Q1-13 band', audioFr: "J'aime le café le matin.", question: 'What does the speaker like in the morning?', options: ['Tea', 'Coffee', 'Juice'], answer: 1 },
        { type: 'Q1-13 band', audioFr: 'Ma voiture est grise.', question: 'What color is the car?', options: ['Grey', 'Black', 'White'], answer: 0 },
        { type: 'Q1-13 band', audioFr: "Nous avons deux chats et un chien.", question: 'How many pets in total?', options: ['Two', 'Three', 'One'], answer: 1 },
        { type: 'Q1-13 band', audioFr: "Elle travaille du lundi au vendredi.", question: 'When does she work?', options: ['Monday to Friday', 'Weekends only', 'Every day'], answer: 0 },
        { type: 'Q1-13 band', audioFr: "Le magasin ouvre à neuf heures et ferme à dix-neuf heures.", question: 'What are the store hours?', options: ['9am–7pm', '7am–9pm', '9am–9pm'], answer: 0 },
        { type: 'Q1-13 band', audioFr: "Nous sommes allés au restaurant hier soir, c'était délicieux.", question: 'What happened last night?', options: ['They cooked at home', 'They went to a restaurant', 'They stayed in'], answer: 1 },
        { type: 'Q1-13 band', audioFr: "Si tu es libre demain, on pourrait se promener au parc.", question: 'What is proposed for tomorrow?', options: ['A walk in the park', 'A movie night', 'A trip to the beach'], answer: 0 },
      ],
    },
    reading: {
      durationMinutes: 10,
      instructions: 'Progressive-difficulty reading. Difficulty ramps up as you go — this simulator covers the early A1–A2 band.',
      blocks: [
        { label: 'Q1-13 band', passageFr: 'Sortie de secours.', question: 'What does this sign mean?', options: ['Emergency exit', 'No entry', 'Elevator'], answer: 0 },
        { label: 'Q1-13 band', passageFr: 'École fermée samedi et dimanche.', question: 'When is the school closed?', options: ['Weekends', 'Weekdays', 'Every day'], answer: 0 },
        { label: 'Q1-13 band', passageFr: "Bonjour, l'appartement est disponible à partir du premier juin.", question: 'When is the apartment available?', options: ['June 1st', 'July 1st', 'Immediately'], answer: 0 },
        { label: 'Q1-13 band', passageFr: "Merci de couper votre téléphone pendant la réunion.", question: 'What is requested?', options: ['Turn off your phone', 'Turn up the volume', 'Answer all calls'], answer: 0 },
        { label: 'Q1-13 band', passageFr: "Nous cherchons un(e) assistant(e) parlant français et anglais, disponible à temps partiel.", question: 'What kind of position is this?', options: ['A part-time bilingual assistant role', 'A full-time manager role', 'An unpaid internship'], answer: 0 },
      ],
    },
    writing: {
      tasks: [
        { name: 'Task 1 — Short message (~60 words)', targetWords: 60, minutes: 10, promptFr: "Écrivez un message à un(e) voisin(e) pour lui demander de récupérer votre colis.", promptEn: 'Write a message to a neighbor asking them to pick up your package.' },
        { name: 'Task 2 — Formal letter (~120 words)', targetWords: 120, minutes: 15, promptFr: "Écrivez une lettre à votre banque pour signaler une erreur sur votre relevé de compte.", promptEn: 'Write a letter to your bank reporting an error on your bank statement.' },
        { name: 'Task 3 — Opinion essay (~180 words)', targetWords: 180, minutes: 20, promptFr: "Pensez-vous que le télétravail est une bonne chose ? Donnez votre opinion avec des exemples.", promptEn: 'Do you think working from home is a good thing? Give your opinion with examples.' },
      ],
    },
    speaking: {
      tasks: [
        { name: 'Task 1 — Warm-up interview', prepSeconds: 0, promptFr: "Parlez-moi de vous : votre nom, votre travail, votre ville.", promptEn: 'Tell me about yourself: your name, your job, your city.', checklist: ['Gave name', 'Gave job or study status', 'Gave city'] },
        { name: 'Task 2 — Scenario / picture description', prepSeconds: 0, promptFr: "Décrivez une journée typique de votre semaine.", promptEn: 'Describe a typical day in your week.', checklist: ['Mentioned morning routine', 'Mentioned at least one daily activity', 'Used at least one time expression'] },
        { name: 'Task 3 — More complex task', prepSeconds: 0, promptFr: "Racontez un voyage que vous avez fait récemment ou que vous voudriez faire.", promptEn: 'Talk about a trip you took recently or would like to take.', checklist: ['Named a place', 'Used past or future tense correctly', 'Gave a reason or opinion'] },
      ],
    },
  },
};
