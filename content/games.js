/* Warm Up: the games on the home screen (the first nine in a 3 x 3 grid, the rest in rows below).
   first: true = highlighted in "First lesson" mode (good with strangers). sticker = a label always shown on the card.
   trains: what the game practises (a small note on its card).
   hidden: true = not in any menu (home, phone, teacher screen); the game, its lists and direct links still work
     (Article Showdown, Pin It! and Now or Always? are played through Grammar Gym, which uses their lists).
   grammar: true = in the GRAMMAR GAMES section (numbered G1, G2...; key G then the number, G then 0 = G10).
   levels: [from, to] = level numbers the game is made for (0 = Beginner ... 6 = IELTS 3). Outside them the card is grey and does not open.
   skills: which skill menus the game appears in (ids from WU.SKILLS below). Every game needs at least one.
   added: 'YYYY-MM-DD' = when the game was added. Games added in the last WU.NEW_DAYS days get a NEW badge and go first.
   unit: 'Unit 9 · Feeling Good' = the coursebook material the game reviews (shown on the card); or a list, one per level (0-6).
   preview: ['word', 'word', ...] = words for the card's animated preview (games without a drawn preview). */
window.WU = window.WU || {}; WU.content = WU.content || {};
/* The home screen is a skill menu: pick what to train today, then pick a game. */
WU.SKILLS = [
  { id: 'vocab', name: 'Vocabulary', hook: 'Words from your lessons', color: '#c6ff00' },
  { id: 'grammar', name: 'Grammar', hook: 'One grammar point, fast', color: '#3d6bff' },
  { id: 'speaking', name: 'Speaking', hook: 'Talk, ask, argue, move', color: '#ff4fc3' },
  { id: 'reading', name: 'Reading', hook: 'Read fast, find, react', color: '#ffe600' },
  { id: 'writing', name: 'Writing', hook: 'Spell, build, write', color: '#00e5c7' }
];
WU.NEW_DAYS = 14;
WU.content.games = [
  { id: 'bomb', skills: ['vocab', 'speaking'], name: 'The Bomb', hook: "Say a word. Pass it on. Don't be holding it.", trains: 'Vocabulary by topic · fast speaking', color: '#c6ff00', first: true },
  { id: 'slot', skills: ['speaking'], name: 'Slot Machine of Chaos', hook: 'Three reels. One ridiculous talk.', trains: 'Fluency · speaking at length', color: '#ff5a1f', first: true },
  { id: 'hotseat', skills: ['vocab', 'speaking'], name: 'Hot Seat', hook: 'Back to the board. The class describes.', trains: 'Describing · paraphrasing', color: '#ff4fc3' },
  { id: 'tug', skills: ['speaking'], name: 'Tug of War', hook: 'Two teams. Good reasons pull the rope.', trains: 'Giving reasons · persuading', color: '#3d6bff', first: true },
  { id: 'dice', skills: ['speaking', 'writing'], name: 'Story Dice', hook: 'Roll the pictures. Build one story.', trains: 'Storytelling · past simple · linking words', color: '#c6ff00' },
  { id: 'chain', skills: ['vocab', 'writing'], name: 'Word Chain', hook: 'The last letter starts the next word.', trains: 'Vocabulary recall · spelling', color: '#ff5a1f' },
  { id: 'names', skills: ['speaking'], name: 'Name Wall', hook: 'Meet everyone. Then remember every name.', trains: 'Introducing yourself · he / she likes...', color: '#ff4fc3', first: true, sticker: 'ICEBREAKER' },
  { id: 'standup', skills: ['speaking'], name: 'Stand Up If...', hook: 'True for you? Stand up and tell us more.', trains: 'Listening · saying more about yourself', color: '#ffe600', first: true, sticker: 'GET UP!' },
  { id: 'zones', skills: ['speaking'], name: 'Four Zones', hook: 'Pick an answer. Walk to its zone.', trains: 'Choosing & giving reasons', color: '#00e5c7', first: true, sticker: 'GET UP!' },
  { id: 'opinion', skills: ['speaking'], name: 'Opinion Line', hook: 'Agree or disagree? Stand on the line.', trains: 'Agreeing & disagreeing · justifying', color: '#ff5a1f', sticker: 'GET UP!', levels: [2, 6] },
  { id: 'findwho', skills: ['speaking', 'grammar'], name: 'Find Someone Who', hook: 'Walk, ask, find one YES and one NO.', trains: 'Questions & short answers', color: '#c6ff00', first: true, sticker: 'GET UP!' },
  { id: 'chat', skills: ['speaking'], name: 'Speed Chat', hook: 'One question. New partner. Again and again.', trains: 'Questions · short answers · reporting', color: '#ff4fc3', first: true, sticker: 'GET UP!' },
  { id: 'lostword', skills: ['speaking', 'vocab'], name: 'Lost Word', hook: 'Forgot the word? Find another way.', trains: 'Describing · simplifying · polite requests', color: '#00e5c7', added: '2026-11-18',
    levels: [1, 6], preview: ['SOMETHING', 'YOU USE', 'TO...'] },
  { id: 'partners', skills: ['vocab', 'speaking'], name: 'Word Partners', hook: 'One word. Find its partners. Use them.', trains: 'Collocations · phrases, not single words', color: '#00e5c7', added: '2026-11-18',
    preview: ['MAKE', 'A DECISION', 'TOUGH'] },
  { id: 'replies', skills: ['speaking'], name: 'Natural Replies', hook: 'Someone says it. Reply fast and naturally.', trains: 'Thanks · agreeing · short answers · reacting', color: '#ff4fc3', added: '2026-11-18',
    preview: ['I OWE', 'YOU', 'ONE!'] },
  { id: 'elias', skills: ['vocab', 'speaking'], name: 'Elias', hook: 'Explain it to your team. Fast. No gestures.', trains: 'Paraphrasing · explaining words · team race', color: '#3d6bff', added: '2026-11-18', levels: [2, 6],
    preview: ['EXPLAIN', 'GUESS', '+1', 'SKIP'] },
  { id: 'sentence', skills: ['grammar', 'writing'], name: 'Sentence Train', hook: 'Mixed-up words. Put every word in the right carriage!', trains: 'Word order · negatives · questions · long sentences', color: '#ff5a1f', added: '2026-11-23',
    preview: ['WHO', '+ DOES', '+ WHAT'] },
  { id: 'minute', skills: ['speaking'], name: 'Just a Minute', hook: "Talk without stopping. The class shouts 'Challenge!'", trains: 'Fluency · no hesitation, no repetition', color: '#ff5a1f', added: '2026-11-24',
    levels: [2, 6], preview: ['0:60', 'UMM...', 'CHALLENGE!'] },
  { id: 'roleplay', skills: ['speaking'], name: 'Role Play', hook: 'One scene. Everyone in the group plays a different role.', trains: 'Functional language · negotiating · staying in role', color: '#3d6bff', added: '2026-11-27',
    sticker: 'GROUPS', preview: ['ROLE 1', 'ROLE 2', 'TWIST!'] },
  /* ---------- Weekly games built from the taught lessons ---------- */
  { id: 'hunt', skills: ['reading', 'vocab'], name: 'Word Hunt', hook: 'Read the clue. Find the word in the grid!', trains: 'Reading clues · finding words', color: '#ffe600', added: '2026-11-15',
    unit: ['Unit 3 · My Home', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [0, 3], preview: ['FIND', 'TENNIS', 'B4'] },
  { id: 'vanish', skills: ['writing', 'grammar'], name: 'Vanishing Sentence', hook: 'Read it. Words vanish. Write it from memory!', trains: 'Writing from memory · spelling', color: '#00e5c7', added: '2026-11-15',
    unit: ['Unit 3 · My Home', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [0, 3], preview: ['I', '____', 'it', 'WRITE!'] },
  { id: 'shuffle', skills: ['reading'], name: 'Story Shuffle', hook: 'The lines are mixed up. Read them and put them in order!', trains: 'Reading for order · linking words · questions and answers', color: '#3d6bff', added: '2026-11-21',
    unit: ['Unit 3 · My Home', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [0, 3], preview: ['C', 'A', 'D', 'B', 'IN ORDER!'] },
  { id: 'vowels', skills: ['writing', 'vocab'], name: 'Lost Vowels', hook: 'The vowels are gone. Write the whole words!', trains: 'Spelling · words from your units', color: '#ff4fc3', added: '2026-11-21',
    unit: ['Unit 3 · My Home', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [0, 3], preview: ['W_DN_SD_Y', 'A E I O U', 'WEDNESDAY'] },
  { id: 'detective', skills: ['reading', 'writing', 'grammar'], name: 'Mistake Detective', hook: 'The text has mistakes. Find them. Write it right!', trains: 'Reading carefully · correcting mistakes · grammar from your units', color: '#ff3b3b', added: '2026-11-28',
    unit: ['Unit 3 · My Home', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [0, 3], preview: ['FIND', '3 MISTAKES', 'FOUND!'] },
  { id: 'clues', skills: ['reading', 'vocab'], name: 'Clue by Clue', hook: 'Read the clues. Guess early for more points!', trains: 'Reading clues · words from your units', color: '#ffe600', added: '2026-11-28',
    unit: ['Unit 3 · My Home', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [0, 3], preview: ['CLUE 1', 'CLUE 2', '5 POINTS', '?'] },
  { id: 'quickread', skills: ['reading'], name: 'Quick Read', hook: 'Read it fast. It vanishes. True or false?', trains: 'Reading for detail · true / false / not given', color: '#00e5c7', added: '2026-12-05',
    unit: ['', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [1, 3], preview: ['READ!', 'TRUE', 'FALSE', 'NOT GIVEN'] },
  { id: 'oddone', skills: ['vocab', 'reading'], name: 'Odd One Out', hook: 'Four words. One does not belong. Which one, and why?', trains: 'Word groups · reading carefully · giving reasons', color: '#c6ff00', added: '2026-12-07',
    unit: ['', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [1, 3], preview: ['1', '2', '3', '4', 'WHY?'] },
  { id: 'qmaker', skills: ['writing', 'grammar'], name: 'Question Maker', hook: 'Here is the answer. Write the question!', trains: 'Writing questions · question words · helping verbs', color: '#00e5c7', added: '2026-12-07',
    unit: ['', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [1, 3], preview: ['ANSWER', 'QUESTION?', 'WHEN DID...?'] },
  { id: 'sortit', skills: ['vocab', 'grammar'], name: 'Sort It!', hook: 'Left or right? Point fast and put every word in its group.', trains: 'Word groups · grammar forms · quick decisions', color: '#ff4fc3', added: '2026-12-07',
    unit: ['', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [1, 3], preview: ['◀ LEFT', 'RIGHT ▶', 'POINT!'] },
  { id: 'matchup', skills: ['reading'], name: 'Match Up', hook: 'Five beginnings, five endings. Match the halves!', trains: 'Reading for meaning · grammar in context', color: '#ffe600', added: '2026-12-07',
    unit: ['', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [1, 3], preview: ['1 ...', '... C', '1C 2A'] },
  { id: 'snowman', skills: ['writing', 'vocab'], name: 'Melting Snowman', hook: 'Guess the letters before the snowman melts!', trains: 'Spelling · words from your units', color: '#8fdcff', added: '2026-12-12',
    unit: ['Unit 3 · My Home', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [0, 3], preview: ['S _ O W M _ N', 'A B C', 'SAVED!'] },
  { id: 'letters', skills: ['writing', 'vocab'], name: 'Letter Race', hook: 'One letter, five topics. Write a word for each, fast!', trains: 'Writing words from your units · spelling · first letters', color: '#ff9a1f', added: '2026-12-12',
    unit: ['Unit 3 · My Home', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [0, 3], preview: ['B', 'COLOURS', 'FAMILY', 'GO!'] },
  { id: 'dictation', skills: ['reading', 'writing'], name: 'Running Dictation', hook: 'The runner reads and remembers. The writer writes it down!', trains: 'Reading to remember · spelling · whole sentences', color: '#33c24d', added: '2026-12-12',
    unit: ['Unit 3 · My Home', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [0, 3], preview: ['PEEK!', 'RUN', 'WRITE', 'SWAP!'] },
  { id: 'adjfit', skills: ['vocab'], name: 'Adjective Fit', hook: 'One noun, four adjectives. Which ones fit?', trains: 'Adjectives · noun + adjective partners · topics', color: '#ff9a1f', added: '2026-12-18',
    preview: ['___ SOUP', 'HOT ✓', 'TALL ✗'] },
  { id: 'memory', skills: ['reading', 'vocab'], name: 'Memory Match', hook: 'Twelve cards face down. Tap two. Find the pairs!', trains: 'Reading words and meanings · remembering · matching', color: '#ff7ad9', added: '2026-12-19',
    unit: ['Unit 3 · My Home', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [0, 3], preview: ['?', 'JUDGES', '= THEY CHOOSE', 'PAIR!'] },
  { id: 'bingo', skills: ['reading', 'writing'], name: 'Clue Bingo', hook: 'Write your grid. Read the clues. Cross out. BINGO!', trains: 'Reading definitions · writing words from your units', color: '#00b3a4', added: '2026-12-19',
    unit: ['Unit 4 · My Things', 'Unit 17 · What Are You Watching?', 'Unit 18 · The World of Work', 'Unit 18 · We Love Celebs!'], levels: [0, 3], preview: ['CLUE 3', 'VET', 'BINGO!'] },
  { id: 'gapfill', skills: ['reading', 'grammar'], name: 'Fill the Gaps', hook: 'A text with gaps. Tap a word, tap its gap!', trains: 'Reading for meaning · grammar in a text · word bank', color: '#7a5cff', added: '2026-12-19',
    unit: ['Unit 3 · My Home', 'Unit 17 · What Are You Watching?', 'Unit 17 · Talented', 'Unit 18 · We Love Celebs!'], levels: [0, 3], preview: ['THERE ___', 'ARE', '✓'] },
  /* ---------- Grammar games: one grammar point each (in the Grammar menu) ---------- */
  { id: 'articles', skills: ['grammar'], grammar: true, hidden: true, name: 'Article Showdown', hook: '3, 2, 1... fingers up: a, an, the or nothing?', trains: 'Articles: a / an / the / no article', color: '#c6ff00' },
  { id: 'flash', skills: ['grammar'], grammar: true, name: 'Flash Room', hook: "Look fast. It's gone. What was there?", trains: 'There is / There are · was / were', color: '#00e5c7', levels: [0, 3] },
  { id: 'nearfar', skills: ['grammar'], grammar: true, name: 'Near & Far', hook: 'Close or far? One or many? Say it right.', trains: 'this / that / these / those', color: '#ffe600', levels: [0, 2] },
  { id: 'where', skills: ['grammar'], grammar: true, name: 'Hide & Seek Cat', hook: 'The cat moves. Where is it now?', trains: 'Prepositions of place & movement', color: '#ff4fc3', levels: [0, 3] },
  { id: 'volcano', skills: ['grammar'], grammar: true, name: 'Verb Volcano', hook: 'Say the forms before it erupts!', trains: 'Irregular verbs: past simple · past participle', color: '#ff5a1f', levels: [1, 6] },
  { id: 'timemachine', skills: ['grammar'], grammar: true, name: 'Time Machine', hook: 'Who? Do what? When? Build the sentence.', trains: 'Tenses, one family at a time', color: '#3d6bff' },
  { id: 'domino', skills: ['grammar'], grammar: true, name: 'Domino Effect', hook: 'Every result starts the next "If..."', trains: 'Conditionals: 1st, 2nd, 3rd, mixed (by level)', color: '#c6ff00', levels: [2, 6] },
  { id: 'pinit', skills: ['grammar'], grammar: true, hidden: true, name: 'Pin It!', hook: 'At, on or in? 3, 2, 1... fingers up!', trains: 'Prepositions of time & place: at / on / in', color: '#33c24d', levels: [0, 3] },
  { id: 'sticky', skills: ['grammar'], grammar: true, name: 'Sticky Words', hook: 'Team race: the right preposition, fast!', trains: 'Dependent prepositions · fixed phrases', color: '#ffe600', levels: [3, 6] },
  { id: 'phrasal', skills: ['grammar'], grammar: true, name: 'Phrasal Roulette', hook: 'Spin a phrasal verb. Explain it. Use it.', trains: 'Phrasal verbs: meaning and use', color: '#ff5a1f', levels: [2, 6] },
  { id: 'nowing', skills: ['grammar'], grammar: true, hidden: true, name: 'Now or Always?', hook: 'Happening now or every day? Show me!', trains: 'Present continuous vs simple · -ing traps', color: '#ff4fc3', levels: [0, 2], added: '2026-12-11' },
  { id: 'ggym', skills: ['grammar'], grammar: true, name: 'Grammar Gym', hook: 'Pick the grammar. Then 3, 2, 1... fingers up!', trains: 'Every small grammar point in one game: you choose', color: '#3d6bff', added: '2026-12-11' }
];
