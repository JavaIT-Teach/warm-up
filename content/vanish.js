/* Warm Up: content for VANISHING SENTENCE (writing). A sentence from the last lessons appears; the class reads it aloud.
   Words vanish a few at a time and the class reads it again, missing words too, until nothing is left.
   Then everyone writes the whole sentence on paper, and the words come back so students check their spelling.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-11-15; topped up 2026-12-12).
   items[level]: { id, text, focus, pic, stress }. stress = the stressed words, separated by commas (empty = automatic:
     the content words, not a / the / is / to...). Shown big in the first reading so the class reads with rhythm. focus = the grammar or vocabulary it practises (shown as a tag).
   id is PERMANENT: teacher edits (Edit mode) point at it. Never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.vanish = [
  /* ---------- 0. Beginner (A1): Unit 0 In the Classroom to Unit 14 Out and About (Units 0, 1, 2, 4 p.28-29 added 2026-12-12) ---------- */
  {
    items: [
      { id: "a1-vs-u0-these-pens-black", text: "These pens are black.", focus: "Unit 0 · this, that, these, those", pic: "pen" },
      { id: "a1-vs-u0-what-colour-desk", text: "What colour is that desk?", focus: "Unit 0 · What colour is...?", pic: "desk" },
      { id: "a1-vs-u0-an-orange", text: "This is an orange.", focus: "Unit 0 · a / an", pic: "orange" },
      { id: "a1-vs-u1-where-from", text: "Where are you from?", focus: "Unit 1 · be: questions", pic: "" },
      { id: "a1-vs-u1-spanish-not-mexican", text: "She's Spanish. She isn't Mexican.", focus: "Unit 1 · be: + and -", pic: "" },
      { id: "a1-vs-u1-his-name-sam", text: "His name is Sam and he's twelve.", focus: "Unit 1 · my, your, his, her", pic: "" },
      { id: "a1-vs-u2-oscar-rubys-brother", text: "Oscar is Ruby's brother.", focus: "Unit 2 · possessive 's", pic: "brother" },
      { id: "a1-vs-u2-are-you-hungry", text: "Are you hungry? Yes, I am.", focus: "Unit 2 · be questions and short answers", pic: "apple" },
      { id: "a1-vs-u2-their-dad-tired", text: "Their dad is tired.", focus: "Unit 2 · our, their · feelings", pic: "father" },
      { id: "a1-vs-u4-scarf-and-hat", text: "I've got a scarf and a hat.", focus: "Unit 4 · have got", pic: "scarf" },
      { id: "a1-vs-u4-hasnt-got-keys", text: "He hasn't got his keys.", focus: "Unit 4 · haven't got / hasn't got", pic: "key" },
      { id: "a1-vs-u4-has-she-got-coat", text: "Has she got her coat?", focus: "Unit 4 · Has he / she got...?", pic: "jacket" },
      { id: "a1-vs-hes-cleaning-bath", text: "He's cleaning the bath.", focus: "Unit 10 · present continuous", pic: "bath" },
      { id: "a1-vs-are-you-tidying", text: "Are you tidying your room?", focus: "Unit 10 · present continuous questions", pic: "" },
      { id: "a1-vs-she-isnt-cooking", text: "She isn't cooking dinner now.", focus: "Unit 10 · present continuous: negative", pic: "a-cook" },
      { id: "a1-vs-always-walk-dog", text: "I always walk the dog in the morning.", focus: "Unit 11 · always, often, sometimes, never", pic: "dog" },
      { id: "a1-vs-never-watches-tv", text: "My dad never watches TV.", focus: "Unit 11 · always, often, sometimes, never", pic: "TV" },
      { id: "a1-vs-how-many-games", text: "How many games have you got on your phone?", focus: "Unit 11 · How much? / How many?", pic: "phone" },
      { id: "a1-vs-mum-doctor-today", text: "My mum is a doctor, but today she's working at home.", focus: "Unit 12 · present simple and present continuous", pic: "doctor" },
      { id: "a1-vs-can-i-have-water", text: "Can I have a glass of water, please?", focus: "Unit 12 · can: requests", pic: "water" },
      { id: "a1-vs-like-bus-not-plane", text: "I like the bus, but I don't like the plane.", focus: "Unit 14 · and, but, or, because", pic: "bus" },
      { id: "a1-vs-bike-because-fast", text: "I go to school by bike because it's fast.", focus: "Unit 14 · because", pic: "bike" },
      { id: "a1-vs-lets-go-park", text: "Let's go to the park!", focus: "Unit 14 · Let's... / Shall we...?", pic: "park" },
      { id: "a1-vs-shall-we-meet", text: "Shall we meet at eight o'clock?", focus: "Unit 14 · Let's... / Shall we...?", pic: "clock" },
      { id: "a1-vs-she-gets-up", text: "She gets up at seven o'clock.", focus: "Unit 7 · present simple: he / she + -s", pic: "clock" },
      { id: "a1-vs-he-has-lunch", text: "He has lunch at half past one.", focus: "Unit 7 · telling the time", pic: "sandwich" },
      { id: "a1-vs-we-dont-go", text: "We don't go to school on Sundays.", focus: "Unit 7 · don't / doesn't", pic: "school" },
      { id: "a1-vs-she-doesnt-sleep", text: "She doesn't sleep at night.", focus: "Unit 7 · don't / doesn't", pic: "moon" },
      { id: "a1-vs-does-lara-have-art", text: "Does Lara have art on Fridays?", focus: "Unit 8 · Do / Does questions", pic: "a-draw" },
      { id: "a1-vs-where-do-you-live", text: "Where do you live?", focus: "Unit 8 · Wh- questions", pic: "house" },
      { id: "a1-vs-why-do-you-like", text: "Why do you like football?", focus: "Unit 8 · Wh- questions", pic: "football" },
      { id: "a1-vs-i-like-swimming", text: "I like swimming and running.", focus: "Unit 9 · like + -ing", pic: "a-swim" },
      { id: "a1-vs-mary-doesnt-like", text: "Mary doesn't like dancing.", focus: "Unit 9 · like + -ing", pic: "a-dance" },
      { id: "a1-vs-im-good-at-running", text: "I'm good at running.", focus: "Unit 9 · good at + -ing", pic: "a-run" },
      { id: "a1-vs-not-very-good-tennis", text: "I'm not very good at playing tennis.", focus: "Unit 9 · good at + -ing", pic: "tennis" },
      { id: "a1-vs-its-good-for-her", text: "Water is good for her.", focus: "Unit 9 · me, him, her, us, them", pic: "water" },
      { id: "a1-vs-play-with-them", text: "Play football with them.", focus: "Unit 9 · me, him, her, us, them", pic: "football" },
      { id: "a1-vs-cake-isnt-good", text: "Cake isn't good for you.", focus: "Unit 9 · good for / isn't good for", pic: "cake" },
      { id: "a1-vs-eat-fruit", text: "Eat fruit and you'll feel better.", focus: "Unit 9 · Health", pic: "apple" }
    ]
  },
  /* ---------- 1. Elementary (A2): Unit 7 An Exciting Trip to Unit 16 Amazing Animals Part 1 (15, 16 added 2026-12-12) ---------- */
  {
    items: [
      { id: "a2-vs-u15-walking-deep-snow", text: "The explorers were walking through deep snow.", focus: "Unit 15 · past continuous", pic: "snow" },
      { id: "a2-vs-u15-what-were-you-doing", text: "What were you doing at eight o'clock yesterday?", focus: "Unit 15 · past continuous questions", pic: "clock" },
      { id: "a2-vs-u15-foggy-couldnt-see", text: "It was foggy, so we couldn't see the lake.", focus: "Unit 15 · the weather", pic: "" },
      { id: "a2-vs-u16-while-jack-watching", text: "While Jack was watching the bears, something hit him.", focus: "Unit 16 · past simple and past continuous", pic: "bear" },
      { id: "a2-vs-u16-reading-phone-rang", text: "I was reading when the phone rang.", focus: "Unit 16 · when / while", pic: "phone" },
      { id: "a2-vs-u16-lion-jumped", text: "A mountain lion jumped onto his back.", focus: "Unit 16 · animals", pic: "lion" },
      { id: "a2-vs-jumper-wool", text: "My jumper is made of wool.", focus: "Unit 9 · materials", pic: "" },
      { id: "a2-vs-a-few-coins", text: "I've got a few coins in my purse.", focus: "Unit 10 · some, any, a lot of, a few", pic: "money" },
      { id: "a2-vs-isnt-any-milk", text: "There isn't any milk in the fridge.", focus: "Unit 10 · some, any", pic: "fridge" },
      { id: "a2-vs-pay-in-cash", text: "Can I pay in cash?", focus: "Unit 10 · buying and selling", pic: "money" },
      { id: "a2-vs-pasta-cheaper", text: "Pasta is cheaper than pizza.", focus: "Unit 11 · comparative adjectives", pic: "pizza" },
      { id: "a2-vs-not-as-big-as", text: "My burger isn't as big as yours.", focus: "Unit 11 · as ... as", pic: "burger" },
      { id: "a2-vs-most-expensive-laptop", text: "This is the most expensive laptop in the shop.", focus: "Unit 12 · superlative adjectives", pic: "computer" },
      { id: "a2-vs-oldest-phone", text: "My phone is the oldest in the class.", focus: "Unit 12 · superlative adjectives", pic: "phone" },
      { id: "a2-vs-got-a-headache", text: "I've got a headache and a temperature.", focus: "Unit 13 · illness", pic: "thermometer" },
      { id: "a2-vs-should-drink-water", text: "You should drink a lot of water.", focus: "Unit 13 · should / shouldn't", pic: "water" },
      { id: "a2-vs-shouldnt-watch-tv", text: "You shouldn't watch TV late.", focus: "Unit 13 · should / shouldn't", pic: "TV" },
      { id: "a2-vs-went-camping", text: "We went camping last summer.", focus: "Unit 7 · past simple: irregular verbs", pic: "" },
      { id: "a2-vs-did-you-take-photos", text: "Did you take any photos?", focus: "Unit 7 · past simple questions", pic: "camera" },
      { id: "a2-vs-didnt-buy-presents", text: "I didn't buy any presents.", focus: "Unit 7 · past simple negatives", pic: "present" },
      { id: "a2-vs-caught-a-train", text: "We caught a train to the city.", focus: "Unit 7 · travel verbs", pic: "train" },
      { id: "a2-vs-flight-left", text: "Our flight left at nine o'clock.", focus: "Unit 7 · past simple: irregular verbs", pic: "plane" },
      { id: "a2-vs-packed-suitcase", text: "She packed her suitcase and left.", focus: "Unit 7 · travel verbs", pic: "" },
      { id: "a2-vs-cant-see-anyone", text: "I can't see anyone in the street.", focus: "Unit 8 · someone, anyone...", pic: "" },
      { id: "a2-vs-nothing-under-bed", text: "There is nothing under my bed.", focus: "Unit 8 · something, nothing...", pic: "bed" },
      { id: "a2-vs-buy-something", text: "I want to buy something for my mum.", focus: "Unit 8 · something, anything...", pic: "shop" },
      { id: "a2-vs-raining-so", text: "It was raining, so we stayed at home.", focus: "Unit 8 · because / so", pic: "rain" },
      { id: "a2-vs-coat-because", text: "I'm wearing my coat because it's very cold.", focus: "Unit 8 · because / so", pic: "jacket" },
      { id: "a2-vs-play-the-drums", text: "My brother plays the drums in his bedroom.", focus: "Unit 8 · free-time activities", pic: "drum" },
      { id: "a2-vs-boots-hers", text: "These boots aren't mine. They're hers.", focus: "Unit 9 · mine, yours, hers...", pic: "boots" },
      { id: "a2-vs-scarf-yours", text: "Is this pale blue scarf yours?", focus: "Unit 9 · mine, yours · pale / bright", pic: "scarf" },
      { id: "a2-vs-bright-red-cap", text: "His cap is bright red.", focus: "Unit 9 · clothes · pale / bright", pic: "cap" }
    ]
  },
  /* ---------- 2. Pre-Intermediate (A2+): Unit 9 Shop Till You Drop to Unit 17 Talented Part 1 (16, 17 added 2026-12-12) ---------- */
  {
    items: [
      { id: "a2p-vs-u16-heat-water-boils", text: "If you heat water to 100 degrees, it boils.", focus: "Unit 16 · zero conditional", pic: "" },
      { id: "a2p-vs-u16-unless-you-text", text: "I won't come unless you text me later.", focus: "Unit 16 · first conditional: unless", pic: "" },
      { id: "a2p-vs-u16-carried-out-experiment", text: "We carried out a simple experiment in class.", focus: "Unit 16 · phrasal verbs: science", pic: "" },
      { id: "a2p-vs-u17-author-biography", text: "The author wrote a biography of a famous painter.", focus: "Unit 17 · arts and entertainment", pic: "" },
      { id: "a2p-vs-u17-stunt-double", text: "Some famous actors have a stunt double.", focus: "Unit 17 · Who are the real artists?", pic: "" },
      { id: "a2p-vs-u17-gallery-sculptures", text: "The gallery is full of paintings and sculptures.", focus: "Unit 17 · arts and entertainment", pic: "" },
      { id: "a2p-vs-will-rain", text: "I think it will rain tomorrow.", focus: "Unit 11 · will and be going to", pic: "" },
      { id: "a2p-vs-going-to-see-doctor", text: "I'm going to see a doctor this afternoon.", focus: "Unit 11 · will and be going to", pic: "" },
      { id: "a2p-vs-might-be-fox", text: "It might be a fox.", focus: "Unit 12 · modals of probability", pic: "" },
      { id: "a2p-vs-cant-be-shark", text: "That can't be a shark. It's too small.", focus: "Unit 12 · modals of probability", pic: "" },
      { id: "a2p-vs-just-had-lunch", text: "We've just had lunch.", focus: "Unit 13 · just, already, yet", pic: "" },
      { id: "a2p-vs-finished-yet", text: "Have you finished your homework yet?", focus: "Unit 13 · just, already, yet", pic: "" },
      { id: "a2p-vs-already-seen", text: "I've already seen this film twice.", focus: "Unit 13 · just, already, yet", pic: "" },
      { id: "a2p-vs-boring-bored", text: "The film was so boring that I was bored.", focus: "Unit 13 · -ed or -ing adjectives", pic: "" },
      { id: "a2p-vs-actor-who-plays", text: "He's the actor who plays the doctor.", focus: "Unit 14 · relative clauses: who", pic: "" },
      { id: "a2p-vs-cinema-where", text: "That's the cinema where we saw it.", focus: "Unit 14 · relative clauses: where", pic: "" },
      { id: "a2p-vs-dont-share-password", text: "Don't share your password with anyone.", focus: "Unit 15 · computer phrases", pic: "" },
      { id: "a2p-vs-ever-bought-online", text: "Have you ever bought something online?", focus: "Unit 9 · present perfect: ever", pic: "" },
      { id: "a2p-vs-never-worn", text: "I've never worn these shoes.", focus: "Unit 9 · present perfect: never", pic: "shoes" },
      { id: "a2p-vs-gone-to-shops", text: "My brother has gone to the shops.", focus: "Unit 9 · been or gone?", pic: "" },
      { id: "a2p-vs-ran-out-of-money", text: "I ran out of money last week.", focus: "Unit 9 · run out of", pic: "money" },
      { id: "a2p-vs-keep-receipt", text: "Keep the receipt if you want to take it back.", focus: "Unit 9 · money and shopping", pic: "" },
      { id: "a2p-vs-regret-buying", text: "They regret buying that car.", focus: "Unit 9 · regret + -ing", pic: "car" },
      { id: "a2p-vs-lemon-tastes-sour", text: "This lemon juice tastes really sour.", focus: "Unit 10 · taste + adjective", pic: "lemon" },
      { id: "a2p-vs-known-since", text: "I've known my best friend since 2018.", focus: "Unit 10 · for / since", pic: "" },
      { id: "a2p-vs-lived-for", text: "We've lived here for three years.", focus: "Unit 10 · for / since", pic: "house" },
      { id: "a2p-vs-made-curry", text: "I made a spicy curry last night.", focus: "Unit 10 · past simple: exact time", pic: "" },
      { id: "a2p-vs-could-i-have", text: "Could I have a fresh orange juice, please?", focus: "Unit 10 · ordering food", pic: "juice" },
      { id: "a2p-vs-looks-delicious", text: "Your cake looks really delicious.", focus: "Unit 10 · look + adjective", pic: "cake" },
      { id: "a2p-vs-got-a-cold", text: "I think I've got a cold.", focus: "Unit 11 · illnesses: a cold, flu", pic: "" },
      { id: "a2p-vs-throat-sore", text: "My throat is sore and I've got a cough.", focus: "Unit 11 · illnesses and injuries", pic: "" },
      { id: "a2p-vs-hurt-knee", text: "He fell and hurt his knee.", focus: "Unit 11 · parts of the body", pic: "" }
    ]
  },
  /* ---------- 3. Intermediate (B1): Unit 9 The Future Is Now to Unit 17 Getting the Message Part 1 (16, 17 added 2026-12-12) ---------- */
  {
    items: [
      { id: "b1-vs-u16-dad-enjoyed-performance", text: "My dad said he had really enjoyed the performance.", focus: "Unit 16 · reported speech", pic: "" },
      { id: "b1-vs-u16-suggested-see-musical", text: "She suggested that we see the new musical.", focus: "Unit 16 · reporting verbs: suggest that", pic: "" },
      { id: "b1-vs-u16-foreground-red-carpet", text: "In the foreground, there are two actors on the red carpet.", focus: "Unit 16 · describing a picture", pic: "" },
      { id: "b1-vs-u17-apologised-late", text: "I apologised for being late.", focus: "Unit 17 · verbs of communication", pic: "" },
      { id: "b1-vs-u17-reminded-send-text", text: "She reminded me to send her a text.", focus: "Unit 17 · remind someone to", pic: "" },
      { id: "b1-vs-u17-promised-call", text: "He promised to give me a call tonight.", focus: "Unit 17 · verbs of communication", pic: "" },
      { id: "b1-vs-had-already-started", text: "When we arrived, the lesson had already started.", focus: "Unit 11 · past perfect", pic: "" },
      { id: "b1-vs-dont-have-to-wear", text: "You don't have to wear a uniform.", focus: "Unit 12 · modals: obligation and necessity", pic: "" },
      { id: "b1-vs-need-to-book", text: "You need to book your ticket before you travel.", focus: "Unit 12 · need to / don't need to", pic: "" },
      { id: "b1-vs-went-on-foot", text: "We went there on foot.", focus: "Unit 12 · phrases with on", pic: "" },
      { id: "b1-vs-photo-was-shared", text: "The photo was shared thousands of times.", focus: "Unit 13 · the passive: past simple", pic: "" },
      { id: "b1-vs-posts-are-uploaded", text: "Millions of posts are uploaded every day.", focus: "Unit 13 · the passive: present simple", pic: "" },
      { id: "b1-vs-grandmother-who", text: "My grandmother, who lives in Samarkand, makes the best plov.", focus: "Unit 14 · non-defining relative clauses", pic: "" },
      { id: "b1-vs-restaurant-where", text: "The restaurant where we had dinner was great.", focus: "Unit 14 · defining relative clauses", pic: "" },
      { id: "b1-vs-fry-the-onions", text: "First fry the onions, then add the carrots.", focus: "Unit 14 · verbs for cooking", pic: "" },
      { id: "b1-vs-pollution-city", text: "There's too much pollution in the city centre.", focus: "Unit 15 · artificial and natural world", pic: "" },
      { id: "b1-vs-wildlife-valley", text: "You can see a lot of wildlife in the valley.", focus: "Unit 15 · artificial and natural world", pic: "" },
      { id: "b1-vs-be-driving", text: "This time tomorrow I'll be driving to the airport.", focus: "Unit 9 · future continuous", pic: "car" },
      { id: "b1-vs-going-to-watch", text: "He's going to watch their progress.", focus: "Unit 9 · be going to", pic: "" },
      { id: "b1-vs-plug-it-in", text: "Plug it in and charge the battery.", focus: "Unit 9 · technology", pic: "phone" },
      { id: "b1-vs-too-expensive", text: "This phone is too expensive for me.", focus: "Unit 9 · too / enough / very", pic: "phone" },
      { id: "b1-vs-big-enough", text: "Is the car big enough for five people?", focus: "Unit 9 · too / enough / very", pic: "car" },
      { id: "b1-vs-bees-disappeared", text: "If bees disappeared, we would all suffer.", focus: "Unit 10 · second conditional", pic: "bee" },
      { id: "b1-vs-unless-we-do-more", text: "Unless we do more, they will disappear.", focus: "Unit 10 · unless", pic: "" },
      { id: "b1-vs-protect-orangutans", text: "If we protect orangutans now, they will have a future.", focus: "Unit 10 · first conditional", pic: "monkey" },
      { id: "b1-vs-if-i-were-you", text: "If I were you, I'd go with my friends.", focus: "Unit 10 · second conditional", pic: "" },
      { id: "b1-vs-losing-habitat", text: "Many creatures are losing their habitat.", focus: "Unit 10 · nature and wildlife", pic: "tree" },
      { id: "b1-vs-at-risk", text: "These animals are at risk of disappearing.", focus: "Unit 10 · phrases with at", pic: "" },
      { id: "b1-vs-did-well-in", text: "She did well in her exams.", focus: "Unit 11 · school: do well in", pic: "" },
      { id: "b1-vs-breaks-up", text: "Our school breaks up for the holidays in June.", focus: "Unit 11 · school: break up", pic: "school" },
      { id: "b1-vs-apply-for", text: "He's going to apply for a place at university.", focus: "Unit 11 · apply for · be going to", pic: "" },
      { id: "b1-vs-surrounded-by", text: "The classroom was surrounded by trees.", focus: "Unit 11 · Classrooms around the world", pic: "tree" }
    ]
  },
  /* ---------- 4.-6. IELTS: no groups at these levels yet ---------- */
  { items: [] },
  { items: [] },
  { items: [] }
];
/* Screen text & timing, per level. perStep = words that vanish each time (Space). */
WU.content.vanishScreen = {
  shared: {
    id: 'vanish-screen',
    tag: 'VANISHING SENTENCE', focusShow: true,
    read: 'Read it together!', again: 'Read it again. Say the missing words too!', write: 'WRITE IT!',
    writeRule: 'Write the whole sentence on paper. No looking!', writeSec: 45,
    check: 'Check your spelling!', say: '{name}, read your sentence!', perStep: 2, letters: false,
    demo: 'TEACHER DEMO: watch me first!', demoShow: false,
    stressShow: true, stressRule: 'Say the BIG words louder and longer.'
  },
  levels: [
    { perStep: 1, letters: true, writeSec: 60, demoShow: true },
    { perStep: 1, letters: true, writeSec: 50 },
    { perStep: 2 },
    { perStep: 2, writeSec: 40 },
    { perStep: 3, writeSec: 40 },
    { perStep: 3, writeSec: 35 },
    { perStep: 3, writeSec: 35 }
  ]
};
