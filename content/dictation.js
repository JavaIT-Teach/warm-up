/* Warm Up: content for RUNNING DICTATION (reading + writing). A short text from the taught units is hidden on the board.
   In each team one RUNNER faces the board and one WRITER sits with their back to it. PEEK shows the text for a few seconds:
   the runners read and remember, then tell their writer, who writes it down. Swap roles after every peek.
   At the end the lines come back one by one and the teams check their spelling.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-12; topped up 2026-12-19).
   texts[level]: { id, unit, title, l1 ... l5 }
     l1 ... l5 = the lines (empty = not used; 3 or more). unit = the taught unit (tag).
   Words come only from units every group at the level has been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.dictation = [
  /* ---------- 0. Beginner (A1): Unit 0 In the Classroom, Unit 1 All About Me, Unit 2 My Family, Unit 4 My Things (p. 28-29); Unit 3 My Home, Unit 4 My Things Part 2 p.30-31 (added 2026-12-19) ---------- */
  {
    texts: [
      { id: 'rd0-classroom', unit: 'Unit 0 · In the Classroom', title: 'Our classroom', l1: 'This is my classroom.', l2: 'That board is white.', l3: 'These pens are blue.', l4: 'Those books are yellow.', l5: 'My pencil case is red.' },
      { id: 'rd0-about-me', unit: 'Unit 1 · All About Me', title: 'Hello!', l1: "Hello! My name's Paolo.", l2: "I'm from Italy.", l3: "I'm fourteen.", l4: 'This is my friend Rosa.', l5: "She isn't Italian. She's Spanish." },
      { id: 'rd0-family', unit: 'Unit 2 · My Family', title: 'My family', l1: 'This is my family.', l2: 'My mum is Helena and my dad is David.', l3: 'Oscar is my brother.', l4: "He's very funny.", l5: "We're from England." },
      { id: 'rd0-feelings', unit: 'Unit 2 · My Family', title: 'How are they?', l1: 'Bella is hungry.', l2: 'Her dad is tired.', l3: 'Is Sue bored?', l4: "No, she isn't. She's happy!", l5: '' },
      { id: 'rd0-bag', unit: 'Unit 4 · My Things', title: 'My bag', l1: 'This is my bag.', l2: "I've got a wallet and my keys.", l3: "I've got a banana and a water bottle.", l4: "I haven't got my phone.", l5: "My brother has got it!" },
      { id: "rd0-1219-home", unit: "Unit 3 · My Home", title: "My home", l1: "This is my home.", l2: "It's a flat. It's small.", l3: "There's a kitchen and a living room.", l4: "There are two bedrooms.", l5: "There's a shower in the bathroom." },
      { id: "rd0-1219-bedroom", unit: "Unit 3 · My Home", title: "My bedroom", l1: "This is my bedroom.", l2: "It's got blue walls.", l3: "There's a bed and a desk.", l4: "I've got a guitar and a clock.", l5: "I've also got a poster." },
      { id: "rd0-1219-lost-bag", unit: "Unit 4 · My Things", title: "Lost property", l1: "Good morning. Can I help you?", l2: "Have you got my bag?", l3: "What colour is it?", l4: "It's small and dark brown.", l5: "Is it new or old? It's old." },
      { id: "rd0-1219-toms-things", unit: "Unit 4 · My Things", title: "Tom's things", l1: "Has Tom got his coat?", l2: "No, he hasn't.", l3: "Has he got his bag?", l4: "Yes, he has. It's big and blue.", l5: "" }
    ]
  },
  /* ---------- 1. Elementary (A2): Unit 13 Healthy Bodies, Unit 15 Mysteries in Nature, Unit 16 Amazing Animals (Part 1); Unit 16 Amazing Animals Part 2, Unit 17 What Are You Watching? (added 2026-12-19) ---------- */
  {
    texts: [
      { id: 'rd1-keep-fit', unit: 'Unit 13 · Healthy Bodies', title: 'Advice for Jed', l1: 'Jed wants to enter a race.', l2: 'He should get good trainers.', l3: 'He should go to bed early.', l4: "He shouldn't eat chocolate or cake.", l5: 'He should drink lots of water.' },
      { id: 'rd1-yeti', unit: 'Unit 15 · Mysteries in Nature', title: 'The Yeti', l1: 'Two explorers were climbing in the mountains.', l2: 'It was very cold and the snow was deep.', l3: 'They were walking through the snow.', l4: 'Then they saw some very big footprints.', l5: 'Were they the footprints of a Yeti?' },
      { id: 'rd1-loch-ness', unit: 'Unit 15 · Mysteries in Nature', title: 'Loch Ness', l1: 'Loch is the Scottish word for lake.', l2: 'Loch Ness is long and very deep.', l3: 'People say a monster lives in it.', l4: 'Last summer Peter was watching the loch.', l5: "It was foggy, so he couldn't see anything." },
      { id: 'rd1-bear', unit: 'Unit 16 · Amazing Animals', title: 'Bear to the rescue', l1: 'Jack was walking in the mountains.', l2: 'He was watching some black bears.', l3: 'While he was watching them, a mountain lion jumped onto his back.', l4: 'The mother bear ran to Jack.', l5: 'She pulled the lion off his back and it ran away.' },
      { id: "rd1-1219-lifeguard-dogs", unit: "Unit 16 · Amazing Animals", title: "Lifeguard dogs", l1: "Some dogs work as lifeguards in Italy.", l2: "They are strong and they swim fast.", l3: "They jump from helicopters and fast boats.", l4: "They don't get tired.", l5: "Their training takes three years." },
      { id: "rd1-1219-pets", unit: "Unit 16 · Amazing Animals", title: "Looking after a pet", l1: "Feed your pet every day.", l2: "Animals get hungry and thirsty, like us.", l3: "Keep your pet clean.", l4: "Clean the cage once a week.", l5: "Be kind. Pets aren't toys!" },
      { id: "rd1-1219-weekend", unit: "Unit 17 · What Are You Watching?", title: "Weekend plans", l1: "This weekend I'm going to be busy.", l2: "On Saturday I'm going to play tennis.", l3: "On Sunday I'm going to go to the cinema.", l4: "I'm not going to do my homework!", l5: "Would you like to come?" },
      { id: "rd1-1219-talent", unit: "Unit 17 · What Are You Watching?", title: "Talent shows", l1: "I love talent shows on TV.", l2: "The performers sing or dance on stage.", l3: "The judges talk about them.", l4: "Then people vote for their favourite.", l5: "The winner gets a prize." }
    ]
  },
  /* ---------- 2. Pre-Intermediate (B1): Unit 15 Digital Life, Unit 16 Amazing Science, Unit 17 Talented (Part 1); Unit 17 Talented Part 2, Unit 18 The World of Work (added 2026-12-19) ---------- */
  {
    texts: [
      { id: 'rd2-app', unit: 'Unit 15 · Digital Life', title: 'An app for the car', l1: 'Hi Abbie! Lucky you, going to Scotland!', l2: 'I recommend a game called Road Trip.', l3: 'It is downloaded by millions of people.', l4: 'In my opinion, it is really easy to use.', l5: 'Have a great time!' },
      { id: 'rd2-experiment', unit: 'Unit 16 · Amazing Science', title: 'A simple experiment', l1: 'Fill a glass with water.', l2: 'Cover it with a piece of paper.', l3: 'Turn the glass upside down.', l4: "If you do it carefully, the water won't fall out.", l5: 'Unless you are careful, you will get wet!' },
      { id: 'rd2-ig-nobel', unit: 'Unit 16 · Amazing Science', title: 'The Ig Nobel Prize', l1: 'The Nobel Prize is for great scientific achievements.', l2: 'The Ig Nobel Prize is different.', l3: 'It makes people smile, and then think.', l4: 'One winner showed that cows give more milk if they have a name.', l5: 'Another made a frog float in the air.' },
      { id: 'rd2-real-artists', unit: 'Unit 17 · Talented', title: 'Who are the real artists?', l1: "Some famous people don't write their own books.", l2: 'A ghostwriter writes them for them.', l3: 'In films, a stunt double does the dangerous actions.', l4: "The audience usually doesn't know.", l5: 'Is it fair?' },
      { id: 'rd2-arts', unit: 'Unit 17 · Talented', title: 'Talented people', l1: 'An author writes novels and biographies.', l2: 'A poet writes poetry.', l3: 'An artist works in a studio.', l4: 'Her paintings and sculptures are shown in a gallery.', l5: '' },
      { id: "rd2-1219-instructions", unit: "Unit 17 · Talented", title: "Our teacher's instructions", l1: "Our teacher told us to find a piece of paper.", l2: "She asked us to write a short note.", l3: "Then she told us to make a paper aeroplane.", l4: "She warned us not to fly it at her!", l5: "" },
      { id: "rd2-1219-taylor", unit: "Unit 17 · Talented", title: "Taylor Swift", l1: "Taylor Swift was born in 1989.", l2: "As a child, she lived on a Christmas tree farm.", l3: "At the age of 14, she moved to Nashville.", l4: "She made her first album when she was 16.", l5: "Nowadays, she is famous all over the world." },
      { id: "rd2-1219-jobs", unit: "Unit 18 · The World of Work", title: "Jobs", l1: "An architect designs buildings.", l2: "A vet looks after sick animals.", l3: "A lawyer needs a degree.", l4: "A firefighter often works at weekends.", l5: "A journalist often works in an office." },
      { id: "rd2-1219-if-i-could", unit: "Unit 18 · The World of Work", title: "If I could...", l1: "If I could do any job, I'd be a vet.", l2: "I'd look after animals every day.", l3: "If I were a politician, I'd make school shorter.", l4: "If I had a weekend job, I'd save money.", l5: "What would you do?" }
    ]
  },
  /* ---------- 3. Intermediate (B1+): Unit 15 City or Country?, Unit 16 Lights, Camera, Action!, Unit 17 Getting the Message (Part 1); Unit 17 Getting the Message Part 2, Unit 18 We Love Celebs! (added 2026-12-19) ---------- */
  {
    texts: [
      { id: 'rd3-my-town', unit: 'Unit 15 · City or Country?', title: 'Where I live', l1: 'I live in a quiet little town near the sea.', l2: 'However, the high street is lively at the weekend.', l3: 'Actually, there is a new mall too.', l4: 'If you come, I will show you around.', l5: 'Finally, let me know when you can visit!' },
      { id: 'rd3-filmmaker', unit: 'Unit 16 · Lights, Camera, Action!', title: 'A teenage filmmaker', l1: 'Evan is sixteen and he is from the USA.', l2: "He started making films with his dad's video camera.", l3: 'Later he took the lead role in a film.', l4: 'Now he intends to be a director.', l5: 'He is one of the youngest directors of a feature film.' },
      { id: 'rd3-reported', unit: 'Unit 16 · Lights, Camera, Action!', title: 'What did they say?', l1: 'My dad said he had really enjoyed the performance.', l2: 'Anna told me she was making dinner.', l3: 'The director insisted that we start again.', l4: "He explained that the soundtrack wasn't ready.", l5: 'Then he suggested that we take a break.' },
      { id: 'rd3-bottle', unit: 'Unit 17 · Getting the Message', title: 'Message in a bottle', l1: 'Earl Willard found a message in a bottle.', l2: 'It was very old: someone wrote it in 1906.', l3: "He didn't open the bottle.", l4: 'Perhaps he was worried about damaging the message.', l5: 'Would you open it?' },
      { id: 'rd3-communication', unit: 'Unit 17 · Getting the Message', title: 'How I communicate', l1: 'I always apologise when I am late.', l2: 'My mum often reminds me to call my grandma.', l3: 'My friends joke about my old phone.', l4: 'Yesterday I promised to text my brother.', l5: 'I sometimes wonder why people complain so much.' },
      { id: "rd3-1219-survey", unit: "Unit 17 · Getting the Message", title: "The survey", l1: "A girl stopped me in the street with a survey.", l2: "She asked me if I often wrote emails.", l3: "Then she wanted to know where I lived.", l4: "She asked whether I had ever lost my phone.", l5: "Finally, she asked how many songs I had downloaded." },
      { id: "rd3-1219-opinion", unit: "Unit 17 · Getting the Message", title: "Time online", l1: "Many people think teenagers spend too much time online.", l2: "In my opinion, the internet is pretty useful.", l3: "I use it to research my homework.", l4: "I don't think social media is always bad.", l5: "However, texting while walking is quite dangerous." },
      { id: "rd3-1219-celebs", unit: "Unit 18 · We Love Celebs!", title: "Caring celebs", l1: "Some celebrities are charming to their fans.", l2: "One star spent two hours having lunch with a fan.", l3: "Another gives charity concerts for people who are unwell.", l4: "A footballer dedicated a goal to a sick boy.", l5: "Fans should show respect and give celebs space." },
      { id: "rd3-1219-have-done", unit: "Unit 18 · We Love Celebs!", title: "Have it done", l1: "I have my hair cut every month.", l2: "My parents have the car serviced once a year.", l3: "Last week, we had pizza delivered.", l4: "Last summer, my cousin had her bike stolen.", l5: "I'd love to have my football shirt signed!" }
    ]
  },
  /* ---------- 4. IELTS 1: no groups at this level yet ---------- */
  { texts: [] },
  /* ---------- 5. IELTS 2: no groups at this level yet ---------- */
  { texts: [] },
  /* ---------- 6. IELTS 3: no groups at this level yet ---------- */
  { texts: [] }
];
/* Screen text & timing, per level. */
WU.content.dictationScreen = {
  shared: {
    id: 'dictation-screen',
    tag: 'RUNNING DICTATION', unitShow: true,
    roles: 'RUNNER: read and remember. WRITER: back to the board, write!',
    ready: 'Teams of 2-4. Get paper. Runners, stand up!',
    peekSec: 7, peeks: 5,
    peekLabel: 'PEEK',
    swap: 'Tell your writer! Then SWAP: a new runner.',
    hidden: 'HIDDEN',
    check: 'Check your text line by line. Count your mistakes!',
    winner: '0 mistakes = CHAMPIONS!',
    demo: 'TEACHER DEMO: together!', demoShow: false
  },
  levels: [
    { peekSec: 10, peeks: 6, demoShow: true },
    { peekSec: 9, peeks: 5, demoShow: true },
    { peekSec: 8, peeks: 5 },
    { peekSec: 7, peeks: 4 },
    { peekSec: 6, peeks: 4 },
    { peekSec: 6, peeks: 4 },
    { peekSec: 5, peeks: 3 }
  ]
};
