/* Warm Up: NEW YEAR themed content (occasion id 'newyear', see content/themes.js). Live Dec 25-31.
   Adds items with theme: 'newyear' to the games' lists, per level (0 = Beginner, 1 = Elementary, 2 = Pre-Intermediate,
   3 = Intermediate). Same item formats and permanent-id rules as each game's own content file.
   Language: taught material + a few theme words (New Year tree, fireworks, present, snowman, midnight, wish, party).
   Re-checked 2026-12-19 against what every group has been taught by then (safe for Dec 25-31; no classes Dec 29 - Jan 3):
   - Beginner (Beginner 14:00 Mon/Wed/Fri: Units 0-4): be, have got (+ / - / ?), there is / there are + in / on, this / that,
     colours, numbers, months, family, feelings, classroom, home and Unit 4 things, adjectives (big / small, new / old...),
     my / your / our / their, 's. No present simple (I like), can or past ("cold" and "please" are not taught either), so
     Tug of War and Four Zones items carry their own frames instead of the level frame "I like ___.".
   - Elementary (up to Unit 17): past simple and past continuous, should, comparatives / superlatives, be going to.
   - Pre-Intermediate (up to Unit 18) and Intermediate (up to Unit 18): no "gadget", "decorate", "countdown", "wrapping paper", "handmade".
   - Pre-Intermediate and Intermediate: Hot Seat words have banned words like the level's own list (banN 1 / 2).
   - Intermediate: "promise" (Unit 17) instead of the untaught "resolution"; second conditional instead of "would rather". */
