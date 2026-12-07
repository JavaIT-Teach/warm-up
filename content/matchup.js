/* Warm Up: content for MATCH UP (reading). Five sentence beginnings (1-5) and their endings, mixed up (A-E).
   Pairs read and write the matches on paper (1C 2A ...) before the time bar runs out; then Space joins them one by one.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-07).
   sets[level]: { id, unit, title, b1 ... b5, e1 ... e5 }
     b1 ... b5 = the beginnings, e1 ... e5 = their endings (e1 ends b1 ...); at least 3 pairs, empty = not used.
     The game mixes the endings. Each ending must fit only one beginning. unit = the taught unit (tag).
   Language comes only from units every group at the level has been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.matchup = [
  /* ---------- 0. Beginner (A1): no material yet (the newest Beginner group started on Dec 4) ---------- */
  { sets: [] },
  /* ---------- 1. Elementary (A2): Unit 11 Eating Out, Unit 12 The Latest Technology, Unit 13 Healthy Bodies ---------- */
  {
    sets: [
      { id: "a2-mu-eating-out", unit: "Unit 11 · Eating Out", title: "Eating out", b1: "Pizza Palace is cheaper", e1: "than Easy Burgers.", b2: "Easy Burgers isn't as cheap", e2: "as Pizza Palace.", b3: "Street food is cheap,", e3: "fresh and fun to eat.", b4: "Can I have a small plate", e4: "of paella, please?", b5: "Fresh vegetables are", e5: "healthier than chips." },
      { id: "a2-mu-computers", unit: "Unit 12 · The Latest Technology", title: "Computers", b1: "Colossus was the size", e1: "of a large living room.", b2: "The smallest computers are", e2: "in our mobile phones.", b3: "I download games", e3: "and watch videos on my laptop.", b4: "Alan Turing worked on", e4: "one of the first computers.", b5: "One of the worst things about computers", e5: "is viruses." },
      { id: "a2-mu-doctor", unit: "Unit 13 · Healthy Bodies", title: "At the doctor's", b1: "What's the", e1: "matter?", b2: "I've got a headache", e2: "and a temperature.", b3: "You should go to bed", e3: "and drink a lot of water.", b4: "You shouldn't watch TV", e4: "late at night.", b5: "My leg hurts because", e5: "I fell off my bike." },
      { id: "a2-mu-running", unit: "Unit 13 · Healthy Bodies", title: "Running", b1: "Running is good", e1: "for your body.", b2: "You only need good trainers", e2: "and comfortable clothes.", b3: "Jed wants to enter", e3: "a race next month.", b4: "You should have a rest", e4: "between runs.", b5: "Holly said he shouldn't eat", e5: "chocolate or cake." }
    ]
  },
  /* ---------- 2. Pre-Intermediate (A2+): Unit 13 Mixed Feelings, Unit 14 On Screen, Unit 15 Digital Life ---------- */
  {
    sets: [
      { id: "a2p-mu-feelings", unit: "Unit 13 · Mixed Feelings", title: "Mixed feelings", b1: "I haven't done my homework yet,", e1: "so I'm a bit stressed.", b2: "We've just had lunch,", e2: "so I'm not hungry.", b3: "My exam went badly, so I feel", e3: "really disappointed.", b4: "Thank you so much! I'm really", e4: "grateful for your help.", b5: "I'm scared", e5: "of spiders." },
      { id: "a2p-mu-worst-day", unit: "Unit 13 · Mixed Feelings", title: "The worst day", b1: "According to the research,", e1: "Wednesday is the worst day.", b2: "People feel relaxed on Sunday because", e2: "they haven't gone back to work yet.", b3: "I always put off", e3: "my homework until Sunday night.", b4: "I get stressed when", e4: "I have a lot of exams.", b5: "On Friday afternoons, I usually", e5: "feel happy and relaxed." },
      { id: "a2p-mu-films", unit: "Unit 14 · On Screen", title: "Films and TV", b1: "A documentary is a programme", e1: "about real life.", b2: "A director is the person", e2: "who is in charge of the filming.", b3: "The soundtrack is", e3: "the music of a film.", b4: "That's the cinema", e4: "where we saw the film.", b5: "I'm not really into", e5: "science fiction." },
      { id: "a2p-mu-tech", unit: "Unit 15 · Digital Life", title: "Digital life", b1: "Instagram is owned", e1: "by Meta.", b2: "Millions of photos", e2: "are shared every day.", b3: "Don't share your password", e3: "with anyone.", b4: "I plugged my phone in", e4: "and turned it on.", b5: "The music is too loud. Please", e5: "turn it down." }
    ]
  },
  /* ---------- 3. Intermediate (B1): Unit 12 Getting Around (on...), Unit 13 #NoFilter, Unit 14 Let's Cook!, Unit 15 City or Country? ---------- */
  {
    sets: [
      { id: "b1-mu-social", unit: "Unit 13 · #NoFilter", title: "#NoFilter", b1: "I posted the photo", e1: "and tagged my friend.", b2: "People commented on it and asked me", e2: "to take it down.", b3: "I blocked", e3: "people like that.", b4: "Almost all magazine photos", e4: "are airbrushed.", b5: "In some countries, airbrushed adverts", e5: "must be labelled." },
      { id: "b1-mu-cooking", unit: "Unit 14 · Let's Cook!", title: "Let's cook!", b1: "First, fry the onions", e1: "in hot oil.", b2: "My mum's soup, which is made from beans,", e2: "is delicious.", b3: "Kim, whose uncle is a baker,", e3: "will order my birthday cake.", b4: "Plov is usually eaten", e4: "with a fresh salad.", b5: "He's the man", e5: "who we interviewed last week." },
      { id: "b1-mu-city", unit: "Unit 15 · City or Country?", title: "City or country?", b1: "There's too much pollution", e1: "in the city centre.", b2: "Maddie lives on a cattle station", e2: "in the outback.", b3: "When friends visit, I show them", e3: "around my town.", b4: "I usually catch up", e4: "with my friends at the weekend.", b5: "My brother moved out", e5: "when he was 18." },
      { id: "b1-mu-email", unit: "Unit 15 · City or Country?", title: "Come and visit!", b1: "Hi Jon,", e1: "thanks for your email!", b2: "Actually, I live", e2: "in a quiet little town near the sea.", b3: "However, there's a lively market,", e3: "which is great for teenagers.", b4: "The old castle is famous", e4: "despite being quite small.", b5: "Any time in April", e5: "is good for me." }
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
WU.content.matchupScreen = {
  shared: {
    id: 'matchup-screen',
    tag: 'MATCH UP', unitShow: true,
    task: 'Match the halves! Write: 1C 2A ...', readSec: 75,
    done: 'Check your answers! 1 point for every match.', ask: '{name}, read the sentences!',
    demo: 'TEACHER DEMO: together!', demoShow: false
  },
  levels: [
    { readSec: 120, demoShow: true },
    { readSec: 100, demoShow: true },
    { readSec: 80 },
    { readSec: 70 },
    { readSec: 60 },
    { readSec: 50 },
    { readSec: 50 }
  ]
};
