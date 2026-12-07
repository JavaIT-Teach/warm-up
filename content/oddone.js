/* Warm Up: content for ODD ONE OUT (vocabulary + reading). Four words or phrases from the taught units; one does not
   belong. Teams read them and talk (time bar), then 3, 2, 1... everyone shows 1-4 fingers. Space shows the odd one and why.
   Then the class tries to find a different odd one out with its own reason (there is often more than one good answer).
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-07).
   sets[level]: { id, unit, w1 ... w4, odd, why }
     w1 ... w4 = the four words or phrases. odd = '1' ... '4' (which one is the odd one out). why = the reason (shown on reveal).
     unit = the taught unit (tag).
   Words come only from units every group at the level has been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.oddone = [
  /* ---------- 0. Beginner (A1): no material yet (the newest Beginner group started on Dec 4) ---------- */
  { sets: [] },
  /* ---------- 1. Elementary (A2): Unit 11 Eating Out, Unit 12 The Latest Technology, Unit 13 Healthy Bodies ---------- */
  {
    sets: [
      { id: "a2-oo-lemonade", unit: "Unit 11 · Eating Out", w1: "noodles", w2: "curry", w3: "lemonade", w4: "omelette", odd: "3", why: "Lemonade is a drink. The others are food." },
      { id: "a2-oo-mushroom", unit: "Unit 11 · Eating Out", w1: "bowl", w2: "mushroom", w3: "glass", w4: "plate", odd: "2", why: "A mushroom is food. You put food or drinks in the others." },
      { id: "a2-oo-best", unit: "Unit 11 · Eating Out", w1: "cheaper", w2: "bigger", w3: "best", w4: "healthier", odd: "3", why: "Best is a superlative. The others are comparatives." },
      { id: "a2-oo-headphones", unit: "Unit 12 · The Latest Technology", w1: "laptop", w2: "tablet", w3: "smartphone", w4: "headphones", odd: "4", why: "Headphones have no screen. The others have a screen." },
      { id: "a2-oo-virus", unit: "Unit 12 · The Latest Technology", w1: "download", w2: "virus", w3: "chat", w4: "surf", odd: "2", why: "Virus is a noun. The others are verbs." },
      { id: "a2-oo-more-popular", unit: "Unit 12 · The Latest Technology", w1: "the oldest", w2: "the biggest", w3: "more popular", w4: "the most expensive", odd: "3", why: "More popular is a comparative. The others are superlatives." },
      { id: "a2-oo-hospital", unit: "Unit 13 · Healthy Bodies", w1: "arm", w2: "leg", w3: "hospital", w4: "foot", odd: "3", why: "A hospital is a place. The others are parts of the body." },
      { id: "a2-oo-watch-tv-late", unit: "Unit 13 · Healthy Bodies", w1: "rest", w2: "drink a lot of water", w3: "go to bed early", w4: "watch TV late", odd: "4", why: "You shouldn't watch TV late when you're ill. The others are good advice." }
    ]
  },
  /* ---------- 2. Pre-Intermediate (A2+): Unit 13 Mixed Feelings, Unit 14 On Screen, Unit 15 Digital Life ---------- */
  {
    sets: [
      { id: "a2p-oo-exhausted", unit: "Unit 13 · Mixed Feelings", w1: "proud", w2: "grateful", w3: "exhausted", w4: "hopeful", odd: "3", why: "Exhausted is a bad feeling (very tired). The others are good feelings." },
      { id: "a2p-oo-boring", unit: "Unit 13 · Mixed Feelings", w1: "bored", w2: "relaxed", w3: "confused", w4: "boring", odd: "4", why: "Boring describes a thing. The others describe how you feel." },
      { id: "a2p-oo-horror", unit: "Unit 14 · On Screen", w1: "documentary", w2: "chat show", w3: "horror", w4: "soap opera", odd: "3", why: "A horror is a film. The others are TV shows." },
      { id: "a2p-oo-director", unit: "Unit 14 · On Screen", w1: "plot", w2: "soundtrack", w3: "character", w4: "director", odd: "4", why: "A director is a real person who makes the film. The others are parts of a film." },
      { id: "a2p-oo-what", unit: "Unit 14 · On Screen", w1: "who", w2: "which", w3: "what", w4: "where", odd: "3", why: "Who, which and where start relative clauses. What doesn't: NOT 'the jacket what I bought'." },
      { id: "a2p-oo-password", unit: "Unit 15 · Digital Life", w1: "upload", w2: "password", w3: "download", w4: "install", odd: "2", why: "Password is a noun. The others are verbs." },
      { id: "a2p-oo-look-up", unit: "Unit 15 · Digital Life", w1: "turn on", w2: "switch off", w3: "look up", w4: "plug in", odd: "3", why: "Look up = find information. The others are about turning machines on or off." },
      { id: "a2p-oo-has-used", unit: "Unit 15 · Digital Life", w1: "is used", w2: "are shared", w3: "has used", w4: "is owned", odd: "3", why: "Has used is present perfect. The others are present simple passive." }
    ]
  },
  /* ---------- 3. Intermediate (B1): Unit 13 #NoFilter, Unit 14 Let's Cook!, Unit 15 City or Country? ---------- */
  {
    sets: [
      { id: "b1-oo-airbrush", unit: "Unit 13 · #NoFilter", w1: "post", w2: "tag", w3: "airbrush", w4: "block", odd: "3", why: "Airbrush = change a photo. The others are things you do on social media." },
      { id: "b1-oo-on-purpose", unit: "Unit 13 · #NoFilter", w1: "in fact", w2: "on purpose", w3: "in advance", w4: "in general", odd: "2", why: "On purpose is a phrase with on. The others are phrases with in." },
      { id: "b1-oo-freeze", unit: "Unit 14 · Let's Cook!", w1: "roast", w2: "bake", w3: "freeze", w4: "grill", odd: "3", why: "Freeze makes food very cold. The others cook food with heat." },
      { id: "b1-oo-stir", unit: "Unit 14 · Let's Cook!", w1: "boil", w2: "stir", w3: "steam", w4: "fry", odd: "2", why: "Stir = move food round with a spoon. The others are ways to cook food." },
      { id: "b1-oo-that", unit: "Unit 14 · Let's Cook!", w1: "who", w2: "which", w3: "whose", w4: "that", odd: "4", why: "That can't start a non-defining clause (with commas). The others can." },
      { id: "b1-oo-street-lights", unit: "Unit 15 · City or Country?", w1: "wildlife", w2: "valley", w3: "street lights", w4: "bugs", odd: "3", why: "Street lights are artificial. The others are part of the natural world." },
      { id: "b1-oo-open-spaces", unit: "Unit 15 · City or Country?", w1: "pollution", w2: "ruins", w3: "open spaces", w4: "facilities", odd: "3", why: "Open spaces are natural. The others are part of the artificial world." },
      { id: "b1-oo-catch-up-with", unit: "Unit 15 · City or Country?", w1: "move out", w2: "stay in", w3: "catch up with", w4: "show around", odd: "3", why: "Catch up with has three parts. The others have two parts." }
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
WU.content.oddoneScreen = {
  shared: {
    id: 'oddone-screen',
    tag: 'ODD ONE OUT', unitShow: true,
    task: 'Which one does not belong? Talk in your team!', thinkSec: 40,
    show: '3, 2, 1... show 1, 2, 3 or 4 fingers!',
    stamp: 'ODD ONE OUT!', whyLabel: 'WHY?', more: 'Can you find a different odd one out? Say why!',
    demo: 'TEACHER DEMO: together!', demoShow: false
  },
  levels: [
    { thinkSec: 60, demoShow: true },
    { thinkSec: 50, demoShow: true },
    { thinkSec: 40 },
    { thinkSec: 35 },
    { thinkSec: 30 },
    { thinkSec: 30 },
    { thinkSec: 25 }
  ]
};
