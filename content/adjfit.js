/* Warm Up: content for ADJECTIVE FIT (vocabulary). A noun from a topic and four adjectives: which adjectives fit the noun?
   Usually two fit and two do not (sometimes one or three). Teams talk (time bar), then show fingers for every adjective that fits.
   Space shows the answer (fits / doesn't fit) and an example sentence. T picks the topic (all topics, or one).
   items[level]: { id, topic, noun, a1 ... a4, good, ex }
     a1 ... a4 = the four adjectives. good = the numbers of the ones that fit, comma list ('1,3'). ex = example sentence (shown on reveal).
     topic = the topic (T on the board chooses a topic). id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.adjfit = [
  /* ---------- 0. Beginner (A1) ---------- */
  {
    items: [
      { id: "a0-af-soup", topic: "Food", noun: "soup", a1: "angry", a2: "delicious", a3: "hot", a4: "tall", good: "2,3", ex: "I like hot soup in winter." },
      { id: "a0-af-apple", topic: "Food", noun: "apple", a1: "sweet", a2: "fast", a3: "sad", a4: "red", good: "1,4", ex: "This red apple is very sweet." },
      { id: "a0-af-day", topic: "Weather", noun: "day", a1: "cold", a2: "sunny", a3: "young", a4: "hungry", good: "1,2", ex: "It's a sunny day today." },
      { id: "a0-af-night", topic: "Weather", noun: "night", a1: "delicious", a2: "fat", a3: "dark", a4: "cold", good: "3,4", ex: "It's a dark, cold night." },
      { id: "a0-af-elephant", topic: "Animals", noun: "elephant", a1: "tiny", a2: "big", a3: "grey", a4: "purple", good: "2,3", ex: "An elephant is big and grey." },
      { id: "a0-af-cat", topic: "Animals", noun: "cat", a1: "tall", a2: "wooden", a3: "small", a4: "soft", good: "3,4", ex: "My cat is small and soft." },
      { id: "a0-af-grandmother", topic: "People", noun: "grandmother", a1: "kind", a2: "cheap", a3: "new", a4: "old", good: "1,4", ex: "My grandmother is old and kind." },
      { id: "a0-af-baby", topic: "People", noun: "baby", a1: "long", a2: "happy", a3: "expensive", a4: "little", good: "2,4", ex: "The little baby is happy." },
      { id: "a0-af-bedroom", topic: "Home", noun: "bedroom", a1: "clean", a2: "hungry", a3: "big", a4: "fast", good: "1,3", ex: "My bedroom is big and clean." },
      { id: "a0-af-t-shirt", topic: "Clothes", noun: "T-shirt", a1: "cheap", a2: "tired", a3: "hungry", a4: "white", good: "1,4", ex: "I have a cheap white T-shirt." },
      { id: "a0-af-shoes", topic: "Clothes", noun: "shoes", a1: "sleepy", a2: "new", a3: "black", a4: "friendly", good: "2,3", ex: "These are my new black shoes." }
    ]
  },
  /* ---------- 1. Elementary (A2) ---------- */
  {
    items: [
      { id: "a1-af-coffee", topic: "Food", noun: "coffee", a1: "tall", a2: "black", a3: "loud", a4: "strong", good: "2,4", ex: "I drink strong black coffee in the morning." },
      { id: "a1-af-pizza", topic: "Food", noun: "pizza", a1: "kind", a2: "wild", a3: "tasty", a4: "cheesy", good: "3,4", ex: "This pizza is very tasty." },
      { id: "a1-af-cake", topic: "Food", noun: "cake", a1: "homemade", a2: "windy", a3: "sweet", a4: "loud", good: "1,3", ex: "My mum makes sweet homemade cake." },
      { id: "a1-af-wind", topic: "Weather", noun: "wind", a1: "cold", a2: "friendly", a3: "tall", a4: "strong", good: "1,4", ex: "There's a strong, cold wind today." },
      { id: "a1-af-rain", topic: "Weather", noun: "rain", a1: "heavy", a2: "light", a3: "fat", a4: "old", good: "1,2", ex: "There was heavy rain last night." },
      { id: "a1-af-snake", topic: "Animals", noun: "snake", a1: "dangerous", a2: "friendly", a3: "long", a4: "fluffy", good: "1,3", ex: "Some snakes are long and dangerous." },
      { id: "a1-af-monkey", topic: "Animals", noun: "monkey", a1: "rainy", a2: "funny", a3: "clever", a4: "wooden", good: "2,3", ex: "Monkeys are funny and clever." },
      { id: "a1-af-city", topic: "Places", noun: "city", a1: "boiled", a2: "busy", a3: "hungry", a4: "noisy", good: "2,4", ex: "London is a busy, noisy city." },
      { id: "a1-af-beach", topic: "Places", noun: "beach", a1: "clever", a2: "beautiful", a3: "angry", a4: "sandy", good: "2,4", ex: "We went to a beautiful sandy beach." },
      { id: "a1-af-phone", topic: "Technology", noun: "phone", a1: "new", a2: "hungry", a3: "expensive", a4: "rainy", good: "1,3", ex: "My new phone was expensive." },
      { id: "a1-af-teacher", topic: "People", noun: "teacher", a1: "strict", a2: "friendly", a3: "boiled", a4: "rainy", good: "1,2", ex: "Our teacher is friendly but strict." },
      { id: "a1-af-headache", topic: "Health", noun: "headache", a1: "sunny", a2: "terrible", a3: "delicious", a4: "bad", good: "2,4", ex: "I have a terrible headache." }
    ]
  },
  /* ---------- 2. Pre-Intermediate (A2+) ---------- */
  {
    items: [
      { id: "a2-af-rain", topic: "Weather", noun: "rain", a1: "thick", a2: "heavy", a3: "tall", a4: "light", good: "2,4", ex: "Heavy rain stopped the match. (NOT strong rain)" },
      { id: "a2-af-wind", topic: "Weather", noun: "wind", a1: "heavy", a2: "strong", a3: "powerful", a4: "thick", good: "2,3", ex: "A strong wind blew the tree down. (NOT heavy wind)" },
      { id: "a2-af-tea", topic: "Food", noun: "tea", a1: "heavy", a2: "weak", a3: "powerful", a4: "strong", good: "2,4", ex: "I like my tea strong. (NOT powerful tea)" },
      { id: "a2-af-meal", topic: "Food", noun: "meal", a1: "light", a2: "heavy", a3: "tall", a4: "quick", good: "1,2,4", ex: "I had a light meal before the exam." },
      { id: "a2-af-film", topic: "On Screen", noun: "film", a1: "boring", a2: "scary", a3: "bored", a4: "scared", good: "1,2", ex: "It was a boring film, so I was bored. (-ing = the thing, -ed = you)" },
      { id: "a2-af-friend", topic: "Feelings", noun: "friend", a1: "near", a2: "best", a3: "high", a4: "close", good: "2,4", ex: "Aziz is my closest friend. (NOT near friend)" },
      { id: "a2-af-exam", topic: "Feelings", noun: "exam", a1: "tiring", a2: "difficult", a3: "tired", a4: "worried", good: "1,2", ex: "It was a tiring exam. I was tired after it." },
      { id: "a2-af-password", topic: "Digital Life", noun: "password", a1: "tall", a2: "weak", a3: "heavy", a4: "strong", good: "2,4", ex: "Use a strong password, not a weak one." },
      { id: "a2-af-traffic", topic: "Places", noun: "traffic", a1: "heavy", a2: "fat", a3: "bad", a4: "tall", good: "1,3", ex: "There's heavy traffic in the city centre. (NOT big traffic)" },
      { id: "a2-af-experiment", topic: "Science", noun: "experiment", a1: "friendly", a2: "simple", a3: "dangerous", a4: "hungry", good: "2,3", ex: "We did a simple experiment in class." },
      { id: "a2-af-singer", topic: "Talented", noun: "singer", a1: "famous", a2: "rainy", a3: "talented", a4: "cooked", good: "1,3", ex: "She's a talented singer." },
      { id: "a2-af-mistake", topic: "People", noun: "mistake", a1: "huge", a2: "tall", a3: "big", a4: "high", good: "1,3", ex: "I made a huge mistake. (NOT a tall mistake)" }
    ]
  },
  /* ---------- 3. Intermediate (B1) ---------- */
  {
    items: [
      { id: "b1-af-steak", topic: "Let's Cook!", noun: "steak", a1: "tender", a2: "cloudy", a3: "rare", a4: "juicy", good: "1,3,4", ex: "I'd like my steak rare, please." },
      { id: "b1-af-bread", topic: "Let's Cook!", noun: "bread", a1: "stale", a2: "ripe", a3: "crusty", a4: "rare", good: "1,3", ex: "This bread is stale. (Fruit is ripe, meat is rare.)" },
      { id: "b1-af-banana", topic: "Let's Cook!", noun: "banana", a1: "stale", a2: "rotten", a3: "rare", a4: "ripe", good: "2,4", ex: "Wait until the banana is ripe." },
      { id: "b1-af-area", topic: "City or Country?", noun: "area", a1: "rural", a2: "urban", a3: "residential", a4: "bored", good: "1,2,3", ex: "I grew up in a quiet rural area." },
      { id: "b1-af-view", topic: "City or Country?", noun: "view", a1: "stunning", a2: "deafening", a3: "crowded", a4: "breathtaking", good: "1,4", ex: "The view from the top was stunning." },
      { id: "b1-af-plot", topic: "Lights, Camera, Action!", noun: "plot", a1: "gripping", a2: "bright", a3: "complicated", a4: "tasty", good: "1,3", ex: "The plot was gripping from start to finish." },
      { id: "b1-af-actor", topic: "Lights, Camera, Action!", noun: "actor", a1: "lifting", a2: "carrying", a3: "leading", a4: "supporting", good: "3,4", ex: "He won an Oscar for best supporting actor." },
      { id: "b1-af-comment", topic: "#NoFilter", noun: "comment", a1: "heavy", a2: "tall", a3: "rude", a4: "offensive", good: "3,4", ex: "She deleted the rude comments under her post." },
      { id: "b1-af-fog", topic: "Weather", noun: "fog", a1: "fat", a2: "strong", a3: "thick", a4: "dense", good: "3,4", ex: "Thick fog closed the airport." },
      { id: "b1-af-argument", topic: "Getting the Message", noun: "argument", a1: "heated", a2: "cooked", a3: "wooden", a4: "fierce", good: "1,4", ex: "They had a heated argument about money." },
      { id: "b1-af-smoker", topic: "Habits", noun: "smoker", a1: "thick", a2: "strong", a3: "tall", a4: "heavy", good: "4", ex: "My uncle was a heavy smoker. (NOT strong smoker)" },
      { id: "b1-af-decision", topic: "Decisions", noun: "decision", a1: "tough", a2: "difficult", a3: "heavy", a4: "quick", good: "1,2,4", ex: "It was a tough decision, but I made it quickly." }
    ]
  },
  /* ---------- 4. IELTS 1 ---------- */
  {
    items: [
      { id: "i1-af-pollution", topic: "Environment", noun: "pollution", a1: "tall", a2: "severe", a3: "serious", a4: "heavy", good: "2,3,4", ex: "Many cities suffer from severe air pollution." },
      { id: "i1-af-salary", topic: "Work", noun: "salary", a1: "high", a2: "decent", a3: "tall", a4: "expensive", good: "1,2", ex: "Doctors usually earn a high salary. (NOT an expensive salary)" },
      { id: "i1-af-knowledge", topic: "Education", noun: "knowledge", a1: "in-depth", a2: "thick", a3: "extensive", a4: "tall", good: "1,3", ex: "She has an in-depth knowledge of history." },
      { id: "i1-af-diet", topic: "Health", noun: "diet", a1: "tall", a2: "strong", a3: "healthy", a4: "balanced", good: "3,4", ex: "A balanced diet is key to good health." },
      { id: "i1-af-population", topic: "Society", noun: "population", a1: "ageing", a2: "many", a3: "tall", a4: "growing", good: "1,4", ex: "Japan has an ageing population." },
      { id: "i1-af-impact", topic: "Technology", noun: "impact", a1: "tall", a2: "significant", a3: "quick", a4: "profound", good: "2,4", ex: "Smartphones have had a significant impact on society." },
      { id: "i1-af-unemployment", topic: "Economy", noun: "unemployment", a1: "tall", a2: "heavy", a3: "rising", a4: "high", good: "3,4", ex: "Rising unemployment is a serious problem." },
      { id: "i1-af-crime", topic: "Crime", noun: "crime", a1: "petty", a2: "heavy", a3: "tall", a4: "serious", good: "1,4", ex: "Petty crime is common in tourist areas." }
    ]
  },
  /* ---------- 5. IELTS 2 ---------- */
  {
    items: [
      { id: "i2-af-argument", topic: "Opinion", noun: "argument", a1: "persuading", a2: "heavy", a3: "convincing", a4: "compelling", good: "3,4", ex: "She made a compelling argument for change." },
      { id: "i2-af-evidence", topic: "Research", noun: "evidence", a1: "tall", a2: "conclusive", a3: "deep", a4: "strong", good: "2,4", ex: "There is no conclusive evidence for this claim." },
      { id: "i2-af-problem", topic: "Society", noun: "problem", a1: "pressing", a2: "thick", a3: "pushing", a4: "urgent", good: "1,4", ex: "Climate change is a pressing problem." },
      { id: "i2-af-rain", topic: "Weather", noun: "rain", a1: "torrential", a2: "heavy", a3: "strong", a4: "mighty", good: "1,2", ex: "Torrential rain caused flooding." },
      { id: "i2-af-change", topic: "Trends", noun: "change", a1: "gradual", a2: "slight", a3: "dramatic", a4: "tall", good: "1,2,3", ex: "There was a gradual change in prices over ten years." },
      { id: "i2-af-risk", topic: "Health", noun: "risk", a1: "high", a2: "tall", a3: "significant", a4: "thick", good: "1,3", ex: "Smoking carries a high risk of disease." },
      { id: "i2-af-interest", topic: "People", noun: "interest", a1: "sharp", a2: "keen", a3: "vested", a4: "bright", good: "2,3", ex: "He takes a keen interest in politics." },
      { id: "i2-af-criticism", topic: "Media", noun: "criticism", a1: "salty", a2: "tall", a3: "harsh", a4: "constructive", good: "3,4", ex: "Constructive criticism helps you improve." }
    ]
  },
  /* ---------- 6. IELTS 3 ---------- */
  {
    items: [
      { id: "i3-af-majority", topic: "Politics", noun: "majority", a1: "deep", a2: "vast", a3: "overwhelming", a4: "wide", good: "2,3", ex: "The vast majority of people agreed." },
      { id: "i3-af-opposition", topic: "Politics", noun: "opposition", a1: "tall", a2: "stiff", a3: "wet", a4: "fierce", good: "2,4", ex: "The plan met fierce opposition." },
      { id: "i3-af-contrast", topic: "Comparison", noun: "contrast", a1: "loud", a2: "stark", a3: "striking", a4: "sharp", good: "2,3,4", ex: "There is a stark contrast between rich and poor." },
      { id: "i3-af-concern", topic: "Society", noun: "concern", a1: "growing", a2: "grave", a3: "tall", a4: "deep", good: "1,2,4", ex: "There is growing concern about air quality." },
      { id: "i3-af-gap", topic: "Economy", noun: "gap", a1: "widening", a2: "yawning", a3: "tall", a4: "growing", good: "1,2,4", ex: "The widening gap between rich and poor is a concern." },
      { id: "i3-af-support", topic: "Society", noun: "support", a1: "broad", a2: "unwavering", a3: "sour", a4: "overwhelming", good: "1,2,4", ex: "The proposal has broad public support." },
      { id: "i3-af-decline", topic: "Trends", noun: "decline", a1: "sharp", a2: "steady", a3: "loud", a4: "steep", good: "1,2,4", ex: "Sales showed a steady decline after 2019." },
      { id: "i3-af-benefit", topic: "Business", noun: "benefit", a1: "palpable", a2: "heavy", a3: "mutual", a4: "tangible", good: "3,4", ex: "The deal brings mutual benefits to both countries." }
    ]
  }

];
/* Screen text & timing, per level. */
WU.content.adjfitScreen = {
  shared: {
    id: 'adjfit-screen',
    tag: 'ADJECTIVE FIT', topicShow: true,
    task: 'Which adjectives go with this word? Talk in your team!', thinkSec: 40,
    show: '3, 2, 1... show a finger for every adjective that fits!',
    fitLabel: 'FITS', noLabel: "DOESN'T FIT", exLabel: 'EXAMPLE',
    more: 'Make your own sentence with one of the adjectives!',
    allTopics: 'All topics',
    demo: 'TEACHER DEMO: together!', demoShow: false
  },
  levels: [
    { thinkSec: 60, demoShow: true, task: 'Which words fit? Talk in your team!', show: '3, 2, 1... show your fingers!', more: 'Say it: "a ___ ___"!' },
    { thinkSec: 50, demoShow: true },
    { thinkSec: 40 },
    { thinkSec: 35 },
    { thinkSec: 30 },
    { thinkSec: 30 },
    { thinkSec: 25 }
  ]
};
