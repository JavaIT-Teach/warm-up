/* Warm Up: content for ODD ONE OUT (vocabulary + reading). Four words or phrases from the taught units; one does not
   belong. Teams read them and talk (time bar), then 3, 2, 1... everyone shows 1-4 fingers. Space shows the odd one and why.
   Then the class tries to find a different odd one out with its own reason (there is often more than one good answer).
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-07; topped up 2026-12-19).
   sets[level]: { id, unit, w1 ... w4, odd, why }
     w1 ... w4 = the four words or phrases. odd = '1' ... '4' (which one is the odd one out). why = the reason (shown on reveal).
     unit = the taught unit (tag).
   Words come only from units every group at the level has been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.oddone = [
  /* ---------- 0. Beginner (A1): no material yet (the newest Beginner group started on Dec 4) ---------- */
  { sets: [] },
  /* ---------- 1. Elementary (A2): Unit 11 Eating Out, Unit 12 The Latest Technology, Unit 13 Healthy Bodies, Unit 15 Mysteries in Nature, Unit 16 Amazing Animals; Unit 17 What Are You Watching? (Unit 16 Part 2 and 17 added 2026-12-19) ---------- */
  {
    sets: [
      { id: "a2-oo-lemonade", unit: "Unit 11 · Eating Out", w1: "noodles", w2: "curry", w3: "lemonade", w4: "omelette", odd: "3", why: "Lemonade is a drink. The others are food." },
      { id: "a2-oo-mushroom", unit: "Unit 11 · Eating Out", w1: "bowl", w2: "mushroom", w3: "glass", w4: "plate", odd: "2", why: "A mushroom is food. You put food or drinks in the others." },
      { id: "a2-oo-best", unit: "Unit 11 · Eating Out", w1: "cheaper", w2: "bigger", w3: "best", w4: "healthier", odd: "3", why: "Best is a superlative. The others are comparatives." },
      { id: "a2-oo-headphones", unit: "Unit 12 · The Latest Technology", w1: "laptop", w2: "tablet", w3: "smartphone", w4: "headphones", odd: "4", why: "Headphones have no screen. The others have a screen." },
      { id: "a2-oo-virus", unit: "Unit 12 · The Latest Technology", w1: "download", w2: "virus", w3: "chat", w4: "surf", odd: "2", why: "Virus is a noun. The others are verbs." },
      { id: "a2-oo-more-popular", unit: "Unit 12 · The Latest Technology", w1: "the oldest", w2: "the biggest", w3: "more popular", w4: "the most expensive", odd: "3", why: "More popular is a comparative. The others are superlatives." },
      { id: "a2-oo-hospital", unit: "Unit 13 · Healthy Bodies", w1: "arm", w2: "leg", w3: "hospital", w4: "foot", odd: "3", why: "A hospital is a place. The others are parts of the body." },
      { id: "a2-oo-watch-tv-late", unit: "Unit 13 · Healthy Bodies", w1: "rest", w2: "drink a lot of water", w3: "go to bed early", w4: "watch TV late", odd: "4", why: "You shouldn't watch TV late when you're ill. The others are good advice." },
      { id: "a2-oo-snowy", unit: "Unit 15 · Mysteries in Nature", w1: "fog", w2: "rain", w3: "snowy", w4: "wind", odd: "3", why: "Snowy is an adjective. The others are nouns." },
      { id: "a2-oo-lake", unit: "Unit 15 · Mysteries in Nature", w1: "mountain", w2: "cliff", w3: "lake", w4: "field", odd: "3", why: "A lake is water. The others are land." },
      { id: "a2-oo-saw", unit: "Unit 15 · Mysteries in Nature", w1: "was walking", w2: "were climbing", w3: "saw", w4: "was watching", odd: "3", why: "Saw is past simple. The others are past continuous." },
      { id: "a2-oo-chicken", unit: "Unit 16 · Amazing Animals", w1: "lion", w2: "bear", w3: "monkey", w4: "chicken", odd: "4", why: "A chicken lives on a farm. The others are wild animals." },
      { id: "a2-oo-elephant", unit: "Unit 16 · Amazing Animals", w1: "mouse", w2: "rabbit", w3: "elephant", w4: "rat", odd: "3", why: "An elephant can't be a pet. The others can be pets." },
      { id: "a2-oo-duck", unit: "Unit 16 · Amazing Animals", w1: "lion", w2: "duck", w3: "bear", w4: "monkey", odd: "2", why: "A duck is a bird: it can fly. The others can't fly." },
      { id: "a2-oo-1219-cage", unit: "Unit 16 \u00b7 Amazing Animals", w1: "feed", w2: "brush", w3: "cage", w4: "clean", odd: "3", why: "Cage is a noun. The others are verbs: things you do for a pet." },
      { id: "a2-oo-1219-guide-dog", unit: "Unit 16 \u00b7 Amazing Animals", w1: "bus", w2: "taxi", w3: "helicopter", w4: "guide dog", odd: "4", why: "A guide dog is an animal. The others are transport." },
      { id: "a2-oo-1219-lifeguard", unit: "Unit 16 \u00b7 Amazing Animals", w1: "hungry", w2: "thirsty", w3: "dirty", w4: "lifeguard", odd: "4", why: "A lifeguard is a person (a job). The others are adjectives." },
      { id: "a2-oo-1219-remote-control", unit: "Unit 17 \u00b7 What Are You Watching?", w1: "cartoon", w2: "quiz show", w3: "remote control", w4: "the news", odd: "3", why: "A remote control is a thing. The others are TV programmes." },
      { id: "a2-oo-1219-studio", unit: "Unit 17 \u00b7 What Are You Watching?", w1: "judges", w2: "winner", w3: "studio", w4: "runner-up", odd: "3", why: "A studio is a place. The others are people." },
      { id: "a2-oo-1219-watched", unit: "Unit 17 \u00b7 What Are You Watching?", w1: "I'm going to watch", w2: "She's going to sing", w3: "We watched", w4: "Are you going to vote?", odd: "3", why: "We watched is past simple. The others are about the future (be going to)." }
    ]
  },
  /* ---------- 2. Pre-Intermediate (A2+): Unit 13 Mixed Feelings, Unit 14 On Screen, Unit 15 Digital Life, Unit 16 Amazing Science, Unit 17 Talented; Unit 18 The World of Work (Unit 17 Part 2 and 18 added 2026-12-19) ---------- */
  {
    sets: [
      { id: "a2p-oo-exhausted", unit: "Unit 13 · Mixed Feelings", w1: "proud", w2: "grateful", w3: "exhausted", w4: "hopeful", odd: "3", why: "Exhausted is a bad feeling (very tired). The others are good feelings." },
      { id: "a2p-oo-boring", unit: "Unit 13 · Mixed Feelings", w1: "bored", w2: "relaxed", w3: "confused", w4: "boring", odd: "4", why: "Boring describes a thing. The others describe how you feel." },
      { id: "a2p-oo-horror", unit: "Unit 14 · On Screen", w1: "documentary", w2: "chat show", w3: "horror", w4: "soap opera", odd: "3", why: "A horror is a film. The others are TV shows." },
      { id: "a2p-oo-director", unit: "Unit 14 · On Screen", w1: "plot", w2: "soundtrack", w3: "character", w4: "director", odd: "4", why: "A director is a real person who makes the film. The others are parts of a film." },
      { id: "a2p-oo-what", unit: "Unit 14 · On Screen", w1: "who", w2: "which", w3: "what", w4: "where", odd: "3", why: "Who, which and where start relative clauses. What doesn't: NOT 'the jacket what I bought'." },
      { id: "a2p-oo-password", unit: "Unit 15 · Digital Life", w1: "upload", w2: "password", w3: "download", w4: "install", odd: "2", why: "Password is a noun. The others are verbs." },
      { id: "a2p-oo-look-up", unit: "Unit 15 · Digital Life", w1: "turn on", w2: "switch off", w3: "look up", w4: "plug in", odd: "3", why: "Look up = find information. The others are about turning machines on or off." },
      { id: "a2p-oo-has-used", unit: "Unit 15 · Digital Life", w1: "is used", w2: "are shared", w3: "has used", w4: "is owned", odd: "3", why: "Has used is present perfect. The others are present simple passive." },
      { id: "a2p-oo-science", unit: "Unit 16 · Amazing Science", w1: "scientist", w2: "electrician", w3: "science", w4: "inventor", odd: "3", why: "Science is a subject. The others are people." },
      { id: "a2p-oo-wrap", unit: "Unit 16 · Amazing Science", w1: "pour", w2: "stir", w3: "boil", w4: "wrap", odd: "4", why: "You wrap something in paper. You do the others with water or other liquids." },
      { id: "a2p-oo-blow-up", unit: "Unit 16 · Amazing Science", w1: "add up", w2: "take away", w3: "work out", w4: "blow up", odd: "4", why: "Blow up = explode. You do the others with numbers in maths." },
      { id: "a2p-oo-gallery", unit: "Unit 17 · Talented", w1: "actor", w2: "author", w3: "gallery", w4: "poet", odd: "3", why: "A gallery is a place. The others are people." },
      { id: "a2p-oo-sculpture", unit: "Unit 17 · Talented", w1: "novel", w2: "biography", w3: "poetry", w4: "sculpture", odd: "4", why: "You can't read a sculpture. You read the others." },
      { id: "a2p-oo-audience", unit: "Unit 17 · Talented", w1: "painter", w2: "audience", w3: "writer", w4: "performer", odd: "2", why: "The audience watches or listens. The others make art or perform." },
      { id: "a2p-oo-1219-personal", unit: "Unit 17 \u00b7 Talented", w1: "colourful", w2: "careful", w3: "personal", w4: "peaceful", odd: "3", why: "Personal ends in -al. The others end in -ful." },
      { id: "a2p-oo-1219-stressful", unit: "Unit 17 \u00b7 Talented", w1: "cheerful", w2: "hopeful", w3: "stressful", w4: "peaceful", odd: "3", why: "Stressful is negative. The others are positive." },
      { id: "a2p-oo-1219-said", unit: "Unit 17 \u00b7 Talented", w1: "told", w2: "warned", w3: "said", w4: "reminded", odd: "3", why: "We can't use said + person + to: NOT 'She said me to go'. The others work: She told me to go." },
      { id: "a2p-oo-1219-babysitter", unit: "Unit 18 \u00b7 The World of Work", w1: "lawyer", w2: "architect", w3: "babysitter", w4: "pharmacist", odd: "3", why: "You don't need a degree to be a babysitter. You need one for the others." },
      { id: "a2p-oo-1219-guitarist", unit: "Unit 18 \u00b7 The World of Work", w1: "musician", w2: "comedian", w3: "vegetarian", w4: "guitarist", odd: "4", why: "Guitarist ends in -ist. The others end in -ian." },
      { id: "a2p-oo-1219-if-i-win", unit: "Unit 18 \u00b7 The World of Work", w1: "If I were you...", w2: "If I had more money...", w3: "If I win...", w4: "If I could choose...", odd: "3", why: "If I win is the first conditional. The others are the second conditional (past form)." }
    ]
  },
  /* ---------- 3. Intermediate (B1): Unit 13 #NoFilter, Unit 14 Let's Cook!, Unit 15 City or Country?, Unit 16 Lights, Camera, Action!, Unit 17 Getting the Message; Unit 18 We Love Celebs! (Unit 17 Part 2 and 18 added 2026-12-19) ---------- */
  {
    sets: [
      { id: "b1-oo-airbrush", unit: "Unit 13 · #NoFilter", w1: "post", w2: "tag", w3: "airbrush", w4: "block", odd: "3", why: "Airbrush = change a photo. The others are things you do on social media." },
      { id: "b1-oo-on-purpose", unit: "Unit 13 · #NoFilter", w1: "in fact", w2: "on purpose", w3: "in advance", w4: "in general", odd: "2", why: "On purpose is a phrase with on. The others are phrases with in." },
      { id: "b1-oo-freeze", unit: "Unit 14 · Let's Cook!", w1: "roast", w2: "bake", w3: "freeze", w4: "grill", odd: "3", why: "Freeze makes food very cold. The others cook food with heat." },
      { id: "b1-oo-stir", unit: "Unit 14 · Let's Cook!", w1: "boil", w2: "stir", w3: "steam", w4: "fry", odd: "2", why: "Stir = move food round with a spoon. The others are ways to cook food." },
      { id: "b1-oo-that", unit: "Unit 14 · Let's Cook!", w1: "who", w2: "which", w3: "whose", w4: "that", odd: "4", why: "That can't start a non-defining clause (with commas). The others can." },
      { id: "b1-oo-street-lights", unit: "Unit 15 · City or Country?", w1: "wildlife", w2: "valley", w3: "street lights", w4: "bugs", odd: "3", why: "Street lights are artificial. The others are part of the natural world." },
      { id: "b1-oo-open-spaces", unit: "Unit 15 · City or Country?", w1: "pollution", w2: "ruins", w3: "open spaces", w4: "facilities", odd: "3", why: "Open spaces are natural. The others are part of the artificial world." },
      { id: "b1-oo-catch-up-with", unit: "Unit 15 · City or Country?", w1: "move out", w2: "stay in", w3: "catch up with", w4: "show around", odd: "3", why: "Catch up with has three parts. The others have two parts." },
      { id: "b1-oo-red-carpet", unit: "Unit 16 · Lights, Camera, Action!", w1: "animated film", w2: "musical", w3: "red carpet", w4: "feature film", odd: "3", why: "The red carpet is where the stars walk. The others are kinds of film." },
      { id: "b1-oo-appear", unit: "Unit 16 · Lights, Camera, Action!", w1: "explain", w2: "suggest", w3: "appear", w4: "insist", odd: "3", why: "Appear isn't a reporting verb. The others are reporting verbs." },
      { id: "b1-oo-soundtrack", unit: "Unit 16 · Lights, Camera, Action!", w1: "director", w2: "soundtrack", w3: "paparazzi", w4: "actor", odd: "2", why: "A soundtrack is the music of a film. The others are people." },
      { id: "b1-oo-remind", unit: "Unit 17 · Getting the Message", w1: "apologise", w2: "complain", w3: "remind", w4: "warn", odd: "3", why: "Remind sb TO do something. The others take a preposition: apologise for, complain about, warn sb about." },
      { id: "b1-oo-face-to-face", unit: "Unit 17 · Getting the Message", w1: "post", w2: "tweet", w3: "face to face", w4: "comment", odd: "3", why: "Face to face = you meet the person. You do the others online." },
      { id: "b1-oo-1219-very", unit: "Unit 17 \u00b7 Getting the Message", w1: "fairly", w2: "pretty", w3: "very", w4: "reasonably", odd: "3", why: "Very makes an adjective stronger. The others make it a little weaker." },
      { id: "b1-oo-1219-did-you-live", unit: "Unit 17 \u00b7 Getting the Message", w1: "if he wrote", w2: "where I lived", w3: "did you live", w4: "whether I had lost", odd: "3", why: "Did you live is a direct question. The others are reported questions (statement word order)." },
      { id: "b1-oo-1219-charming", unit: "Unit 18 \u00b7 We Love Celebs!", w1: "rude", w2: "nasty", w3: "charming", w4: "annoyed", odd: "3", why: "Charming is positive. The others are negative." },
      { id: "b1-oo-1219-unless", unit: "Unit 18 \u00b7 We Love Celebs!", w1: "despite", w2: "instead of", w3: "unless", w4: "because of", odd: "3", why: "Unless is followed by a clause. The others are followed by a noun or -ing." },
      { id: "b1-oo-1219-i-cut-my-hair", unit: "Unit 18 \u00b7 We Love Celebs!", w1: "I had my hair cut", w2: "I had my nails painted", w3: "I cut my hair", w4: "I had my car serviced", odd: "3", why: "I cut my hair = I did it myself. In the others, someone else did it for me." }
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
