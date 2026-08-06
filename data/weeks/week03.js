// Week 3 — Being and Having
export const week03 = {
  id: 3,
  phase: 1,
  title: 'Being and Having',
  frTitle: 'Être et avoir',
  blurb: 'The two most important verbs, regular -er verbs, negation, yes/no questions, nationalities, and professions.',
  grammar: [
    {
      title: 'Être (to be) — present tense',
      explanation: 'je suis, tu es, il/elle/on est, nous sommes, vous êtes, ils/elles sont.',
      examples: [
        { fr: 'Je suis canadien.', en: 'I am Canadian.', phon: 'zhuh swee kah-nah-DYEHN', ipa: '/ʒə sɥi ka.na.djɛ̃/' },
        { fr: 'Tu es fatigué ?', en: 'Are you tired?', phon: 'tew eh fah-tee-GAY', ipa: '/ty ɛ fa.ti.ge/' },
        { fr: 'Ils sont à la maison.', en: 'They are at home.', phon: 'eel sonh ah lah meh-ZONH', ipa: '/il sɔ̃ a la mɛ.zɔ̃/' },
      ],
    },
    {
      title: 'Avoir (to have) — present tense',
      explanation: "j'ai, tu as, il/elle/on a, nous avons, vous avez, ils/elles ont.",
      examples: [
        { fr: "J'ai vingt-cinq ans.", en: 'I am twenty-five years old.', phon: 'zhay vanh-sank AHN', ipa: '/ʒe vɛ̃t.sɛ̃k ɑ̃/' },
        { fr: 'Elle a un chat.', en: 'She has a cat.', phon: 'el ah uhn SHAH', ipa: '/ɛl a œ̃ ʃa/' },
        { fr: 'Nous avons faim.', en: 'We are hungry.', phon: 'noo zah-VONH FANH', ipa: '/nu.z‿a.vɔ̃ fɛ̃/' },
      ],
    },
    {
      title: 'Regular -er verbs & negation',
      explanation:
        'Most French verbs end in -er and follow a pattern: parler (to speak) → je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. To make a sentence negative, wrap the verb in "ne...pas".',
      examples: [
        { fr: 'Je parle un peu français.', en: 'I speak a little French.', phon: 'zhuh PARL uhn puh frahn-SEH', ipa: '/ʒə paʁl œ̃ pø fʁɑ̃.sɛ/' },
        { fr: 'Il ne travaille pas aujourd\'hui.', en: "He isn't working today.", phon: 'eel nuh trah-VAH-yuh pah oh-zhoor-DWEE', ipa: '/il nə tʁa.vaj pa o.ʒuʁ.dɥi/' },
      ],
    },
    {
      title: 'Yes/no questions',
      explanation:
        'The simplest way to ask a yes/no question is to raise your voice at the end of a normal sentence, or add "Est-ce que" at the start.',
      examples: [
        { fr: 'Tu es étudiant ?', en: 'Are you a student?', phon: 'tew eh eh-tew-DYAHNH', ipa: '/ty ɛ e.ty.djɑ̃/' },
        { fr: 'Est-ce que vous parlez anglais ?', en: 'Do you speak English?', phon: 'ess kuh voo par-lay ahn-GLEH', ipa: '/ɛs kə vu paʁ.le ɑ̃.glɛ/' },
      ],
    },
  ],
  vocab: [
    { fr: 'être', en: 'to be', phon: 'EH-truh', ipa: '/ɛtʁ/' },
    { fr: 'avoir', en: 'to have', phon: 'ah-VWAHR', ipa: '/a.vwaʁ/' },
    { fr: 'canadien(ne)', en: 'Canadian', phon: 'kah-nah-DYEHN', ipa: '/ka.na.djɛ̃/' },
    { fr: 'français(e)', en: 'French', phon: 'frahn-SEH / frahn-SEHZ', ipa: '/fʁɑ̃.sɛ, fʁɑ̃.sɛz/' },
    { fr: 'américain(e)', en: 'American', phon: 'ah-may-ree-KANH', ipa: '/a.me.ʁi.kɛ̃/' },
    { fr: 'professeur', en: 'teacher', phon: 'pro-feh-SUHR', ipa: '/pʁɔ.fɛ.sœʁ/' },
    { fr: 'médecin', en: 'doctor', phon: 'mayd-SANH', ipa: '/mɛd.sɛ̃/' },
    { fr: 'ingénieur', en: 'engineer', phon: 'anh-zhay-NYUHR', ipa: '/ɛ̃.ʒe.njœʁ/' },
    { fr: 'étudiant(e)', en: 'student', phon: 'eh-tew-DYAHNH', ipa: '/e.ty.djɑ̃/' },
    { fr: 'non', en: 'no', phon: 'NONH', ipa: '/nɔ̃/' },
    { fr: 'oui', en: 'yes', phon: 'WEE', ipa: '/wi/' },
    { fr: 'ne...pas', en: 'not (negation)', phon: 'nuh...PAH', ipa: '/nə...pa/' },
  ],
  exercises: [
    {
      type: 'mcq',
      prompt: 'Complete: "Nous ___ étudiants." (we are students)',
      options: ['sommes', 'sont', 'êtes'],
      answer: 0,
    },
    {
      type: 'mcq',
      prompt: 'Complete: "Elle ___ un frère." (she has a brother)',
      options: ['est', 'a', 'ai'],
      answer: 1,
    },
    {
      type: 'fill',
      prompt: 'Negate this sentence: "Je suis fatigué" → "Je ___ suis ___ fatigué."',
      answer: 'ne / pas',
      hint: 'ne...pas surrounds the verb',
    },
    {
      type: 'mcq',
      prompt: 'What is a polite way to ask "Do you speak French?"',
      options: ['Vous parlez français ?', 'Est-ce que vous parlez français ?', 'Both are correct'],
      answer: 2,
    },
  ],
};
