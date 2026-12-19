/* Warm Up: content for MEMORY MATCH (reading + vocabulary). Twelve cards lie face down on the board: six pairs.
   Teams take turns: tap two cards. A pair (a word and its picture, a word and its meaning, a question and its report...)
   stays open and the team reads it aloud for a point; no pair: everyone reads both cards, then they turn back.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-19).
   sets[level]: { id, unit, title, a1, b1, p1 ... a6, b6, p6 }
     a = card A (text). b = card B (text; may be empty when p is a picture). p = picture on card B (Beginner and Elementary).
     A set needs 4 or more full pairs. Each card A must match only one card B.
   Words come only from units every group at the level has been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.memory = [
  /* ---------- 0. Beginner (A1): Unit 2 My Family, Unit 3 My Home, Unit 4 My Things ---------- */
  {
    sets: [
      { id: 'mm0-1219-room', unit: 'Unit 3 · My Home', title: 'In my home',
        a1: 'a bed', b1: '', p1: 'bed', a2: 'a clock', b2: '', p2: 'clock', a3: 'a chair', b3: '', p3: 'chair',
        a4: 'a window', b4: '', p4: 'window', a5: 'a door', b5: '', p5: 'door', a6: 'a bath', b6: '', p6: 'bath' },
      { id: 'mm0-1219-room2', unit: 'Unit 3 · My Home', title: 'My room',
        a1: 'a computer', b1: '', p1: 'computer', a2: 'a guitar', b2: '', p2: 'guitar', a3: 'a TV', b3: '', p3: 'TV',
        a4: 'a shower', b4: '', p4: 'shower', a5: 'a table', b5: '', p5: 'table', a6: 'a pet fish', b6: '', p6: 'fish' },
      { id: 'mm0-1219-bag', unit: 'Unit 4 · My Things', title: 'In my bag',
        a1: 'keys', b1: '', p1: 'key', a2: 'a wallet', b2: '', p2: 'wallet', a3: 'gloves', b3: '', p3: 'gloves',
        a4: 'a scarf', b4: '', p4: 'scarf', a5: 'a water bottle', b5: '', p5: 'bottle', a6: 'chocolate', b6: '', p6: 'chocolate' },
      { id: 'mm0-1219-opposites', unit: 'Unit 4 · My Things', title: 'Opposites',
        a1: 'big', b1: 'small', p1: '', a2: 'long', b2: 'short', p2: '', a3: 'new', b3: 'old', p3: '',
        a4: 'clean', b4: 'dirty', p4: '', a5: 'light blue', b5: 'dark blue', p5: '', a6: 'happy', b6: 'sad', p6: '' },
      { id: 'mm0-1219-family', unit: 'Unit 2 · My Family', title: 'Family pairs',
        a1: 'mother', b1: 'father', p1: '', a2: 'brother', b2: 'sister', p2: '', a3: 'son', b3: 'daughter', p3: '',
        a4: 'husband', b4: 'wife', p4: '', a5: 'mum', b5: 'dad', p5: '', a6: 'child', b6: 'children', p6: '' }
    ]
  },
  /* ---------- 1. Elementary (A2): Unit 16 Amazing Animals, Unit 17 What Are You Watching? ---------- */
  {
    sets: [
      { id: 'mm1-1219-tv', unit: 'Unit 17 · What Are You Watching?', title: 'TV words',
        a1: 'remote control', b1: 'You use it to change the channel.', p1: '', a2: 'the news', b2: 'It tells you what is happening in the world.', p2: '',
        a3: 'cartoon', b3: 'A film with drawings, often for children.', p3: '', a4: 'live', b4: 'You watch it at the same time as it happens.', p4: '',
        a5: 'on demand', b5: 'You can watch it when you want.', p5: '', a6: 'channel', b6: 'BBC One or Channel 6, for example.', p6: '' },
      { id: 'mm1-1219-show', unit: 'Unit 17 · What Are You Watching?', title: 'Talent shows',
        a1: 'judges', b1: 'They choose the winner.', p1: '', a2: 'audience', b2: 'The people who watch the show.', p2: '',
        a3: 'runner-up', b3: 'The person who comes second.', p3: '', a4: 'stage', b4: 'The singers stand on it.', p4: '',
        a5: 'prize', b5: 'The winner gets it.', p5: 'trophy', a6: 'studio', b6: 'A room where they make TV shows.', p6: '' },
      { id: 'mm1-1219-plans', unit: 'Unit 17 · What Are You Watching?', title: 'Plans: question and answer',
        a1: 'Are you going to watch the match?', b1: "Yes, I am. It's on Channel 6.", p1: '', a2: 'What are you going to do this evening?', b2: "I'm going to stream a series.", p2: '',
        a3: 'Is she going to play tennis?', b3: "No, she isn't. She's going to swim.", p3: '', a4: 'Would you like to come?', b4: "Yes, I'd love to!", p4: '',
        a5: 'When are they going to visit us?', b5: 'Next Saturday morning.', p5: '', a6: 'Where are we going to watch it?', b6: "At Charlie's house, on his big TV.", p6: '' },
      { id: 'mm1-1219-phrasal', unit: 'Unit 16 · Amazing Animals', title: 'Phrasal verbs',
        a1: 'get on', b1: 'go into a bus or a train', p1: '', a2: 'get off', b2: 'leave a bus or a train', p2: '',
        a3: 'pick up', b3: 'take something from the floor', p3: '', a4: 'turn on', b4: 'start the TV or a light', p4: '',
        a5: 'turn off', b5: 'stop the TV or a light', p5: '', a6: 'look after', b6: 'take care of a person or an animal', p6: '' },
      { id: 'mm1-1219-helpers', unit: 'Unit 16 · Amazing Animals', title: 'Animal helpers',
        a1: 'chicken', b1: 'It gives us eggs.', p1: 'chicken', a2: 'elephant', b2: 'It can move very heavy things.', p2: 'elephant',
        a3: 'guide dog', b3: 'It helps blind people cross the road.', p3: 'dog', a4: 'lifeguard dog', b4: 'It jumps from a helicopter to save swimmers.', p4: 'helicopter',
        a5: 'monkey', b5: 'It climbs trees and eats bananas.', p5: 'monkey', a6: 'mother bear', b6: "She pulled the lion off Jack's back.", p6: 'bear' }
    ]
  },
  /* ---------- 2. Pre-Intermediate (B1): Unit 17 Talented, Unit 18 The World of Work ---------- */
  {
    sets: [
      { id: 'mm2-1219-commands', unit: 'Unit 17 · Talented', title: 'Reported commands',
        a1: "\"Don't touch it, it's hot!\"", b1: 'She warned me not to touch it.', p1: '', a2: '"Stop talking now!"', b2: 'The teacher ordered us to stop talking.', p2: '',
        a3: '"Could you pass the salt?"', b3: 'He asked his sister to pass the salt.', p3: '', a4: "\"Don't worry about the exam.\"", b4: 'She advised me not to worry.', p4: '',
        a5: '"Come on, watch the match with me!"', b5: 'He persuaded his friend to watch the match.', p5: '', a6: "\"Don't forget your homework.\"", b6: 'She reminded us to bring our homework.', p6: '' },
      { id: 'mm2-1219-adjectives', unit: 'Unit 17 · Talented', title: '-al and -ful',
        a1: 'painful', b1: 'It hurts a lot.', p1: '', a2: 'peaceful', b2: 'Quiet and calm, with no fighting.', p2: '',
        a3: 'colourful', b3: 'It has lots of bright colours.', p3: '', a4: 'cheerful', b4: 'Happy and smiling.', p4: '',
        a5: 'stressful', b5: 'It makes you feel worried and tired.', p5: '', a6: 'original', b6: 'New and different, not a copy.', p6: '' },
      { id: 'mm2-1219-jobs', unit: 'Unit 18 · The World of Work', title: 'Who does it?',
        a1: 'architect', b1: 'This person designs new buildings.', p1: '', a2: 'vet', b2: 'This person looks after sick animals.', p2: '',
        a3: 'pharmacist', b3: 'This person prepares and sells medicine.', p3: '', a4: 'lawyer', b4: 'This person helps people with the law.', p4: '',
        a5: 'presenter', b5: 'This person introduces a TV or radio show.', p5: '', a6: 'firefighter', b6: 'This person puts out fires and saves people.', p6: '' },
      { id: 'mm2-1219-jobs2', unit: 'Unit 18 · The World of Work', title: 'More jobs',
        a1: 'hairdresser', b1: 'This person cuts and colours your hair.', p1: '', a2: 'journalist', b2: 'This person writes news stories.', p2: '',
        a3: 'babysitter', b3: 'This person looks after children when the parents go out.', p3: '', a4: 'coach', b4: 'This person trains a sports team.', p4: '',
        a5: 'builder', b5: 'This person builds houses.', p5: '', a6: 'politician', b6: 'This person works in the government.', p6: '' },
      { id: 'mm2-1219-suffix', unit: 'Unit 18 · The World of Work', title: 'Make the person',
        a1: 'music', b1: 'musician', p1: '', a2: 'science', b2: 'scientist', p2: '', a3: 'compete', b3: 'competitor', p3: '',
        a4: 'guitar', b4: 'guitarist', p4: '', a5: 'comedy', b5: 'comedian', p5: '', a6: 'novel', b6: 'novelist', p6: '' }
    ]
  },
  /* ---------- 3. Intermediate (B1+): Unit 17 Getting the Message, Unit 18 We Love Celebs! ---------- */
  {
    sets: [
      { id: 'mm3-1219-questions', unit: 'Unit 17 · Getting the Message', title: 'Reported questions',
        a1: '"Do you often write emails?"', b1: 'She asked him if he often wrote emails.', p1: '', a2: '"Where do you live?"', b2: 'He wanted to know where I lived.', p2: '',
        a3: '"Have you ever lost your phone?"', b3: 'She asked whether I had ever lost my phone.', p3: '', a4: "\"Why didn't you buy it?\"", b4: "He asked why I hadn't bought it.", p4: '',
        a5: '"Will there be a test?"', b5: 'They asked if there would be a test.', p5: '', a6: '"Can I bring a friend?"', b6: 'I asked if I could bring a friend.', p6: '' },
      { id: 'mm3-1219-feelings', unit: 'Unit 18 · We Love Celebs!', title: 'Feelings and qualities',
        a1: 'curious', b1: 'wants to know about everything', p1: '', a2: 'charming', b2: 'pleasant and easy to like', p2: '',
        a3: 'delighted', b3: 'very pleased and happy', p3: '', a4: 'nasty', b4: 'very unkind and unpleasant', p4: '',
        a5: 'shy', b5: 'nervous about talking to new people', p5: '', a6: 'annoyed', b6: 'a bit angry', p6: '' },
      { id: 'mm3-1219-done', unit: 'Unit 18 · We Love Celebs!', title: 'Have something done',
        a1: 'The hairdresser cut my hair.', b1: 'I had my hair cut.', p1: '', a2: 'Someone stole her bike.', b2: 'She had her bike stolen.', p2: '',
        a3: 'A mechanic services their car every year.', b3: 'They have their car serviced every year.', p3: '', a4: 'A photographer took our photos.', b4: 'We had our photos taken.', p4: '',
        a5: 'A restaurant delivers our food on Fridays.', b5: 'We have our food delivered on Fridays.', p5: '', a6: 'A famous player signed my shirt.', b6: 'I had my shirt signed.', p6: '' },
      { id: 'mm3-1219-linkers', unit: 'Unit 18 · We Love Celebs!', title: 'Linking words',
        a1: 'according to', b1: 'as a person or a text says', p1: '', a2: 'because of', b2: 'the reason is (+ noun)', p2: '',
        a3: 'besides', b3: 'as well as; also', p3: '', a4: 'despite', b4: 'even with this problem (+ noun)', p4: '',
        a5: 'instead of', b5: 'in the place of', p5: '', a6: 'unless', b6: 'if ... not', p6: '' },
      { id: 'mm3-1219-celebs', unit: 'Unit 18 · We Love Celebs!', title: 'Celebrity words',
        a1: 'role model', b1: 'someone young people want to be like', p1: '', a2: 'paparazzi', b2: 'photographers who follow famous people', p2: '',
        a3: 'selfie', b3: 'a photo you take of yourself', p3: '', a4: 'charity concert', b4: 'a show that collects money for people in need', p4: '',
        a5: 'mansion', b5: 'a very large, expensive house', p5: '', a6: 'camp out', b6: 'sleep in a tent to wait for something', p6: '' }
    ]
  },
  /* ---------- 4-6. IELTS: no groups yet ---------- */
  { sets: [] }, { sets: [] }, { sets: [] }
];

WU.content.memoryScreen = {
  shared: {
    id: 'memory-screen',
    tag: 'MEMORY MATCH', unitShow: true, pics: false,
    task: 'Your turn! Tap two cards. Find a pair!',
    look: 'Look at all the cards. Remember where they are!',
    lookSec: 0,
    pair: 'A PAIR! Read both cards aloud.',
    nopair: 'No pair. Everyone: read both cards! Remember them.',
    done: 'All pairs found! Who can read them all?',
    turnLabel: 'TURN', pairsLabel: 'PAIRS',
    demo: 'TEACHER DEMO: together!', demoShow: false
  },
  levels: [
    { pics: true, lookSec: 6, demoShow: true, task: 'Tap two cards!', pair: 'A PAIR! Say it.', nopair: 'No pair. Say both words!' },
    { pics: true, lookSec: 6, demoShow: true },
    { lookSec: 5 },
    { lookSec: 4 },
    { lookSec: 0 },
    { lookSec: 0 },
    { lookSec: 0 }
  ]
};
