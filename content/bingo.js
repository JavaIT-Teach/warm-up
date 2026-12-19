/* Warm Up: content for CLUE BINGO (reading + writing). Twelve words from the taught units are on the board.
   Everyone copies some of them into a grid on paper (3 x 2 at Beginner, 3 x 3 from Elementary). Then clues come one by one:
   read the clue, find the word, cross it out if it is in your grid. A full line (Beginner: the whole grid) = BINGO!
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-19).
   items[level]: { id, unit, word, clue, pic }
     word = the word on the board. clue = what the board shows (a definition or a sentence with ___ for the word).
     pic = a picture with the clue (Beginner and Elementary; empty = none).
   A game takes 12 words of the level (new ones first). Words come only from units every group at the level has been taught.
   id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.bingo = [
  /* ---------- 0. Beginner (A1): Unit 2 My Family, Unit 3 My Home, Unit 4 My Things ---------- */
  {
    items: [
      { id: 'bg0-1219-bed', unit: 'Unit 3 · My Home', word: 'bed', clue: 'You sleep in it.', pic: 'bed' },
      { id: 'bg0-1219-bath', unit: 'Unit 3 · My Home', word: 'bath', clue: "It's in the bathroom. It's big. Water!", pic: 'bath' },
      { id: 'bg0-1219-window', unit: 'Unit 3 · My Home', word: 'window', clue: "It's in the wall. Look out!", pic: 'window' },
      { id: 'bg0-1219-door', unit: 'Unit 3 · My Home', word: 'door', clue: 'Open it and go into the room.', pic: 'door' },
      { id: 'bg0-1219-clock', unit: 'Unit 3 · My Home', word: 'clock', clue: "It's on the wall. Tick tock!", pic: 'clock' },
      { id: 'bg0-1219-chair', unit: 'Unit 3 · My Home', word: 'chair', clue: 'Sit on it.', pic: 'chair' },
      { id: 'bg0-1219-shower', unit: 'Unit 3 · My Home', word: 'shower', clue: "It's in the bathroom. It isn't a bath.", pic: 'shower' },
      { id: 'bg0-1219-kitchen', unit: 'Unit 3 · My Home', word: 'kitchen', clue: 'A room. Mum makes food in it.', pic: 'pan' },
      { id: 'bg0-1219-keys', unit: 'Unit 4 · My Things', word: 'keys', clue: 'Open the door with them.', pic: 'key' },
      { id: 'bg0-1219-wallet', unit: 'Unit 4 · My Things', word: 'wallet', clue: 'Your money is in it.', pic: 'wallet' },
      { id: 'bg0-1219-gloves', unit: 'Unit 4 · My Things', word: 'gloves', clue: "They're on your hands. It's cold!", pic: 'gloves' },
      { id: 'bg0-1219-banana', unit: 'Unit 4 · My Things', word: 'banana', clue: "It's long and yellow. Eat it!", pic: 'banana' },
      { id: 'bg0-1219-bottle', unit: 'Unit 4 · My Things', word: 'water bottle', clue: 'Water is in it. It is in your bag.', pic: 'bottle' },
      { id: 'bg0-1219-ruler', unit: 'Unit 4 · My Things', word: 'ruler', clue: "It's long. It's in my pencil case.", pic: 'ruler' },
      { id: 'bg0-1219-dirty', unit: 'Unit 4 · My Things', word: 'dirty', clue: "It isn't clean.", pic: '' },
      { id: 'bg0-1219-new', unit: 'Unit 4 · My Things', word: 'new', clue: "It isn't old.", pic: '' },
      { id: 'bg0-1219-brother', unit: 'Unit 2 · My Family', word: 'brother', clue: "Your mum and dad's son. He isn't you!", pic: 'brother' },
      { id: 'bg0-1219-tired', unit: 'Unit 2 · My Family', word: 'tired', clue: 'I want my bed!', pic: '' }
    ]
  },
  /* ---------- 1. Elementary (A2): Unit 16 Amazing Animals, Unit 17 What Are You Watching? ---------- */
  {
    items: [
      { id: 'bg1-1219-remote', unit: 'Unit 17 · What Are You Watching?', word: 'remote control', clue: 'You use it to change the channel.', pic: 'TV' },
      { id: 'bg1-1219-channel', unit: 'Unit 17 · What Are You Watching?', word: 'channel', clue: 'BBC One is a TV ___.', pic: '' },
      { id: 'bg1-1219-cartoon', unit: 'Unit 17 · What Are You Watching?', word: 'cartoon', clue: 'A film with drawings. Children love it.', pic: '' },
      { id: 'bg1-1219-news', unit: 'Unit 17 · What Are You Watching?', word: 'the news', clue: 'It tells you what is happening in the world.', pic: '' },
      { id: 'bg1-1219-quiz', unit: 'Unit 17 · What Are You Watching?', word: 'quiz show', clue: 'People answer questions on it and win prizes.', pic: '' },
      { id: 'bg1-1219-series', unit: 'Unit 17 · What Are You Watching?', word: 'series', clue: 'A programme with many parts, one every week.', pic: '' },
      { id: 'bg1-1219-live', unit: 'Unit 17 · What Are You Watching?', word: 'live', clue: 'You watch it at the same time as it happens.', pic: '' },
      { id: 'bg1-1219-audience', unit: 'Unit 17 · What Are You Watching?', word: 'audience', clue: 'The people who watch a show in the studio.', pic: '' },
      { id: 'bg1-1219-judges', unit: 'Unit 17 · What Are You Watching?', word: 'judges', clue: 'They decide who wins the competition.', pic: '' },
      { id: 'bg1-1219-runnerup', unit: 'Unit 17 · What Are You Watching?', word: 'runner-up', clue: 'The person in second place.', pic: '' },
      { id: 'bg1-1219-stage', unit: 'Unit 17 · What Are You Watching?', word: 'stage', clue: 'Performers stand on it.', pic: 'microphone' },
      { id: 'bg1-1219-prize', unit: 'Unit 17 · What Are You Watching?', word: 'prize', clue: 'The winner gets it.', pic: 'trophy' },
      { id: 'bg1-1219-fan', unit: 'Unit 17 · What Are You Watching?', word: 'fan', clue: 'Someone who loves a star or a team.', pic: '' },
      { id: 'bg1-1219-guidedog', unit: 'Unit 16 · Amazing Animals', word: 'guide dog', clue: 'It helps blind people cross the road.', pic: 'dog' },
      { id: 'bg1-1219-helicopter', unit: 'Unit 16 · Amazing Animals', word: 'helicopter', clue: 'Lifeguard dogs jump from it into the sea.', pic: 'helicopter' },
      { id: 'bg1-1219-lookafter', unit: 'Unit 16 · Amazing Animals', word: 'look after', clue: 'Feed your pet and keep it clean: you ___ it.', pic: '' },
      { id: 'bg1-1219-pickup', unit: 'Unit 16 · Amazing Animals', word: 'pick up', clue: 'Take something from the floor.', pic: '' },
      { id: 'bg1-1219-turnoff', unit: 'Unit 16 · Amazing Animals', word: 'turn off', clue: 'Do this to the TV before you go to bed.', pic: '' }
    ]
  },
  /* ---------- 2. Pre-Intermediate (B1): Unit 17 Talented, Unit 18 The World of Work ---------- */
  {
    items: [
      { id: 'bg2-1219-architect', unit: 'Unit 18 · The World of Work', word: 'architect', clue: 'This person designs buildings.', pic: '' },
      { id: 'bg2-1219-vet', unit: 'Unit 18 · The World of Work', word: 'vet', clue: 'This person looks after sick animals.', pic: '' },
      { id: 'bg2-1219-pharmacist', unit: 'Unit 18 · The World of Work', word: 'pharmacist', clue: 'You get your medicine from this person.', pic: '' },
      { id: 'bg2-1219-lawyer', unit: 'Unit 18 · The World of Work', word: 'lawyer', clue: 'You need one when you have a problem with the law.', pic: '' },
      { id: 'bg2-1219-hairdresser', unit: 'Unit 18 · The World of Work', word: 'hairdresser', clue: 'This person cuts and colours your hair.', pic: '' },
      { id: 'bg2-1219-journalist', unit: 'Unit 18 · The World of Work', word: 'journalist', clue: 'This person writes for a newspaper or a news website.', pic: '' },
      { id: 'bg2-1219-babysitter', unit: 'Unit 18 · The World of Work', word: 'babysitter', clue: 'This person looks after children while the parents are out.', pic: '' },
      { id: 'bg2-1219-firefighter', unit: 'Unit 18 · The World of Work', word: 'firefighter', clue: 'This person puts out fires.', pic: '' },
      { id: 'bg2-1219-coach', unit: 'Unit 18 · The World of Work', word: 'coach', clue: 'This person trains a sports team.', pic: '' },
      { id: 'bg2-1219-presenter', unit: 'Unit 18 · The World of Work', word: 'presenter', clue: 'This person introduces a TV programme.', pic: '' },
      { id: 'bg2-1219-receptionist', unit: 'Unit 18 · The World of Work', word: 'receptionist', clue: 'The first person you meet at the desk of a hotel.', pic: '' },
      { id: 'bg2-1219-goalkeeper', unit: 'Unit 18 · The World of Work', word: 'goalkeeper', clue: 'The football player who stands in the goal.', pic: '' },
      { id: 'bg2-1219-degree', unit: 'Unit 18 · The World of Work', word: 'degree', clue: 'You get it when you finish university.', pic: '' },
      { id: 'bg2-1219-painful', unit: 'Unit 17 · Talented', word: 'painful', clue: 'Ouch! It hurts.', pic: '' },
      { id: 'bg2-1219-peaceful', unit: 'Unit 17 · Talented', word: 'peaceful', clue: 'Calm and quiet.', pic: '' },
      { id: 'bg2-1219-stressful', unit: 'Unit 17 · Talented', word: 'stressful', clue: 'It makes you feel worried and tense.', pic: '' },
      { id: 'bg2-1219-warned', unit: 'Unit 17 · Talented', word: 'warned', clue: '"Don\'t touch it!" She ___ me not to touch it.', pic: '' },
      { id: 'bg2-1219-reminded', unit: 'Unit 17 · Talented', word: 'reminded', clue: '"Don\'t forget your keys!" He ___ me to take my keys.', pic: '' }
    ]
  },
  /* ---------- 3. Intermediate (B1+): Unit 17 Getting the Message, Unit 18 We Love Celebs! ---------- */
  {
    items: [
      { id: 'bg3-1219-curious', unit: 'Unit 18 · We Love Celebs!', word: 'curious', clue: 'You want to know about everything.', pic: '' },
      { id: 'bg3-1219-lonely', unit: 'Unit 18 · We Love Celebs!', word: 'lonely', clue: 'You feel sad because you are alone.', pic: '' },
      { id: 'bg3-1219-shy', unit: 'Unit 18 · We Love Celebs!', word: 'shy', clue: 'You feel nervous when you meet new people.', pic: '' },
      { id: 'bg3-1219-charming', unit: 'Unit 18 · We Love Celebs!', word: 'charming', clue: 'Easy to like: pleasant and polite.', pic: '' },
      { id: 'bg3-1219-delighted', unit: 'Unit 18 · We Love Celebs!', word: 'delighted', clue: 'Very, very pleased.', pic: '' },
      { id: 'bg3-1219-rude', unit: 'Unit 18 · We Love Celebs!', word: 'rude', clue: 'Not polite at all.', pic: '' },
      { id: 'bg3-1219-annoyed', unit: 'Unit 18 · We Love Celebs!', word: 'annoyed', clue: 'A little bit angry.', pic: '' },
      { id: 'bg3-1219-nasty', unit: 'Unit 18 · We Love Celebs!', word: 'nasty', clue: 'Very unkind and unpleasant.', pic: '' },
      { id: 'bg3-1219-paparazzi', unit: 'Unit 18 · We Love Celebs!', word: 'paparazzi', clue: 'Photographers who follow famous people.', pic: '' },
      { id: 'bg3-1219-rolemodel', unit: 'Unit 18 · We Love Celebs!', word: 'role model', clue: 'A person young people want to be like.', pic: '' },
      { id: 'bg3-1219-mansion', unit: 'Unit 18 · We Love Celebs!', word: 'mansion', clue: 'A very big, expensive house.', pic: '' },
      { id: 'bg3-1219-unwell', unit: 'Unit 18 · We Love Celebs!', word: 'unwell', clue: 'Ill; not feeling good.', pic: '' },
      { id: 'bg3-1219-despite', unit: 'Unit 18 · We Love Celebs!', word: 'despite', clue: '___ the rain, the fans camped out all night.', pic: '' },
      { id: 'bg3-1219-unless', unit: 'Unit 18 · We Love Celebs!', word: 'unless', clue: "You can't go in ___ you have a ticket.", pic: '' },
      { id: 'bg3-1219-insteadof', unit: 'Unit 18 · We Love Celebs!', word: 'instead of', clue: 'She had a salad ___ chips.', pic: '' },
      { id: 'bg3-1219-accordingto', unit: 'Unit 18 · We Love Celebs!', word: 'according to', clue: '___ the article, celebrities earn millions.', pic: '' },
      { id: 'bg3-1219-pretty', unit: 'Unit 17 · Getting the Message', word: 'pretty', clue: "Quite, not very: \"I'm ___ confident.\"", pic: '' },
      { id: 'bg3-1219-whether', unit: 'Unit 17 · Getting the Message', word: 'whether', clue: 'She asked ___ I had ever lost my phone. (not if)', pic: '' }
    ]
  },
  /* ---------- 4-6. IELTS: no groups yet ---------- */
  { items: [] }, { items: [] }, { items: [] }
];

WU.content.bingoScreen = {
  shared: {
    id: 'bingo-screen',
    tag: 'CLUE BINGO', unitShow: true, pics: false,
    grid: 9,
    write: 'Draw a grid with {n} boxes. Write {n} words from the board, one in each box!',
    writeSec: 75,
    clueLabel: 'CLUE',
    find: 'Find the word. Is it in your grid? Cross it out!',
    rule: 'A full line? Shout BINGO!',
    bingo: 'BINGO? Read your line!',
    calledLabel: 'CALLED',
    done: 'All the clues are out!',
    demo: 'TEACHER DEMO: together!', demoShow: false
  },
  levels: [
    { pics: true, grid: 6, writeSec: 90, demoShow: true, rule: 'All your words crossed out? Shout BINGO!', find: 'Find the word. Cross it out!' },
    { pics: true, writeSec: 80, demoShow: true },
    { writeSec: 70 },
    { writeSec: 60 },
    { writeSec: 60 },
    { writeSec: 50 },
    { writeSec: 50 }
  ]
};
