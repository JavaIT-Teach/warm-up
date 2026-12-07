/* Warm Up: content for SORT IT! (vocabulary + grammar). Two groups, one on each side of the board. Words from the taught
   units come one by one in the middle; 3, 2, 1... the class points LEFT or RIGHT. Space sends the word to its group.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-07).
   sets[level]: { id, unit, left, right, lw, rw }
     left / right = the two group names. lw / rw = the words of each group, separated by commas (a comma inside a word is not
     possible: write it without). The game mixes them. unit = the taught unit (tag).
   Words come only from units every group at the level has been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.sortit = [
  /* ---------- 0. Beginner (A1): no material yet (the newest Beginner group started on Dec 4) ---------- */
  { sets: [] },
  /* ---------- 1. Elementary (A2): Unit 11 Eating Out, Unit 12 The Latest Technology, Unit 13 Healthy Bodies ---------- */
  {
    sets: [
      { id: "a2-so-food-drink", unit: "Unit 11 · Eating Out", left: "FOOD", right: "DRINK", lw: "noodles, curry, omelette, pancakes, seafood, chips", rw: "lemonade, cola, mineral water, juice, milk, tea" },
      { id: "a2-so-glass-bowl", unit: "Unit 11 · Eating Out", left: "a glass of...", right: "a bowl of...", lw: "water, lemonade, cola, juice", rw: "ice cream, rice, salad, pasta" },
      { id: "a2-so-comp-sup", unit: "Unit 12 · The Latest Technology", left: "COMPARATIVE", right: "SUPERLATIVE", lw: "cheaper, bigger, healthier, more expensive, better, worse", rw: "the cheapest, the biggest, the best, the worst, the most popular, the oldest" },
      { id: "a2-so-screen", unit: "Unit 12 · The Latest Technology", left: "HAS A SCREEN", right: "NO SCREEN", lw: "laptop, tablet, smartphone, e-reader", rw: "keyboard, mouse, printer, speaker, headphones" },
      { id: "a2-so-body-illness", unit: "Unit 13 · Healthy Bodies", left: "BODY", right: "ILLNESS", lw: "arm, leg, foot, eye, head", rw: "headache, toothache, a cold, a temperature, stomach ache" },
      { id: "a2-so-advice", unit: "Unit 13 · Healthy Bodies", left: "You've got a cold. You should...", right: "You shouldn't...", lw: "rest, drink a lot of water, go to bed early, eat fruit and vegetables", rw: "go to school, play tennis, watch TV late, eat a lot of fast food" }
    ]
  },
  /* ---------- 2. Pre-Intermediate (A2+): Unit 13 Mixed Feelings, Unit 14 On Screen, Unit 15 Digital Life ---------- */
  {
    sets: [
      { id: "a2p-so-ed-ing", unit: "Unit 13 · Mixed Feelings", left: "HOW YOU FEEL (-ed)", right: "WHAT A THING IS LIKE (-ing)", lw: "bored, tired, annoyed, embarrassed, confused, amazed", rw: "boring, tiring, annoying, embarrassing, confusing, amazing" },
      { id: "a2p-so-good-bad", unit: "Unit 13 · Mixed Feelings", left: "GOOD FEELING", right: "BAD FEELING", lw: "proud, grateful, relaxed, hopeful, amazed", rw: "stressed, scared, disappointed, embarrassed, exhausted" },
      { id: "a2p-so-already-yet", unit: "Unit 13 · Mixed Feelings", left: "already / just", right: "yet", lw: "I've ___ seen that film., We've ___ had lunch., She's ___ left.", rw: "Have you finished ___?, I haven't eaten ___., Has he called ___?" },
      { id: "a2p-so-film-tv", unit: "Unit 14 · On Screen", left: "FILM", right: "TV SHOW", lw: "action thriller, horror", rw: "chat show, reality show, soap opera, the news" },
      { id: "a2p-so-who-which", unit: "Unit 14 · On Screen", left: "who (a person)", right: "which (a thing)", lw: "a director, an actor, a film extra, a producer", rw: "a soundtrack, a trailer, a horror film, a review" },
      { id: "a2p-so-active-passive", unit: "Unit 15 · Digital Life", left: "ACTIVE", right: "PASSIVE", lw: "Meta owns Instagram., People share millions of photos., Many people use 123456.", rw: "Instagram is owned by Meta., Millions of photos are shared., 123456 is used by many people." }
    ]
  },
  /* ---------- 3. Intermediate (B1): Unit 12 Getting Around (on...), Unit 13 #NoFilter, Unit 14 Let's Cook!, Unit 15 City or Country? ---------- */
  {
    sets: [
      { id: "b1-so-natural-artificial", unit: "Unit 15 · City or Country?", left: "NATURAL", right: "ARTIFICIAL", lw: "wildlife, valley, open spaces, seasons, bugs", rw: "air conditioning, historic buildings, ruins, pollution, street lights, facilities" },
      { id: "b1-so-heat", unit: "Unit 14 · Let's Cook!", left: "COOKS WITH HEAT", right: "NO HEAT", lw: "roast, bake, grill, boil, fry, steam", rw: "stir, freeze, taste, bite" },
      { id: "b1-so-in-on", unit: "Unit 13 · #NoFilter", left: "in...", right: "on...", lw: "fact, advance, general, the end, particular", rw: "purpose, foot, time, sale, board" },
      { id: "b1-so-a-the", unit: "Unit 15 · City or Country?", left: "a / an", right: "the", lw: "I saw ___ koala yesterday., She works in ___ office near here., That's ___ good idea!", rw: "Canberra is ___ capital of Australia., Have you seen ___ Pacific Ocean?, ___ sun is very hot today." },
      { id: "b1-so-post-person", unit: "Unit 13 · #NoFilter", left: "a post: ___ it", right: "a person: ___ them", lw: "like, share, comment on, take down", rw: "follow, block, tag" },
      { id: "b1-so-active-passive", unit: "Unit 13 · #NoFilter", left: "ACTIVE", right: "PASSIVE", lw: "They changed the photo., Someone tagged me., Magazines airbrush photos.", rw: "The photo was changed., I was tagged., Photos are airbrushed., Adverts must be labelled." }
    ]
  },
  /* ---------- 4. IELTS 1: no groups at this level yet ---------- */
  { sets: [] },
  /* ---------- 5. IELTS 2: no groups at this level yet ---------- */
  { sets: [] },
  /* ---------- 6. IELTS 3: no groups at this level yet ---------- */
  { sets: [] }
];
/* Screen text & timing, per level. */
WU.content.sortitScreen = {
  shared: {
    id: 'sortit-screen',
    tag: 'SORT IT!', unitShow: true,
    task: 'Left or right? 3, 2, 1... point!', perRound: 8, thinkSec: 6,
    done: 'All sorted! How many did you get right?',
    demo: 'TEACHER DEMO: together!', demoShow: false
  },
  levels: [
    { thinkSec: 8, demoShow: true },
    { thinkSec: 7, demoShow: true },
    { thinkSec: 6 },
    { thinkSec: 5 },
    { thinkSec: 5 },
    { thinkSec: 4 },
    { thinkSec: 4 }
  ]
};
