/* Warm Up: content for MELTING SNOWMAN (writing + vocabulary). A word from the taught units hides behind empty letter
   tiles. The class guesses letters (tap the board keyboard or type them); every wrong letter melts the snowman a bit.
   Find the word before he melts! Beginner and Elementary see a picture with the clue.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-12).
   words[level]: { id, unit, word, clue, pic }
     word = the word or short phrase (letters and spaces; ' and - show by themselves). clue = a short graded clue (shown).
     pic = a picture id from js/pictures.js (Beginner and Elementary; '' = none). unit = the taught unit (tag).
   Words come only from units every group at the level has been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.snowman = [
  /* ---------- 0. Beginner (A1): Unit 0 In the Classroom, Unit 1 All About Me, Unit 2 My Family, Unit 4 My Things (p. 28-29) ---------- */
  {
    words: [
      { id: 'sm0-pencil', unit: 'Unit 0 · In the Classroom', word: 'pencil', clue: "It's in my pencil case. It isn't a pen.", pic: 'pencil' },
      { id: 'sm0-apple', unit: 'Unit 0 · In the Classroom', word: 'apple', clue: "It's green or red. Mmm!", pic: 'apple' },
      { id: 'sm0-yellow', unit: 'Unit 0 · In the Classroom', word: 'yellow', clue: 'A colour. A banana is ___.', pic: 'c-yellow' },
      { id: 'sm0-teacher', unit: 'Unit 0 · In the Classroom', word: 'teacher', clue: "In the classroom. He or she isn't a student.", pic: 'teacher' },
      { id: 'sm0-phone', unit: 'Unit 1 · All About Me', word: 'phone', clue: "What's your ___ number?", pic: 'phone' },
      { id: 'sm0-chair', unit: 'Unit 1 · All About Me', word: 'chair', clue: 'In the classroom: a table and a ___.', pic: 'chair' },
      { id: 'sm0-camera', unit: 'Unit 1 · All About Me', word: 'camera', clue: "It's for photos.", pic: 'camera' },
      { id: 'sm0-watch', unit: 'Unit 1 · All About Me', word: 'watch', clue: 'A phone, a camera and a ___.', pic: 'watch' },
      { id: 'sm0-brother', unit: 'Unit 2 · My Family', word: 'brother', clue: "My mum's son. He isn't me!", pic: 'brother' },
      { id: 'sm0-sister', unit: 'Unit 2 · My Family', word: 'sister', clue: 'brother and ___', pic: 'sister' },
      { id: 'sm0-baby', unit: 'Unit 2 · My Family', word: 'baby', clue: 'He or she is one.', pic: 'baby' },
      { id: 'sm0-family', unit: 'Unit 2 · My Family', word: 'family', clue: 'My mum, my dad, my brother and me: my ___.', pic: 'family' },
      { id: 'sm0-hungry', unit: 'Unit 2 · My Family', word: 'hungry', clue: "I'm ___! Where's my chocolate?", pic: '' },
      { id: 'sm0-wallet', unit: 'Unit 4 · My Things', word: 'wallet', clue: "It's in my bag. It's brown or black.", pic: 'wallet' },
      { id: 'sm0-keys', unit: 'Unit 4 · My Things', word: 'keys', clue: 'In my bag: my wallet and my ___.', pic: 'key' },
      { id: 'sm0-banana', unit: 'Unit 4 · My Things', word: 'banana', clue: "It's yellow. Mmm!", pic: 'banana' },
      { id: 'sm0-gloves', unit: 'Unit 4 · My Things', word: 'gloves', clue: "I'm cold! I've got a hat and ___.", pic: 'gloves' },
      { id: 'sm0-scarf', unit: 'Unit 4 · My Things', word: 'scarf', clue: "I'm cold! I've got a coat and a ___.", pic: 'scarf' }
    ]
  },
  /* ---------- 1. Elementary (A2): Unit 13 Healthy Bodies, Unit 15 Mysteries in Nature, Unit 16 Amazing Animals (Part 1) ---------- */
  {
    words: [
      { id: 'sm1-headache', unit: 'Unit 13 · Healthy Bodies', word: 'headache', clue: "I've got a ___. You should go to bed and rest.", pic: '' },
      { id: 'sm1-temperature', unit: 'Unit 13 · Healthy Bodies', word: 'temperature', clue: "I'm very hot. I think I've got a ___.", pic: 'thermometer' },
      { id: 'sm1-keep-fit', unit: 'Unit 13 · Healthy Bodies', word: 'keep fit', clue: 'Run, swim and eat well to ___.', pic: '' },
      { id: 'sm1-island', unit: 'Unit 15 · Mysteries in Nature', word: 'island', clue: 'Land with water all around it.', pic: 'island' },
      { id: 'sm1-mountain', unit: 'Unit 15 · Mysteries in Nature', word: 'mountain', clue: 'It is very high. Chimgan is one.', pic: 'mountain' },
      { id: 'sm1-river', unit: 'Unit 15 · Mysteries in Nature', word: 'river', clue: 'Long water. The Amu Darya is one.', pic: '' },
      { id: 'sm1-cliff', unit: 'Unit 15 · Mysteries in Nature', word: 'cliff', clue: 'Very high land next to the sea.', pic: '' },
      { id: 'sm1-footprints', unit: 'Unit 15 · Mysteries in Nature', word: 'footprints', clue: 'The explorers saw big ones in the snow.', pic: '' },
      { id: 'sm1-foggy', unit: 'Unit 15 · Mysteries in Nature', word: 'foggy', clue: "It was ___, so Peter couldn't see the loch.", pic: '' },
      { id: 'sm1-windy', unit: 'Unit 15 · Mysteries in Nature', word: 'windy', clue: 'wind → ___ (weather)', pic: 'wind' },
      { id: 'sm1-sunny', unit: 'Unit 15 · Mysteries in Nature', word: 'sunny', clue: 'sun → ___ (weather)', pic: 'sun' },
      { id: 'sm1-monster', unit: 'Unit 15 · Mysteries in Nature', word: 'monster', clue: 'People say one lives in Loch Ness.', pic: '' },
      { id: 'sm1-monkey', unit: 'Unit 16 · Amazing Animals', word: 'monkey', clue: 'A wild animal. It climbs trees and eats bananas.', pic: 'monkey' },
      { id: 'sm1-elephant', unit: 'Unit 16 · Amazing Animals', word: 'elephant', clue: 'A very big wild animal. It can move heavy things.', pic: 'elephant' },
      { id: 'sm1-rabbit', unit: 'Unit 16 · Amazing Animals', word: 'rabbit', clue: 'A pet or a farm animal with long ears.', pic: 'rabbit' },
      { id: 'sm1-chicken', unit: 'Unit 16 · Amazing Animals', word: 'chicken', clue: 'A farm animal. It gives us eggs.', pic: 'chicken' },
      { id: 'sm1-bear', unit: 'Unit 16 · Amazing Animals', word: 'bear', clue: 'The mother ___ pulled the lion off Jack.', pic: 'bear' },
      { id: 'sm1-insect', unit: 'Unit 16 · Amazing Animals', word: 'insect', clue: 'A very small animal with six legs.', pic: 'ant' }
    ]
  },
  /* ---------- 2. Pre-Intermediate (B1): Unit 16 Amazing Science, Unit 17 Talented (Part 1) ---------- */
  {
    words: [
      { id: 'sm2-experiment', unit: 'Unit 16 · Amazing Science', word: 'experiment', clue: 'Scientists carry one out to find the answer.', pic: '' },
      { id: 'sm2-scientist', unit: 'Unit 16 · Amazing Science', word: 'scientist', clue: 'science → a person: a ___', pic: '' },
      { id: 'sm2-electricity', unit: 'Unit 16 · Amazing Science', word: 'electricity', clue: 'Your phone needs it. A lamp needs it.', pic: '' },
      { id: 'sm2-achievement', unit: 'Unit 16 · Amazing Science', word: 'achievement', clue: 'Something great you did after a lot of work.', pic: '' },
      { id: 'sm2-stir', unit: 'Unit 16 · Amazing Science', word: 'stir', clue: 'Move a spoon round and round in your tea.', pic: '' },
      { id: 'sm2-shake', unit: 'Unit 16 · Amazing Science', word: 'shake', clue: 'Move a bottle up and down fast.', pic: '' },
      { id: 'sm2-wrap', unit: 'Unit 16 · Amazing Science', word: 'wrap', clue: 'Cover a present with paper.', pic: '' },
      { id: 'sm2-float', unit: 'Unit 16 · Amazing Science', word: 'float', clue: 'Stay on top of the water (or in the air!).', pic: '' },
      { id: 'sm2-work-out', unit: 'Unit 16 · Amazing Science', word: 'work out', clue: 'Find the answer (a phrasal verb).', pic: '' },
      { id: 'sm2-gallery', unit: 'Unit 17 · Talented', word: 'gallery', clue: 'A place where people go to see art.', pic: '' },
      { id: 'sm2-sculpture', unit: 'Unit 17 · Talented', word: 'sculpture', clue: 'Art made from stone, metal or wood.', pic: '' },
      { id: 'sm2-novel', unit: 'Unit 17 · Talented', word: 'novel', clue: 'A long book about people and events that are not real.', pic: '' },
      { id: 'sm2-biography', unit: 'Unit 17 · Talented', word: 'biography', clue: "The true story of someone's life.", pic: '' },
      { id: 'sm2-audience', unit: 'Unit 17 · Talented', word: 'audience', clue: 'The people who watch a show or a film.', pic: '' },
      { id: 'sm2-poetry', unit: 'Unit 17 · Talented', word: 'poetry', clue: 'What a poet writes.', pic: '' },
      { id: 'sm2-ghostwriter', unit: 'Unit 17 · Talented', word: 'ghostwriter', clue: 'This person writes a book for a famous person.', pic: '' },
      { id: 'sm2-stunt-double', unit: 'Unit 17 · Talented', word: 'stunt double', clue: 'Does the dangerous actions in a film for the star.', pic: '' },
      { id: 'sm2-talented', unit: 'Unit 17 · Talented', word: 'talented', clue: 'With a natural ability to do something well.', pic: '' }
    ]
  },
  /* ---------- 3. Intermediate (B1+): Unit 16 Lights, Camera, Action!, Unit 17 Getting the Message (Part 1) ---------- */
  {
    words: [
      { id: 'sm3-soundtrack', unit: 'Unit 16 · Lights, Camera, Action!', word: 'soundtrack', clue: 'The music of a film.', pic: '' },
      { id: 'sm3-director', unit: 'Unit 16 · Lights, Camera, Action!', word: 'director', clue: 'The person in charge of making a film.', pic: '' },
      { id: 'sm3-performance', unit: 'Unit 16 · Lights, Camera, Action!', word: 'performance', clue: 'How well an actor plays a role.', pic: '' },
      { id: 'sm3-animated', unit: 'Unit 16 · Lights, Camera, Action!', word: 'animated', clue: 'A film made with drawings or computer pictures: an ___ film.', pic: '' },
      { id: 'sm3-musical', unit: 'Unit 16 · Lights, Camera, Action!', word: 'musical', clue: 'A film or show where the actors sing.', pic: '' },
      { id: 'sm3-red-carpet', unit: 'Unit 16 · Lights, Camera, Action!', word: 'red carpet', clue: 'Film stars walk on it when a new film comes out.', pic: '' },
      { id: 'sm3-paparazzi', unit: 'Unit 16 · Lights, Camera, Action!', word: 'paparazzi', clue: 'Photographers who follow famous people.', pic: '' },
      { id: 'sm3-lead-role', unit: 'Unit 16 · Lights, Camera, Action!', word: 'lead role', clue: 'The most important part in a film.', pic: '' },
      { id: 'sm3-come-out', unit: 'Unit 16 · Lights, Camera, Action!', word: 'come out', clue: 'A new film does this: it becomes available.', pic: '' },
      { id: 'sm3-apologise', unit: 'Unit 17 · Getting the Message', word: 'apologise', clue: 'Say sorry for something you did wrong.', pic: '' },
      { id: 'sm3-complain', unit: 'Unit 17 · Getting the Message', word: 'complain', clue: 'Say you are not happy about something.', pic: '' },
      { id: 'sm3-remind', unit: 'Unit 17 · Getting the Message', word: 'remind', clue: 'Help someone not to forget something.', pic: '' },
      { id: 'sm3-promise', unit: 'Unit 17 · Getting the Message', word: 'promise', clue: 'Say you will really do something.', pic: '' },
      { id: 'sm3-warn', unit: 'Unit 17 · Getting the Message', word: 'warn', clue: 'Tell someone about a danger.', pic: '' },
      { id: 'sm3-wonder', unit: 'Unit 17 · Getting the Message', word: 'wonder', clue: 'Ask yourself about something: I ___ why...', pic: '' },
      { id: 'sm3-disagree', unit: 'Unit 17 · Getting the Message', word: 'disagree', clue: 'Have a different opinion.', pic: '' },
      { id: 'sm3-keep-in-touch', unit: 'Unit 17 · Getting the Message', word: 'keep in touch', clue: 'Stay in contact with friends.', pic: '' },
      { id: 'sm3-message-in-a-bottle', unit: 'Unit 17 · Getting the Message', word: 'message in a bottle', clue: 'Earl Willard found one from 1906.', pic: '' }
    ]
  },
  /* ---------- 4. IELTS 1: no groups at this level yet ---------- */
  { words: [] },
  /* ---------- 5. IELTS 2: no groups at this level yet ---------- */
  { words: [] },
  /* ---------- 6. IELTS 3: no groups at this level yet ---------- */
  { words: [] }
];
/* Screen text & timing, per level. */
WU.content.snowmanScreen = {
  shared: {
    id: 'snowman-screen',
    tag: 'MELTING SNOWMAN', unitShow: true, pics: false,
    task: 'Guess a letter! Save the snowman!',
    clueLabel: 'CLUE',
    melts: 6, freeFirst: false,
    win: 'SAVED!', lose: 'MELTED!',
    after: 'Everyone: write the word. Check your spelling!',
    meltLabel: 'MELTED',
    demo: 'TEACHER DEMO: together!', demoShow: false
  },
  levels: [
    { pics: true, melts: 8, freeFirst: true, demoShow: true, after: 'Write the word. Check!' },
    { pics: true, melts: 7, freeFirst: true },
    { melts: 6 },
    { melts: 6 },
    { melts: 5 },
    { melts: 5 },
    { melts: 4 }
  ]
};
