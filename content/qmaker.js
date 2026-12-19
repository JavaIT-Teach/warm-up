/* Warm Up: content for QUESTION MAKER (writing + grammar). The board shows an ANSWER with one part marked
   ("I got my new computer [last weekend]."). Everyone writes the question that the answer answers, on paper, before the time
   bar runs out. Space shows the model question; a picked student reads theirs.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-07; topped up 2026-12-19).
   items[level]: { id, unit, ans, q, focus }
     ans = the answer; put [brackets] round the part the question asks about (it is highlighted). q = the model question;
     other right questions after " | " (the first one is shown on the board, all of them on the teacher screen and phone).
     focus = the grammar point (small tag). unit = the taught unit (tag).
   Grammar and words come only from units every group at the level has been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.qmaker = [
  /* ---------- 0. Beginner (A1): no material yet (the newest Beginner group started on Dec 4) ---------- */
  { items: [] },
  /* ---------- 1. Elementary (A2): Unit 11 Eating Out, Unit 12 The Latest Technology, Unit 13 Healthy Bodies, Unit 15 Mysteries in Nature, Unit 16 Amazing Animals (Part 1); Unit 16 Amazing Animals Part 2, Unit 17 What Are You Watching? (added 2026-12-19) ---------- */
  {
    items: [
      { id: "a2-qm-noodles", unit: "Unit 11 · Eating Out", ans: "I had [noodles] for lunch.", q: "What did you have for lunch?", focus: "past simple questions" },
      { id: "a2-qm-six-pounds", unit: "Unit 11 · Eating Out", ans: "The paella was [six pounds].", q: "How much was the paella? | How much did the paella cost?", focus: "prices" },
      { id: "a2-qm-pizza-palace", unit: "Unit 11 · Eating Out", ans: "[Pizza Palace] is cheaper than Easy Burgers.", q: "Which restaurant is cheaper? | Which is cheaper?", focus: "comparatives" },
      { id: "a2-qm-last-weekend", unit: "Unit 12 · The Latest Technology", ans: "I got my new computer [last weekend].", q: "When did you get your new computer?", focus: "past simple questions" },
      { id: "a2-qm-my-sister", unit: "Unit 12 · The Latest Technology", ans: "[My sister] has got the newest phone in our family.", q: "Who has got the newest phone in your family?", focus: "superlatives" },
      { id: "a2-qm-headache", unit: "Unit 13 · Healthy Bodies", ans: "I've got [a headache].", q: "What's the matter? | What's wrong? | What's the matter with you?", focus: "illness" },
      { id: "a2-qm-go-to-bed", unit: "Unit 13 · Healthy Bodies", ans: "You should [go to bed and rest].", q: "What should I do?", focus: "should / shouldn't" },
      { id: "a2-qm-three-times", unit: "Unit 13 · Healthy Bodies", ans: "I go running [three times a week].", q: "How often do you go running?", focus: "how often" },
      { id: "a2-qm-at-eight", unit: "Unit 15 · Mysteries in Nature", ans: "I was [watching TV] at 8 o'clock last night.", q: "What were you doing at 8 o'clock last night? | What were you doing at 8 o'clock?", focus: "past continuous questions" },
      { id: "a2-qm-footprints", unit: "Unit 15 · Mysteries in Nature", ans: "The explorers saw [footprints] in the snow.", q: "What did the explorers see in the snow? | What did the explorers see?", focus: "past simple questions" },
      { id: "a2-qm-foggy", unit: "Unit 15 · Mysteries in Nature", ans: "It was [foggy] at Loch Ness.", q: "What was the weather like at Loch Ness? | What was the weather like?", focus: "weather" },
      { id: "a2-qm-jack-walking", unit: "Unit 16 · Amazing Animals", ans: "Jack was [walking in the mountains] when he saw the bears.", q: "What was Jack doing when he saw the bears?", focus: "past simple and past continuous" },
      { id: "a2-qm-in-may", unit: "Unit 16 · Amazing Animals", ans: "Jack was walking in the mountains [in May].", q: "When was Jack walking in the mountains?", focus: "past continuous questions" },
      { id: "a2-qm-mountain-lion", unit: "Unit 16 · Amazing Animals", ans: "A [mountain lion] jumped onto Jack's back.", q: "What jumped onto Jack's back?", focus: "past simple questions" },
      { id: "a2-qm-1219-three-years", unit: "Unit 16 · Amazing Animals", ans: "The lifeguard dogs' training takes [three years].", q: "How long does the training take? | How long is the training?", focus: "how long" },
      { id: "a2-qm-1219-martha", unit: "Unit 16 · Amazing Animals", ans: "Martha was [walking down the street] when she dropped her purse.", q: "What was Martha doing when she dropped her purse?", focus: "past simple and past continuous" },
      { id: "a2-qm-1219-watch-match", unit: "Unit 17 · What Are You Watching?", ans: "I'm going to watch [the match] this evening.", q: "What are you going to watch this evening?", focus: "be going to: questions" },
      { id: "a2-qm-1219-next-saturday", unit: "Unit 17 · What Are You Watching?", ans: "We're going to play tennis [next Saturday].", q: "When are you going to play tennis?", focus: "be going to: questions" },
      { id: "a2-qm-1219-talent-show", unit: "Unit 17 · What Are You Watching?", ans: "[Yes,] I'm going to watch the talent show tonight.", q: "Are you going to watch the talent show tonight?", focus: "be going to: yes / no questions" }
    ]
  },
  /* ---------- 2. Pre-Intermediate (A2+): Unit 13 Mixed Feelings, Unit 14 On Screen, Unit 15 Digital Life, Unit 16 Amazing Science, Unit 17 Talented (Part 1); Unit 17 Talented Part 2, Unit 18 The World of Work (added 2026-12-19) ---------- */
  {
    items: [
      { id: "a2p-qm-finished-yet", unit: "Unit 13 · Mixed Feelings", ans: "[Yes,] I've already finished my homework.", q: "Have you finished your homework yet?", focus: "present perfect: just, already, yet" },
      { id: "a2p-qm-tidied-yet", unit: "Unit 13 · Mixed Feelings", ans: "[No,] I haven't tidied my room yet.", q: "Have you tidied your room yet?", focus: "present perfect: just, already, yet" },
      { id: "a2p-qm-stressed", unit: "Unit 13 · Mixed Feelings", ans: "I feel [stressed] because I've got an exam tomorrow.", q: "How do you feel? | How are you feeling?", focus: "feelings" },
      { id: "a2p-qm-reality-show", unit: "Unit 14 · On Screen", ans: "My favourite TV show is [a reality show].", q: "What's your favourite TV show? | What kind of TV show is your favourite?", focus: "TV and film" },
      { id: "a2p-qm-who-appeared", unit: "Unit 14 · On Screen", ans: "[Jennifer Lawrence] is the actress who appeared in that film.", q: "Who is the actress who appeared in that film? | Who appeared in that film?", focus: "relative clauses" },
      { id: "a2p-qm-owned-by", unit: "Unit 15 · Digital Life", ans: "Instagram is owned by [Meta].", q: "Who is Instagram owned by? | Who owns Instagram?", focus: "present simple passive" },
      { id: "a2p-qm-made-in", unit: "Unit 15 · Digital Life", ans: "Most smartphones are made [in Asia].", q: "Where are most smartphones made?", focus: "present simple passive" },
      { id: "a2p-qm-podcasts", unit: "Unit 15 · Digital Life", ans: "I use my phone [to listen to podcasts].", q: "What do you use your phone for?", focus: "computer phrases" },
      { id: "a2p-qm-water-boils", unit: "Unit 16 · Amazing Science", ans: "If you heat water to 100°C, [it boils].", q: "What happens if you heat water to 100°C? | What happens when you heat water to 100°C?", focus: "zero conditional" },
      { id: "a2p-qm-if-it-rains", unit: "Unit 16 · Amazing Science", ans: "If it rains, [we'll stay at home].", q: "What will you do if it rains?", focus: "first conditional" },
      { id: "a2p-qm-taylor", unit: "Unit 16 · Amazing Science", ans: "Taylor Wilson invented [a nuclear fusion reactor].", q: "What did Taylor Wilson invent?", focus: "past simple questions" },
      { id: "a2p-qm-gallery", unit: "Unit 17 · Talented", ans: "Her paintings are shown [in a gallery].", q: "Where are her paintings shown?", focus: "present simple passive" },
      { id: "a2p-qm-ghostwriter", unit: "Unit 17 · Talented", ans: "Her novels are written [by a ghostwriter].", q: "Who are her novels written by? | Who writes her novels?", focus: "present simple passive" },
      { id: "a2p-qm-stunt-double", unit: "Unit 17 · Talented", ans: "[A stunt double] does the dangerous actions in the film.", q: "Who does the dangerous actions in the film?", focus: "present simple questions" },
      { id: "a2p-qm-1219-told-not-to-run", unit: "Unit 17 · Talented", ans: "The father told his child [not to run].", q: "What did the father tell his child? | What did the father tell his child to do?", focus: "reported commands" },
      { id: "a2p-qm-1219-reminded", unit: "Unit 17 · Talented", ans: "Mum reminded me [to take my keys].", q: "What did Mum remind you to do? | What did your mum remind you to do?", focus: "reported commands" },
      { id: "a2p-qm-1219-nashville", unit: "Unit 17 · Talented", ans: "Taylor Swift moved to Nashville [at the age of 14].", q: "When did Taylor Swift move to Nashville? | How old was Taylor Swift when she moved to Nashville?", focus: "biography: past simple questions" },
      { id: "a2p-qm-1219-journalist", unit: "Unit 18 · The World of Work", ans: "If I were a journalist, [I'd write about fashion].", q: "What would you do if you were a journalist?", focus: "second conditional" },
      { id: "a2p-qm-1219-weekend-job", unit: "Unit 18 · The World of Work", ans: "If I had a weekend job, I'd [save money].", q: "What would you do if you had a weekend job?", focus: "second conditional" },
      { id: "a2p-qm-1219-head-teacher", unit: "Unit 18 · The World of Work", ans: "Sophie was [a head teacher] for the day.", q: "What was Sophie for the day? | What job did Sophie do for the day?", focus: "jobs" }
    ]
  },
  /* ---------- 3. Intermediate (B1): Unit 13 #NoFilter, Unit 14 Let's Cook!, Unit 15 City or Country?, Unit 16 Lights, Camera, Action!, Unit 17 Getting the Message (Part 1); Unit 17 Getting the Message Part 2, Unit 18 We Love Celebs! (added 2026-12-19) ---------- */
  {
    items: [
      { id: "b1-qm-photo-taken", unit: "Unit 13 · #NoFilter", ans: "The photo was taken [at the Oscars].", q: "Where was the photo taken?", focus: "past simple passive" },
      { id: "b1-qm-photo-shared", unit: "Unit 13 · #NoFilter", ans: "The photo was shared [thousands of times].", q: "How many times was the photo shared? | How often was the photo shared?", focus: "past simple passive" },
      { id: "b1-qm-phones-off", unit: "Unit 13 · #NoFilter", ans: "Phones must be turned off [in the exam].", q: "Where must phones be turned off? | When must phones be turned off?", focus: "modal passives" },
      { id: "b1-qm-plov-made", unit: "Unit 14 · Let's Cook!", ans: "Plov is made [with rice, meat and carrots].", q: "What is plov made with? | What is plov made from? | What is plov made of?", focus: "present simple passive" },
      { id: "b1-qm-grandmother", unit: "Unit 14 · Let's Cook!", ans: "[My grandmother], who lives in Samarkand, makes the best plov.", q: "Who makes the best plov?", focus: "non-defining relative clauses" },
      { id: "b1-qm-rather-live", unit: "Unit 15 · City or Country?", ans: "I'd rather live [in the country] because there's less pollution.", q: "Where would you rather live? | Would you rather live in the city or in the country?", focus: "would rather" },
      { id: "b1-qm-moved-out", unit: "Unit 15 · City or Country?", ans: "We moved out of the city [two years ago].", q: "When did you move out of the city?", focus: "phrasal verbs" },
      { id: "b1-qm-catch-up", unit: "Unit 15 · City or Country?", ans: "I usually catch up with my friends [at the weekend].", q: "When do you usually catch up with your friends?", focus: "phrasal verbs" },
      { id: "b1-qm-comes-out", unit: "Unit 16 · Lights, Camera, Action!", ans: "The film comes out [next Friday].", q: "When does the film come out? | When is the film coming out?", focus: "phrasal verbs" },
      { id: "b1-qm-lead-role", unit: "Unit 16 · Lights, Camera, Action!", ans: "Evan took the lead role [in Round of your Life].", q: "Which film did Evan take the lead role in? | What film did Evan take the lead role in?", focus: "past simple questions" },
      { id: "b1-qm-dad-said", unit: "Unit 16 · Lights, Camera, Action!", ans: "My dad said [he had really enjoyed the performance].", q: "What did your dad say? | What did your dad say about the performance?", focus: "reported speech" },
      { id: "b1-qm-apologised", unit: "Unit 17 · Getting the Message", ans: "I apologised [for being late].", q: "What did you apologise for?", focus: "verb + preposition" },
      { id: "b1-qm-complained", unit: "Unit 17 · Getting the Message", ans: "She complained [about the food].", q: "What did she complain about?", focus: "verb + preposition" },
      { id: "b1-qm-keep-in-touch", unit: "Unit 17 · Getting the Message", ans: "I keep in touch with my friends [by sending messages].", q: "How do you keep in touch with your friends?", focus: "present simple questions" },
      { id: "b1-qm-1219-asked-where", unit: "Unit 17 · Getting the Message", ans: "She asked me [where I lived].", q: "What did she ask you?", focus: "reported questions" },
      { id: "b1-qm-1219-wanted-to-know", unit: "Unit 17 · Getting the Message", ans: "The researcher wanted to know [if I had ever lost my phone].", q: "What did the researcher want to know?", focus: "reported questions" },
      { id: "b1-qm-1219-hair-cut", unit: "Unit 18 · We Love Celebs!", ans: "I have my hair cut [every month].", q: "How often do you have your hair cut?", focus: "have something done" },
      { id: "b1-qm-1219-bike-stolen", unit: "Unit 18 · We Love Celebs!", ans: "He had [his bike] stolen last week.", q: "What did he have stolen last week? | What did he have stolen?", focus: "have something done" },
      { id: "b1-qm-1219-car-serviced", unit: "Unit 18 · We Love Celebs!", ans: "We have our car serviced [at the garage in town].", q: "Where do you have your car serviced?", focus: "have something done" }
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
