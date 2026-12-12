/* Warm Up: content for RUNNING DICTATION (reading + writing). A short text from the taught units is hidden on the board.
   In each team one RUNNER faces the board and one WRITER sits with their back to it. PEEK shows the text for a few seconds:
   the runners read and remember, then tell their writer, who writes it down. Swap roles after every peek.
   At the end the lines come back one by one and the teams check their spelling.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-12).
   texts[level]: { id, unit, title, l1 ... l5 }
     l1 ... l5 = the lines (empty = not used; 3 or more). unit = the taught unit (tag).
   Words come only from units every group at the level has been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.dictation = [
  /* ---------- 0. Beginner (A1): Unit 0 In the Classroom, Unit 1 All About Me, Unit 2 My Family, Unit 4 My Things (p. 28-29) ---------- */
  {
    texts: [
      { id: 'rd0-classroom', unit: 'Unit 0 · In the Classroom', title: 'Our classroom', l1: 'This is my classroom.', l2: 'That board is white.', l3: 'These pens are blue.', l4: 'Those books are yellow.', l5: 'My pencil case is red.' },
      { id: 'rd0-about-me', unit: 'Unit 1 · All About Me', title: 'Hello!', l1: "Hello! My name's Paolo.", l2: "I'm from Italy.", l3: "I'm fourteen.", l4: 'This is my friend Rosa.', l5: "She isn't Italian. She's Spanish." },
      { id: 'rd0-family', unit: 'Unit 2 · My Family', title: 'My family', l1: 'This is my family.', l2: 'My mum is Helena and my dad is David.', l3: 'Oscar is my brother.', l4: "He's very funny.", l5: "We're from England." },
      { id: 'rd0-feelings', unit: 'Unit 2 · My Family', title: 'How are they?', l1: 'Bella is hungry.', l2: 'Her dad is tired.', l3: 'Is Sue bored?', l4: "No, she isn't. She's happy!", l5: '' },
      { id: 'rd0-bag', unit: 'Unit 4 · My Things', title: 'My bag', l1: 'This is my bag.', l2: "I've got a wallet and my keys.", l3: "I've got a banana and a water bottle.", l4: "I haven't got my phone.", l5: "My brother has got it!" }
    ]
  },
  /* ---------- 1. Elementary (A2): Unit 13 Healthy Bodies, Unit 15 Mysteries in Nature, Unit 16 Amazing Animals (Part 1) ---------- */
  {
    texts: [
      { id: 'rd1-keep-fit', unit: 'Unit 13 · Healthy Bodies', title: 'Advice for Jed', l1: 'Jed wants to enter a race.', l2: 'He should get good trainers.', l3: 'He should go to bed early.', l4: "He shouldn't eat chocolate or cake.", l5: 'He should drink lots of water.' },
      { id: 'rd1-yeti', unit: 'Unit 15 · Mysteries in Nature', title: 'The Yeti', l1: 'Two explorers were climbing in the mountains.', l2: 'It was very cold and the snow was deep.', l3: 'They were walking through the snow.', l4: 'Then they saw some very big footprints.', l5: 'Were they the footprints of a Yeti?' },
      { id: 'rd1-loch-ness', unit: 'Unit 15 · Mysteries in Nature', title: 'Loch Ness', l1: 'Loch is the Scottish word for lake.', l2: 'Loch Ness is long and very deep.', l3: 'People say a monster lives in it.', l4: 'Last summer Peter was watching the loch.', l5: "It was foggy, so he couldn't see anything." },
      { id: 'rd1-bear', unit: 'Unit 16 · Amazing Animals', title: 'Bear to the rescue', l1: 'Jack was walking in the mountains.', l2: 'He was watching some black bears.', l3: 'While he was watching them, a mountain lion jumped onto his back.', l4: 'The mother bear ran to Jack.', l5: 'She pulled the lion off his back and it ran away.' }
    ]
  },
  /* ---------- 2. Pre-Intermediate (B1): Unit 15 Digital Life, Unit 16 Amazing Science, Unit 17 Talented (Part 1) ---------- */
  {
    texts: [
      { id: 'rd2-app', unit: 'Unit 15 · Digital Life', title: 'An app for the car', l1: 'Hi Abbie! Lucky you, going to Scotland!', l2: 'I recommend a game called Road Trip.', l3: 'It is downloaded by millions of people.', l4: 'In my opinion, it is really easy to use.', l5: 'Have a great time!' },
      { id: 'rd2-experiment', unit: 'Unit 16 · Amazing Science', title: 'A simple experiment', l1: 'Fill a glass with water.', l2: 'Cover it with a piece of paper.', l3: 'Turn the glass upside down.', l4: "If you do it carefully, the water won't fall out.", l5: 'Unless you are careful, you will get wet!' },
      { id: 'rd2-ig-nobel', unit: 'Unit 16 · Amazing Science', title: 'The Ig Nobel Prize', l1: 'The Nobel Prize is for great scientific achievements.', l2: 'The Ig Nobel Prize is different.', l3: 'It makes people smile, and then think.', l4: 'One winner showed that cows give more milk if they have a name.', l5: 'Another made a frog float in the air.' },
      { id: 'rd2-real-artists', unit: 'Unit 17 · Talented', title: 'Who are the real artists?', l1: "Some famous people don't write their own books.", l2: 'A ghostwriter writes them for them.', l3: 'In films, a stunt double does the dangerous actions.', l4: "The audience usually doesn't know.", l5: 'Is it fair?' },
      { id: 'rd2-arts', unit: 'Unit 17 · Talented', title: 'Talented people', l1: 'An author writes novels and biographies.', l2: 'A poet writes poetry.', l3: 'An artist works in a studio.', l4: 'Her paintings and sculptures are shown in a gallery.', l5: '' }
    ]
  },
  /* ---------- 3. Intermediate (B1+): Unit 15 City or Country?, Unit 16 Lights, Camera, Action!, Unit 17 Getting the Message (Part 1) ---------- */
  {
    texts: [
      { id: 'rd3-my-town', unit: 'Unit 15 · City or Country?', title: 'Where I live', l1: 'I live in a quiet little town near the sea.', l2: 'However, the high street is lively at the weekend.', l3: 'Actually, there is a new mall too.', l4: 'If you come, I will show you around.', l5: 'Finally, let me know when you can visit!' },
      { id: 'rd3-filmmaker', unit: 'Unit 16 · Lights, Camera, Action!', title: 'A teenage filmmaker', l1: 'Evan is sixteen and he is from the USA.', l2: "He started making films with his dad's video camera.", l3: 'Later he took the lead role in a film.', l4: 'Now he intends to be a director.', l5: 'He is one of the youngest directors of a feature film.' },
      { id: 'rd3-reported', unit: 'Unit 16 · Lights, Camera, Action!', title: 'What did they say?', l1: 'My dad said he had really enjoyed the performance.', l2: 'Anna told me she was making dinner.', l3: 'The director insisted that we start again.', l4: "He explained that the soundtrack wasn't ready.", l5: 'Then he suggested that we take a break.' },
      { id: 'rd3-bottle', unit: 'Unit 17 · Getting the Message', title: 'Message in a bottle', l1: 'Earl Willard found a message in a bottle.', l2: 'It was very old: someone wrote it in 1906.', l3: "He didn't open the bottle.", l4: 'Perhaps he was worried about damaging the message.', l5: 'Would you open it?' },
      { id: 'rd3-communication', unit: 'Unit 17 · Getting the Message', title: 'How I communicate', l1: 'I always apologise when I am late.', l2: 'My mum often reminds me to call my grandma.', l3: 'My friends joke about my old phone.', l4: 'Yesterday I promised to text my brother.', l5: 'I sometimes wonder why people complain so much.' }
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
