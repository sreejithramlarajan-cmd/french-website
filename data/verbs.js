// verbs.js — comprehensive verb conjugation data for all A1-A2 tenses.
// Organized by infinitive, with all six persons (je, tu, il/elle/on, nous, vous, ils/elles).

export const VERBS = {
  // Regular -er verbs
  parler: {
    infinitive: 'parler',
    en: 'to speak',
    phon: 'par-LAY',
    type: '-er regular',
    tenses: {
      present: {
        je: 'parle',
        tu: 'parles',
        il: 'parle',
        nous: 'parlons',
        vous: 'parlez',
        ils: 'parlent',
      },
      passé_composé: {
        je: 'ai parlé',
        tu: 'as parlé',
        il: 'a parlé',
        nous: 'avons parlé',
        vous: 'avez parlé',
        ils: 'ont parlé',
      },
      imparfait: {
        je: 'parlais',
        tu: 'parlais',
        il: 'parlait',
        nous: 'parlions',
        vous: 'parliez',
        ils: 'parlaient',
      },
      futur_proche: {
        je: 'vais parler',
        tu: 'vas parler',
        il: 'va parler',
        nous: 'allons parler',
        vous: 'allez parler',
        ils: 'vont parler',
      },
      futur_simple: {
        je: 'parlerai',
        tu: 'parleras',
        il: 'parlera',
        nous: 'parlerons',
        vous: 'parlerez',
        ils: 'parleront',
      },
      conditionnel: {
        je: 'parlerais',
        tu: 'parlerais',
        il: 'parlerait',
        nous: 'parlerions',
        vous: 'parleriez',
        ils: 'parleraient',
      },
    },
  },

  travailler: {
    infinitive: 'travailler',
    en: 'to work',
    phon: 'trah-vah-YAY',
    type: '-er regular',
    tenses: {
      present: {
        je: 'travaille',
        tu: 'travailles',
        il: 'travaille',
        nous: 'travaillons',
        vous: 'travaillez',
        ils: 'travaillent',
      },
      passé_composé: {
        je: 'ai travaillé',
        tu: 'as travaillé',
        il: 'a travaillé',
        nous: 'avons travaillé',
        vous: 'avez travaillé',
        ils: 'ont travaillé',
      },
      imparfait: {
        je: 'travaillais',
        tu: 'travaillais',
        il: 'travaillait',
        nous: 'travaillions',
        vous: 'travailliez',
        ils: 'travaillaient',
      },
      futur_simple: {
        je: 'travaillerai',
        tu: 'travailleras',
        il: 'travaillera',
        nous: 'travaillerons',
        vous: 'travaillerez',
        ils: 'travailleront',
      },
    },
  },

  // Regular -ir verbs
  finir: {
    infinitive: 'finir',
    en: 'to finish',
    phon: 'fee-NEER',
    type: '-ir regular',
    tenses: {
      present: {
        je: 'finis',
        tu: 'finis',
        il: 'finit',
        nous: 'finissons',
        vous: 'finissez',
        ils: 'finissent',
      },
      passé_composé: {
        je: 'ai fini',
        tu: 'as fini',
        il: 'a fini',
        nous: 'avons fini',
        vous: 'avez fini',
        ils: 'ont fini',
      },
      imparfait: {
        je: 'finissais',
        tu: 'finissais',
        il: 'finissait',
        nous: 'finissions',
        vous: 'finissiez',
        ils: 'finissaient',
      },
      futur_simple: {
        je: 'finirai',
        tu: 'finiras',
        il: 'finira',
        nous: 'finirons',
        vous: 'finirez',
        ils: 'finiront',
      },
    },
  },

  choisir: {
    infinitive: 'choisir',
    en: 'to choose',
    phon: 'shwah-ZEER',
    type: '-ir regular',
    tenses: {
      present: {
        je: 'choisis',
        tu: 'choisis',
        il: 'choisit',
        nous: 'choisissons',
        vous: 'choisissez',
        ils: 'choisissent',
      },
      passé_composé: {
        je: 'ai choisi',
        tu: 'as choisi',
        il: 'a choisi',
        nous: 'avons choisi',
        vous: 'avez choisi',
        ils: 'ont choisi',
      },
    },
  },

  // Regular -re verbs
  attendre: {
    infinitive: 'attendre',
    en: 'to wait',
    phon: 'ah-TAHN-druh',
    type: '-re regular',
    tenses: {
      present: {
        je: 'attends',
        tu: 'attends',
        il: 'attend',
        nous: 'attendons',
        vous: 'attendez',
        ils: 'attendent',
      },
      passé_composé: {
        je: 'ai attendu',
        tu: 'as attendu',
        il: 'a attendu',
        nous: 'avons attendu',
        vous: 'avez attendu',
        ils: 'ont attendu',
      },
      imparfait: {
        je: 'attendais',
        tu: 'attendais',
        il: 'attendait',
        nous: 'attendions',
        vous: 'attendiez',
        ils: 'attendaient',
      },
    },
  },

  // Irregular verbs
  être: {
    infinitive: 'être',
    en: 'to be',
    phon: 'EH-truh',
    type: 'irregular',
    tenses: {
      present: {
        je: 'suis',
        tu: 'es',
        il: 'est',
        nous: 'sommes',
        vous: 'êtes',
        ils: 'sont',
      },
      passé_composé: {
        je: 'ai été',
        tu: 'as été',
        il: 'a été',
        nous: 'avons été',
        vous: 'avez été',
        ils: 'ont été',
      },
      imparfait: {
        je: 'étais',
        tu: 'étais',
        il: 'était',
        nous: 'étions',
        vous: 'étiez',
        ils: 'étaient',
      },
      futur_simple: {
        je: 'serai',
        tu: 'seras',
        il: 'sera',
        nous: 'serons',
        vous: 'serez',
        ils: 'seront',
      },
    },
  },

  avoir: {
    infinitive: 'avoir',
    en: 'to have',
    phon: 'ah-VWAHR',
    type: 'irregular',
    tenses: {
      present: {
        je: 'ai',
        tu: 'as',
        il: 'a',
        nous: 'avons',
        vous: 'avez',
        ils: 'ont',
      },
      passé_composé: {
        je: 'ai eu',
        tu: 'as eu',
        il: 'a eu',
        nous: 'avons eu',
        vous: 'avez eu',
        ils: 'ont eu',
      },
      imparfait: {
        je: 'avais',
        tu: 'avais',
        il: 'avait',
        nous: 'avions',
        vous: 'aviez',
        ils: 'avaient',
      },
      futur_simple: {
        je: 'aurai',
        tu: 'auras',
        il: 'aura',
        nous: 'aurons',
        vous: 'aurez',
        ils: 'auront',
      },
    },
  },

  aller: {
    infinitive: 'aller',
    en: 'to go',
    phon: 'ah-LAY',
    type: 'irregular',
    tenses: {
      present: {
        je: 'vais',
        tu: 'vas',
        il: 'va',
        nous: 'allons',
        vous: 'allez',
        ils: 'vont',
      },
      passé_composé: {
        je: 'suis allé(e)',
        tu: 'es allé(e)',
        il: 'est allé',
        nous: 'sommes allé(e)s',
        vous: 'êtes allé(e)(s)',
        ils: 'sont allés',
      },
      imparfait: {
        je: 'allais',
        tu: 'allais',
        il: 'allait',
        nous: 'allions',
        vous: 'alliez',
        ils: 'allaient',
      },
    },
  },

  faire: {
    infinitive: 'faire',
    en: 'to do, to make',
    phon: 'FAIR',
    type: 'irregular',
    tenses: {
      present: {
        je: 'fais',
        tu: 'fais',
        il: 'fait',
        nous: 'faisons',
        vous: 'faites',
        ils: 'font',
      },
      passé_composé: {
        je: 'ai fait',
        tu: 'as fait',
        il: 'a fait',
        nous: 'avons fait',
        vous: 'avez fait',
        ils: 'ont fait',
      },
      imparfait: {
        je: 'faisais',
        tu: 'faisais',
        il: 'faisait',
        nous: 'faisions',
        vous: 'faisiez',
        ils: 'faisaient',
      },
      futur_simple: {
        je: 'ferai',
        tu: 'feras',
        il: 'fera',
        nous: 'ferons',
        vous: 'ferez',
        ils: 'feront',
      },
    },
  },

  pouvoir: {
    infinitive: 'pouvoir',
    en: 'can, to be able',
    phon: 'poo-VWAHR',
    type: 'irregular',
    tenses: {
      present: {
        je: 'peux',
        tu: 'peux',
        il: 'peut',
        nous: 'pouvons',
        vous: 'pouvez',
        ils: 'peuvent',
      },
      passé_composé: {
        je: 'ai pu',
        tu: 'as pu',
        il: 'a pu',
        nous: 'avons pu',
        vous: 'avez pu',
        ils: 'ont pu',
      },
    },
  },

  vouloir: {
    infinitive: 'vouloir',
    en: 'to want',
    phon: 'voo-LWAHR',
    type: 'irregular',
    tenses: {
      present: {
        je: 'veux',
        tu: 'veux',
        il: 'veut',
        nous: 'voulons',
        vous: 'voulez',
        ils: 'veulent',
      },
      passé_composé: {
        je: 'ai voulu',
        tu: 'as voulu',
        il: 'a voulu',
        nous: 'avons voulu',
        vous: 'avez voulu',
        ils: 'ont voulu',
      },
    },
  },

  devoir: {
    infinitive: 'devoir',
    en: 'must, to have to',
    phon: 'duh-VWAHR',
    type: 'irregular',
    tenses: {
      present: {
        je: 'dois',
        tu: 'dois',
        il: 'doit',
        nous: 'devons',
        vous: 'devez',
        ils: 'doivent',
      },
      passé_composé: {
        je: 'ai dû',
        tu: 'as dû',
        il: 'a dû',
        nous: 'avons dû',
        vous: 'avez dû',
        ils: 'ont dû',
      },
    },
  },
};

export const TENSE_NAMES = {
  present: 'Present',
  passé_composé: 'Passé Composé (past)',
  imparfait: 'Imparfait (habitual past)',
  futur_proche: 'Futur Proche (near future)',
  futur_simple: 'Futur Simple (simple future)',
  conditionnel: 'Conditionnel (conditional)',
};

export const PRONOUNS = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
export const PRONOUNS_DISPLAY = { je: 'je', tu: 'tu', il: 'il/elle/on', nous: 'nous', vous: 'vous', ils: 'ils/elles' };
