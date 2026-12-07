/* Warm Up: content for QUESTION MAKER (writing + grammar). The board shows an ANSWER with one part marked
   ("I got my new computer [last weekend]."). Everyone writes the question that the answer answers, on paper, before the time
   bar runs out. Space shows the model question; a picked student reads theirs.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-07).
   items[level]: { id, unit, ans, q, focus }
     ans = the answer; put [brackets] round the part the question asks about (it is highlighted). q = the model question;
     other right questions after " | " (the first one is shown on the board, all of them on the teacher screen and phone).
     focus = the grammar point (small tag). unit = the taught unit (tag).
   Grammar and words come only from units every group at the level has been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.qmaker = [
  /* ---------- 0. Beginner (A1): no material yet (the newest Beginner group started on Dec 4) ---------- */
  { items: [] },
  /* ---------- 1. Elementary (A2): Unit 11 Eating Out, Unit 12 The Latest Technology, Unit 13 Healthy Bodies ---------- */
  {
    items: [
      { id: "a2-qm-noodles", unit: "Unit 11 · Eating Out", ans: "I had [noodles] for lunch.", q: "What did you have for lunch?", focus: "past simple: What did...?" },
      { id: "a2-qm-six-pounds", unit: "Unit 11 · Eating Out", ans: "The paella was [six pounds].", q: "How much was the paella? | How much did the paella cost?", focus: "How much...?" },
      { id: "a2-qm-pizza-palace", unit: "Unit 11 · Eating Out", ans: "[Pizza Palace] is cheaper than Easy Burgers.", q: "Which restaurant is cheaper? | Which is cheaper?", focus: "comparatives: Which is...?" },
      { id: "a2-qm-last-weekend", unit: "Unit 12 · The Latest Technology", ans: "I got my new computer [last weekend].", q: "When did you get your new computer?", focus: "past simple: When did...?" },
      { id: "a2-qm-my-sister", unit: "Unit 12 · The Latest Technology", ans: "[My sister] has got the newest phone in our family.", q: "Who has got the newest phone in your family?", focus: "superlatives: Who has got...?" },
      { id: "a2-qm-headache", unit: "Unit 13 · Healthy Bodies", ans: "I've got [a headache].", q: "What's the matter? | What's wrong? | What's the matter with you?", focus: "illness: What's the matter?" },
      { id: "a2-qm-go-to-bed", unit: "Unit 13 · Healthy Bodies", ans: "You should [go to bed and rest].", q: "What should I do?", focus: "should: What should I do?" },
      { id: "a2-qm-three-times", unit: "Unit 13 · Healthy Bodies", ans: "I go running [three times a week].", q: "How often do you go running?", focus: "How often...?" }
    ]
  },
  /* ---------- 2. Pre-Intermediate (A2+): Unit 13 Mixed Feelings, Unit 14 On Screen, Unit 15 Digital Life ---------- */
  {
    items: [
      { id: "a2p-qm-finished-yet", unit: "Unit 13 · Mixed Feelings", ans: "[Yes,] I've already finished my homework.", q: "Have you finished your homework yet?", focus: "present perfect: ...yet?" },
      { id: "a2p-qm-tidied-yet", unit: "Unit 13 · Mixed Feelings", ans: "[No,] I haven't tidied my room yet.", q: "Have you tidied your room yet?", focus: "present perfect: ...yet?" },
      { id: "a2p-qm-stressed", unit: "Unit 13 · Mixed Feelings", ans: "I feel [stressed] because I've got an exam tomorrow.", q: "How do you feel? | How are you feeling?", focus: "feelings: How do you feel?" },
      { id: "a2p-qm-reality-show", unit: "Unit 14 · On Screen", ans: "My favourite TV show is [a reality show].", q: "What's your favourite TV show? | What kind of TV show is your favourite?", focus: "TV and film: What's your favourite...?" },
      { id: "a2p-qm-who-appeared", unit: "Unit 14 · On Screen", ans: "[Jennifer Lawrence] is the actress who appeared in that film.", q: "Who is the actress who appeared in that film? | Who appeared in that film?", focus: "relative clauses: who" },
      { id: "a2p-qm-owned-by", unit: "Unit 15 · Digital Life", ans: "Instagram is owned by [Meta].", q: "Who is Instagram owned by? | Who owns Instagram?", focus: "passive: Who is it owned by?" },
      { id: "a2p-qm-made-in", unit: "Unit 15 · Digital Life", ans: "Most smartphones are made [in Asia].", q: "Where are most smartphones made?", focus: "passive: Where are they made?" },
      { id: "a2p-qm-podcasts", unit: "Unit 15 · Digital Life", ans: "I use my phone [to listen to podcasts].", q: "What do you use your phone for?", focus: "computer phrases: What do you use it for?" }
    ]
  },
  /* ---------- 3. Intermediate (B1): Unit 13 #NoFilter, Unit 14 Let's Cook!, Unit 15 City or Country? ---------- */
  {
    items: [
      { id: "b1-qm-photo-taken", unit: "Unit 13 · #NoFilter", ans: "The photo was taken [at the Oscars].", q: "Where was the photo taken?", focus: "past passive: Where was it taken?" },
      { id: "b1-qm-photo-shared", unit: "Unit 13 · #NoFilter", ans: "The photo was shared [thousands of times].", q: "How many times was the photo shared? | How often was the photo shared?", focus: "past passive: How many times...?" },
      { id: "b1-qm-phones-off", unit: "Unit 13 · #NoFilter", ans: "Phones must be turned off [in the exam].", q: "Where must phones be turned off? | When must phones be turned off?", focus: "modal passive: must be done" },
      { id: "b1-qm-plov-made", unit: "Unit 14 · Let's Cook!", ans: "Plov is made [with rice, meat and carrots].", q: "What is plov made with? | What is plov made from? | What is plov made of?", focus: "present passive: What is it made with?" },
      { id: "b1-qm-grandmother", unit: "Unit 14 · Let's Cook!", ans: "[My grandmother], who lives in Samarkand, makes the best plov.", q: "Who makes the best plov?", focus: "non-defining relative clauses" },
      { id: "b1-qm-rather-live", unit: "Unit 15 · City or Country?", ans: "I'd rather live [in the country] because there's less pollution.", q: "Where would you rather live? | Would you rather live in the city or in the country?", focus: "would rather" },
      { id: "b1-qm-moved-out", unit: "Unit 15 · City or Country?", ans: "We moved out of the city [two years ago].", q: "When did you move out of the city?", focus: "phrasal verbs: move out" },
      { id: "b1-qm-catch-up", unit: "Unit 15 · City or Country?", ans: "I usually catch up with my friends [at the weekend].", q: "When do you usually catch up with your friends?", focus: "phrasal verbs: catch up with" }
    ]
  },
  /* ---------- 4. IELTS 1: no groups at this level yet ---------- */
  { items: [] },
  /* ---------- 5. IELTS 2: no groups at this level yet ---------- */
  { items: [] },
  /* ---------- 6. IELTS 3: no groups at this level yet ---------- */
  { items: [] }
];
/* Screen text & timing, per level. */
WU.content.qmakerScreen = {
  shared: {
    id: 'qmaker-screen',
    tag: 'QUESTION MAKER', unitShow: true, focusShow: true,
    ansLabel: 'THE ANSWER', task: 'What is the question? Write it!', writeSec: 60,
    qLabel: 'THE QUESTION', ask: '{name}, read your question!', check: 'Check: question word, helping verb, question mark?',
    hint: 'It starts with:',
    demo: 'TEACHER DEMO: together!', demoShow: false
  },
  levels: [
    { writeSec: 90, demoShow: true },
    { writeSec: 75, demoShow: true },
    { writeSec: 60 },
    { writeSec: 50 },
    { writeSec: 45 },
    { writeSec: 40 },
    { writeSec: 40 }
  ]
};