(function () {
  var T = 'newyear', C = WU.content;
  function add(game, list, level, items) { items.forEach(function (it) { it.theme = T; C[game][level][list].push(it); }); }

  /* ---------- 0. Beginner ---------- */
  add('bomb', 'cats', 0, [
    { id: 'ny-a1-c-things', name: 'New Year things', tag: 'newyear', icon: 'ny-tree', frame: "It's ___.", examples: ['ny-tree', 'fireworks', 'present', 'snowman'] },
    { id: 'ny-a1-c-party-food', name: 'New Year tree colours', tag: 'colour', icon: 'ny-tree', frame: 'My New Year tree is ___.', examples: ['c-green', 'c-red', 'c-white', 'c-yellow'] },
    { id: 'ny-a1-c-presents', name: 'Presents for my family', tag: 'bag', icon: 'present', frame: "It's ___.", examples: ['watch', 'scarf', 'wallet', 'chocolate'] },
    { id: 'ny-a1-c-winter', name: 'Clothes for my snowman', tag: 'cold', icon: 'snowman', frame: 'My snowman has got ___.', examples: ['scarf', 'gloves', 'hat', { w: 'coat', art: 'a', pic: 'jacket' }] }
  ]);
  // Theme words + taught Unit 1 / Unit 4 things (ids kept from the first version: star, cake... now show taught words).
  add('hotseat', 'words', 0, [
    { id: 'ny-a1-h-ny-tree', pic: 'ny-tree' },
    { id: 'ny-a1-h-fireworks', pic: 'fireworks' },
    { id: 'ny-a1-h-present', pic: 'present' },
    { id: 'ny-a1-h-snowman', pic: 'snowman' },
    { id: 'ny-a1-h-star', pic: 'scarf' },
    { id: 'ny-a1-h-cake', pic: 'gloves' },
    { id: 'ny-a1-h-candle', pic: 'hat' },
    { id: 'ny-a1-h-balloon', pic: 'chocolate' },
    { id: 'ny-a1-h-snow', text: 'coat', pic: 'jacket' },
    { id: 'ny-a1-h-clock', pic: 'watch' }
  ]);
  add('tug', 'topics', 0, [
    { id: 'ny-a1-t-cake-vs-sweets', left: 'chocolate', leftPic: 'chocolate', right: 'an orange', rightPic: 'orange', frame: '___ is nice!' },
    { id: 'ny-a1-t-snow-vs-sun', left: 'fireworks', leftPic: 'fireworks', right: 'snowmen', rightPic: 'snowman', frame: '___ are nice!' },
    { id: 'ny-a1-t-presents-vs-parties', left: 'presents', leftPic: 'present', right: 'parties', rightPic: 'balloon', frame: '___ are nice!' }
  ]);
  add('standup', 'sentences', 0, [
    { id: 'ny-a1-s-like-snow', text: "Stand up if you're happy today.", pic: 'balloon', follow: "I'm happy and ___." },
    { id: 'ny-a1-s-tree-at-home', text: "Stand up if your family has got a New Year tree.", pic: 'ny-tree', follow: 'Our tree is ___.' },
    { id: 'ny-a1-s-like-presents', text: "Stand up if you've got a present for your family.", pic: 'present', follow: "It's ___." },
    { id: 'ny-a1-s-like-cake', text: 'Stand up if your birthday is in December.', pic: 'cake', follow: "I'm ___." }
  ]);
  add('zones', 'questions', 0, [
    { id: 'ny-a1-z-winter-thing', q: "New Year: what's number 1?", a1: 'a New Year tree', p1: 'ny-tree', a2: 'a snowman', p2: 'snowman', a3: 'fireworks', p3: 'fireworks', a4: 'presents', p4: 'present', frame: 'Number 1: ___!' },
    { id: 'ny-a1-z-party-food', q: "Party: what's number 1?", a1: 'chocolate', p1: 'chocolate', a2: 'bananas', p2: 'banana', a3: 'oranges', p3: 'orange', a4: 'apples', p4: 'apple', frame: 'Number 1: ___!' },
    { id: 'ny-a1-z-tree-colour', q: 'What colour is your New Year tree?', a1: 'green', p1: 'c-green', a2: 'white', p2: 'c-white', a3: 'red', p3: 'c-red', a4: 'blue', p4: 'c-blue', frame: 'My New Year tree is ___.' }
  ]);

  /* ---------- 1. Elementary ---------- */
  add('bomb', 'cats', 1, [
    { id: 'ny-a2-c-eve', name: 'Things people do at a New Year party' },
    { id: 'ny-a2-c-got-last-year', name: 'Presents you got last year' },
    { id: 'ny-a2-c-winter', name: 'Things you see in winter' },
    { id: 'ny-a2-c-food', name: 'New Year food in Uzbekistan' }
  ]);
  add('hotseat', 'words', 1, ['present', 'fireworks', 'New Year tree', 'snowman', 'midnight', 'party', 'winter', 'holiday', 'cake', 'family'].map(function (w) { return { id: 'ny-a2-h-' + w.replace(/\s+/g, '-').toLowerCase(), text: w }; }));
  add('tug', 'topics', 1, [
    { id: 'ny-a2-t-home-vs-restaurant', left: 'New Year at home', leftPic: 'house', right: 'New Year in a restaurant', rightPic: 'pizza' },
    { id: 'ny-a2-t-giving-vs-getting', left: 'giving presents', leftPic: 'present', right: 'getting presents', rightPic: 'present' },
    { id: 'ny-a2-t-fireworks-vs-tv', left: 'watching fireworks', leftPic: 'fireworks', right: 'watching TV', rightPic: 'TV' }
  ]);
  add('standup', 'sentences', 1, [
    { id: 'ny-a2-s-got-present', text: 'Stand up if you got a present last New Year.', pic: 'present', follow: 'I got ___.' },
    { id: 'ny-a2-s-midnight', text: 'Stand up if you went to bed after midnight last New Year.', pic: 'clock', follow: 'I went to bed at ___.' },
    { id: 'ny-a2-s-buying', text: 'Stand up if you were watching fireworks at midnight last New Year.', pic: 'fireworks', follow: 'I was with ___.' },
    { id: 'ny-a2-s-snowman', text: 'Stand up if you made a snowman last winter.', pic: 'snowman', follow: 'I made it with ___.' }
  ]);
  add('zones', 'questions', 1, [
    { id: 'ny-a2-z-best-present', q: 'Best New Year present?', a1: 'a phone', p1: 'phone', a2: 'clothes', p2: 'T-shirt', a3: 'a book', p3: 'book', a4: 'money', p4: 'money' },
    { id: 'ny-a2-z-eve', q: 'Best way to celebrate New Year?', a1: 'at home with family', p1: 'family', a2: 'at a party', p2: 'balloon', a3: 'outside, watching fireworks', p3: 'fireworks', a4: 'sleeping', p4: 'bed' },
    { id: 'ny-a2-z-winter', q: 'Best winter activity?', a1: 'making a snowman', p1: 'snowman', a2: 'drinking hot tea', p2: 'tea', a3: 'watching films', p3: 'TV', a4: 'playing games', p4: 'a-games' }
  ]);

  /* ---------- 2. Pre-Intermediate ---------- */
  add('bomb', 'cats', 2, [
    { id: 'ny-a2p-c-next-year', name: 'Things you want to do next year' },
    { id: 'ny-a2p-c-done-this-year', name: 'Things you have done this year' },
    { id: 'ny-a2p-c-teacher-present', name: 'Good New Year presents for a teacher' },
    { id: 'ny-a2p-c-traditions', name: 'New Year traditions in Uzbekistan' }
  ]);
  add('hotseat', 'words', 2, [
    { id: 'ny-a2p-h-fireworks', text: 'fireworks', banned: 'sky, night, colours' },
    { id: 'ny-a2p-h-midnight', text: 'midnight', banned: 'twelve, night, clock' },
    { id: 'ny-a2p-h-present', text: 'present', banned: 'give, birthday, box' },
    { id: 'ny-a2p-h-new-year-tree', text: 'New Year tree', banned: 'green, lights, December' },
    { id: 'ny-a2p-h-countdown', text: 'snowman', banned: 'snow, white, winter' },
    { id: 'ny-a2p-h-party', text: 'party', banned: 'music, dance, friends' },
    { id: 'ny-a2p-h-holiday', text: 'holiday', banned: 'school, work, travel' },
    { id: 'ny-a2p-h-wish', text: 'wish', banned: 'want, hope, future' },
    { id: 'ny-a2p-h-celebrate', text: 'celebrate', banned: 'party, birthday, happy' },
    { id: 'ny-a2p-h-grandfather-frost', text: 'Grandfather Frost', banned: 'presents, beard, children' }
  ]);
  add('tug', 'topics', 2, [
    { id: 'ny-a2p-t-party-vs-quiet', left: 'a big party', leftPic: 'balloon', right: 'a quiet night at home', rightPic: 'house' },
    { id: 'ny-a2p-t-real-vs-plastic', left: 'a real New Year tree', leftPic: 'ny-tree', right: 'a plastic New Year tree', rightPic: 'ny-tree' },
    { id: 'ny-a2p-t-money-vs-gift', left: 'money as a present', leftPic: 'money', right: 'a present you choose', rightPic: 'present' }
  ]);
  add('standup', 'sentences', 2, [
    { id: 'ny-a2p-s-bought', text: 'Stand up if you have already bought New Year presents.', pic: 'present', follow: 'I have bought ___ for ___.' },
    { id: 'ny-a2p-s-other-city', text: 'Stand up if you have ever celebrated New Year in another city.', pic: 'city', follow: 'I celebrated in ___.' },
    { id: 'ny-a2p-s-midnight', text: 'Stand up if you are going to stay up until midnight.', pic: 'clock', follow: "At midnight I'm going to ___." },
    { id: 'ny-a2p-s-wish', text: 'Stand up if you have already made a New Year wish.', pic: 'star', follow: 'My wish is ___.' }
  ]);
  add('zones', 'questions', 2, [
    { id: 'ny-a2p-z-tradition', q: 'Best New Year tradition?', a1: 'fireworks', p1: 'fireworks', a2: 'a family dinner', p2: 'family', a3: 'presents', p3: 'present', a4: 'watching TV', p4: 'TV' },
    { id: 'ny-a2p-z-next-year', q: 'Next year, I want to...', a1: 'learn something new', p1: 'book', a2: 'travel', p2: 'plane', a3: 'do more sport', p3: 'football', a4: 'make new friends', p4: 'family' },
    { id: 'ny-a2p-z-present', q: 'Best New Year present?', a1: 'a trip', p1: 'plane', a2: 'clothes', p2: 'T-shirt', a3: 'a new phone', p3: 'phone', a4: 'money', p4: 'money' }
  ]);

  /* ---------- 3. Intermediate ---------- */
  add('bomb', 'cats', 3, [
    { id: 'ny-b1-c-lottery', name: 'What you would do if you won a New Year lottery' },
    { id: 'ny-b1-c-family-traditions', name: 'New Year traditions in your family' },
    { id: 'ny-b1-c-promises', name: 'Things people promise to do in the new year' },
    { id: 'ny-b1-c-used-to-believe', name: 'Things you used to believe about New Year as a child' }
  ]);
  add('hotseat', 'words', 3, [
    { id: 'ny-b1-h-new-year-resolution', text: 'New Year party', banned: 'music, friends, midnight' },
    { id: 'ny-b1-h-fireworks', text: 'fireworks', banned: 'sky, night, colours' },
    { id: 'ny-b1-h-countdown', text: 'New Year wish', banned: 'want, hope, future' },
    { id: 'ny-b1-h-midnight', text: 'midnight', banned: 'twelve, night, clock' },
    { id: 'ny-b1-h-celebration', text: 'celebration', banned: 'party, celebrate, happy' },
    { id: 'ny-b1-h-tradition', text: 'tradition', banned: 'old, every year, family' },
    { id: 'ny-b1-h-grandfather-frost', text: 'Grandfather Frost', banned: 'presents, beard, children' },
    { id: 'ny-b1-h-new-year-s-eve', text: "New Year's Eve", banned: 'December, night, midnight' },
    { id: 'ny-b1-h-wrapping-paper', text: 'present', banned: 'give, birthday, box' },
    { id: 'ny-b1-h-winter-holiday', text: 'winter holiday', banned: 'school, cold, January' }
  ]);
  add('tug', 'topics', 3, [
    { id: 'ny-b1-t-family-vs-friends', left: 'celebrating with family', leftPic: 'family', right: 'celebrating with friends', rightPic: 'balloon' },
    { id: 'ny-b1-t-resolutions-vs-moment', left: 'making promises for the new year', leftPic: 'book', right: 'just enjoying the moment', rightPic: 'fireworks' },
    { id: 'ny-b1-t-expensive-vs-handmade', left: 'expensive presents', leftPic: 'money', right: 'presents you make yourself', rightPic: 'present' }
  ]);
  add('standup', 'sentences', 3, [
    { id: 'ny-b1-s-used-to-believe', text: 'Stand up if you used to believe in Grandfather Frost.', pic: 'present', follow: 'I used to think ___.' },
    { id: 'ny-b1-s-beach', text: 'Stand up if you would celebrate New Year on a beach if you could.', pic: 'beach', follow: "If I could, I'd celebrate in ___ because ___." },
    { id: 'ny-b1-s-kept-resolution', text: 'Stand up if you have ever kept a promise you made at New Year.', pic: 'book', follow: 'I promised to ___.' },
    { id: 'ny-b1-s-decided', text: "Stand up if you have already decided what to do on New Year's Eve.", pic: 'clock', follow: "I'm going to ___." }
  ]);
  add('zones', 'questions', 3, [
    { id: 'ny-b1-z-important', q: 'Most important part of New Year?', a1: 'family', p1: 'family', a2: 'food', p2: 'cake', a3: 'presents', p3: 'present', a4: 'midnight', p4: 'clock' },
    { id: 'ny-b1-z-resolution', q: 'Best promise to make for the new year?', a1: 'learn a language', p1: 'book', a2: 'exercise more', p2: 'football', a3: 'save money', p3: 'money', a4: 'spend less time online', p4: 'phone' },
    { id: 'ny-b1-z-where', q: 'If you could, where would you celebrate?', a1: 'in the mountains', p1: 'mountain', a2: 'on a beach', p2: 'beach', a3: 'in a big city', p3: 'city', a4: 'at home', p4: 'house' }
  ]);
})();
