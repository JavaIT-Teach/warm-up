/* Warm Up: content for MATCH UP (reading). Five sentence beginnings (1-5) and their endings, mixed up (A-E).
   Pairs read and write the matches on paper (1C 2A ...) before the time bar runs out; then Space joins them one by one.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-07; topped up 2026-12-19).
   sets[level]: { id, unit, title, b1 ... b5, e1 ... e5 }
     b1 ... b5 = the beginnings, e1 ... e5 = their endings (e1 ends b1 ...); at least 3 pairs, empty = not used.
     The game mixes the endings. Each ending must fit only one beginning. unit = the taught unit (tag).
   Language comes only from units every group at the level has been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.matchup = [
  /* ---------- 0. Beginner (A1): no material yet (the newest Beginner group started on Dec 4) ---------- */
  { sets: [] },
  /* ---------- 1. Elementary (A2): Unit 11 Eating Out, Unit 12 The Latest Technology, Unit 13 Healthy Bodies, Unit 15 Mysteries in Nature, Unit 16 Amazing Animals Part 1 (added 2026-12-12); Unit 16 Amazing Animals Part 2, Unit 17 What Are You Watching? (added 2026-12-19) ---------- */
  {
    sets: [
      { id: "a2-mu-eating-out", unit: "Unit 11 · Eating Out", title: "Eating out", b1: "Pizza Palace is cheaper", e1: "than Easy Burgers.", b2: "Easy Burgers isn't as cheap", e2: "as Pizza Palace.", b3: "Street food is cheap,", e3: "fresh and fun to eat.", b4: "Can I have a small plate", e4: "of paella, please?", b5: "Fresh vegetables are", e5: "healthier than chips." },
      { id: "a2-mu-computers", unit: "Unit 12 · The Latest Technology", title: "Computers", b1: "Colossus was the size", e1: "of a large living room.", b2: "The smallest computers are", e2: "in our mobile phones.", b3: "I download games", e3: "and watch videos on my laptop.", b4: "Alan Turing worked on", e4: "one of the first computers.", b5: "One of the worst things about computers", e5: "is viruses." },
      { id: "a2-mu-doctor", unit: "Unit 13 · Healthy Bodies", title: "At the doctor's", b1: "What's the", e1: "matter?", b2: "I've got a headache", e2: "and a temperature.", b3: "You should go to bed", e3: "and drink a lot of water.", b4: "You shouldn't watch TV", e4: "late at night.", b5: "My leg hurts because", e5: "I fell off my bike." },
      { id: "a2-mu-running", unit: "Unit 13 · Healthy Bodies", title: "Running", b1: "Running is good", e1: "for your body.", b2: "You only need good trainers", e2: "and comfortable clothes.", b3: "Jed wants to enter", e3: "a race next month.", b4: "You should have a rest", e4: "between runs.", b5: "Holly said he shouldn't eat", e5: "chocolate or cake." },
      { id: "a2-mu-mysteries", unit: "Unit 15 · Mysteries in Nature", title: "Mysteries in nature", b1: "The explorers were walking", e1: "through deep snow.", b2: "Cliffs are usually", e2: "very high.", b3: "Some people think the Yeti lives", e3: "in the Himalayas.", b4: "Loch is the Scottish word", e4: "for lake.", b5: "The DNA samples came from", e5: "dogs and bears." },
      { id: "a2-mu-loch-ness", unit: "Unit 15 · Mysteries in Nature", title: "At Loch Ness", b1: "Peter was sitting", e1: "and watching the loch.", b2: "His friend Sam was", e2: "sleeping in the tent.", b3: "It was foggy, so", e3: "Peter couldn't see anything.", b4: "The thing in the water wasn't Nessie:", e4: "it was a duck!", b5: "Really? You're", e5: "joking!" },
      { id: "a2-mu-bear-rescue", unit: "Unit 16 · Amazing Animals", title: "Bear to the rescue", b1: "Jack was walking in the mountains", e1: "when he saw some black bears.", b2: "While he was watching them,", e2: "something hit him.", b3: "A mountain lion jumped", e3: "onto his back.", b4: "The mother bear pulled", e4: "the lion off his back.", b5: "After that, the lion", e5: "ran away." },
      { id: "a2-mu-animals", unit: "Unit 16 · Amazing Animals", title: "Animals", b1: "Chickens give us", e1: "eggs.", b2: "Lions and bears live", e2: "in the wild.", b3: "Some people have rats", e3: "as pets.", b4: "While I was riding my bike,", e4: "I saw a rabbit.", b5: "We were having lunch", e5: "when we heard a strange noise." },
      { id: "a2-mu-1219-animal-helpers", unit: "Unit 16 · Amazing Animals", title: "Animal helpers", b1: "Guide dogs help blind people", e1: "cross the road.", b2: "Some monkeys can pick up", e2: "the phone.", b3: "In Italy, dogs work as lifeguards", e3: "on the beaches.", b4: "Lifeguard dogs can jump", e4: "from helicopters and fast boats.", b5: "You should clean the cage", e5: "once a week." },
      { id: "a2-mu-1219-marthas-purse", unit: "Unit 16 · Amazing Animals", title: "Martha's purse", b1: "While Martha was walking down the street,", e1: "her purse fell out of her handbag.", b2: "A little dog", e2: "was following her.", b3: "The dog picked up", e3: "the purse.", b4: "Later, Martha was looking for her purse", e4: "when the dog gave it back to her.", b5: "Martha was very happy", e5: "because she had her purse again." },
      { id: "a2-mu-1219-plans", unit: "Unit 17 · What Are You Watching?", title: "Plans", b1: "I'm going to watch the match", e1: "live on TV.", b2: "She isn't going to play tennis", e2: "because she's ill.", b3: "Are you going to watch", e3: "the talent show tonight?", b4: "Would you like to come?", e4: "Yes, I'd love to!", b5: "The viewers vote for", e5: "their favourite singer." },
      { id: "a2-mu-1219-tv", unit: "Unit 17 · What Are You Watching?", title: "Watching TV", b1: "I record programmes", e1: "and watch them later.", b2: "I can't find the remote control,", e2: "so I can't change the channel.", b3: "My sister streams series", e3: "on her laptop.", b4: "The judges and the audience", e4: "chose the winner.", b5: "The runner-up came", e5: "second." }
    ]
  },
  /* ---------- 2. Pre-Intermediate (A2+): Unit 13 Mixed Feelings, Unit 14 On Screen, Unit 15 Digital Life, Unit 16 Amazing Science, Unit 17 Talented Part 1 (added 2026-12-12); Unit 17 Talented Part 2, Unit 18 The World of Work (added 2026-12-19) ---------- */
  {
    sets: [
      { id: "a2p-mu-feelings", unit: "Unit 13 · Mixed Feelings", title: "Mixed feelings", b1: "I haven't done my homework yet,", e1: "so I'm a bit stressed.", b2: "We've just had lunch,", e2: "so I'm not hungry.", b3: "My exam went badly, so I feel", e3: "really disappointed.", b4: "Thank you so much! I'm really", e4: "grateful for your help.", b5: "I'm scared", e5: "of spiders." },
      { id: "a2p-mu-worst-day", unit: "Unit 13 · Mixed Feelings", title: "The worst day", b1: "According to the research,", e1: "Wednesday is the worst day.", b2: "People feel relaxed on Sunday because", e2: "they haven't gone back to work yet.", b3: "I always put off", e3: "my homework until Sunday night.", b4: "I get stressed when", e4: "I have a lot of exams.", b5: "On Friday afternoons, I usually", e5: "feel happy and relaxed." },
      { id: "a2p-mu-films", unit: "Unit 14 · On Screen", title: "Films and TV", b1: "A documentary is a programme", e1: "about real life.", b2: "A director is the person", e2: "who is in charge of the filming.", b3: "The soundtrack is", e3: "the music of a film.", b4: "That's the cinema", e4: "where we saw the film.", b5: "I'm not really into", e5: "science fiction." },
      { id: "a2p-mu-tech", unit: "Unit 15 · Digital Life", title: "Digital life", b1: "Instagram is owned", e1: "by Meta.", b2: "Millions of photos", e2: "are shared every day.", b3: "Don't share your password", e3: "with anyone.", b4: "I plugged my phone in", e4: "and turned it on.", b5: "The music is too loud. Please", e5: "turn it down." },
      { id: "a2p-mu-experiments", unit: "Unit 16 · Amazing Science", title: "Experiments", b1: "If you heat water to 100°C,", e1: "it boils.", b2: "If you rub a balloon on your hair,", e2: "it sticks to the wall.", b3: "Stir the salt into the water", e3: "with a spoon.", b4: "We won't finish on time", e4: "unless we start now.", b5: "If it rains tomorrow,", e5: "we'll do the experiment inside." },
      { id: "a2p-mu-science", unit: "Unit 16 · Amazing Science", title: "Amazing science", b1: "The Ig Nobel Prize makes people", e1: "smile, then think.", b2: "Edison was a famous", e2: "inventor.", b3: "The scientists carried out", e3: "an experiment with cows.", b4: "Add up the numbers", e4: "to find the total.", b5: "Cut out the shape", e5: "with scissors." },
      { id: "a2p-mu-arts", unit: "Unit 17 · Talented", title: "The arts", b1: "An artist's workplace is called", e1: "a studio.", b2: "You can see paintings and sculptures", e2: "in a gallery.", b3: "A biography is", e3: "the true story of someone's life.", b4: "A poet writes", e4: "poetry.", b5: "The audience clapped", e5: "at the end of the play." },
      { id: "a2p-mu-secret-artists", unit: "Unit 17 · Talented", title: "Secret artists", b1: "A ghostwriter writes books", e1: "for famous people.", b2: "A stunt double does", e2: "the dangerous actions.", b3: "Some celebrities are so busy", e3: "that other people do their work.", b4: "The band toured", e4: "around Europe last summer.", b5: "Sia doesn't like to show", e5: "her face when she performs." },
      { id: "a2p-mu-1219-reported-commands", unit: "Unit 17 · Talented", title: "Reported commands", b1: "'Don't run!' The father told his child", e1: "not to run.", b2: "'Pass the salt, please.' The boy asked his sister", e2: "to pass the salt.", b3: "'Get out of my room!' The girl ordered her brother", e3: "to get out of her room.", b4: "'Don't be late!' The woman warned her daughter", e4: "not to be late.", b5: "'Come and watch the match!' The boy persuaded his friend", e5: "to watch the match." },
      { id: "a2p-mu-1219-taylor-swift", unit: "Unit 17 · Talented", title: "Taylor Swift", b1: "Taylor Swift was born", e1: "in the USA in 1989.", b2: "At the age of 14,", e2: "she moved to Nashville.", b3: "She made her first album when", e3: "she was 16.", b4: "One video had 40 million views", e4: "in 24 hours.", b5: "Nowadays, she is famous", e5: "all over the world." },
      { id: "a2p-mu-1219-jobs", unit: "Unit 18 · The World of Work", title: "Jobs", b1: "An architect", e1: "designs buildings.", b2: "A vet", e2: "looks after sick animals.", b3: "A hairdresser", e3: "cuts people's hair.", b4: "A journalist", e4: "writes for newspapers and websites.", b5: "A pharmacist", e5: "gives people their medicine." },
      { id: "a2p-mu-1219-people", unit: "Unit 18 · The World of Work", title: "-er, -or, -ist, -ian", b1: "A person who plays the guitar", e1: "is a guitarist.", b2: "A person who writes a blog", e2: "is a blogger.", b3: "A person who writes novels", e3: "is a novelist.", b4: "A person who doesn't eat meat", e4: "is a vegetarian.", b5: "A person who makes people laugh", e5: "is a comedian." }
    ]
  },
  /* ---------- 3. Intermediate (B1): Unit 12 Getting Around (on...), Unit 13 #NoFilter, Unit 14 Let's Cook!, Unit 15 City or Country?, Unit 16 Lights, Camera, Action!, Unit 17 Getting the Message Part 1 (added 2026-12-12); Unit 17 Getting the Message Part 2, Unit 18 We Love Celebs! (added 2026-12-19) ---------- */
  {
    sets: [
      { id: "b1-mu-social", unit: "Unit 13 · #NoFilter", title: "#NoFilter", b1: "I posted the photo", e1: "and tagged my friend.", b2: "People commented on it and asked me", e2: "to take it down.", b3: "I blocked", e3: "people like that.", b4: "Almost all magazine photos", e4: "are airbrushed.", b5: "In some countries, airbrushed adverts", e5: "must be labelled." },
      { id: "b1-mu-cooking", unit: "Unit 14 · Let's Cook!", title: "Let's cook!", b1: "First, fry the onions", e1: "in hot oil.", b2: "My mum's soup, which is made from beans,", e2: "is delicious.", b3: "Kim, whose uncle is a baker,", e3: "will order my birthday cake.", b4: "Plov is usually eaten", e4: "with a fresh salad.", b5: "He's the man", e5: "who we interviewed last week." },
      { id: "b1-mu-city", unit: "Unit 15 · City or Country?", title: "City or country?", b1: "There's too much pollution", e1: "in the city centre.", b2: "Maddie lives on a cattle station", e2: "in the outback.", b3: "When friends visit, I show them", e3: "around my town.", b4: "I usually catch up", e4: "with my friends at the weekend.", b5: "My brother moved out", e5: "when he was 18." },
      { id: "b1-mu-email", unit: "Unit 15 · City or Country?", title: "Come and visit!", b1: "Hi Jon,", e1: "thanks for your email!", b2: "Actually, I live", e2: "in a quiet little town near the sea.", b3: "However, there's a lively market,", e3: "which is great for teenagers.", b4: "The old castle is famous", e4: "despite being quite small.", b5: "Any time in April", e5: "is good for me." },
      { id: "b1-mu-film", unit: "Unit 16 · Lights, Camera, Action!", title: "Lights, camera, action!", b1: "The new animated film", e1: "comes out next month.", b2: "Evan took the lead role", e2: "in Round of your Life.", b3: "The stars walked down the red carpet", e3: "in front of the paparazzi.", b4: "The soundtrack was recorded", e4: "with real musicians.", b5: "He's one of the youngest directors", e5: "of a feature film." },
      { id: "b1-mu-reported", unit: "Unit 16 · Lights, Camera, Action!", title: "Reported speech", b1: "'I'm tired.' Anna said", e1: "she was tired.", b2: "'I'll help you.' Tom said", e2: "he would help me.", b3: "'I can ride with no hands.' Jason told his friends", e3: "he could ride with no hands.", b4: "'Let's see a musical.' Mia suggested", e4: "that we see a musical.", b5: "'You must come!' Dad insisted", e5: "that I come." },
      { id: "b1-mu-communication", unit: "Unit 17 · Getting the Message", title: "Getting the message", b1: "I'd like to apologise", e1: "for being late.", b2: "My neighbour complained about", e2: "the noise from our party.", b3: "Can you remind me", e3: "to call Grandma?", b4: "Mum warned me", e4: "not to touch the hot pan.", b5: "We still keep in touch", e5: "after all these years." },
      { id: "b1-mu-messages", unit: "Unit 17 · Getting the Message", title: "Messages", b1: "I found a message in a bottle", e1: "on the beach.", b2: "We wondered if", e2: "it was genuine.", b3: "She promised", e3: "to send me a postcard.", b4: "Give me a call", e4: "when you get home.", b5: "He's always joking,", e5: "so I never know when he's serious." },
      { id: "b1-mu-1219-reported-questions", unit: "Unit 17 · Getting the Message", title: "Reported questions", b1: "'Do you often write emails?' She asked him", e1: "if he often wrote emails.", b2: "'Where do you live?' He wanted to know", e2: "where I lived.", b3: "'Have you ever lost your phone?' She asked", e3: "whether I had ever lost my phone.", b4: "'When did you last see your wallet?' They asked me", e4: "when I had last seen my wallet.", b5: "'Why didn't you buy it?' Mum asked", e5: "why I hadn't bought it." },
      { id: "b1-mu-1219-opinions", unit: "Unit 17 · Getting the Message", title: "In my opinion", b1: "In my", e1: "opinion, social media is useful.", b2: "Many people think", e2: "teenagers spend too much time online.", b3: "Other people may think it's bad,", e3: "but I think it's fine.", b4: "I'm quite", e4: "a confident person.", b5: "My bedroom is always", e5: "reasonably tidy." },
      { id: "b1-mu-1219-have-done", unit: "Unit 18 · We Love Celebs!", title: "Have it done", b1: "I have my hair cut", e1: "at the hairdresser's every month.", b2: "We were hungry, so we had pizza", e2: "delivered.", b3: "On the crowded bus, Tom had his wallet", e3: "stolen.", b4: "She'd love to have her nails", e4: "painted blue.", b5: "I had my football shirt signed", e5: "by my favourite player." },
      { id: "b1-mu-1219-caring-celebs", unit: "Unit 18 · We Love Celebs!", title: "Caring celebs", b1: "According to", e1: "the article, many celebs help their fans.", b2: "The fans camped out all night", e2: "despite the cold weather.", b3: "Instead of going home,", e3: "the star signed photos for an hour.", b4: "Besides being a great singer,", e4: "she gives charity concerts.", b5: "Celebs won't have a private life", e5: "unless reporters give them space." }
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
