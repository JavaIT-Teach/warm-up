/* Warm Up: content for QUICK READ (reading). A short text from the taught units is on the board for a short time
   (time bar), then it vanishes. Statements about it come one by one: 3, 2, 1... SHOW! Thumbs up = TRUE, thumbs down = FALSE,
   flat hand = NOT GIVEN (the text doesn't say; from Pre-Intermediate). Then the answer and the words that prove it.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-05).
   texts[level]: { id, title, unit, text, s1 ... s5, a1 ... a5, e1 ... e5 }
     text = the text (3 to 6 sentences). s1 ... s5 = statements (empty = not used; at least 2).
     a1 ... a5 = the answer: 'T' (true), 'F' (false) or 'NG' (not given). e1 ... e5 = the proof from the text (shown with the answer).
     title = shown at the top. unit = the taught unit (tag).
   Texts and statements use only what the groups have been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.quickread = [
  /* ---------- 0. Beginner (A1): no material yet (the newest Beginner group started on Dec 4) ---------- */
  { texts: [] },
  /* ---------- 1. Elementary (A2): Unit 11 Eating Out, Unit 12 The Latest Technology, Unit 13 Healthy Bodies ---------- */
  {
    texts: [
      { id: "a2-qr-street-food", title: "Street food", unit: "Unit 11 · Eating Out",
        text: "Street food is food you buy from a stall and eat in the street. In Thailand, people eat noodles, fish soup and fried bananas. In Mexico, tacos with salsa are very popular. Street food is cheap, fresh and fun to eat. You can also find it at music festivals and football matches.", s1: "Street food is expensive.", a1: "F",
        e1: "It's cheap, fresh and fun to eat.", s2: "In Thailand, people eat fried bananas.", a2: "T",
        e2: "In Thailand, people eat noodles, fish soup and fried bananas.", s3: "Tacos are popular in Mexico.", a3: "T",
        e3: "In Mexico, tacos with salsa are very popular.", s4: "You can't buy street food at football matches.", a4: "F",
        e4: "You can find it at music festivals and football matches.", s5: "", a5: "",
        e5: "" },
      { id: "a2-qr-pizza-or-burgers", title: "Pizza Palace or Easy Burgers?", unit: "Unit 11 · Eating Out",
        text: "Pizza Palace and Easy Burgers are two restaurants in my town. Pizza Palace is as big as Easy Burgers: they both have thirty tables. Pizza Palace is cheaper, but the menu at Easy Burgers is longer. Easy Burgers is also healthier, because it has fresh salads and fruit juice. I think Easy Burgers is better!", s1: "The two restaurants are the same size.", a1: "T",
        e1: "Pizza Palace is as big as Easy Burgers.", s2: "Easy Burgers is cheaper than Pizza Palace.", a2: "F",
        e2: "Pizza Palace is cheaper.", s3: "The menu at Easy Burgers is longer.", a3: "T",
        e3: "The menu at Easy Burgers is longer.", s4: "The writer likes Pizza Palace better.", a4: "F",
        e4: "I think Easy Burgers is better!", s5: "", a5: "",
        e5: "" },
      { id: "a2-qr-first-computer", title: "The first computers", unit: "Unit 12 · The Latest Technology",
        text: "In the 1940s, Alan Turing and his team worked on one of the first computers. It was called Colossus. It was the size of a large living room and it weighed 30 tonnes. Today, computers are much smaller and faster. The smallest computers are in our mobile phones. One of the worst things about modern computers is viruses.", s1: "Colossus was very small.", a1: "F",
        e1: "It was the size of a large living room.", s2: "Colossus weighed 30 tonnes.", a2: "T",
        e2: "It weighed 30 tonnes.", s3: "Today, computers are faster than Colossus.", a3: "T",
        e3: "Today, computers are much smaller and faster.", s4: "Viruses are one of the best things about computers.", a4: "F",
        e4: "One of the worst things about modern computers is viruses.", s5: "", a5: "",
        e5: "" },
      { id: "a2-qr-sam-is-ill", title: "Sam is ill", unit: "Unit 13 · Healthy Bodies",
        text: "Sam didn't go to school today. He's got a cold and a temperature, and his head hurts. His mum says he should stay in bed and drink a lot of water. He shouldn't watch TV late. Sam is bored, but he feels better this evening.", s1: "Sam went to school today.", a1: "F",
        e1: "Sam didn't go to school today.", s2: "Sam has got a headache.", a2: "T",
        e2: "His head hurts.", s3: "His mum says he should watch TV late.", a3: "F",
        e3: "He shouldn't watch TV late.", s4: "Sam feels better this evening.", a4: "T",
        e4: "He feels better this evening.", s5: "", a5: "",
        e5: "" },
      { id: "a2-qr-why-run", title: "Why run?", unit: "Unit 13 · Healthy Bodies",
        text: "Running is one of the most popular ways to keep fit. You don't need a lot of things: you only need good trainers and comfortable clothes. You can run alone or with friends, and you can enter races in many cities. Running is good for your body, and it can make you happy too. But you should have a rest between runs!", s1: "You need a lot of expensive things to run.", a1: "F",
        e1: "You only need good trainers and comfortable clothes.", s2: "You can enter races in many cities.", a2: "T",
        e2: "You can enter races in many cities.", s3: "Running can make you happy.", a3: "T",
        e3: "It can make you happy too.", s4: "You should run every day without a rest.", a4: "F",
        e4: "You should have a rest between runs!", s5: "", a5: "",
        e5: "" }
    ]
  },
  /* ---------- 2. Pre-Intermediate (A2+): Unit 13 Mixed Feelings, Unit 14 On Screen, Unit 15 Digital Life ---------- */
  {
    texts: [
      { id: "a2p-qr-worst-day", title: "The worst day of the week", unit: "Unit 13 · Mixed Feelings",
        text: "Scientists analysed millions of social media posts with the words 'I feel' or 'I'm feeling'. Then they used the results to decide how happy people were on each day. According to the research, Wednesday is the worst day of the week. Most people have already been at school or work for two days, and the weekend is still far away. Sunday is the happiest day.", s1: "The scientists read posts on social media.", a1: "T",
        e1: "Scientists analysed millions of social media posts.", s2: "Monday is the worst day of the week.", a2: "F",
        e2: "Wednesday is the worst day of the week.", s3: "The research took four years.", a3: "NG",
        e3: "The text doesn't say.", s4: "People are happiest on Sunday.", a4: "T",
        e4: "Sunday is the happiest day.", s5: "", a5: "",
        e5: "" },
      { id: "a2p-qr-kates-morning", title: "Kate's busy morning", unit: "Unit 13 · Mixed Feelings",
        text: "It's only eleven o'clock, but Kate has already done a lot. She's already had a shower and washed her hair, and she has just wrapped her friend's birthday present. She hasn't written the birthday card yet, and she hasn't tidied her room yet. She's a bit stressed, because the party starts at two.", s1: "Kate has already washed her hair.", a1: "T",
        e1: "She's already had a shower and washed her hair.", s2: "Kate has written the birthday card.", a2: "F",
        e2: "She hasn't written the birthday card yet.", s3: "The present is a book.", a3: "NG",
        e3: "The text doesn't say.", s4: "Kate feels relaxed.", a4: "F",
        e4: "She's a bit stressed.", s5: "", a5: "",
        e5: "" },
      { id: "a2p-qr-film-extras", title: "Be a film extra!", unit: "Unit 14 · On Screen",
        text: "Extras are people who appear in films but don't have a main part. Some famous actors, like George Clooney, started as extras. If you want to be one, join a casting website or contact your local film board. Some producers also look for students in drama schools. Be ready to wait around for long periods: filming can be slow!", s1: "Extras have the main parts in films.", a1: "F",
        e1: "They don't have a main part.", s2: "George Clooney started as an extra.", a2: "T",
        e2: "Some famous actors, like George Clooney, started as extras.", s3: "Extras are paid a lot of money.", a3: "NG",
        e3: "The text doesn't say.", s4: "Filming can be slow.", a4: "T",
        e4: "Be ready to wait around for long periods.", s5: "", a5: "",
        e5: "" },
      { id: "a2p-qr-language-apps", title: "Three language apps", unit: "Unit 15 · Digital Life",
        text: "Emre wants an app to practise English on the bus. App A has fun games that last a few minutes, but they are quite easy. App B has challenging activities and video stories, but each activity takes thirty minutes. App C has short activities that are surprisingly hard, and stories you can listen to. Emre's bus ride to school is only fifteen minutes, so App C is the best for him.", s1: "Emre wants to practise English on the bus.", a1: "T",
        e1: "Emre wants an app to practise English on the bus.", s2: "The games in App A are very difficult.", a2: "F",
        e2: "They are quite easy.", s3: "App B is free.", a3: "NG",
        e3: "The text doesn't say.", s4: "App C is the best app for Emre.", a4: "T",
        e4: "App C is the best for him.", s5: "", a5: "",
        e5: "" },
      { id: "a2p-qr-instagram", title: "Instagram facts", unit: "Unit 15 · Digital Life",
        text: "Instagram is owned by Meta. It is used by more than a billion people every month, and millions of photos and videos are shared on it every day. Some posts are liked by millions of people. Many products are advertised on Instagram, and some famous users are given money to show them in their posts.", s1: "Instagram is owned by Meta.", a1: "T",
        e1: "Instagram is owned by Meta.", s2: "Only a few photos are shared on Instagram every day.", a2: "F",
        e2: "Millions of photos and videos are shared on it every day.", s3: "Instagram is used more by girls than by boys.", a3: "NG",
        e3: "The text doesn't say.", s4: "Products are advertised on Instagram.", a4: "T",
        e4: "Many products are advertised on Instagram.", s5: "", a5: "",
        e5: "" }
    ]
  },
  /* ---------- 3. Intermediate (B1): Unit 13 #NoFilter, Unit 14 Let's Cook!, Unit 15 City or Country? ---------- */
  {
    texts: [
      { id: "b1-qr-airbrushing", title: "Don't airbrush me!", unit: "Unit 13 · #NoFilter",
        text: "Almost all photos in magazines are airbrushed: the models' skin is made smoother and their bodies are made thinner. Research has shown that these photos can give young people a negative body image. In some countries, airbrushed adverts must be labelled. The Girl Guides have started a programme called 'Free being me', which helps girls accept their bodies the way they are.", s1: "Very few magazine photos are changed.", a1: "F",
        e1: "Almost all photos in magazines are airbrushed.", s2: "Airbrushed photos can make young people feel bad about their bodies.", a2: "T",
        e2: "These photos can give young people a negative body image.", s3: "In every country, airbrushed adverts must be labelled.", a3: "F",
        e3: "In some countries, airbrushed adverts must be labelled.", s4: "The 'Free being me' programme is only for teenagers.", a4: "NG",
        e4: "The text doesn't say.", s5: "", a5: "",
        e5: "" },
      { id: "b1-qr-panono", title: "Review: the Panono camera", unit: "Unit 13 · #NoFilter",
        text: "The Panono is a ball camera with 36 small cameras inside. You throw it in the air and it takes a photo of everything around you. For a start, the photos are amazing. Another advantage is that it is small and easy to use. The only disadvantage is that it's too expensive for most people. Overall, I highly recommend it.", s1: "The Panono has 36 cameras.", a1: "T",
        e1: "a ball camera with 36 small cameras inside", s2: "You have to hold the camera above your head.", a2: "F",
        e2: "You throw it in the air.", s3: "The writer bought it online.", a3: "NG",
        e3: "The text doesn't say.", s4: "The writer thinks the price is a problem.", a4: "T",
        e4: "The only disadvantage is that it's too expensive.", s5: "", a5: "",
        e5: "" },
      { id: "b1-qr-three-chefs", title: "Three chefs", unit: "Unit 14 · Let's Cook!",
        text: "Three chefs talked about their favourite dishes. Adam, who loves spicy food, makes a vegetable dish with Moroccan spices, aubergines and tomatoes, which he serves with rice. Melissa's dish, which is from her grandmother's country, has prawns, cabbage and bananas. Ravi grills chicken with lime juice and spices, and serves it with salad.", s1: "Adam's dish has meat in it.", a1: "F",
        e1: "Adam makes a vegetable dish.", s2: "Melissa's dish has seafood in it.", a2: "T",
        e2: "Melissa's dish has prawns.", s3: "Ravi's chicken is grilled.", a3: "T",
        e3: "Ravi grills chicken with lime juice and spices.", s4: "Melissa's restaurant is in London.", a4: "NG",
        e4: "The text doesn't say.", s5: "", a5: "",
        e5: "" },
      { id: "b1-qr-down-under", title: "Life down under", unit: "Unit 15 · City or Country?",
        text: "Harry lives in Sydney, which is close to the ocean, and he loves it because there's always lots to do. Maddie lives on a cattle station in the outback. The nearest town is hours away, but she loves the open spaces and the wildlife. After school, she goes quad biking or swims in a creek near her house.", s1: "Harry lives near the ocean.", a1: "T",
        e1: "Sydney is close to the ocean.", s2: "Maddie lives in a big city.", a2: "F",
        e2: "Maddie lives on a cattle station in the outback.", s3: "Maddie has a horse.", a3: "NG",
        e3: "The text doesn't say.", s4: "Maddie swims in a creek after school.", a4: "T",
        e4: "She goes quad biking or swims in a creek.", s5: "", a5: "",
        e5: "" },
      { id: "b1-qr-city-or-country", title: "City or country?", unit: "Unit 15 · City or Country?",
        text: "Ana lives in a historic city near the coast. She loves the old buildings and the modern architecture, and everything is close. Tom lives in a big city too. He likes the transport system and his modern flat, although there's quite a lot of pollution. Sara moved to a village in the mountains. She loves the scenery, the open spaces and the seasons, and there's no noise.", s1: "Ana lives far from the coast.", a1: "F",
        e1: "Ana lives in a historic city near the coast.", s2: "Tom likes the transport system in his city.", a2: "T",
        e2: "He likes the transport system.", s3: "Sara misses city life.", a3: "NG",
        e3: "The text doesn't say.", s4: "There is a lot of noise where Sara lives.", a4: "F",
        e4: "There's no noise.", s5: "", a5: "",
        e5: "" }
    ]
  },
  /* ---------- 4-6. IELTS: no groups at these levels yet ---------- */
  { texts: [] },
  { texts: [] },
  { texts: [] }
];
/* Screen text & timing, per level. */
WU.content.quickreadScreen = {
  shared: {
    id: 'quickread-screen',
    tag: 'QUICK READ', unitShow: true,
    read: 'Read it fast! It will vanish.', readSec: 45,
    gone: 'The text is gone! True or false?',
    show: '3, 2, 1... SHOW!',
    tLabel: 'TRUE', tHow: 'thumbs up', fLabel: 'FALSE', fHow: 'thumbs down', nLabel: 'NOT GIVEN', nHow: 'flat hand', ngShow: true,
    proof: 'The text says:',
    done: 'Read it again. Were you right?', ask: '{name}, read it to the class!',
    demo: 'TEACHER DEMO: together!', demoShow: false
  },
  levels: [
    { readSec: 60, ngShow: false, demoShow: true },
    { readSec: 50, ngShow: false, nLabel: "DOESN'T SAY" },
    { readSec: 45 },
    { readSec: 40 },
    { readSec: 35 },
    { readSec: 30 },
    { readSec: 30 }
  ]
};
