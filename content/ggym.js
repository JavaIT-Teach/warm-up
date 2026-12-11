/* Warm Up: screen texts for GRAMMAR GYM (grammar game G12, all levels).
   Grammar Gym has no lists of its own: every sentence comes from the other grammar games' lists (Article Showdown,
   Pin It!, Now or Always?, Near & Far, Sticky Words, Verb Volcano, Phrasal Roulette), read through WU.list.
   So teacher edits there show here too, and the content rotation log (WU.shown) is the same: an item a group saw
   in Pin It! counts as seen in Grammar Gym, and the other way round. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.ggymScreen = {
  shared: {
    id: 'ggym-screen',
    tag: 'GRAMMAR GYM', pickTitle: 'What do we train today?', pickNote: 'Tap or press a number to switch a topic on or off. Space = start.',
    notHere: 'not at this level', mixed: 'MIXED', rule: 'Think. Then 3, 2, 1... show your fingers!', ruleShow: true, count: 3, show: 'SHOW!',
    tArt: 'a / an / the', tTime: 'at / on / in: time', tPlace: 'at / on / in: place', tTime2: 'for / since / by / until',
    tNow: '-ing or not? (now / always)', tNear: 'this / that / these / those', tSticky: 'Sticky prepositions',
    tPast: 'Irregular verbs: past simple', tPP: 'Irregular verbs: past participle', tSplit: 'Phrasal verbs: where does "it" go?',
    tQt: 'Question → answer: same tense', qtAsk: 'Find the tense in the question. Which answer fits?',
    none: 'nothing', oNow: 'now (-ing)', oAlw: 'always (no -ing)',
    pastAsk: 'past simple', ppAsk: 'past participle', splitAsk: 'Where does "it" go?',
    splitYes: 'This one splits: it goes in the middle.', splitNo: 'This one never splits: it goes at the end.',
    nearOne: 'near + one = this', farOne: 'far + one = that', nearMany: 'near + many = these', farMany: 'far + many = those',
    oneFrame: '___ is my {w}.', manyFrame: '___ are my {w}.', me: 'ME',
    whyLabel: 'WHY?', whyShow: true, say: '{name}, say it!'
  },
  levels: [ {}, {}, {}, {}, {}, {}, {} ]
};
