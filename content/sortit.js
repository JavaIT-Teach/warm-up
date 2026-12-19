/* Warm Up: content for SORT IT! (vocabulary + grammar). Two groups, one on each side of the board. Words from the taught
   units come one by one in the middle; 3, 2, 1... the class points LEFT or RIGHT. Space sends the word to its group.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-07; topped up 2026-12-19).
   sets[level]: { id, unit, left, right, lw, rw }
     left / right = the two group names. lw / rw = the words of each group, separated by commas (a comma inside a word is not
     possible: write it without). The game mixes them. unit = the taught unit (tag).
   Words come only from units every group at the level has been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.sortit = [
  /* ---------- 0. Beginner (A1): no material yet (the newest Beginner group started on Dec 4) ---------- */
  { sets: [] },
  /* ---------- 1. Elementary (A2): Unit 11 Eating Out, Unit 12 The Latest Technology, Unit 13 Healthy Bodies, Unit 15 Mysteries in Nature, Unit 16 Amazing Animals; Unit 17 What Are You Watching? (Unit 16 Part 2 and 17 added 2026-12-19) ---------- */
  {
    sets: [
      { id: "a2-so-food-drink", unit: "Unit 11 · Eating Out", left: "FOOD", right: "DRINK", lw: "noodles, curry, omelette, pancakes, seafood, chips", rw: "lemonade, cola, mineral water, juice, milk, tea" },
      { id: "a2-so-glass-bowl", unit: "Unit 11 · Eating Out", left: "a glass of...", right: "a bowl of...", lw: "water, lemonade, cola, juice", rw: "ice cream, rice, salad, pasta" },
      { id: "a2-so-comp-sup", unit: "Unit 12 · The Latest Technology", left: "COMPARATIVE", right: "SUPERLATIVE", lw: "cheaper, bigger, healthier, more expensive, better, worse", rw: "the cheapest, the biggest, the best, the worst, the most popular, the oldest" },
      { id: "a2-so-screen", unit: "Unit 12 · The Latest Technology", left: "HAS A SCREEN", right: "NO SCREEN", lw: "laptop, tablet, smartphone, e-reader", rw: "keyboard, mouse, printer, speaker, headphones" },
      { id: "a2-so-body-illness", unit: "Unit 13 · Healthy Bodies", left: "BODY", right: "ILLNESS", lw: "arm, leg, foot, eye, head", rw: "headache, toothache, a cold, a temperature, stomach ache" },
      { id: "a2-so-advice", unit: "Unit 13 · Healthy Bodies", left: "You've got a cold. You should...", right: "You shouldn't...", lw: "rest, drink a lot of water, go to bed early, eat fruit and vegetables", rw: "go to school, play tennis, watch TV late, eat a lot of fast food" },
      { id: "a2-so-weather", unit: "Unit 15 · Mysteries in Nature", left: "NOUN", right: "ADJECTIVE", lw: "fog, ice, rain, snow, sun, wind, cloud", rw: "foggy, icy, rainy, snowy, sunny, windy, cloudy" },
      { id: "a2-so-water-land", unit: "Unit 15 · Mysteries in Nature", left: "WATER", right: "LAND", lw: "lake, river, loch", rw: "mountain, field, cliff, island, beach, forest" },
      { id: "a2-so-was-were", unit: "Unit 15 · Mysteries in Nature", left: "was", right: "were", lw: "The explorer ___ walking., I ___ sleeping., It ___ snowing., My brother ___ riding his bike.", rw: "The explorers ___ climbing., We ___ playing football., You ___ watching TV., They ___ dancing." },
      { id: "a2-so-wild-farm", unit: "Unit 16 · Amazing Animals", left: "WILD ANIMALS", right: "FARM ANIMALS", lw: "lion, bear, elephant, monkey", rw: "chicken, duck" },
      { id: "a2-so-ps-pc", unit: "Unit 16 · Amazing Animals", left: "PAST SIMPLE", right: "PAST CONTINUOUS", lw: "saw, hit, pulled, ran away, jumped, heard", rw: "was walking, was watching, was fighting, was attacking, were sleeping, was reading" },
      { id: "a2-so-1219-pet-owner", unit: "Unit 16 \u00b7 Amazing Animals", left: "A GOOD PET OWNER", right: "A BAD PET OWNER", lw: "feeds the pet every day, cleans the cage every week, brushes the dog, plays nicely, is kind", rw: "forgets the food, never cleans the cage, hurts the pet, thinks the pet is a toy" },
      { id: "a2-so-1219-on-off", unit: "Unit 16 \u00b7 Amazing Animals", left: "on", right: "off", lw: "turn ___ the light: I can't see!, get ___ the bus at the bus stop, Please turn ___ the TV. I want to watch it.", rw: "turn ___ the TV: it's time for bed!, get ___ the bus at your stop, turn ___ your phone in the cinema" },
      { id: "a2-so-1219-programme-people", unit: "Unit 17 \u00b7 What Are You Watching?", left: "TV PROGRAMMES", right: "PEOPLE IN A SHOW", lw: "cartoon, quiz show, the news, series, the weather, talent show", rw: "judges, audience, winner, runner-up, performers, singer" },
      { id: "a2-so-1219-is-are", unit: "Unit 17 \u00b7 What Are You Watching?", left: "is", right: "are", lw: "She ___ going to watch the match., It ___ going to rain tomorrow., ___ he going to vote?", rw: "We ___ going to play tennis., ___ you going to watch it?, They ___ going to stream the final." }
    ]
  },
  /* ---------- 2. Pre-Intermediate (A2+): Unit 13 Mixed Feelings, Unit 14 On Screen, Unit 15 Digital Life, Unit 16 Amazing Science, Unit 17 Talented; Unit 18 The World of Work (Unit 17 Part 2 and 18 added 2026-12-19) ---------- */
  {
    sets: [
      { id: "a2p-so-ed-ing", unit: "Unit 13 · Mixed Feelings", left: "HOW YOU FEEL (-ed)", right: "WHAT A THING IS LIKE (-ing)", lw: "bored, tired, annoyed, embarrassed, confused, amazed", rw: "boring, tiring, annoying, embarrassing, confusing, amazing" },
      { id: "a2p-so-good-bad", unit: "Unit 13 · Mixed Feelings", left: "GOOD FEELING", right: "BAD FEELING", lw: "proud, grateful, relaxed, hopeful, amazed", rw: "stressed, scared, disappointed, embarrassed, exhausted" },
      { id: "a2p-so-already-yet", unit: "Unit 13 · Mixed Feelings", left: "already / just", right: "yet", lw: "I've ___ seen that film., We've ___ had lunch., She's ___ left.", rw: "Have you finished ___?, I haven't eaten ___., Has he called ___?" },
      { id: "a2p-so-film-tv", unit: "Unit 14 · On Screen", left: "FILM", right: "TV SHOW", lw: "action thriller, horror", rw: "chat show, reality show, soap opera, the news" },
      { id: "a2p-so-who-which", unit: "Unit 14 · On Screen", left: "who (a person)", right: "which (a thing)", lw: "a director, an actor, a film extra, a producer", rw: "a soundtrack, a trailer, a horror film, a review" },
      { id: "a2p-so-active-passive", unit: "Unit 15 · Digital Life", left: "ACTIVE", right: "PASSIVE", lw: "Meta owns Instagram., People share millions of photos., Many people use 123456.", rw: "Instagram is owned by Meta., Millions of photos are shared., 123456 is used by many people." },
      { id: "a2p-so-person-thing", unit: "Unit 16 · Amazing Science", left: "PERSON", right: "NOT A PERSON", lw: "scientist, electrician, inventor, historian, producer", rw: "science, electricity, invention, history, product" },
      { id: "a2p-so-if-unless", unit: "Unit 16 · Amazing Science", left: "if", right: "unless", lw: "Water boils ___ you heat it to 100°C., We'll stay at home ___ it rains., The egg will break ___ you drop it.", rw: "You won't pass the exam ___ you study., We'll be late ___ we leave now., The experiment won't work ___ you stir it." },
      { id: "a2p-so-person-place", unit: "Unit 17 · Talented", left: "PERSON", right: "PLACE", lw: "actor, artist, author, painter, poet, director, publisher", rw: "gallery, studio, library, film set" },
      { id: "a2p-so-read-look", unit: "Unit 17 · Talented", left: "you READ it", right: "you LOOK AT it", lw: "novel, biography, poetry", rw: "painting, sculpture" },
      { id: "a2p-so-1219-al-ful", unit: "Unit 17 \u00b7 Talented", left: "+ -al", right: "+ -ful", lw: "music, nature, tradition, culture, history, profession, environment, politics", rw: "colour, peace, pain, cheer, stress, hope, help, care, use" },
      { id: "a2p-so-1219-to-not-to", unit: "Unit 17 \u00b7 Talented", left: "to", right: "not to", lw: "She told me ___ hurry up., He asked his sister ___ pass the salt., The girl ordered her brother ___ get out of her room.", rw: "The father told his child ___ run., The woman warned her daughter ___ be late., She reminded me ___ forget my keys." },
      { id: "a2p-so-1219-er-or-ist-ian", unit: "Unit 18 \u00b7 The World of Work", left: "-er / -or", right: "-ist / -ian", lw: "actor, cleaner, runner, visitor, blogger, competitor, goalkeeper", rw: "artist, musician, receptionist, scientist, vegetarian, guitarist, novelist, comedian" },
      { id: "a2p-so-1219-if-would", unit: "Unit 18 \u00b7 The World of Work", left: "if + past simple", right: "would / 'd + verb", lw: "If I had a weekend job..., If I were a journalist..., If I lived in London..., If she won the prize...", rw: "...I'd save money., ...I'd write about fashion., ...we would visit you., ...she'd buy a car." }
    ]
  },
  /* ---------- 3. Intermediate (B1): Unit 12 Getting Around (on...), Unit 13 #NoFilter, Unit 14 Let's Cook!, Unit 15 City or Country?, Unit 16 Lights, Camera, Action!, Unit 17 Getting the Message; Unit 18 We Love Celebs! (Unit 17 Part 2 and 18 added 2026-12-19) ---------- */
  {
    sets: [
      { id: "b1-so-natural-artificial", unit: "Unit 15 · City or Country?", left: "NATURAL", right: "ARTIFICIAL", lw: "wildlife, valley, open spaces, seasons, bugs", rw: "air conditioning, historic buildings, ruins, pollution, street lights, facilities" },
      { id: "b1-so-heat", unit: "Unit 14 · Let's Cook!", left: "COOKS WITH HEAT", right: "NO HEAT", lw: "roast, bake, grill, boil, fry, steam", rw: "stir, freeze, taste, bite" },
      { id: "b1-so-in-on", unit: "Unit 13 · #NoFilter", left: "in...", right: "on...", lw: "fact, advance, general, the end, particular", rw: "purpose, foot, time, sale, board" },
      { id: "b1-so-a-the", unit: "Unit 15 · City or Country?", left: "a / an", right: "the", lw: "I saw ___ koala yesterday., She works in ___ office near here., That's ___ good idea!", rw: "Canberra is ___ capital of Australia., Have you seen ___ Pacific Ocean?, ___ sun is very hot today." },
      { id: "b1-so-post-person", unit: "Unit 13 · #NoFilter", left: "a post: ___ it", right: "a person: ___ them", lw: "like, share, comment on, take down", rw: "follow, block, tag" },
      { id: "b1-so-active-passive", unit: "Unit 13 · #NoFilter", left: "ACTIVE", right: "PASSIVE", lw: "They changed the photo., Someone tagged me., Magazines airbrush photos.", rw: "The photo was changed., I was tagged., Photos are airbrushed., Adverts must be labelled." },
      { id: "b1-so-film-people", unit: "Unit 16 · Lights, Camera, Action!", left: "PEOPLE", right: "THINGS", lw: "director, paparazzi, actor, film star", rw: "soundtrack, red carpet, feature film, recording, role, musical" },
      { id: "b1-so-said-told", unit: "Unit 16 · Lights, Camera, Action!", left: "said", right: "told", lw: "Tom ___ he was tired., My dad ___ he had enjoyed the performance., Anna ___ she would help.", rw: "Tom ___ me he was tired., Jason ___ his friends he could ride his bike., She ___ us she was making dinner." },
      { id: "b1-so-for-about", unit: "Unit 17 · Getting the Message", left: "for", right: "about", lw: "I apologised ___ being late., She apologised ___ the mistake., Thanks ___ the message.", rw: "He complained ___ the food., She warned me ___ the dog., We joked ___ it." },
      { id: "b1-so-person-after", unit: "Unit 17 · Getting the Message", left: "+ a person (___ me)", right: "no person after it", lw: "remind, warn, tell", rw: "apologise, complain, joke, wonder, disagree, say" },
      { id: "b1-so-1219-if-wh", unit: "Unit 17 \u00b7 Getting the Message", left: "if / whether", right: "where / what / when...", lw: "She asked me ___ I often wrote emails., He wanted to know ___ I had ever lost my phone., They asked ___ I had enjoyed the film.", rw: "He wanted to know ___ I lived., She asked me ___ I had last seen my phone., I asked her ___ the house was like." },
      { id: "b1-so-1219-opinion", unit: "Unit 17 \u00b7 Getting the Message", left: "MY OPINION", right: "OTHER PEOPLE'S OPINION", lw: "In my opinion..., I think..., I don't think..., ...but I think...", rw: "Many people think..., Other people may think..., Some people say..." },
      { id: "b1-so-1219-pos-neg", unit: "Unit 18 \u00b7 We Love Celebs!", left: "POSITIVE", right: "NEGATIVE", lw: "charming, curious, delighted, mad about, professional, unexpected", rw: "annoyed, lonely, nasty, rude, shy, stressful" },
      { id: "b1-so-1219-noun-clause", unit: "Unit 18 \u00b7 We Love Celebs!", left: "+ noun or -ing", right: "+ clause", lw: "according to, because of, besides, despite, instead of", rw: "unless, although, because" },
      { id: "b1-so-1219-done-for-me", unit: "Unit 18 \u00b7 We Love Celebs!", left: "I did it myself", right: "Someone did it for me", lw: "I cut my hair., I painted my nails., I cooked dinner., I took a photo of us.", rw: "I had my hair cut., I had my nails painted., I had food delivered., I had my photo taken." }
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
WU.content.sortitScreen = {
  shared: {
    id: 'sortit-screen',
    tag: 'SORT IT!', unitShow: true,
    task: 'Left or right? 3, 2, 1... point!', perRound: 8, thinkSec: 6,
    done: 'All sorted! How many did you get right?',
    demo: 'TEACHER DEMO: together!', demoShow: false
  },
  levels: [
    { thinkSec: 8, demoShow: true },
    { thinkSec: 7, demoShow: true },
    { thinkSec: 6 },
    { thinkSec: 5 },
    { thinkSec: 5 },
    { thinkSec: 4 },
    { thinkSec: 4 }
  ]
};
