/* Warm Up: content for LOST VOWELS (writing). Words from the taught units lose their vowels (a, e, i, o, u):
   "_nt_rt__nm_nt". Students write the whole words on paper before the time runs out; then the vowels drop back in
   one word at a time and students check their spelling.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-11-21; topped up 2026-12-19).
   words[level]: { id, word, clue, pic, unit }
     word = the word or short phrase (letters and spaces). clue = a short help line under it (empty = none).
     pic  = picture (Beginner and Elementary: shows the meaning). unit = the taught unit (teacher screen).
   Up to "words per round" (Screen text & timing) words are picked for each round.
   id is PERMANENT: teacher edits (Edit mode) point at it. Never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
(function () {
  function W(prefix, unit, list) {
    return list.map(function (x) { return { id: prefix + x[0].toLowerCase().replace(/[^a-z]+/g, '-'), word: x[0], clue: x[1] || '', pic: x[2] || '', unit: unit }; });
  }
  WU.content.vowels = [
    /* ---------- 0. Beginner (A1): Unit 0 In the Classroom to Unit 14 Out and About (Units 0, 1, 2, 4 p.28-29 added 2026-12-12; Unit 2 feelings, Unit 3, Unit 4 p.30-31 added 2026-12-19) ---------- */
    { words: [].concat(
      W('a1-lv-u2-1219-', 'Unit 2 · My Family', [
        ['sad', 'a feeling: not happy', ''], ['bored', "Is the film funny? No. I'm ___.", ''], ['angry', 'a feeling: Grrr!', ''],
        ['funny', "Ha ha! You're ___!", ''], ['clever', "She's ___: 10 out of 10!", ''], ['hot', "It's 40 degrees. I'm ___.", 'sun']
      ]),
      W('a1-lv-u3-1219-', 'Unit 3 · My Home', [
        ['bathroom', "There's a bath in the ___.", 'bath'], ['bedroom', "There's a bed in the ___.", 'bed'], ['living room', "There's a TV in the ___.", 'sofa'],
        ['kitchen', 'a room in the house', 'fridge'], ['window', 'a door and a ___', 'window'], ['shower', "It's in the bathroom.", 'shower'],
        ['bookcase', 'My books are in it.', 'book'], ['clock', "It's on the wall: 1, 2, 3... 12", 'clock'], ['poster', "It's on my bedroom wall.", '']
      ]),
      W('a1-lv-u4-1219-', 'Unit 4 · My Things', [
        ['dirty', 'not clean', ''], ['clean', 'not dirty', ''], ['long', 'a ___ scarf: not short', 'scarf'],
        ['short', 'a ___ red ruler: not long', 'ruler'], ['old', 'an ___ grey coat: not new', 'jacket'], ['light blue', 'not dark blue', 'c-blue'],
        ['dark brown', 'a ___ bag: not light brown', 'c-brown']
      ]),
      W('a1-lv-u0-', 'Unit 0 · In the Classroom', [
        ['pencil case', 'a classroom object', ''], ['ruler', 'a classroom object', 'ruler'], ['rubber', 'a classroom object', 'eraser'],
        ['desk', 'a classroom object', 'desk'], ['apple', 'a fruit: red or green', 'apple'], ['fourteen', '13, ___, 15', ''],
        ['Tuesday', 'Monday, ___, Wednesday', ''], ['February', 'January, ___, March', ''], ['yellow', 'a colour', 'c-yellow']
      ]),
      W('a1-lv-u1-', 'Unit 1 · All About Me', [
        ['phone', "What's your ___ number?", 'phone'], ['camera', 'an object', 'camera'], ['watch', 'an object', 'watch'],
        ['chair', 'an object', 'chair'], ['friend', "This is my ___, Maya.", 'friends'], ['Turkish', 'Turkey → ___', ''],
        ['Brazilian', 'Brazil → ___', ''], ['Spanish', 'Spain → ___', ''], ['Russia', '___ → Russian', '']
      ]),
      W('a1-lv-u2-', 'Unit 2 · My Family', [
        ['parents', 'mum and dad', 'family'], ['daughter', 'son and ___', ''], ['brother', "Oscar is Ruby's ___.", 'brother'],
        ['sister', "Ruby is Oscar's ___.", 'sister'], ['husband', '___ and wife', ''], ['children', 'one child, two ___', ''],
        ['happy', 'a feeling: not sad', ''], ['tired', 'a feeling: bed, please!', 'bed'], ['hungry', 'a feeling: an apple, please!', 'apple']
      ]),
      W('a1-lv-u4-', 'Unit 4 · My Things', [
        ['wallet', "I've got a ___. My money is in it.", 'wallet'], ['keys', "I've got my ___.", 'key'], ['chocolate', "Mmm! I've got ___.", 'chocolate'],
        ['banana', 'a yellow fruit', 'banana'], ['gloves', "They're on my hands.", 'gloves'], ['scarf', "It's long and it's red.", 'scarf'],
        ['water bottle', 'Water is in it.', 'bottle'], ['coat', "He's cold. He hasn't got a ___.", 'jacket'], ['football', 'a ball', 'football']
      ]),
      W('a1-lv-', 'Unit 14 · Out and About', [
        ['train', 'transport', 'train'], ['plane', 'transport: in the sky', 'plane'], ['taxi', 'a yellow car. You pay the driver.', 'taxi'],
        ['boat', 'transport: on the water', 'boat'], ['tram', 'transport in the city', ''], ['Underground', 'trains under the city (the Tube)', ''],
        ['coach', 'a big bus for long journeys', 'bus'], ['museum', 'go to a ___', ''], ['go shopping', 'go ___', 'shop']
      ]),
      W('a1-lv-', 'Unit 12 · Working Life', [
        ['doctor', 'a job: in a hospital', 'doctor'], ['farmer', 'a job: grows food', 'farmer'], ['firefighter', 'a job: wears special clothes', 'firefighter'],
        ['waiter', 'a job: in a café', ''], ['musician', 'a job: writes music', 'guitar'], ['journalist', 'a job: writes news stories', ''],
        ['photographer', 'a job: takes pictures', 'camera'], ['plate', 'in a café', 'plate'], ['spoon', 'in a café', 'spoon'],
        ['knife', 'in a café', 'knife'], ['bowl', 'in a café: for soup', 'soup'], ['sugar', 'in a café: in your tea', 'tea']
      ]),
      W('a1-lv-', 'Unit 11 · My Digital Life', [
        ['laptop', 'technology', 'computer'], ['tablet', 'technology', ''], ['smartphone', 'technology', 'phone'],
        ['digital camera', 'technology', 'camera'], ['emails', 'send ___', ''], ['websites', 'visit ___', '']
      ]),
      W('a1-lv-', 'Unit 9 · Feeling Good', [
        ['tennis', 'play ___', 'tennis'], ['basketball', 'play ___', 'basketball'], ['swimming', 'go ___', 'a-swim'],
        ['dancing', 'go ___', 'a-dance'], ['running', 'go ___', 'a-run'], ['vegetables', "They're good for you.", 'carrot'],
        ['oranges', "They're good for you.", 'orange'], ['water', "It's good for you.", 'water'], ['chocolate', "It isn't good for you.", 'chocolate']
      ]),
      W('a1-lv-', 'Unit 10 · Things We Do', [
        ['Wednesday', 'Monday, Tuesday, ___', ''], ['Thursday', 'Wednesday, ___, Friday', ''], ['Saturday', 'Friday, ___, Sunday', ''],
        ['walk the dog', 'a job at home', 'dog'], ['feed the cat', 'a job at home', 'cat'], ['cook dinner', 'a job at home', 'a-cook'],
        ['make your bed', 'a job at home', 'bed'], ['clean the bath', 'a job at home', 'bath'], ['kitchen', 'You cook here.', 'fridge']
      ]),
      W('a1-lv-', 'Unit 11 · My Digital Life', [
        ['always', 'every day', ''], ['never', 'not one day', ''], ['sometimes', 'not always, not never', ''],
        ['song', 'You sing it.', 'a-sing'], ['band', 'They play music.', 'guitar'], ['famous', 'Everybody knows him.', 'star'],
        ['concert', 'Music! Lots of people!', 'microphone'], ['TV show', 'You watch it.', 'TV']
      ])
    ) },
    /* ---------- 1. Elementary (A2): Unit 8 Favourite Places to Unit 17 What Are You Watching? (15, 16 added 2026-12-12; 16 Part 2, 17 added 2026-12-19) ---------- */
    { words: [].concat(
      W('a2-lv-u16-1219-', 'Unit 16 · Amazing Animals', [
        ['guide dog', 'It helps a blind person.', 'dog'], ['horse', 'A guide ___ can help blind people too.', 'horse'], ['lifeguard', 'This person saves people in the water.', ''],
        ['helicopter', 'The dogs jump from it into the sea.', 'helicopter'], ['look after', '___ a pet: feed it and keep it clean', 'cat'], ['pick up', 'The dog can ___ the phone.', 'phone'],
        ['turn off', '___ the TV', 'TV'], ['thirsty', "I need water! I'm ___.", 'water'], ['cage', "Clean your rabbit's ___ once a week.", 'rabbit']
      ]),
      W('a2-lv-u17-1219-', 'Unit 17 · What Are You Watching?', [
        ['cartoon', 'a programme with drawings, often funny', ''], ['the news', 'a programme: what is happening today', ''], ['quiz show', 'a programme with questions and a prize', ''],
        ['remote control', 'You change the channel with it.', 'TV'], ['channel', 'BBC One is a TV ___.', ''], ['audience', 'the people who watch a show in the studio', ''],
        ['judges', 'They choose the winner.', ''], ['winner', 'first in the competition', 'trophy'], ['stage', 'The singers perform on it.', 'microphone']
      ]),
      W('a2-lv-u15-', 'Unit 15 · Mysteries in Nature', [
        ['island', 'land with water all around it', 'island'], ['cliff', 'very high, next to the sea', ''], ['mountain', 'very high: Chimgan is one', 'mountain'],
        ['river', 'The Amu Darya is a long ___.', ''], ['footprints', 'The explorers saw ___ in the snow.', ''], ['deep', 'How ___ is the lake? 230 metres!', ''],
        ['foggy', 'fog → ___', ''], ['sunny', 'sun → ___', 'sun'], ['windy', 'wind → ___', 'wind']
      ]),
      W('a2-lv-u16-', 'Unit 16 · Amazing Animals', [
        ['monkey', 'a wild animal: it climbs trees', 'monkey'], ['insect', 'a very small animal with six legs', 'ant'], ['chicken', 'a farm animal: it gives us eggs', 'chicken'],
        ['elephant', 'a big grey wild animal', 'elephant'], ['rabbit', 'a pet with long ears', 'rabbit'], ['mouse', 'a very small animal: cats like it!', 'mouse'],
        ['lion', 'a big wild cat', 'lion'], ['bear', 'The mother ___ helped Jack.', 'bear'], ['duck', 'a farm animal: it swims', 'duck']
      ]),
      W('a2-lv-', 'Unit 13 · Healthy Bodies', [
        ['headache', "I've got a ___.", ''], ['temperature', "I've got a ___. I'm very hot.", 'thermometer'], ['stomach ache', "I've got a ___.", ''],
        ['toothache', "I've got ___.", 'toothache'], ['broken arm', "I've got a ___.", 'arm'], ['hospital', 'Doctors and nurses work here.', 'hospital']
      ]),
      W('a2-lv-', 'Unit 12 · The Latest Technology', [
        ['headphones', 'You listen to music with them.', ''], ['keyboard', 'You type on it.', 'computer'], ['printer', 'It puts your work on paper.', ''],
        ['games console', 'You play video games on it.', 'a-games'], ['download', '___ music, ___ an app', ''], ['software', 'programs on a computer', ''],
        ['virus', 'It makes your computer ill!', ''], ['memory', 'How much can your phone save?', '']
      ]),
      W('a2-lv-', 'Unit 11 · Eating Out', [
        ['mushroom', 'a small vegetable, white or brown', 'mushroom'], ['strawberry', 'a small red fruit', 'strawberry'], ['noodles', 'long and thin, like pasta', 'noodles'],
        ['pancakes', 'flat and round. With jam!', ''], ['omelette', 'You make it with eggs.', 'egg'], ['seafood', 'fish, prawns...', 'fish'],
        ['lemonade', 'a sweet, cold drink', 'lemon'], ['curry', 'hot and spicy, with rice', 'chilli']
      ]),
      W('a2-lv-', 'Unit 8 · Favourite Places', [
        ['cushion', 'Soft. You put it on a sofa or a bed.', ''], ['curtains', 'You close them at night.', 'window'], ['lamp', 'It gives light.', 'lamp'],
        ['mirror', 'You look at yourself in it.', ''], ['bookshelf', 'You put your books on it.', 'book'], ['blanket', 'It keeps you warm in bed.', 'bed'],
        ['armchair', 'A big soft chair', 'chair'], ['furniture', 'beds, chairs, tables...', 'sofa']
      ]),
      W('a2-lv-', 'Unit 9 · Clothes and Fashion', [
        ['jumper', 'Warm. Made of wool.', ''], ['sunglasses', 'You wear them when it is sunny.', 'glasses'], ['trainers', 'Shoes for sport', 'shoes'],
        ['gloves', 'You wear them on your hands.', 'gloves'], ['scarf', 'You wear it round your neck.', 'scarf'], ['swimming costume', 'You wear it in the pool.', ''],
        ['cotton', 'a material: T-shirts are made of it', 'T-shirt'], ['leather', 'a material: boots are made of it', 'boots'], ['plastic', 'a material: bottles are made of it', 'bottle']
      ]),
      W('a2-lv-', 'Unit 10 · Buying Things', [
        ['receipt', 'The paper you get when you pay', ''], ['discount', 'A lower price', ''], ['wallet', 'You keep money in it.', 'wallet'],
        ['purse', 'A small bag for money', ''], ['cash', 'Notes and coins', 'money'], ['price', 'How much is it?', ''],
        ['entrepreneur', 'Someone who starts their own business', ''], ['online', 'You buy it on the internet.', 'computer']
      ])
    ) },
    /* ---------- 2. Pre-Intermediate (A2+): Unit 10 Taste This! to Unit 18 The World of Work (16, 17 added 2026-12-12; 17 Part 2, 18 added 2026-12-19) ---------- */
    { words: [].concat(
      W('a2p-lv-u17-1219-', 'Unit 17 · Talented', [
        ['colourful', 'with a lot of colours'], ['peaceful', 'quiet, with no noise or fighting'], ['original', 'new and different, not a copy'],
        ['painful', 'It hurts!'], ['cheerful', 'happy and smiling'], ['stressful', 'Exams can be ___.'],
        ['traditional', 'done in the same way for many years'], ['environmental', 'about nature and the planet'], ['professional', 'doing a job very well, for money']
      ]),
      W('a2p-lv-u18-1219-', 'Unit 18 · The World of Work', [
        ['architect', 'This person designs buildings.'], ['hairdresser', 'This person cuts and styles hair.'], ['pharmacist', 'This person gives you medicine.'],
        ['lawyer', 'This person helps you with the law.'], ['babysitter', 'This person looks after children.'], ['receptionist', 'This person says hello to visitors.'],
        ['comedian', 'This person makes people laugh.'], ['novelist', 'This person writes novels.'], ['well paid', 'You get a lot of money for this job.']
      ]),
      W('a2p-lv-u16-', 'Unit 16 · Amazing Science', [
        ['experiment', 'Scientists carry it out.'], ['scientist', 'a person who works in science'], ['electrician', 'a person who repairs electrical things'],
        ['inventor', 'a person who invents things'], ['achievement', 'something great that you did'], ['float', 'stay on top of the water'],
        ['pour', '___ the hot water into a cup'], ['stir', 'move it round with a spoon'], ['wrap', '___ a present in paper']
      ]),
      W('a2p-lv-u17-', 'Unit 17 · Talented', [
        ['audience', 'the people who watch a play or a film'], ['gallery', 'a place where art is shown'], ['sculpture', 'art made of stone, metal or wood'],
        ['biography', "the true story of someone's life"], ['novel', 'a long story about imaginary people'], ['poetry', 'what a poet writes'],
        ['director', 'the person who tells the actors what to do'], ['ghostwriter', 'writes a book for a famous person'], ['stunt double', 'does the dangerous actions in a film']
      ]),
      W('a2p-lv-', 'Unit 15 · Digital Life', [
        ['password', 'secret letters and numbers'], ['upload', '___ photos to the internet'], ['install', '___ an app on your phone'],
        ['podcast', 'a radio show you can download'], ['search', 'do a ___ on Google'], ['share links', '___ with your friends']
      ]),
      W('a2p-lv-', 'Unit 14 · On Screen', [
        ['documentary', 'a film about real life'], ['soap opera', 'a TV series about the same people, every day'], ['animation', 'a cartoon film, like Toy Story'],
        ['comedy', 'It makes you laugh.'], ['horror', 'a very scary film'], ['character', 'a person in a film or story'],
        ['soundtrack', 'the music of a film'], ['trailer', 'a short video before a new film comes out'], ['reviews', 'You read them before you choose a film.']
      ]),
      W('a2p-lv-', 'Unit 13 · Mixed Feelings', [
        ['embarrassed', 'Everyone laughed at my mistake. My face went red.'], ['disappointed', "It wasn't as good as I hoped."], ['confused', "I don't understand!"],
        ['grateful', 'Thank you so much!'], ['proud', 'I did it! My parents are ___ of me.'], ['stressed', 'Too much work, too little time'],
        ['amazed', 'very, very surprised'], ['hopeful', 'I think it will be OK.']
      ]),
      W('a2p-lv-', 'Unit 10 · Taste This!', [
        ['delicious', 'It tastes really good.'], ['disgusting', 'It tastes really bad.'], ['pineapple', 'a big, sweet, juicy fruit'],
        ['vegetarian', "Someone who doesn't eat meat"], ['recipe', 'It tells you how to cook something.'], ['sour', 'like lemon juice'],
        ['bitter', 'like black coffee'], ['frozen', 'very cold, like ice']
      ]),
      W('a2p-lv-', 'Unit 11 · A Healthy Future', [
        ['shoulder', 'between your neck and your arm'], ['forehead', 'above your eyes'], ['ankle', 'between your leg and your foot'],
        ['elbow', 'in the middle of your arm'], ['throat', 'Food goes down it.'], ['toothache', 'Your tooth hurts.'],
        ['cough', 'a noise when you are ill'], ['exhausted', 'very, very tired'], ['injure', 'hurt (your leg, your arm...)']
      ]),
      W('a2p-lv-', 'Unit 12 · Incredible Wildlife', [
        ['mosquito', 'a small insect that bites'], ['butterfly', 'an insect with beautiful wings'], ['eagle', 'a big bird'],
        ['donkey', 'like a small horse'], ['harmless', "It can't hurt you."], ['poison', 'It can kill you.'],
        ['species', 'a type of animal or plant'], ['definitely', '100% sure'], ['probably', 'about 80% sure']
      ])
    ) },
    /* ---------- 3. Intermediate (B1): Unit 10 Animals in Danger to Unit 18 We Love Celebs! (16, 17 added 2026-12-12; 17 Part 2, 18 added 2026-12-19) ---------- */
    { words: [].concat(
      W('b1-lv-u17-1219-', 'Unit 17 · Getting the Message', [
        ['fairly', 'a little: ___ confident'], ['pretty', 'quite: a ___ large bedroom'], ['quite', "I'm ___ a confident person."],
        ['reasonably', '___ well-behaved (= fairly)'], ['whether', 'She asked ___ I had lost my phone.'], ['opinion', 'In my ___, ...'],
        ['confident', 'sure that you can do things well'], ['texting', 'sending messages on your phone'], ['social media', 'Instagram, Snapchat...']
      ]),
      W('b1-lv-u18-1219-', 'Unit 18 · We Love Celebs!', [
        ['curious', 'wanting to know about something'], ['lonely', 'sad because you are alone'], ['charming', 'pleasant, friendly and easy to like'],
        ['delighted', 'very pleased'], ['annoyed', 'a bit angry'], ['rude', 'not polite'],
        ['mansion', 'a very big, expensive house'], ['role model', 'someone young people want to be like'], ['unwell', 'ill, not well']
      ]),
      W('b1-lv-u16-', 'Unit 16 · Lights, Camera, Action!', [
        ['soundtrack', 'the music of a film'], ['performance', 'how well an actor plays a role'], ['director', 'the person who directs a film'],
        ['lead role', 'the main part in a film'], ['red carpet', 'Film stars walk on it.'], ['paparazzi', 'photographers who follow famous people'],
        ['feature film', 'a full-length film for the cinema'], ['musical', 'a film or show with a lot of songs'], ['come out', 'When does the film ___? Next Friday.']
      ]),
      W('b1-lv-u17-', 'Unit 17 · Getting the Message', [
        ['apologise', 'say sorry (for something)'], ['complain', "say you aren't happy (about something)"], ['remind', 'help someone remember'],
        ['warn', 'tell someone about a danger'], ['disagree', 'have a different opinion'], ['promise', 'say you will really do it'],
        ['genuine', 'real, not fake'], ['face to face', 'not online: in the same room'], ['keep in touch', 'stay in contact']
      ]),
      W('b1-lv-', 'Unit 15 · City or Country?', [
        ['pollution', 'dirty air and water'], ['wildlife', 'animals and plants in nature'], ['valley', 'low land between mountains'],
        ['facilities', 'shops, gyms, health centres...'], ['ruins', 'what is left of very old buildings'], ['street lights', 'They light the roads at night.'],
        ['air conditioning', 'It keeps a room cool in summer.'], ['architecture', 'the style of buildings']
      ]),
      W('b1-lv-', "Unit 14 · Let's Cook!", [
        ['barbecue', 'cook outside, over a fire'], ['boil', 'cook in hot water'], ['roast', 'cook meat in the oven with oil'],
        ['bake', 'cook bread or cakes in the oven'], ['steam', 'cook over boiling water'], ['freeze', 'make it very cold, like ice'],
        ['stir', 'move it round with a spoon'], ['aubergine', 'a purple vegetable']
      ]),
      W('b1-lv-', 'Unit 13 · #NoFilter', [
        ['follow', '___ someone on Instagram'], ['commented', 'She ___ on my photo.'], ['tagged', 'He ___ me in a photo.'],
        ['block', 'stop someone contacting you'], ['take down', 'remove a post'], ['shared', 'I ___ the video with my friends.']
      ]),
      W('b1-lv-', 'Unit 10 · Animals in Danger', [
        ['environment', 'the natural world around us'], ['endangered', 'in danger of disappearing'], ['habitat', 'the natural home of an animal'],
        ['creatures', 'living things, like animals'], ['rainforest', 'a tropical forest with a lot of rain'], ['population', 'how many live in a place'],
        ['survive', 'stay alive'], ['tropical', 'hot and wet, like Sumatra']
      ]),
      W('b1-lv-', 'Unit 11 · Off to School', [
        ['qualifications', 'You get them when you pass exams.'], ['education', 'learning at school and university'], ['undergraduate', 'a university student'],
        ['boarding school', 'You live and study there.'], ['secondary school', 'after primary school'], ['headteacher', 'the boss of a school'],
        ['timetable', 'It shows when your lessons are.'], ['attend', 'go to (a school, a lesson)'], ['ordinary', 'normal, not special']
      ]),
      W('b1-lv-', 'Unit 12 · Getting Around', [
        ['abroad', 'in another country'], ['youth hostel', 'a cheap place to stay for young people'], ['airline', 'a company that flies planes'],
        ['unpack', 'take things out of your suitcase'], ['cruise ship', 'a big ship like a hotel'], ['passport', 'You need it to travel to another country.'],
        ['on purpose', 'not by accident'], ['set off', 'start a journey']
      ])
    ) },
    /* ---------- 4.-6. IELTS: no groups at these levels yet ---------- */
    { words: [] },
    { words: [] },
    { words: [] }
  ];
})();
/* Screen text & timing, per level. */
WU.content.vowelsScreen = {
  shared: {
    id: 'vowels-screen',
    tag: 'LOST VOWELS', ready: 'The vowels are gone! Write the whole words.', vowels: 'A  E  I  O  U', sample: '',
    rule: 'Write the words on paper: 1, 2, 3...', perRound: 6, writeSec: 90, clues: true, pics: false,
    check: 'Check your spelling!', point: '1 point for every word with perfect spelling.', count: 'Count your points!',
    demo: 'TEACHER DEMO: we do number 1 together!', demoShow: false
  },
  levels: [
    { perRound: 6, writeSec: 120, pics: true, demoShow: true, sample: '_nt_rt__nm_nt  →  entertainment' },
    { perRound: 6, writeSec: 100, pics: true, sample: 'c_rp_t  →  carpet' },
    { perRound: 6, writeSec: 90, sample: 'c_rry  →  curry' },
    { perRound: 8, writeSec: 90, sample: 'j_ngl_  →  jungle' },
    { perRound: 8, writeSec: 75 },
    { perRound: 8, writeSec: 60 },
    { perRound: 8, writeSec: 60 }
  ]
};
