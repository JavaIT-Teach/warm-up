/* Warm Up: content for QUICK READ (reading). A short text from the taught units is on the board for a short time
   (time bar), then it vanishes. Statements about it come one by one: 3, 2, 1... SHOW! Thumbs up = TRUE, thumbs down = FALSE,
   flat hand = NOT GIVEN (the text doesn't say; from Pre-Intermediate). Then the answer and the words that prove it.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-05; topped up 2026-12-19).
   texts[level]: { id, title, unit, text, s1 ... s5, a1 ... a5, e1 ... e5 }
     text = the text (3 to 6 sentences). s1 ... s5 = statements (empty = not used; at least 2).
     a1 ... a5 = the answer: 'T' (true), 'F' (false) or 'NG' (not given). e1 ... e5 = the proof from the text (shown with the answer).
     title = shown at the top. unit = the taught unit (tag).
   Texts and statements use only what the groups have been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.quickread = [
  /* ---------- 0. Beginner (A1): no material yet (the newest Beginner group started on Dec 4) ---------- */
  { texts: [] },
  /* ---------- 1. Elementary (A2): Unit 11 Eating Out, Unit 12 The Latest Technology, Unit 13 Healthy Bodies, Unit 15 Mysteries in Nature, Unit 16 Amazing Animals Part 1 (added 2026-12-12); Unit 16 Amazing Animals Part 2, Unit 17 What Are You Watching? (added 2026-12-19) ---------- */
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
        e5: "" },
      { id: "a2-qr-yeti", title: "The Yeti", unit: "Unit 15 · Mysteries in Nature", text: "Some people say the Yeti lives in the Himalayas, the highest mountains in the world. Its other name is the Abominable Snowman. Many years ago, some explorers were walking through deep snow when they saw some very big footprints. Were they the Yeti's footprints? Nobody knows. Recent DNA tests show that the samples came from real animals, like dogs and bears.", s1: "The Himalayas are the highest mountains in the world.", a1: "T", e1: "the Himalayas, the highest mountains in the world", s2: "The explorers were swimming when they saw the footprints.", a2: "F", e2: "They were walking through deep snow.", s3: "The footprints were very small.", a3: "F", e3: "They saw some very big footprints.", s4: "The DNA came from real animals.", a4: "T", e4: "The samples came from real animals, like dogs and bears.", s5: "", a5: "", e5: "" },
      { id: "a2-qr-loch-ness", title: "Loch Ness", unit: "Unit 15 · Mysteries in Nature", text: "Loch Ness is in Scotland. 'Loch' is the Scottish word for 'lake'. Loch Ness is 36 km long, nearly 3 km wide and 230 m deep. People first saw the monster, Nessie, about 1,500 years ago. Some people think they see it when clouds make shadows on the water, or when it's foggy.", s1: "'Loch' is the Scottish word for 'river'.", a1: "F", e1: "'Loch' is the Scottish word for 'lake'.", s2: "Loch Ness is 230 m deep.", a2: "T", e2: "nearly 3 km wide and 230 m deep", s3: "People first saw Nessie 150 years ago.", a3: "F", e3: "about 1,500 years ago", s4: "People sometimes think shadows on the water are the monster.", a4: "T", e4: "when clouds make shadows on the water", s5: "", a5: "", e5: "" },
      { id: "a2-qr-bear-rescue", title: "Bear to the rescue", unit: "Unit 16 · Amazing Animals", text: "In May, Jack was walking in the mountains. He knew the place well. While he was watching three black bears, something hit him: a mountain lion jumped onto his back! While Jack was fighting it, the mother bear ran to him. She pulled the lion off his back, and the lion ran away.", s1: "Jack was walking in a new place.", a1: "F", e1: "He knew the place well.", s2: "Jack was watching three bears.", a2: "T", e2: "While he was watching three black bears...", s3: "A bear jumped onto Jack's back.", a3: "F", e3: "A mountain lion jumped onto his back!", s4: "The lion ran away.", a4: "T", e4: "The lion ran away.", s5: "", a5: "", e5: "" },
      { id: "a2-qr-animals", title: "Wild, farm or pet?", unit: "Unit 16 · Amazing Animals", text: "Some animals live in the wild, like lions, elephants, bears and monkeys. Other animals, like chickens and ducks, live on farms. Rabbits can be wild animals, farm animals or pets. Some people have rats or mice as pets, and some children keep insects! Elephants can help people: they can move heavy things.", s1: "Chickens and ducks live on farms.", a1: "T", e1: "Chickens and ducks live on farms.", s2: "Rabbits are always pets.", a2: "F", e2: "Rabbits can be wild animals, farm animals or pets.", s3: "Nobody has rats as pets.", a3: "F", e3: "Some people have rats or mice as pets.", s4: "Elephants can move heavy things.", a4: "T", e4: "They can move heavy things.", s5: "", a5: "", e5: "" },
      { id: "a2-qr-1219-animal-helpers", title: "Animal helpers", unit: "Unit 16 · Amazing Animals", text: "Some animals help people every day. Guide dogs and guide horses help blind people: they travel with them in taxis, help them cross roads and help them get on and off buses. Some monkeys can pick up the phone and turn the TV on and off. In Italy, dogs work as lifeguards on the beaches. Their training takes three years.", s1: "Guide horses help blind people.", a1: "T", e1: "Guide dogs and guide horses help blind people.", s2: "Guide dogs can't get on buses.", a2: "F", e2: "They help them get on and off buses.", s3: "Some monkeys can turn the TV on.", a3: "T", e3: "Some monkeys can pick up the phone and turn the TV on and off.", s4: "Lifeguard dogs train for one year.", a4: "F", e4: "Their training takes three years.", s5: "", a5: "", e5: "" },
      { id: "a2-qr-1219-the-match", title: "The big match", unit: "Unit 17 · What Are You Watching?", text: "Charlie is a big football fan. On Saturday evening, he's going to watch the match live on TV. He isn't going to watch it on his laptop, because his TV has got a much bigger screen. He's going to invite his friend Ella to his house. Ella hates it when friends text her about a match and she isn't watching it!", s1: "The match is on Saturday morning.", a1: "F", e1: "On Saturday evening", s2: "Charlie is going to watch the match on his laptop.", a2: "F", e2: "He isn't going to watch it on his laptop.", s3: "Charlie's TV has got a big screen.", a3: "T", e3: "His TV has got a much bigger screen.", s4: "Charlie is going to invite Ella.", a4: "T", e4: "He's going to invite his friend Ella to his house.", s5: "", a5: "", e5: "" }
    ]
  },
  /* ---------- 2. Pre-Intermediate (A2+): Unit 13 Mixed Feelings, Unit 14 On Screen, Unit 15 Digital Life, Unit 16 Amazing Science, Unit 17 Talented Part 1 (added 2026-12-12); Unit 17 Talented Part 2, Unit 18 The World of Work (added 2026-12-19) ---------- */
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
        e5: "" },
      { id: "a2p-qr-ig-nobel", title: "The Ig Nobel Prize", unit: "Unit 16 · Amazing Science", text: "The Nobel Prize is given for a great scientific achievement. The Ig Nobel Prize is different: it's for research that makes people smile, and then think. One winner found that if a cow has a name, it gives more milk. Another showed that toast falls buttered side down 80% of the time. And one scientist made a frog float in the air!", s1: "The Ig Nobel Prize is for research that makes people smile.", a1: "T", e1: "it's for research that makes people smile, and then think", s2: "Cows with names give less milk.", a2: "F", e2: "If a cow has a name, it gives more milk.", s3: "Toast falls buttered side down 80% of the time.", a3: "T", e3: "toast falls buttered side down 80% of the time", s4: "The Ig Nobel Prize is given in Stockholm.", a4: "NG", e4: "The text doesn't say.", s5: "", a5: "", e5: "" },
      { id: "a2p-qr-home-experiments", title: "Science at home", unit: "Unit 16 · Amazing Science", text: "Try these simple experiments at home. If you rub a balloon on your hair, it sticks to the wall. If you drop an egg into a glass of water, it goes to the bottom. But if you add a lot of salt to the water and stir it, the egg floats! Unless you're careful, you'll make a mess, so cover the table first.", s1: "A balloon sticks to the wall if you rub it on your hair.", a1: "T", e1: "If you rub a balloon on your hair, it sticks to the wall.", s2: "An egg floats in normal water.", a2: "F", e2: "It goes to the bottom.", s3: "You need to stir the salt into the water.", a3: "T", e3: "add a lot of salt to the water and stir it", s4: "The experiments take an hour.", a4: "NG", e4: "The text doesn't say.", s5: "", a5: "", e5: "" },
      { id: "a2p-qr-real-artists", title: "Who are the real artists?", unit: "Unit 17 · Talented", text: "Some celebrities don't do all their work themselves. Many famous people have ghostwriters, who write books for them. Everyone thinks the celebrity is the author, but the real writer is a secret. In films, actors like Daniel Craig have stunt doubles, who do the dangerous actions for them. Some famous artists even pay other painters to help them in their studios.", s1: "Ghostwriters write books for famous people.", a1: "T", e1: "ghostwriters, who write books for them", s2: "Everyone knows who the real writer is.", a2: "F", e2: "The real writer is a secret.", s3: "Daniel Craig has a stunt double.", a3: "T", e3: "actors like Daniel Craig have stunt doubles", s4: "Stunt doubles are paid more than actors.", a4: "NG", e4: "The text doesn't say.", s5: "", a5: "", e5: "" },
      { id: "a2p-qr-arts-weekend", title: "Mia's arts weekend", unit: "Unit 17 · Talented", text: "Last weekend, Mia visited a gallery in the city centre. She loved the paintings, but the sculptures were her favourite. Then she went to the library and borrowed a biography of a famous poet. On Sunday, her uncle, who is a director, showed her a film set. She met some actors and watched them perform.", s1: "Mia liked the sculptures most.", a1: "T", e1: "The sculptures were her favourite.", s2: "Mia borrowed a novel from the library.", a2: "F", e2: "She borrowed a biography of a famous poet.", s3: "Mia's uncle is an actor.", a3: "F", e3: "her uncle, who is a director", s4: "The film on the set was a comedy.", a4: "NG", e4: "The text doesn't say.", s5: "", a5: "", e5: "" },
      { id: "a2p-qr-1219-taylor-swift", title: "Taylor Swift", unit: "Unit 17 · Talented", text: "Taylor Swift was born in 1989 in the USA. As a child, she lived on her family's Christmas tree farm. At the age of 14, she moved to Nashville with her family, and two years later she made her first album. In 2017, one of her videos had 40 million views in 24 hours. Nowadays, she is also famous for helping others: she paid for an education centre in Nashville.", s1: "Taylor grew up on a farm.", a1: "T", e1: "She lived on her family's Christmas tree farm.", s2: "She made her first album at the age of 14.", a2: "F", e2: "Two years later she made her first album.", s3: "One of her videos had 40 million views in a day.", a3: "T", e3: "One of her videos had 40 million views in 24 hours.", s4: "Taylor's mother was a singer too.", a4: "NG", e4: "The text doesn't say.", s5: "", a5: "", e5: "" },
      { id: "a2p-qr-1219-takeover", title: "Takeover Challenge", unit: "Unit 18 · The World of Work", text: "Every year, around 50,000 young people in England take part in the Takeover Challenge. For one day, they do an adult's job. The young people get experience, and the adults learn from their fresh ideas. Sophie was a head teacher for the day, but she said there were too many long meetings. Simon was a football coach, and training with the professional players was exhausting.", s1: "The Takeover Challenge happens every year.", a1: "T", e1: "Every year, around 50,000 young people take part.", s2: "Only the young people learn something.", a2: "F", e2: "The adults learn from their fresh ideas.", s3: "Simon found the training easy.", a3: "F", e3: "Training with the professional players was exhausting.", s4: "Sophie wants to be a head teacher one day.", a4: "NG", e4: "The text doesn't say.", s5: "", a5: "", e5: "" }
    ]
  },
  /* ---------- 3. Intermediate (B1): Unit 13 #NoFilter, Unit 14 Let's Cook!, Unit 15 City or Country?, Unit 16 Lights, Camera, Action!, Unit 17 Getting the Message Part 1 (added 2026-12-12); Unit 17 Getting the Message Part 2, Unit 18 We Love Celebs! (added 2026-12-19) ---------- */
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
        e5: "" },
      { id: "b1-qr-evan", title: "A teenage filmmaker", unit: "Unit 16 · Lights, Camera, Action!", text: "Evan is a 16-year-old from the USA. He has always enjoyed making films: when he was little, he filmed his toy cars with his dad's video camera. Later, he took the lead role in a film called Round of your Life, and he loved being on the other end of the camera. He has taken acting classes and film classes, and he is one of the youngest directors of a feature film.", s1: "Evan first made films with his own camera.", a1: "F", e1: "he filmed his toy cars with his dad's video camera", s2: "Evan enjoyed acting in Round of your Life.", a2: "T", e2: "he loved being on the other end of the camera", s3: "Evan has never taken acting classes.", a3: "F", e3: "He has taken acting classes and film classes.", s4: "Evan's first film won a prize.", a4: "NG", e4: "The text doesn't say.", s5: "", a5: "", e5: "" },
      { id: "b1-qr-director-visit", title: "What the director said", unit: "Unit 16 · Lights, Camera, Action!", text: "Yesterday a famous director visited our school. She explained that she had started making films when she was twelve. She told us that her first film had been an animated film about her cat. She said she was recording the soundtrack for her new musical, and that it would come out next year. At the end, she suggested that we start making short films on our phones.", s1: "The director started making films when she was twelve.", a1: "T", e1: "she had started making films when she was twelve", s2: "Her first film was about her dog.", a2: "F", e2: "an animated film about her cat", s3: "Her new musical will come out next year.", a3: "T", e3: "it would come out next year", s4: "She has made ten films.", a4: "NG", e4: "The text doesn't say.", s5: "", a5: "", e5: "" },
      { id: "b1-qr-bottle", title: "Message in a bottle", unit: "Unit 17 · Getting the Message", text: "People have sent messages in bottles for a very long time. Some are never found, but others travel thousands of kilometres. One of the oldest genuine messages was written in 1906. The man who found it decided not to open the bottle, perhaps because he was worried about damaging the message.", s1: "Every message in a bottle is found.", a1: "F", e1: "Some are never found.", s2: "One genuine message was written in 1906.", a2: "T", e2: "One of the oldest genuine messages was written in 1906.", s3: "The finder opened the bottle immediately.", a3: "F", e3: "He decided not to open the bottle.", s4: "The message was written by a sailor.", a4: "NG", e4: "The text doesn't say.", s5: "", a5: "", e5: "" },
      { id: "b1-qr-keep-in-touch", title: "How Lily keeps in touch", unit: "Unit 17 · Getting the Message", text: "Lily keeps in touch with her friends in lots of ways. She chats with them online every evening and often comments on their posts, but she rarely tweets. When something is important, she prefers to talk face to face or give them a call. Last week she promised to send her grandmother a text every day, and so far she has kept her promise.", s1: "Lily chats with her friends online every evening.", a1: "T", e1: "She chats with them online every evening.", s2: "Lily tweets a lot.", a2: "F", e2: "She rarely tweets.", s3: "For important things, Lily prefers to send a text.", a3: "F", e3: "She prefers to talk face to face or give them a call.", s4: "Lily's grandmother lives in another city.", a4: "NG", e4: "The text doesn't say.", s5: "", a5: "", e5: "" },
      { id: "b1-qr-1219-the-survey", title: "The survey", unit: "Unit 17 · Getting the Message", text: "Last week, a researcher stopped me outside school. She asked me if I often wrote emails, and I told her that I hardly ever did. Then she wanted to know how many hours I spent online every day. I said it was about three hours, mostly for homework research and chatting on WhatsApp. Finally, she asked whether I had ever lost my phone. I'm fairly careful, so I said I hadn't.", s1: "The writer often writes emails.", a1: "F", e1: "I told her that I hardly ever did.", s2: "The writer spends about three hours online a day.", a2: "T", e2: "I said it was about three hours.", s3: "The writer has lost a phone before.", a3: "F", e3: "I said I hadn't.", s4: "The researcher worked for a phone company.", a4: "NG", e4: "The text doesn't say.", s5: "", a5: "", e5: "" },
      { id: "b1-qr-1219-caring-celebs", title: "Caring celebs", unit: "Unit 18 · We Love Celebs!", text: "Not all celebrities are rude to their fans. One famous singer noticed a shy fan in a café and spent two hours having lunch with her. A footballer dedicated a goal to a sick boy and then paid for his treatment. Another star gives charity concerts for people who are unwell. According to the article, fans should also show respect and give celebrities space, because they need a private life too.", s1: "The singer ignored the shy fan.", a1: "F", e1: "She spent two hours having lunch with her.", s2: "The footballer paid for a sick boy's treatment.", a2: "T", e2: "He paid for his treatment.", s3: "Fans should follow celebrities everywhere.", a3: "F", e3: "Fans should show respect and give celebrities space.", s4: "The shy fan was a teenager.", a4: "NG", e4: "The text doesn't say.", s5: "", a5: "", e5: "" }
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
