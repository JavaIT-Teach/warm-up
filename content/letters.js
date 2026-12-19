/* Warm Up: content for LETTER RACE (writing + vocabulary). The board spins a letter and shows 4-5 topics from the taught
   units. Teams write one word for each topic that starts with that letter before the time bar runs out. Then the topics
   are checked one by one: the board shows the unit words that fit (examples; any other good word counts too).
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-12; topped up 2026-12-19).
   cats[level]: { id, unit, cat, words }
     cat = the topic (shown). words = words and short phrases from the unit that fit, comma between (the examples on the
     board and the words the phone accepts). unit = the taught unit (tag).
   Words come only from units every group at the level has been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.letters = [
  /* ---------- 0. Beginner (A1): Unit 0 In the Classroom, Unit 1 All About Me, Unit 2 My Family, Unit 4 My Things (p. 28-29); Unit 3 My Home, Unit 4 p. 30-31 (added 2026-12-19) ---------- */
  {
    cats: [
      { id: 'lr0-colours', unit: 'Unit 0 · In the Classroom', cat: 'Colours', words: 'black, blue, brown, green, grey, orange, red, white, yellow' },
      { id: 'lr0-classroom', unit: 'Unit 0 · In the Classroom', cat: 'In the classroom', words: 'apple, bag, board, book, boy, chair, desk, girl, orange, pen, pencil, pencil case, picture, rubber, ruler, student, table, teacher' },
      { id: 'lr0-days-months', unit: 'Unit 0 · In the Classroom', cat: 'Days and months', words: 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday, January, February, March, April, May, June, July, August, September, October, November, December' },
      { id: 'lr0-numbers', unit: 'Unit 0 · In the Classroom', cat: 'Numbers 1-20', words: 'one, two, three, four, five, six, seven, eight, nine, ten, eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty' },
      { id: 'lr0-countries', unit: 'Unit 1 · All About Me', cat: 'Countries', words: 'Argentina, Brazil, China, England, Italy, Kazakhstan, Mexico, Russia, Spain, Turkey, Uzbekistan' },
      { id: 'lr0-nationalities', unit: 'Unit 1 · All About Me', cat: 'Nationalities', words: 'Argentinian, Brazilian, Chinese, English, Italian, Mexican, Russian, Spanish, Turkish, Uzbek' },
      { id: 'lr0-family', unit: 'Unit 2 · My Family', cat: 'Family', words: 'baby, brother, child, children, dad, daughter, family, father, husband, mother, mum, parents, sister, son, wife' },
      { id: 'lr0-feelings', unit: 'Unit 2 · My Family', cat: 'How do you feel?', words: 'angry, bored, cold, happy, hot, hungry, sad, tired' },
      { id: 'lr0-bag', unit: 'Unit 4 · My Things', cat: 'In my bag', words: 'banana, book, camera, chocolate, coat, football, gloves, hat, keys, pen, pencil, phone, scarf, wallet, watch, water bottle' },
      { id: 'lr0-1219-rooms', unit: 'Unit 3 · My Home', cat: 'Rooms in a home', words: 'bathroom, bedroom, dining room, hall, kitchen, living room, toilet' },
      { id: 'lr0-1219-room-things', unit: 'Unit 3 · My Home', cat: 'In my room', words: 'bath, bed, board game, bookcase, chair, clock, clothes, computer, desk, door, floor, guitar, pet fish, poster, shower, table, television, toys, TV, wall, window' },
      { id: 'lr0-1219-things-adj', unit: 'Unit 4 · My Things', cat: 'My things: what are they like?', words: 'big, black, blue, brown, clean, dark, dirty, green, grey, light, long, new, old, orange, red, short, small, white, yellow' }
    ]
  },
  /* ---------- 1. Elementary (A2): Unit 13 Healthy Bodies, Unit 15 Mysteries in Nature, Unit 16 Amazing Animals (Part 1); Unit 16 Part 2, Unit 17 What Are You Watching? (added 2026-12-19) ---------- */
  {
    cats: [
      { id: 'lr1-body', unit: 'Unit 13 · Healthy Bodies', cat: 'Parts of the body', words: 'arm, back, ear, eye, face, foot, hand, head, leg, mouth, neck, nose, stomach, tooth' },
      { id: 'lr1-ill', unit: 'Unit 13 · Healthy Bodies', cat: "When you're ill", words: 'a broken arm, a cold, a headache, a pain, a stomach ache, a temperature, feel sick, go to bed, go to hospital, hurt, medicine, rest, toothache' },
      { id: 'lr1-fit', unit: 'Unit 13 · Healthy Bodies', cat: 'Ways to keep fit', words: 'cycling, dancing, do exercises, drink water, eat well, enter a race, go to bed early, running, sleep well, swimming, tennis, walking' },
      { id: 'lr1-nature', unit: 'Unit 15 · Mysteries in Nature', cat: 'In nature', words: 'beach, cliff, field, forest, island, lake, loch, mountain, river, sea, snow, trees, water' },
      { id: 'lr1-weather', unit: 'Unit 15 · Mysteries in Nature', cat: 'Weather', words: 'cloud, cloudy, fog, foggy, ice, icy, rain, rainy, snow, snowy, sun, sunny, wind, windy' },
      { id: 'lr1-seasons', unit: 'Unit 15 · Mysteries in Nature', cat: 'Seasons and months', words: 'spring, summer, autumn, winter, January, February, March, April, May, June, July, August, September, October, November, December' },
      { id: 'lr1-ing', unit: 'Unit 15 · Mysteries in Nature', cat: 'I was ___ing (an activity)', words: 'climbing, cycling, dancing, drinking, eating, exploring, looking, playing, reading, riding, running, skating, sleeping, swimming, walking, watching' },
      { id: 'lr1-animals', unit: 'Unit 16 · Amazing Animals', cat: 'Animals', words: 'bear, chicken, duck, elephant, insect, lion, monkey, mountain lion, mouse, rabbit, rat' },
      { id: 'lr1-1219-pets', unit: 'Unit 16 · Amazing Animals', cat: 'Looking after a pet', words: 'be kind, brush, cage, clean, feed, food, hungry, look after, play, thirsty, walk, water' },
      { id: 'lr1-1219-helpers', unit: 'Unit 16 · Amazing Animals', cat: 'Animal helpers', words: 'blind, cross the road, get off, get on, guide dog, guide horse, helicopter, lifeguard, pick up, rescue, swim, turn off, turn on' },
      { id: 'lr1-1219-programmes', unit: 'Unit 17 · What Are You Watching?', cat: 'TV programmes', words: 'cartoon, film, music programme, quiz show, series, sports programme, talent show, the news, the weather' },
      { id: 'lr1-1219-talent', unit: 'Unit 17 · What Are You Watching?', cat: 'Talent shows', words: 'audience, competition, final, judges, performers, prize, runner-up, singer, stage, star, studio, vote for, winner' }
    ]
  },
  /* ---------- 2. Pre-Intermediate (B1): Unit 15 Digital Life, Unit 16 Amazing Science, Unit 17 Talented (Part 1); Unit 17 Part 2, Unit 18 The World of Work (added 2026-12-19) ---------- */
  {
    cats: [
      { id: 'lr2-tech', unit: 'Unit 15 · Digital Life', cat: 'Technology', words: 'anti-virus, app, download, game, install, password, podcast, radio, review, smartphone, speakers, upload, users, virus' },
      { id: 'lr2-tech-pv', unit: 'Unit 15 · Digital Life', cat: 'Phrasal verbs for machines', words: 'look up, plug in, shut down, switch off, switch on, take out, turn down, turn off, turn on, turn up' },
      { id: 'lr2-exp-verbs', unit: 'Unit 16 · Amazing Science', cat: 'Verbs for experiments', words: 'add, blow, boil, cool, cover, cut, drop, fill, heat, peel, pour, rub, shake, stir, tie, wrap' },
      { id: 'lr2-science', unit: 'Unit 16 · Amazing Science', cat: 'Science words', words: 'achievement, aim, electricity, electrician, experiment, float, invention, inventor, physics, prize, proof, science, scientific, scientist, trap' },
      { id: 'lr2-subjects', unit: 'Unit 16 · Amazing Science', cat: 'School subjects', words: 'art, biology, chemistry, economics, geography, history, literature, maths, medicine, music, physics, science' },
      { id: 'lr2-arts-people', unit: 'Unit 17 · Talented', cat: 'People in the arts', words: 'actor, artist, audience, author, director, ghostwriter, painter, performer, poet, publisher, stunt double, writer' },
      { id: 'lr2-arts-things', unit: 'Unit 17 · Talented', cat: 'Art, books and places', words: 'biography, film set, gallery, library, novel, painting, poetry, sculpture, studio' },
      { id: 'lr2-skills', unit: 'Unit 17 · Talented', cat: 'Creative skills (-ing)', words: 'acting, composing music, dancing, designing clothes, drawing, painting, performing, singing, writing' },
      { id: 'lr2-1219-al-ful', unit: 'Unit 17 · Talented', cat: 'Adjectives with -al or -ful', words: 'beautiful, careful, central, cheerful, colourful, cultural, digital, environmental, helpful, historical, hopeful, musical, natural, original, painful, peaceful, personal, political, professional, stressful, traditional, useful' },
      { id: 'lr2-1219-jobs', unit: 'Unit 18 · The World of Work', cat: 'Jobs', words: 'architect, author, babysitter, builder, chef, coach, designer, detective, DJ, film director, firefighter, hairdresser, head teacher, journalist, lawyer, model, pharmacist, politician, presenter, prime minister, vet' },
      { id: 'lr2-1219-people', unit: 'Unit 18 · The World of Work', cat: 'People with -er, -or, -ist, -ian', words: 'actor, artist, blogger, cleaner, comedian, competitor, football supporter, goalkeeper, guitarist, musician, novelist, receptionist, runner, scientist, vegetarian, visitor' }
    ]
  },
  /* ---------- 3. Intermediate (B1+): Unit 15 City or Country?, Unit 16 Lights, Camera, Action!, Unit 17 Getting the Message (Part 1); Unit 17 Part 2, Unit 18 We Love Celebs! (added 2026-12-19) ---------- */
  {
    cats: [
      { id: 'lr3-place-adj', unit: 'Unit 15 · City or Country?', cat: 'Adjectives for a place', words: 'amazing, busy, cool, crowded, exciting, famous, historic, impressive, interesting, lively, modern, quiet, small' },
      { id: 'lr3-nature', unit: 'Unit 15 · City or Country?', cat: 'City or country things', words: 'beach, bugs, facilities, high street, mall, office, open spaces, pollution, ruins, street lights, valley, wildlife' },
      { id: 'lr3-film', unit: 'Unit 16 · Lights, Camera, Action!', cat: 'Film words', words: 'actor, animated, director, feature film, lead role, musical, paparazzi, performance, poster, recording, red carpet, role, soundtrack, star' },
      { id: 'lr3-report', unit: 'Unit 16 · Lights, Camera, Action!', cat: 'Reporting verbs', words: 'announce, ask, demand, explain, insist, said, suggest, tell, told' },
      { id: 'lr3-comm-verbs', unit: 'Unit 17 · Getting the Message', cat: 'Verbs of communication', words: 'apologise, comment, complain, disagree, joke, mention, offer, post, promise, recommend, remind, request, text, tweet, warn, wonder' },
      { id: 'lr3-ways', unit: 'Unit 17 · Getting the Message', cat: 'Ways to communicate', words: 'chat, email, face to face, letter, message, message in a bottle, messaging app, note, phone call, post, selfie, text, tweet, video chat' },
      { id: 'lr3-cook', unit: "Unit 14 · Let's Cook!", cat: 'Cooking verbs', words: 'bake, boil, freeze, fry, grill, roast, steam, stir' },
      { id: 'lr3-social', unit: 'Unit 13 · #NoFilter', cat: 'Social media', words: 'airbrush, block, comment, filter, follower, like, post, selfie, share, tag' },
      { id: 'lr3-1219-online', unit: 'Unit 17 · Getting the Message', cat: 'Time online', words: 'chat, download, email, homework research, Instagram, message, post, reply, search, selfie, share, Snapchat, social media, text, texting, tweet, video chat, WhatsApp' },
      { id: 'lr3-1219-qualities', unit: 'Unit 18 · We Love Celebs!', cat: 'Feelings and qualities', words: 'annoyed, charming, curious, delighted, lonely, mad about, nasty, professional, rude, shy, stressful, unexpected, unwell' },
      { id: 'lr3-1219-celebs', unit: 'Unit 18 · We Love Celebs!', cat: 'The world of celebrities', words: 'bullying, celebrity, charity concert, fans, mansion, paparazzi, private life, reporters, respect, role model, selfie, signed photo, star' }
    ]
  },
  /* ---------- 4. IELTS 1: no groups at this level yet ---------- */
  { cats: [] },
  /* ---------- 5. IELTS 2: no groups at this level yet ---------- */
  { cats: [] },
  /* ---------- 6. IELTS 3: no groups at this level yet ---------- */
  { cats: [] }
];
/* Screen text & timing, per level. */
WU.content.lettersScreen = {
  shared: {
    id: 'letters-screen',
    tag: 'LETTER RACE', unitShow: true,
    ready: 'Get paper! Write the numbers 1 to {n}.',
    letterLabel: 'Words with',
    task: 'One word for each topic. It starts with the letter!',
    writeSec: 90, cats: 5,
    stop: 'PENS DOWN!',
    check: 'Read your words. 1 point for a good word, 2 if no other team has it!',
    none: 'No word in our units: did you find one?',
    demo: 'TEACHER DEMO: together!', demoShow: false
  },
  levels: [
    { writeSec: 120, cats: 4, demoShow: true, check: 'Read your words. 1 point for a good word!' },
    { writeSec: 100, demoShow: true },
    { writeSec: 90 },
    { writeSec: 80 },
    { writeSec: 75 },
    { writeSec: 70 },
    { writeSec: 60 }
  ]
};
