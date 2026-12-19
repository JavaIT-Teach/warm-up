/* Warm Up: content for FILL THE GAPS (reading + grammar). A short text from the taught units with numbered gaps and a word
   bank (the missing words plus one or two extra words that do not fit). Pairs write 1, 2, 3... on paper while the time bar
   runs. Then students come to the board: tap a word in the bank, then tap its gap. Right: it stays. Wrong: it jumps back.
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-12-19).
   texts[level]: { id, unit, title, text, extra }
     text  = the text; put [brackets] round each missing word (4-6 gaps). Other right answers after | : [if|whether].
     extra = one or two words for the bank that fit no gap (comma between).
   Words come only from units every group at the level has been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.gapfill = [
  /* ---------- 0. Beginner (A1): Unit 2 My Family, Unit 3 My Home, Unit 4 My Things ---------- */
  {
    texts: [
      { id: 'gf0-1219-home', unit: 'Unit 3 · My Home', title: 'Welcome to my home!',
        text: "Welcome to my home! [There's] a big kitchen. [There are] two bedrooms. My bed is [in] my bedroom. My phone is [on] the table. Our living room [is] small but nice.", extra: 'are' },
      { id: 'gf0-1219-room', unit: 'Unit 3 · My Home', title: 'My room',
        text: "This is my room. It's [got] blue walls. I've got a guitar and a [clock]. My sister [has] got two pet fish. My brothers [have] got a computer. I've [also] got a desk.", extra: 'is' },
      { id: 'gf0-1219-lost', unit: 'Unit 4 · My Things', title: 'Lost property',
        text: "A: Good morning. Can I help you? B: [Have] you got my pencil? A: What [colour] is it? B: It's red. A: Is it new [or] old? B: It's new. A: Is [this] your pencil? B: Yes, it [is]! Thank you!", extra: 'Has, got' },
      { id: 'gf0-1219-feel', unit: 'Unit 2 · My Family', title: 'How are you?',
        text: "Bella: [Are] you hungry, Sue? Sue: No, I'm not. I'm [tired]. I want my bed! Bella: Is Oscar bored? Sue: No, he [isn't]. He's [hungry]. He wants chocolate! Bella: Is your mum happy? Sue: Yes, she [is].", extra: 'Is, am' }
    ]
  },
  /* ---------- 1. Elementary (A2): Unit 16 Amazing Animals, Unit 17 What Are You Watching? ---------- */
  {
    texts: [
      { id: 'gf1-1219-match', unit: 'Unit 17 · What Are You Watching?', title: 'The big match',
        text: "This Saturday Charlie is going [to] watch the match. It's [live] on Channel 6. Ella [isn't] going to watch it at home. She's [going] to watch it at Charlie's house, because his TV has a much bigger [screen].", extra: "record, aren't" },
      { id: 'gf1-1219-talent', unit: 'Unit 17 · What Are You Watching?', title: 'Talent shows',
        text: 'Talent shows are very popular. Singers and dancers perform on a [stage]. The [audience] watches in the studio. Three [judges] choose the best performers. The person in second place is the [runner-up]. The [winner] gets a big prize.', extra: 'fan, channel' },
      { id: 'gf1-1219-guide', unit: 'Unit 16 · Amazing Animals', title: 'Animal helpers',
        text: 'Guide dogs help [blind] people. They travel with them in taxis and help them get [on] and off buses. Some dogs can [pick] up the phone. In Italy, lifeguard dogs [jump] from helicopters and save people in the sea. Their training takes three [years].', extra: 'turn, off' },
      { id: 'gf1-1219-purse', unit: 'Unit 16 · Amazing Animals', title: "Martha's purse",
        text: 'One day, while Martha was walking down the street, her purse [fell] out of her handbag. A little dog [was] following her. It picked [up] the purse. Later, Martha was [looking] for her purse [when] the little dog gave it back to her.', extra: 'were, falling' }
    ]
  },
  /* ---------- 2. Pre-Intermediate (B1): Unit 17 Talented, Unit 18 The World of Work ---------- */
  {
    texts: [
      { id: 'gf2-1219-piano', unit: 'Unit 17 · Talented', title: 'My piano story',
        text: 'My mum always [told|asked] me to practise the piano. She [reminded] me not to forget my lessons. My teacher [advised] me to play in a competition. At first I said no, but my friends [persuaded] me to try. Before the show, my dad warned me [not] to be late.', extra: "said, don't" },
      { id: 'gf2-1219-taylor', unit: 'Unit 17 · Talented', title: 'A short biography',
        text: 'Taylor Swift was born in 1989. [At] the age of 14, she moved to Nashville. She made her first album when she was 16. [As] soon as it came out, it was a hit. [By] the time she was 20, she was famous. [Nowadays] she gives [colourful] concerts all over the world.', extra: 'painful, In' },
      { id: 'gf2-1219-takeover', unit: 'Unit 18 · The World of Work', title: 'Takeover Challenge',
        text: "Every year, young people in England take over adults' [jobs] for a day. Sophie was a head [teacher]. She said there were too many long [meetings]. Simon trained with professional players as a football [coach]. Alexandra was a [politician] and had no time for lunch.", extra: 'lawyer, offices' },
      { id: 'gf2-1219-ifjob', unit: 'Unit 18 · The World of Work', title: 'Dream jobs',
        text: "If I [were] a journalist, I'd write about fashion. If I had a weekend job, I [would|'d] save money. My brother [would] be a vet if he [didn't] hate blood. What would you do if you [could] do any job for a day?", extra: 'will, can' }
    ]
  },
  /* ---------- 3. Intermediate (B1+): Unit 17 Getting the Message, Unit 18 We Love Celebs! ---------- */
  {
    texts: [
      { id: 'gf3-1219-interview', unit: 'Unit 17 · Getting the Message', title: 'The interview',
        text: 'Yesterday a reporter interviewed me. She asked me [if|whether] I often wrote emails. Then she wanted to know how many messages I [sent] every day. She asked [whether|if] I had ever lost my phone. Finally, she asked me why I [hadn\'t] bought a new laptop.', extra: 'send, did' },
      { id: 'gf3-1219-done', unit: 'Unit 18 · We Love Celebs!', title: 'Busy celebs',
        text: 'Celebrities rarely do things themselves. They have their hair [cut] every week and have their food [delivered]. One singer had his car [stolen] last year. Fans often [have] their photos taken with stars, or their shirts [signed].', extra: 'cutting, steal' },
      { id: 'gf3-1219-model', unit: 'Unit 18 · We Love Celebs!', title: 'Is it easy to be a model?',
        text: "[According] to the article, being a model isn't easy. Models often work late [because] of photo shoots. [Besides] travelling a lot, they rarely see their families. [Despite] this, many young people dream of the job. Agencies won't hire you [unless] you are very professional.", extra: 'Although, instead' },
      { id: 'gf3-1219-fans', unit: 'Unit 18 · We Love Celebs!', title: 'Fans',
        text: 'Some fans are [mad] about their idols. They [camped] out all night to see their favourite singer. She was [delighted] and spent hours taking selfies with them. But some reporters are [rude] and follow celebrities everywhere. Stars need their private [life] too.', extra: 'shy, lonely' }
    ]
  },
  /* ---------- 4-6. IELTS: no groups yet ---------- */
  { texts: [] }, { texts: [] }, { texts: [] }
];

WU.content.gapfillScreen = {
  shared: {
    id: 'gapfill-screen',
    tag: 'FILL THE GAPS', unitShow: true,
    task: 'Read the text. Write the missing words on paper: 1, 2, 3...',
    readSec: 90,
    bankLabel: 'WORDS',
    place: 'Come to the board! Tap a word, then tap its gap.',
    right: 'RIGHT!', wrong: 'TRY AGAIN!',
    extraNote: 'Careful: some words do not fit anywhere!',
    done: 'All the gaps are full! Read the text aloud.',
    demo: 'TEACHER DEMO: together!', demoShow: false
  },
  levels: [
    { readSec: 120, demoShow: true, extraNote: 'One word does not fit!' },
    { readSec: 100, demoShow: true },
    { readSec: 90 },
    { readSec: 80 },
    { readSec: 70 },
    { readSec: 60 },
    { readSec: 60 }
  ]
};
