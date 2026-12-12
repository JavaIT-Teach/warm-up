/* Warm Up: content for STORY SHUFFLE (reading). A short text from the taught units is cut into lines and shuffled
   (A, B, C...). Pairs read the lines and write the right order (for example C A D B E); then the lines move into place
   one by one and a picked student answers a question about the text.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-11-21; topped up 2026-12-12).
   texts[level]: { id, title, unit, l1 ... l6, q, a }
     l1 ... l6 = the lines in the RIGHT order (3 to 6 lines; empty = not used). The game shuffles them.
     title = shown at the top (the class may read it). unit = the taught unit (tag).
     q = a question about the text after the order is checked (empty = none). a = its answer (teacher screen only).
   Every line needs a clue to its place (a question and its answer, First / After that / Finally, he / she / it...).
   id is PERMANENT: teacher edits (Edit mode) point at it. Never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.shuffle = [
  /* ---------- 0. Beginner (A1): Unit 0 In the Classroom, Unit 1 All About Me, Unit 2 My Family, Unit 4 My Things p.28-29 (added 2026-12-12); Unit 9 Feeling Good, Unit 10 Things We Do, Unit 11 My Digital Life (Part 1) ---------- */
  {
    texts: [
      { id: "a1-sh-u0-new-student", title: "A new student", unit: "Unit 0 · In the Classroom",
        l1: "Hello! What's your name?", l2: "Hi! My name's Paolo.", l3: "How do you spell it?", l4: "P-A-O-L-O.", l5: "How old are you, Paolo?", l6: "I'm twelve.",
        q: "How old is Paolo?", a: "He's twelve." },
      { id: "a1-sh-u0-what-colour", title: "What colour is it?", unit: "Unit 0 · In the Classroom",
        l1: "Look! This is my pencil case.", l2: "What colour is it?", l3: "It's red.", l4: "And what colour are these pens?", l5: "They're blue.", l6: "",
        q: "What colour is the pencil case?", a: "It's red." },
      { id: "a1-sh-u1-see-you-later", title: "See you later!", unit: "Unit 1 · All About Me",
        l1: "Hi, I'm Clara.", l2: "Hi, Clara. My name's Nick. And this is Maya.", l3: "Hello, Maya. Where are you from?", l4: "I'm from Spain. I'm Spanish.", l5: "OK. See you later!", l6: "Yes. See you Monday. Goodbye!",
        q: "Where is Maya from?", a: "She's from Spain." },
      { id: "a1-sh-u1-my-friend", title: "My friend", unit: "Unit 1 · All About Me",
        l1: "Hi! My name's Lyra and I'm fifteen.", l2: "I'm from Russia. I'm Russian.", l3: "This is my friend. Her name is Elif.", l4: "She isn't Russian. She's from Turkey.", l5: "We're friends and we're in the same class!", l6: "",
        q: "Where is Elif from?", a: "She's from Turkey." },
      { id: "a1-sh-u2-our-family", title: "Our family", unit: "Unit 2 · My Family",
        l1: "Hi! I'm Sara and this is my husband, Tom.", l2: "We're from Manchester, in England.", l3: "Our children are Anna and Ben.", l4: "Anna is eleven. Her brother, Ben, is one.", l5: "Ben is the baby of the family!", l6: "",
        q: "How old is Ben?", a: "He's one." },
      { id: "a1-sh-u2-are-you-sad", title: "Are you sad?", unit: "Unit 2 · My Family",
        l1: "Are you OK, Bella? Are you sad?", l2: "No, I'm not. I'm hungry!", l3: "Is your sister hungry too?", l4: "No, she isn't. She's tired.", l5: "OK. An apple for you, Bella!", l6: "",
        q: "Is Bella sad?", a: "No, she isn't. She's hungry." },
      { id: "a1-sh-u4-my-bag", title: "In my bag", unit: "Unit 4 · My Things",
        l1: "Look at my bag!", l2: "I've got a wallet and my keys.", l3: "I've got a banana and a water bottle too.", l4: "But I haven't got my phone!", l5: "Oh no! Where is it?", l6: "",
        q: "Has she got her phone?", a: "No, she hasn't." },
      { id: "a1-sh-u4-janas-coat", title: "Jana's things", unit: "Unit 4 · My Things",
        l1: "Has Jana got her coat?", l2: "Yes, she's got her coat. It's black.", l3: "Has she got her gloves?", l4: "No, she hasn't got her gloves.", l5: "Her hands are cold!", l6: "",
        q: "What colour is Jana's coat?", a: "It's black." },
      { id: 'a1-sh-mum-calls', title: 'Mum calls Tomás', unit: 'Unit 10 · Things We Do',
        l1: 'Hi, Tomás! Where are you?', l2: "Hi, Mum! I'm in my bedroom.", l3: 'Are you doing your homework?', l4: "No, I'm not. I'm tidying my room.", l5: 'Great! Thank you, Tomás!', l6: '',
        q: 'What is Tomás doing?', a: "He's tidying his room." },
      { id: 'a1-sh-dear-doctor', title: 'Dear Dr Smart', unit: 'Unit 9 · Feeling Good',
        l1: "Dear Dr Smart, I'm Tom and I'm 16.", l2: 'I like relaxing at home and watching TV.', l3: "I don't like sport. Is it good for me?", l4: "Dear Tom, it isn't good for you.", l5: "Do sport with your friends. You'll feel better!", l6: '',
        q: 'What does Tom like doing?', a: 'He likes relaxing at home and watching TV.' },
      { id: 'a1-sh-my-saturday', title: 'My Saturday', unit: 'Unit 11 · My Digital Life',
        l1: 'On Saturday, I always get up at nine o\'clock.', l2: 'Then I have breakfast with my family.', l3: 'After breakfast, I often play football with my friends.', l4: 'In the evening, I sometimes go to the cinema.', l5: 'I never go to bed early on Saturday!', l6: '',
        q: 'What does he often do after breakfast?', a: 'He often plays football with his friends.' },
      { id: 'a1-sh-jose-on-tv', title: 'José is on TV!', unit: 'Unit 11 · My Digital Life',
        l1: 'Look! José is on TV!', l2: 'Really? What is he doing?', l3: "He's talking to a woman about his band.", l4: 'His band is famous now. They have a lot of fans.', l5: 'Wow! I always listen to their songs.', l6: '',
        q: 'Who is José talking to?', a: "He's talking to a woman." },
      { id: 'a1-sh-who-helps', title: 'Who helps at home?', unit: 'Unit 10 · Things We Do',
        l1: 'Mum is at the front door with the shopping.', l2: 'Is Jason helping? Yes, he is.', l3: "He's in the kitchen. He's cooking dinner.", l4: 'Is Esther helping? No, she isn\'t.', l5: "She isn't at home. She's walking the dog!", l6: '',
        q: 'What is Jason doing?', a: "He's cooking dinner." }
    ]
  },
  /* ---------- 1. Elementary (A2): Unit 8 Favourite Places to Unit 16 Amazing Animals Part 1 (11, 12, 13 added 2026-12-05; 15, 16 added 2026-12-12) ---------- */
  {
    texts: [
      { id: "a2-sh-u15-yeti", title: "Footprints in the snow", unit: "Unit 15 · Mysteries in Nature",
        l1: "In 1951, two explorers were climbing in the Himalayas.", l2: "They were walking through deep snow.", l3: "Suddenly, they saw some very big footprints.", l4: "They took a photo of one of the footprints.", l5: "Was it the Yeti? Nobody knows!", l6: "",
        q: "What were the explorers doing when they saw the footprints?", a: "They were walking through deep snow." },
      { id: "a2-sh-u15-loch-ness", title: "Peter and the monster", unit: "Unit 15 · Mysteries in Nature",
        l1: "Last summer, Peter and his friend Sam were camping near Loch Ness.", l2: "On Wednesday, they sat and watched the loch all day.", l3: "Suddenly, Peter saw something in the water near the trees.", l4: "He shouted, 'It's Nessie!' But it was foggy, so he couldn't see well.", l5: "He was waiting for Sam to give him the camera.", l6: "In the end, it was only a duck!",
        q: "What was the weather like?", a: "It was foggy." },
      { id: "a2-sh-u15-strange-animal", title: "A strange animal", unit: "Unit 15 · Mysteries in Nature",
        l1: "I saw a strange animal last weekend!", l2: "Really? Where were you?", l3: "I was walking in the mountains with my brother.", l4: "It was very big and white, and it was standing in the snow.", l5: "You're joking! Was it the Yeti?", l6: "I don't know. It ran away!",
        q: "Where was he walking?", a: "In the mountains, with his brother." },
      { id: "a2-sh-u16-bear-rescue", title: "Bear to the rescue", unit: "Unit 16 · Amazing Animals",
        l1: "In May, Jack was walking in the mountains, in a place he knew well.", l2: "While he was watching some black bears, something hit him.", l3: "A mountain lion jumped onto his back!", l4: "While he was fighting it, the mother bear ran to them.", l5: "She pulled the lion off Jack's back.", l6: "The lion ran away, and Jack was safe.",
        q: "Who helped Jack?", a: "The mother bear." },
      { id: "a2-sh-u16-noise-night", title: "A noise in the night", unit: "Unit 16 · Amazing Animals",
        l1: "Last night, I was sleeping when I heard a strange noise.", l2: "I got up and looked out of the window.", l3: "While I was looking, I saw a small animal in the garden.", l4: "It was eating my mum's flowers!", l5: "It wasn't a rat. It was only a rabbit.", l6: "",
        q: "What was the animal doing?", a: "It was eating the flowers." },
      { id: "a2-sh-u16-farm-pets", title: "Pets and farm animals", unit: "Unit 16 · Amazing Animals",
        l1: "Have you got a pet?", l2: "Yes, I've got a rabbit. What about you?", l3: "I haven't got a pet, but my grandparents have got a farm.", l4: "Really? What animals have they got?", l5: "They've got chickens and ducks. The chickens give us eggs!", l6: "",
        q: "What animals have the grandparents got?", a: "Chickens and ducks." },
      { id: "a2-sh-street-food-festival", title: "The street food festival", unit: "Unit 11 · Eating Out", l1: "Last Saturday, I went to a street food festival with my friends.", l2: "There were more than fifty food stalls!", l3: "First, we had noodles from Thailand.", l4: "After that, my friend tried a curry, but it was too hot for her.", l5: "Then we had pancakes with strawberries for dessert.", l6: "The food was cheaper than in a restaurant, and it was fun!", q: "What did they have for dessert?", a: "Pancakes with strawberries." },
      { id: "a2-sh-paella-stall", title: "At the food stall", unit: "Unit 11 · Eating Out", l1: "Hi! Can I have a small plate of paella, please?", l2: "Sure. Chicken or seafood?", l3: "Chicken, please. How much is it?", l4: "It's six pounds.", l5: "Here you are. Thank you!", l6: "Enjoy your meal!", q: "What does the customer order?", a: "A small plate of chicken paella." },
      { id: "a2-sh-new-computer", title: "My new computer", unit: "Unit 12 · The Latest Technology", l1: "Hi Morgan,", l2: "Thanks for your email. I got my new computer last weekend.", l3: "It was only £200, so it was cheaper than my old one!", l4: "The best thing is the screen. It's the biggest screen in our house.", l5: "I download games and watch videos on it every evening.", l6: "See you soon, Tomas", q: "When did Tomas get his new computer?", a: "Last weekend." },
      { id: "a2-sh-first-computers", title: "The first computers", unit: "Unit 12 · The Latest Technology", l1: "The first computers were very different from computers today.", l2: "In the 1940s, Alan Turing worked on a computer called Colossus.", l3: "It weighed 30 tonnes and it was the size of a large living room!", l4: "Later, computers got smaller and faster.", l5: "Today, the smallest computers are in our mobile phones.", l6: "", q: "How big was Colossus?", a: "It was the size of a large living room (30 tonnes)." },
      { id: "a2-sh-whats-the-matter", title: "What's the matter?", unit: "Unit 13 · Healthy Bodies", l1: "Hello, Sam. What's the matter?", l2: "I've got a headache and a temperature.", l3: "When did it start?", l4: "Yesterday evening. I feel terrible.", l5: "You should go to bed and drink a lot of water.", l6: "And you shouldn't go to school tomorrow.", q: "What should Sam do?", a: "Go to bed and drink a lot of water." },
      { id: "a2-sh-jeds-race", title: "Jed's first race", unit: "Unit 13 · Healthy Bodies", l1: "Jed wants to enter a race next month.", l2: "But he isn't fit, so he asked Holly for advice.", l3: "First, Holly said he should get good trainers.", l4: "Then she said he should go running every day.", l5: "She also said he shouldn't eat chocolate or cake.", l6: "Now Jed goes running every morning. He feels great!", q: "What did Holly say about chocolate?", a: "He shouldn't eat chocolate or cake." },
      { id: 'a2-sh-new-jacket', title: 'My new jacket', unit: 'Unit 10 · Buying Things',
        l1: 'Last month, I wanted a new jacket for the winter.', l2: 'First, I looked at a lot of jackets online.', l3: 'After that, I went to the shopping centre with my friend.', l4: 'There was a sale, so I got a big discount.', l5: 'Two days later, I lost the receipt!', l6: 'Finally, I found it in my wallet.',
        q: 'Why did she get a discount?', a: 'Because there was a sale.' },
      { id: 'a2-sh-cory-cookies', title: "Mr Cory's Cookies", unit: 'Unit 10 · Buying Things',
        l1: 'Cory was tired of getting the bus to school.', l2: 'He wanted to make some money, so he started a business.', l3: 'First, he sold hot chocolate and lemonade.', l4: 'After that, he and his mum made chocolate chip cookies.', l5: 'Now he sells his cookies for just over a dollar each.', l6: 'Cory is a young entrepreneur!',
        q: 'What did Cory sell first?', a: 'Hot chocolate and lemonade.' },
      { id: 'a2-sh-whose-boots', title: 'Whose boots?', unit: 'Unit 9 · Clothes and Fashion',
        l1: 'Whose boots are these? Are they yours?', l2: "No, they aren't mine. Mine are black.", l3: "Are they Megan's?", l4: "Yes, I think they're hers. She wore them yesterday.", l5: "OK. Let's give them to her.", l6: '',
        q: 'What colour are his boots?', a: 'They are black.' },
      { id: 'a2-sh-beach', title: 'My favourite place', unit: 'Unit 8 · Favourite Places',
        l1: "My favourite place is the beach near my grandparents' house.", l2: 'I go there every summer with my family.', l3: 'When we arrive, I take off my shoes.', l4: 'After that, I walk along the beach and listen to the sea.', l5: "It's always quiet there, so I can think.", l6: "That's why it's my favourite place!",
        q: 'What does he do when he arrives?', a: 'He takes off his shoes.' },
      { id: 'a2-sh-best-buy', title: 'Best buy?', unit: 'Unit 9 · Clothes and Fashion',
        l1: 'Last year, I bought a pale blue jumper.', l2: 'It was made of wool and it was really cheap.', l3: 'I washed it in the washing machine.', l4: 'After that, it was very small!', l5: 'Now my little sister wears it. It was not my best buy!', l6: '',
        q: 'What was the jumper made of?', a: 'It was made of wool.' }
    ]
  },
  /* ---------- 2. Pre-Intermediate (A2+): Unit 10 Taste This! to Unit 17 Talented Part 1 (13, 14, 15 added 2026-12-05; 16, 17 added 2026-12-12) ---------- */
  {
    texts: [
      { id: "a2p-sh-u16-ig-nobel", title: "The Ig Nobel Prize", unit: "Unit 16 · Amazing Science",
        l1: "Everyone knows the Nobel Prize, an award for a great scientific achievement.", l2: "But there is another prize: the Ig Nobel Prize.", l3: "It is for research that makes people smile, and then think.", l4: "For example, one winner showed that cows produce more milk if they have a name.", l5: "Another scientist made a frog float in the air!", l6: "",
        q: "What is the Ig Nobel Prize for?", a: "Research that makes people smile, and then think." },
      { id: "a2p-sh-u16-floating-egg", title: "The floating egg", unit: "Unit 16 · Amazing Science",
        l1: "Here's a simple experiment you can carry out at home.", l2: "First, fill a glass with water.", l3: "Then add a lot of salt and stir it well.", l4: "Now drop an egg into the glass.", l5: "If there is enough salt in the water, the egg floats!", l6: "",
        q: "What happens if there is enough salt in the water?", a: "The egg floats." },
      { id: "a2p-sh-u16-young-inventor", title: "A young inventor", unit: "Unit 16 · Amazing Science",
        l1: "Taylor Wilson is a young American inventor.", l2: "As a boy, he loved science and carried out experiments at home.", l3: "At just 14, he built a nuclear fusion reactor.", l4: "That made him the youngest person in the world to do it.", l5: "If he keeps working like this, he will invent many more things!", l6: "",
        q: "How old was Taylor when he built the reactor?", a: "14." },
      { id: "a2p-sh-u17-real-artists", title: "Who are the real artists?", unit: "Unit 17 · Talented",
        l1: "Many famous people don't do all their own work.", l2: "For example, some celebrities have a ghostwriter.", l3: "A ghostwriter writes the book, but the celebrity's name goes on the cover.", l4: "In films, a stunt double often does the dangerous actions.", l5: "That way, the actor stays safe!", l6: "",
        q: "What does a stunt double do?", a: "The dangerous actions in a film." },
      { id: "a2p-sh-u17-day-out", title: "A day out", unit: "Unit 17 · Talented",
        l1: "What shall we do on Saturday?", l2: "Let's go to the new gallery. It's full of paintings and sculptures.", l3: "Hmm, I'm not really into art. What about the library?", l4: "The library? OK! The author of my favourite novel is giving a talk there.", l5: "Great! Let's go to the library, then.", l6: "",
        q: "What can you see at the gallery?", a: "Paintings and sculptures." },
      { id: "a2p-sh-worst-day", title: "The worst day of the week", unit: "Unit 13 · Mixed Feelings", l1: "According to some research, Wednesday is the worst day of the week.", l2: "On Wednesday, most people have already been at school or work for two days.", l3: "And the next weekend is still three days away!", l4: "Sunday, however, is the happiest day.", l5: "People feel relaxed because they haven't gone back to work yet.", l6: "", q: "Why do people feel relaxed on Sunday?", a: "Because they haven't gone back to work yet." },
      { id: "a2p-sh-ready-for-party", title: "Ready for the party?", unit: "Unit 13 · Mixed Feelings", l1: "Kate is going to a birthday party in an hour.", l2: "She's already had a shower and washed her hair.", l3: "She has just wrapped the present.", l4: "But she hasn't ironed her clothes yet!", l5: "And she hasn't tidied her room yet, either.", l6: "She's feeling a bit stressed!", q: "What hasn't Kate done yet?", a: "She hasn't ironed her clothes or tidied her room." },
      { id: "a2p-sh-which-film", title: "Which film?", unit: "Unit 14 · On Screen", l1: "Let's watch a film tonight. How about Planet Alpha?", l2: "Hmm, it looks good, but I'm not into science fiction.", l3: "OK. What about Watching You? It's a horror film.", l4: "No way! Horror films are too scary for me.", l5: "Then let's watch Jerry's Vacation. It sounds really funny.", l6: "Yes, that's a good choice. I think we're both happy with that!", q: "Which film do they choose?", a: "Jerry's Vacation (a comedy)." },
      { id: "a2p-sh-film-extra", title: "How to become a film extra", unit: "Unit 14 · On Screen", l1: "Would you like to appear in a film?", l2: "You can become an extra. Extras are people who act in films but don't have a main part.", l3: "First, join a casting website and write a good profile.", l4: "Then contact your local film board. They know which directors need extras.", l5: "But be careful: extras often have to wait around for hours!", l6: "", q: "What do extras often have to do?", a: "Wait around for hours." },
      { id: "a2p-sh-instagram", title: "Facts about Instagram", unit: "Unit 15 · Digital Life", l1: "Instagram is a very popular social media app.", l2: "The app is owned by Meta, a big American company.", l3: "Today it is also used by more than a billion people around the world.", l4: "Every day, millions of photos are shared on it.", l5: "Some of these photos are liked by thousands of people!", l6: "", q: "How many people use Instagram?", a: "More than a billion." },
      { id: "a2p-sh-apps-for-car", title: "Apps for the car", unit: "Unit 15 · Digital Life", l1: "Hey Abbie,", l2: "Lucky you, going to Scotland next week!", l3: "You asked about apps for the long journey. You should try Road Trip Travel Games.", l4: "I'd also recommend a podcast called Reply All. It's really funny.", l5: "Download them before you go, because there isn't always internet in the car.", l6: "Have a great time! Paul", q: "Why should Abbie download them before she goes?", a: "Because there isn't always internet in the car." },
      { id: 'a2p-sh-stick-insect', title: 'What is it?', unit: 'Unit 12 · Incredible Wildlife',
        l1: 'Look at this photo. What do you think it is?', l2: "It might be a stick. It's long and brown.", l3: "But it's got legs! It can't be a stick.", l4: "You're right. It must be an insect.", l5: "Yes, it's a stick insect. It looks just like a stick!", l6: '',
        q: 'Why can\'t it be a stick?', a: "Because it's got legs." },
      { id: 'a2p-sh-flu', title: 'Feeling ill', unit: 'Unit 11 · A Healthy Future',
        l1: 'I feel terrible today. I think I\'ve got flu.', l2: 'Oh no! Have you got a fever?', l3: 'Yes, I have, and my throat is really sore.', l4: "Go home and rest. I'll make you some tea.", l5: "Thanks. I'm going to stay in bed all day.", l6: '',
        q: 'What is wrong with her throat?', a: "It's sore." },
      { id: 'a2p-sh-order', title: 'At the café', unit: 'Unit 10 · Taste This!',
        l1: 'Hi! What can I get you?', l2: 'Could I have a veggie pizza, please?', l3: 'Sure. And to drink?', l4: "I'll have a small cola, please.", l5: 'Eat in or take out?', l6: 'Take out, please. Here you are.',
        q: 'What does the customer order to drink?', a: 'A small cola.' },
      { id: 'a2p-sh-keep-fit', title: "Lily's plan", unit: 'Unit 11 · A Healthy Future',
        l1: 'Last year, Lily was often tired and ill.', l2: 'So she decided to keep fit.', l3: 'First, she started swimming twice a week.', l4: 'After a few months, she started cycling and running too.', l5: "Next summer, she's going to do her first triathlon!", l6: '',
        q: 'What is Lily going to do next summer?', a: "She's going to do her first triathlon." },
      { id: 'a2p-sh-sound', title: 'What can you hear?', unit: 'Unit 12 · Incredible Wildlife',
        l1: 'Listen! What\'s that sound?', l2: "It might be a dog. It's quite loud.", l3: "No, it can't be a dog. It sounds like a big cat.", l4: 'Then it must be a tiger!', l5: "You're probably right. We're at the zoo!", l6: '',
        q: 'Why can\'t it be a dog?', a: 'Because it sounds like a big cat.' }
    ]
  },
  /* ---------- 3. Intermediate (B1): Unit 10 Animals in Danger to Unit 17 Getting the Message Part 1 (13, 14, 15 added 2026-12-05; 16, 17 added 2026-12-12) ---------- */
  {
    texts: [
      { id: "b1-sh-u16-young-director", title: "A young director", unit: "Unit 16 · Lights, Camera, Action!",
        l1: "Evan is 16, and he's from the USA.", l2: "He has always enjoyed making films.", l3: "When he was a child, he filmed his toy cars with his dad's video camera.", l4: "Later, he took the lead role in a film called Round of Your Life.", l5: "He loved being on the other end of the camera, too.", l6: "Now he's one of the youngest directors of a feature film.",
        q: "What did Evan film when he was a child?", a: "His toy cars." },
      { id: "b1-sh-u16-what-they-said", title: "What did they say?", unit: "Unit 16 · Lights, Camera, Action!",
        l1: "Yesterday, I asked my friends about the new musical.", l2: "Anna said she had really enjoyed the performance.", l3: "However, Tom told me the soundtrack was boring.", l4: "Then Maria said she would see it again next week.", l5: "In the end, I decided I would go and see it myself!", l6: "",
        q: "What did Tom say about the soundtrack?", a: "He said it was boring." },
      { id: "b1-sh-u16-describe-picture", title: "Describing a picture", unit: "Unit 16 · Lights, Camera, Action!",
        l1: "In this picture, I can see a lot of people on a red carpet.", l2: "In the foreground, there are two actors in beautiful clothes.", l3: "Behind them, it looks like there are some paparazzi with cameras.", l4: "I don't know what the film is called.", l5: "It might be a feature film that comes out this week.", l6: "",
        q: "Who is in the foreground?", a: "Two actors in beautiful clothes." },
      { id: "b1-sh-u17-bottle", title: "A message in a bottle", unit: "Unit 17 · Getting the Message",
        l1: "Last summer, a man was walking along the beach when he found an old bottle.", l2: "Inside the bottle, there was a message.", l3: "He wondered if it was genuine, so he asked an expert.", l4: "The expert explained that the message was from 1906!", l5: "The man decided not to open the bottle, because he didn't want to damage the message.", l6: "",
        q: "How old was the message?", a: "It was from 1906." },
      { id: "b1-sh-u17-sorry-ben", title: "Sorry, Ben!", unit: "Unit 17 · Getting the Message",
        l1: "Hi Ben, I'm writing to apologise for missing your party.", l2: "I promised I would come, but my train was cancelled.", l3: "I tried to send you a message, but I had no signal.", l4: "Can we meet face to face this weekend?", l5: "Let's keep in touch! Sam", l6: "",
        q: "Why did Sam write to Ben?", a: "To apologise for missing his party." },
      { id: "b1-sh-red-carpet", title: "On the red carpet", unit: "Unit 13 · #NoFilter", l1: "So here I am on the red carpet with the actress Pippa Cox!", l2: "Straight away, I posted the photo on social media and tagged Pippa.", l3: "Loads of my friends liked it, and then they started to follow her.", l4: "Then some people commented on it and asked me to take it down, because it wasn't real.", l5: "Well, of course it wasn't real! I blocked people like that.", l6: "It was just a bit of fun!", q: "Why did people ask her to take the photo down?", a: "Because it wasn't real (the photo was edited)." },
      { id: "b1-sh-camera-review", title: "Review: the Panono ball camera", unit: "Unit 13 · #NoFilter", l1: "I bought the Panono ball camera last month, and it's awesome.", l2: "For a start, it has 36 cameras, so you can take amazing photos.", l3: "You just throw it in the air and it takes a photo of everything around you.", l4: "Another advantage is that it's small and really easy to use.", l5: "The only disadvantage is that it's too expensive for most people.", l6: "Overall, I highly recommend it.", q: "What is the only disadvantage?", a: "It's too expensive for most people." },
      { id: "b1-sh-plov", title: "How to make plov", unit: "Unit 14 · Let's Cook!", l1: "Plov, which is the national dish of Uzbekistan, is easy to make if you follow these steps.", l2: "First, fry the meat in hot oil until it is brown.", l3: "Then add the onions and carrots, and fry them for ten minutes.", l4: "After that, add the rice and enough water to cover it.", l5: "Finally, cook it slowly until all the water has gone.", l6: "Plov is usually eaten with a fresh salad.", q: "What do you add after the onions and carrots?", a: "The rice and enough water to cover it." },
      { id: "b1-sh-what-to-cook", title: "What shall we cook?", unit: "Unit 14 · Let's Cook!", l1: "We're cooking for eight friends on Saturday. How about burgers?", l2: "What if some of them are vegetarians? Pizza might be a better choice.", l3: "Good point. But pizza is hard to eat outside.", l4: "So why not sushi then? Everyone can eat it, and it's easy to carry.", l5: "That sounds good to me. Are you OK with that?", l6: "Yes! It's time to decide: sushi it is!", q: "Why do they choose sushi?", a: "Everyone can eat it and it's easy to carry." },
      { id: "b1-sh-down-under", title: "Life down under", unit: "Unit 15 · City or Country?", l1: "Maddie lives on a cattle station in the outback, far from any city.", l2: "She loves the open spaces and the wildlife around her home.", l3: "After school, she often goes quad biking or swims in the creek.", l4: "Her friend Harry, however, lives in Sydney, and he loves city life.", l5: "He thinks the city is exciting because it's close to the ocean and there's lots to do.", l6: "", q: "What does Maddie do after school?", a: "She goes quad biking or swims in the creek." },
      { id: "b1-sh-visit-my-town", title: "Come and visit!", unit: "Unit 15 · City or Country?", l1: "Hi Jon, thanks for your email!", l2: "Actually, I live in a quiet little town near the sea.", l3: "However, there's a lively market in the centre, which is great for teenagers.", l4: "I'd also suggest the old castle. It's famous despite being quite small.", l5: "Finally, you asked when you can come. Any time in April is good for me.", l6: "Let me know! Inês", q: "Where does Inês live?", a: "In a quiet little town near the sea." },
      { id: 'b1-sh-held-up', title: 'A long first day', unit: 'Unit 12 · Getting Around',
        l1: 'We set off for the airport at six in the morning.', l2: 'When we arrived, we checked in and waited for our flight.', l3: 'Unfortunately, our flight was held up for three hours.', l4: 'By the time we landed, the youth hostel had closed.', l5: 'In the end, we spent our first night abroad at the airport!', l6: '',
        q: 'Why couldn\'t they stay at the youth hostel?', a: 'Because it had closed by the time they landed.' },
      { id: 'b1-sh-homework', title: 'The forgotten homework', unit: 'Unit 11 · Off to School',
        l1: 'It was Monday morning and I was sitting on the school bus.', l2: 'Suddenly, I realised I had left my homework at home.', l3: 'I had worked on it all weekend, so I felt terrible.', l4: 'When I got to school, I told my teacher what had happened.', l5: 'Luckily, she let me hand it in the next day.', l6: '',
        q: 'What had the writer left at home?', a: 'His / her homework.' },
      { id: 'b1-sh-orangutans', title: 'Orangutans in danger', unit: 'Unit 10 · Animals in Danger',
        l1: 'Orangutans live high in the trees of the rainforest in Sumatra.', l2: 'However, their habitat is decreasing every year.', l3: 'When the forest is damaged, they have nowhere to live.', l4: 'That is why experts take them to a rescue centre.', l5: "If we don't protect the rainforest, they won't survive in the wild.", l6: '',
        q: 'Where do orangutans live?', a: 'High in the trees of the rainforest in Sumatra.' },
      { id: 'b1-sh-trip-advice', title: 'Travelling with your besties', unit: 'Unit 12 · Getting Around',
        l1: "Planning a trip abroad with your besties? Here's my advice.", l2: 'First, you need to check which documents to take.', l3: "If you're under 18, you have to take a letter from your parents.", l4: 'When you fly, you should get to the airport two hours early.', l5: "Finally, don't pack too much stuff: you'll have to carry it!", l6: '',
        q: 'What do you have to take if you are under 18?', a: 'A letter from your parents.' },
      { id: 'b1-sh-boarding', title: 'My first term', unit: 'Unit 11 · Off to School',
        l1: 'Last September, I started at a boarding school.', l2: 'I had never lived away from home before, so I was nervous.', l3: 'At first, I missed my family a lot.', l4: 'After a few weeks, though, I had made some good friends.', l5: 'By the time school broke up in December, I loved it!', l6: '',
        q: 'How did the writer feel at first?', a: 'Nervous. He / she missed his / her family a lot.' }
    ]
  },
  /* ---------- 4.-6. IELTS: no groups at these levels yet ---------- */
  { texts: [] },
  { texts: [] },
  { texts: [] }
];
/* Screen text & timing, per level. */
WU.content.shuffleScreen = {
  shared: {
    id: 'shuffle-screen',
    tag: 'STORY SHUFFLE', unitShow: true,
    read: 'Read the lines. Write the right order!', readSec: 90, example: 'Example: C A D B E',
    order: 'Check your order!', step: 'Line {n} is...', done: 'How many did you get right?',
    ask: '{name}, answer!', qLabel: 'QUESTION',
    demo: 'TEACHER DEMO: together!', demoShow: false
  },
  levels: [
    { readSec: 120, demoShow: true },
    { readSec: 100 },
    { readSec: 90 },
    { readSec: 75 },
    { readSec: 60 },
    { readSec: 60 },
    { readSec: 50 }
  ]
};
