/* Warm Up: content for CLUE BY CLUE (reading + vocabulary). A word from the taught units hides behind five written
   clues, from vague to easy. The clues appear one by one; the fewer clues the class needs, the more points (5, 4, 3...).
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-11-28; topped up 2026-12-19).
   cards[level]: { id, word, unit, pic, c1 ... c5 }
     word = the answer. pic = optional picture (library id), shown with the answer where the level shows pictures.
     c1 ... c5 = the clues, hardest first (empty = not used; at least 2). unit = the taught unit (tag).
   Clues use only words the group has been taught. id is PERMANENT: never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.clues = [
  /* ---------- 0. Beginner (A1): Unit 11 My Digital Life, Unit 12 Working Life; Unit 0 In the Classroom, Unit 1 All About Me, Unit 2 My Family, Unit 4 My Things p.28-29 (added 2026-12-12); Unit 2 feelings, Unit 3 My Home, Unit 4 My Things p.30-31 (added 2026-12-19) ---------- */
  {
    cards: [
      { id: 'a1-cb-firefighter', word: 'firefighter', unit: 'Unit 12 · Working Life', pic: 'firefighter',
        c1: "It's a job.", c2: 'This person wears special clothes.', c3: 'This person often works at night.', c4: 'This person drives a big red lorry.', c5: 'This person helps when there is a fire.' },
      { id: 'a1-cb-farmer', word: 'farmer', unit: 'Unit 12 · Working Life', pic: 'farmer',
        c1: "It's a job.", c2: 'This person works outside.', c3: 'This person gets up very early.', c4: 'This person has cows and chickens.', c5: 'This person grows food.' },
      { id: 'a1-cb-journalist', word: 'journalist', unit: 'Unit 12 · Working Life', pic: '',
        c1: "It's a job.", c2: 'This person often uses a laptop.', c3: 'This person talks to a lot of people.', c4: 'This person works for a newspaper.', c5: 'This person writes news stories.' },
      { id: 'a1-cb-photographer', word: 'photographer', unit: 'Unit 12 · Working Life', pic: 'camera',
        c1: "It's a job.", c2: 'This person travels a lot.', c3: 'This person often works outside.', c4: 'This person always has a camera.', c5: 'This person takes pictures.' },
      { id: 'a1-cb-spoon', word: 'spoon', unit: 'Unit 12 · Working Life', pic: 'spoon',
        c1: "It's in a café.", c2: "It's on the table.", c3: "It's small.", c4: 'You put it in your tea.', c5: 'You eat soup with it.' },
      { id: 'a1-cb-smartphone', word: 'smartphone', unit: 'Unit 11 · My Digital Life', pic: 'phone',
        c1: "It's technology.", c2: "It's small.", c3: 'You can take photos with it.', c4: 'You can send texts with it.', c5: 'You can phone your family with it.' },
      { id: 'a1-cb-fitness-tracker', word: 'fitness tracker', unit: 'Unit 11 · My Digital Life', pic: 'watch',
        c1: "It's technology.", c2: "It's very small.", c3: 'You wear it every day.', c4: "It's good for sport.", c5: 'It counts your steps.' },
      { id: 'a1-cb-concert', word: 'concert', unit: 'Unit 11 · My Digital Life', pic: 'microphone',
        c1: "It's entertainment.", c2: 'There are a lot of people.', c3: 'Fans love it.', c4: 'A band plays songs.', c5: 'You go to it and see people making music.' },
      { id: "a1-cb-ruler", word: "ruler", unit: "Unit 0 · In the Classroom", pic: "ruler", c1: "It's in the classroom.", c2: "It's on my desk.", c3: "It's in my pencil case.", c4: "It isn't a pen or a pencil.", c5: "R - U - L - E - R" },
      { id: "a1-cb-apple", word: "apple", unit: "Unit 0 · In the Classroom", pic: "apple", c1: "It's in my bag.", c2: "It's red or green.", c3: "It isn't an orange.", c4: "It's an ... A - P - P ...", c5: "A - P - P - L - E" },
      { id: "a1-cb-pencil-case", word: "pencil case", unit: "Unit 0 · In the Classroom", pic: "pencil", c1: "It's in my bag.", c2: "It's red, blue or black.", c3: "My pens are in it.", c4: "My pencils are in it too.", c5: "It's a pencil ___." },
      { id: "a1-cb-camera", word: "camera", unit: "Unit 1 · All About Me", pic: "camera", c1: "I've got one in my bag.", c2: "It's black.", c3: "It isn't a phone.", c4: "It's for photos.", c5: "C - A - M - E - R - A" },
      { id: "a1-cb-mexico", word: "Mexico", unit: "Unit 1 · All About Me", pic: "", c1: "It's a country.", c2: "It isn't Spain.", c3: "Bella is from this country.", c4: "The nationality is Mexican.", c5: "M - E - X - I - C - O" },
      { id: "a1-cb-brother", word: "brother", unit: "Unit 2 · My Family", pic: "brother", c1: "He's in my family.", c2: "He isn't my dad.", c3: "He's a boy.", c4: "He's my mum's son, but he isn't me!", c5: "Oscar is Ruby's ___." },
      { id: "a1-cb-baby", word: "baby", unit: "Unit 2 · My Family", pic: "baby", c1: "He or she is in my family.", c2: "He or she is very hungry!", c3: "He or she is tired too.", c4: "Oscar is one. He's a ___.", c5: "B - A - B - Y" },
      { id: "a1-cb-cold", word: "cold", unit: "Unit 2 · My Family", pic: "cold", c1: "It's a feeling.", c2: "It's December.", c3: "I've got a coat, a hat and gloves.", c4: "I'm not hot. I'm ___.", c5: "C - O - L - D" },
      { id: "a1-cb-gloves", word: "gloves", unit: "Unit 4 · My Things", pic: "gloves", c1: "They're clothes.", c2: "They're in my bag.", c3: "They're black or brown.", c4: "I've got a hat, a scarf and ___.", c5: "G - L - O - V - E - S" },
      { id: "a1-cb-water-bottle", word: "water bottle", unit: "Unit 4 · My Things", pic: "bottle", c1: "It's in my bag.", c2: "It's blue.", c3: "It isn't a banana.", c4: "Water is in it.", c5: "It's a water ___." },
      { id: "a1-cb-1219-tired", word: "tired", unit: "Unit 2 \u00b7 My Family", pic: "bed", c1: "It's a feeling.", c2: "I'm not happy and I'm not sad.", c3: "I'm not hungry.", c4: "My bed, please!", c5: "T - I - R - E - D" },
      { id: "a1-cb-1219-funny", word: "funny", unit: "Unit 2 \u00b7 My Family", pic: "", c1: "It's a word for a person or a film.", c2: "He's my friend. He's nice.", c3: "He isn't sad and he isn't bored.", c4: "Ha ha ha! You're ___!", c5: "F - U - N - N - Y" },
      { id: "a1-cb-1219-bathroom", word: "bathroom", unit: "Unit 3 \u00b7 My Home", pic: "bath", c1: "It's a room.", c2: "It's in my house or flat.", c3: "It's small.", c4: "There's a shower in it.", c5: "There's a bath in it." },
      { id: "a1-cb-1219-clock", word: "clock", unit: "Unit 3 \u00b7 My Home", pic: "clock", c1: "It's in my bedroom.", c2: "It's on the wall.", c3: "It's round.", c4: "It's got numbers: 1, 2, 3... 12.", c5: "C - L - O - C - K" },
      { id: "a1-cb-1219-window", word: "window", unit: "Unit 3 \u00b7 My Home", pic: "window", c1: "It's in every room.", c2: "It's in the wall.", c3: "There are two in my bedroom.", c4: "It isn't a door.", c5: "W - I - N - D - O - W" },
      { id: "a1-cb-1219-dirty", word: "dirty", unit: "Unit 4 \u00b7 My Things", pic: "", c1: "It's a word for my things.", c2: "It isn't a colour.", c3: "My football is old.", c4: "It isn't clean.", c5: "D - I - R - T - Y" },
      { id: "a1-cb-1219-long", word: "long", unit: "Unit 4 \u00b7 My Things", pic: "scarf", c1: "It's a word for my things.", c2: "It isn't a colour.", c3: "My scarf is red and it's ___.", c4: "It isn't short.", c5: "L - O - N - G" },
      { id: "a1-cb-1219-pencil", word: "pencil", unit: "Unit 4 \u00b7 My Things", pic: "pencil", c1: "It's small.", c2: "It's long and it's yellow.", c3: "Have you got a ___? Yes, I have.", c4: "It's in my pencil case. It isn't a pen.", c5: "P - E - N - C - I - L" }
    ]
  },
  /* ---------- 1. Elementary (A2): Unit 11 Eating Out, Unit 12 The Latest Technology, Unit 13 Healthy Bodies (added 2026-12-05), Unit 15 Mysteries in Nature, Unit 16 Amazing Animals Part 1 (added 2026-12-12), Unit 16 Part 2, Unit 17 What Are You Watching? (added 2026-12-19) ---------- */
  {
    cards: [
      { id: "a2-cb-hospital", word: "hospital", unit: "Unit 13 · Healthy Bodies", pic: "hospital", c1: "It's a place.", c2: "It's open day and night.", c3: "There are a lot of beds in it.", c4: "Doctors and nurses work there.", c5: "You go there when you've got a broken arm." },
      { id: "a2-cb-trainers", word: "trainers", unit: "Unit 13 · Healthy Bodies", pic: "shoes", c1: "You wear them.", c2: "There are two of them.", c3: "They are good for sport.", c4: "You should get good ones before you go running.", c5: "They are shoes for sport." },
      { id: "a2-cb-temperature", word: "temperature", unit: "Unit 13 · Healthy Bodies", pic: "thermometer", c1: "You can have it when you are ill.", c2: "It's a number.", c3: "You should go to bed and drink a lot of water.", c4: "Your body is very hot.", c5: "I've got a ___. I'm very hot." },
      { id: 'a2-cb-dessert', word: 'dessert', unit: 'Unit 11 · Eating Out', pic: 'cake',
        c1: "It's a word about food.", c2: 'You usually have it at the end of a meal.', c3: 'It comes after the main course.', c4: "It's often sweet.", c5: 'Ice cream and cake are examples.' },
      { id: 'a2-cb-lemonade', word: 'lemonade', unit: 'Unit 11 · Eating Out', pic: 'lemon',
        c1: "It's a drink.", c2: "It's a soft drink.", c3: "It's cold and sweet.", c4: "It's often yellow.", c5: 'People make it with lemons, water and sugar.' },
      { id: 'a2-cb-noodles', word: 'noodles', unit: 'Unit 11 · Eating Out', pic: 'noodles',
        c1: "It's food.", c2: 'You can buy it at a street food stall.', c3: "It's long and thin.", c4: 'People often eat it in China and Japan.', c5: 'You often eat it from a bowl.' },
      { id: 'a2-cb-strawberry', word: 'strawberry', unit: 'Unit 11 · Eating Out', pic: 'strawberry',
        c1: "It's food.", c2: "It's a fruit.", c3: "It's small and sweet.", c4: "It's red.", c5: 'People often eat it with cream.' },
      { id: 'a2-cb-printer', word: 'printer', unit: 'Unit 12 · The Latest Technology', pic: '',
        c1: "It's technology.", c2: "It's in an office or at home.", c3: 'It works with a computer.', c4: "It's bigger than a keyboard.", c5: 'It puts your work on paper.' },
      { id: 'a2-cb-headphones', word: 'headphones', unit: 'Unit 12 · The Latest Technology', pic: '',
        c1: "It's technology.", c2: 'You wear them on your head.', c3: 'They are quieter than a speaker.', c4: 'People use them on the bus.', c5: 'You listen to music with them.' },
      { id: 'a2-cb-keyboard', word: 'keyboard', unit: 'Unit 12 · The Latest Technology', pic: 'computer',
        c1: "It's technology.", c2: "It's part of a computer.", c3: 'It has a lot of letters.', c4: "It's next to the mouse.", c5: 'You type on it.' },
      { id: 'a2-cb-e-reader', word: 'e-reader', unit: 'Unit 12 · The Latest Technology', pic: 'book',
        c1: "It's technology.", c2: "It's smaller than a laptop.", c3: "It's lighter than a book.", c4: 'You can have hundreds of books in it.', c5: 'You read books on it.' },
      { id: "a2-cb-island", word: "island", unit: "Unit 15 · Mysteries in Nature", pic: "island", c1: "It's a geographical feature.", c2: "It can be long and wide.", c3: "You often go there by boat.", c4: "There are often beaches on it.", c5: "It's land with water all around it." },
      { id: "a2-cb-foggy", word: "foggy", unit: "Unit 15 · Mysteries in Nature", pic: "", c1: "It's a weather word.", c2: "It's an adjective.", c3: "When it's like this, you can't see very far.", c4: "Peter couldn't see Nessie because it was ___.", c5: "It's the adjective from fog." },
      { id: "a2-cb-loch", word: "loch", unit: "Unit 15 · Mysteries in Nature", pic: "", c1: "It's a Scottish word.", c2: "It's long, wide and deep.", c3: "Some people say a monster lives in one.", c4: "The most famous one is Loch Ness.", c5: "It means lake in Scotland." },
      { id: "a2-cb-bear", word: "bear", unit: "Unit 16 · Amazing Animals", pic: "bear", c1: "It's a wild animal.", c2: "It's big and strong.", c3: "It lives in forests and mountains.", c4: "It's often brown or black.", c5: "In the story, a mother one helped Jack." },
      { id: "a2-cb-elephant", word: "elephant", unit: "Unit 16 · Amazing Animals", pic: "elephant", c1: "It's a wild animal.", c2: "It's very big and heavy.", c3: "It's grey.", c4: "It can help people move heavy things.", c5: "It's got a very long nose." },
      { id: "a2-cb-rabbit", word: "rabbit", unit: "Unit 16 · Amazing Animals", pic: "rabbit", c1: "It's an animal.", c2: "It can be wild, a farm animal or a pet.", c3: "It's small and it can run fast.", c4: "It's got long ears.", c5: "It loves carrots." },
      { id: "a2-cb-1219-guide-dog", word: "guide dog", unit: "Unit 16 \u00b7 Amazing Animals", pic: "dog", c1: "It's an animal with a job.", c2: "It's very clever and always kind.", c3: "It can help people get on and off buses.", c4: "It can pick up the phone.", c5: "It helps a blind person." },
      { id: "a2-cb-1219-lifeguard", word: "lifeguard", unit: "Unit 16 \u00b7 Amazing Animals", pic: "", c1: "It's a job.", c2: "This person works at the beach or the swimming pool.", c3: "This person must swim fast.", c4: "In Italy, some dogs do this job too!", c5: "This person saves people in the water." },
      { id: "a2-cb-1219-cage", word: "cage", unit: "Unit 16 \u00b7 Amazing Animals", pic: "", c1: "It's a thing for pets.", c2: "Rabbits and mice often live in one.", c3: "You should clean it once a week.", c4: "Pets can't get out of it.", c5: "It's a small house for a pet." },
      { id: "a2-cb-1219-remote-control", word: "remote control", unit: "Unit 17 \u00b7 What Are You Watching?", pic: "TV", c1: "It's a thing in the living room.", c2: "It's small.", c3: "Everybody in the family wants it!", c4: "You can turn the TV on and off with it.", c5: "You change the channel with it." },
      { id: "a2-cb-1219-runner-up", word: "runner-up", unit: "Unit 17 \u00b7 What Are You Watching?", pic: "", c1: "It's a person in a competition.", c2: "This person didn't win.", c3: "This person was in the final.", c4: "This person sometimes gets a small prize.", c5: "This person came second." },
      { id: "a2-cb-1219-cartoon", word: "cartoon", unit: "Unit 17 \u00b7 What Are You Watching?", pic: "", c1: "It's a TV programme.", c2: "Children love it.", c3: "It's often funny.", c4: "Mickey Mouse is in one.", c5: "It's a film with drawings, not real people." }
    ]
  },
  /* ---------- 2. Pre-Intermediate (A2+): Unit 13 Mixed Feelings, Unit 14 On Screen, Unit 15 Digital Life (added 2026-12-05), Unit 16 Amazing Science, Unit 17 Talented Part 1 (added 2026-12-12), Unit 17 Part 2, Unit 18 The World of Work (added 2026-12-19) ---------- */
  {
    cards: [
      { id: "a2p-cb-password", word: "password", unit: "Unit 15 · Digital Life", pic: "", c1: "You need it every day, but nobody can see it.", c2: "It's a secret.", c3: "Some people use 123456, but that's a bad idea.", c4: "You shouldn't share it with anyone.", c5: "You type it to open your email or your phone." },
      { id: "a2p-cb-virus", word: "virus", unit: "Unit 15 · Digital Life", pic: "", c1: "Nobody wants one.", c2: "It can get into your phone or computer.", c3: "It can delete your photos and files.", c4: "You can get it from a bad website or email.", c5: "It's a program that makes your computer 'ill'." },
      { id: "a2p-cb-podcast", word: "podcast", unit: "Unit 15 · Digital Life", pic: "", c1: "You don't watch it.", c2: "Some people listen to it in the car or on the bus.", c3: "You can download it to your phone.", c4: "There are new episodes every week.", c5: "It's like a radio show that you can download." },
      { id: 'a2p-cb-exhausted', word: 'exhausted', unit: 'Unit 13 · Mixed Feelings', pic: '',
        c1: "It's an adjective.", c2: "It's a feeling.", c3: 'You might feel like this after a long day.', c4: 'You feel like this after a lot of sport.', c5: 'It means very, very tired.' },
      { id: 'a2p-cb-grateful', word: 'grateful', unit: 'Unit 13 · Mixed Feelings', pic: '',
        c1: "It's an adjective.", c2: "It's a positive feeling.", c3: 'You feel it when someone helps you.', c4: "You often say 'thank you' when you feel it.", c5: 'It means feeling thanks.' },
      { id: 'a2p-cb-embarrassed', word: 'embarrassed', unit: 'Unit 13 · Mixed Feelings', pic: '',
        c1: "It's an adjective.", c2: "It's a feeling.", c3: 'Your face might go red.', c4: 'You feel like this after a silly mistake in front of people.', c5: 'You feel like this when everyone laughs at your mistake.' },
      { id: 'a2p-cb-documentary', word: 'documentary', unit: 'Unit 14 · On Screen', pic: '',
        c1: "It's a genre.", c2: "It's usually on TV.", c3: "It's about real people, animals or places.", c4: 'You can learn a lot from it.', c5: 'It gives information about a subject.' },
      { id: 'a2p-cb-soap-opera', word: 'soap opera', unit: 'Unit 14 · On Screen', pic: '',
        c1: "It's a TV genre.", c2: "It's on TV every day or every week.", c3: 'It often goes on for years.', c4: "The characters' lives are full of problems.", c5: "It's a TV drama about people's daily lives." },
      { id: 'a2p-cb-period-drama', word: 'period drama', unit: 'Unit 14 · On Screen', pic: '',
        c1: "It's a TV and film genre.", c2: 'The actors wear clothes from another time.', c3: "It's often about rich families.", c4: "It isn't about today.", c5: 'It takes place in the past.' },
      { id: 'a2p-cb-chat-show', word: 'chat show', unit: 'Unit 14 · On Screen', pic: '',
        c1: "It's a TV genre.", c2: "It's often on TV in the evening.", c3: 'Famous people come to it as guests.', c4: 'They sit on a sofa and talk.', c5: 'Someone interviews guests.' },
      { id: 'a2p-cb-put-off', word: 'put off', unit: 'Unit 13 · Mixed Feelings', pic: '',
        c1: "It's a phrasal verb.", c2: 'Lots of students do it with their homework.', c3: "People do it with things they don't want to do.", c4: 'I always ___ my homework until Sunday night.', c5: 'It means: decide to do something later.' },
      { id: 'a2p-cb-extra', word: 'extra', unit: 'Unit 14 · On Screen', pic: '',
        c1: "It's a person.", c2: 'You can see this person in films.', c3: "This person doesn't usually speak.", c4: 'You often see this person behind the main actors.', c5: "It's a person in a film who isn't a main actor." },
      { id: "a2p-cb-scientist", word: "scientist", unit: "Unit 16 · Amazing Science", pic: "", c1: "It's a person.", c2: "This person carries out experiments.", c3: "Marie Curie and Einstein were famous ones.", c4: "Some of them win the Nobel Prize.", c5: "It's the person word from 'science'." },
      { id: "a2p-cb-stir", word: "stir", unit: "Unit 16 · Amazing Science", pic: "", c1: "It's a verb.", c2: "You do it in the kitchen and in experiments.", c3: "You usually use a spoon.", c4: "You do it to your coffee after you add sugar.", c5: "It means move a spoon round and round in a liquid." },
      { id: "a2p-cb-inventor", word: "inventor", unit: "Unit 16 · Amazing Science", pic: "", c1: "It's a person.", c2: "Taylor Wilson is a young one.", c3: "This person makes something new.", c4: "This person's new thing is called an invention.", c5: "It's the person word from 'invent'." },
      { id: "a2p-cb-gallery", word: "gallery", unit: "Unit 17 · Talented", pic: "", c1: "It's a place.", c2: "You can visit one in most big cities.", c3: "It's usually quiet inside.", c4: "Paintings and sculptures are shown there.", c5: "It's where art is shown." },
      { id: "a2p-cb-ghostwriter", word: "ghostwriter", unit: "Unit 17 · Talented", pic: "", c1: "It's a person.", c2: "This person's work is a secret.", c3: "Famous people sometimes pay this person.", c4: "This person writes a book for someone else.", c5: "Everyone thinks the celebrity wrote the book, but this person did." },
      { id: "a2p-cb-stunt-double", word: "stunt double", unit: "Unit 17 · Talented", pic: "", c1: "It's a person.", c2: "You see this person in films, but you don't know it.", c3: "This person has to be very brave.", c4: "Daniel Craig has got one.", c5: "This person does the dangerous actions instead of the lead actor." },
      { id: "a2p-cb-1219-peaceful", word: "peaceful", unit: "Unit 17 \u00b7 Talented", pic: "", c1: "It's an adjective.", c2: "It ends in -ful.", c3: "A quiet village in the mountains can be like this.", c4: "There's no noise and no fighting.", c5: "It's the adjective from 'peace'." },
      { id: "a2p-cb-1219-traditional", word: "traditional", unit: "Unit 17 \u00b7 Talented", pic: "", c1: "It's an adjective.", c2: "It ends in -al.", c3: "Plov is a ___ dish in Uzbekistan.", c4: "People have done it the same way for many years.", c5: "It's the adjective from 'tradition'." },
      { id: "a2p-cb-1219-stressful", word: "stressful", unit: "Unit 17 \u00b7 Talented", pic: "", c1: "It's an adjective.", c2: "Exams can be like this.", c3: "A job with too much work is often like this.", c4: "It ends in -ful.", c5: "It's the adjective from 'stress'." },
      { id: "a2p-cb-1219-vet", word: "vet", unit: "Unit 18 \u00b7 The World of Work", pic: "", c1: "It's a job.", c2: "You need a degree to do it.", c3: "It's usually well paid.", c4: "This person works with cats, dogs and horses.", c5: "It's a doctor for animals." },
      { id: "a2p-cb-1219-architect", word: "architect", unit: "Unit 18 \u00b7 The World of Work", pic: "", c1: "It's a job.", c2: "You need a degree to do it.", c3: "This person often works in an office.", c4: "This person draws plans on a computer.", c5: "This person designs buildings." },
      { id: "a2p-cb-1219-babysitter", word: "babysitter", unit: "Unit 18 \u00b7 The World of Work", pic: "", c1: "It's a job.", c2: "Many teenagers do it as a weekend job.", c3: "This person often works in the evening.", c4: "This person works when parents go out.", c5: "This person looks after children." }
    ]
  },
  /* ---------- 3. Intermediate (B1): Unit 13 #NoFilter, Unit 14 Let's Cook!, Unit 15 City or Country? (added 2026-12-05), Unit 16 Lights, Camera, Action!, Unit 17 Getting the Message Part 1 (added 2026-12-12), Unit 17 Part 2, Unit 18 We Love Celebs! (added 2026-12-19) ---------- */
  {
    cards: [
      { id: "b1-cb-pollution", word: "pollution", unit: "Unit 15 · City or Country?", pic: "", c1: "It's a problem in many places.", c2: "Cars and factories cause it.", c3: "It can make people ill.", c4: "There's usually more of it in the city than in the country.", c5: "It's dirty air, water or land." },
      { id: "b1-cb-valley", word: "valley", unit: "Unit 15 · City or Country?", pic: "", c1: "It's part of the natural world.", c2: "You often find a river in it.", c3: "Farmers often grow crops there.", c4: "There are hills or mountains on both sides.", c5: "It's the low land between mountains." },
      { id: "b1-cb-street-lights", word: "street lights", unit: "Unit 15 · City or Country?", pic: "", c1: "They're part of the artificial world.", c2: "You see them in every city.", c3: "They're tall and made of metal.", c4: "They're turned on when it gets dark.", c5: "They light the roads at night." },
      { id: 'b1-cb-tag', word: 'tag', unit: 'Unit 13 · #NoFilter', pic: '',
        c1: "It's a social media verb.", c2: 'You usually do it to a friend.', c3: "Your friend's name appears on your post.", c4: 'You use @ to do it.', c5: 'It means include someone with @ or their name.' },
      { id: 'b1-cb-block', word: 'block', unit: 'Unit 13 · #NoFilter', pic: '',
        c1: "It's a social media verb.", c2: 'You can do it on your phone or your computer.', c3: "After you do it, they can't send you messages.", c4: 'People do it when someone is rude to them online.', c5: 'It means stop someone seeing your page.' },
      { id: 'b1-cb-take-down', word: 'take down', unit: 'Unit 13 · #NoFilter', pic: '',
        c1: "It's a phrasal verb.", c2: "It's about social media.", c3: "You might do it when a friend doesn't like a photo of them.", c4: 'After you do it, the post disappears.', c5: 'It means remove something you posted.' },
      { id: 'b1-cb-airbrush', word: 'airbrush', unit: 'Unit 13 · #NoFilter', pic: '',
        c1: "It's a verb about photos.", c2: 'Magazines often do it.', c3: "It's done with digital editing software.", c4: 'It makes people look better than in reality.', c5: 'It means change a photo to make someone look better.' },
      { id: 'b1-cb-steam', word: 'steam', unit: "Unit 14 · Let's Cook!", pic: '',
        c1: "It's a cooking verb.", c2: "It's a healthy way to cook.", c3: 'Vegetables and rice can be cooked this way.', c4: "The food doesn't touch the water.", c5: 'It means cook something over boiling water.' },
      { id: 'b1-cb-roast', word: 'roast', unit: "Unit 14 · Let's Cook!", pic: '',
        c1: "It's a cooking verb.", c2: "It's done in the oven.", c3: 'Oil is usually added.', c4: 'Meat and potatoes are often cooked this way.', c5: "It isn't the same as bake: it's for meat, with oil." },
      { id: 'b1-cb-stove', word: 'stove', unit: "Unit 14 · Let's Cook!", pic: 'pan',
        c1: "It's a noun.", c2: "It's in the kitchen.", c3: 'It gets very hot.', c4: 'Pans are put on it.', c5: "It's what you cook on." },
      { id: 'b1-cb-in-advance', word: 'in advance', unit: 'Unit 13 · #NoFilter', pic: '',
        c1: "It's a phrase with in.", c2: "It's about time.", c3: 'Tickets are often bought this way.', c4: "It's a good idea for flights and concerts.", c5: 'It means before something happens.' },
      { id: 'b1-cb-employee', word: 'employee', unit: "Unit 14 · Let's Cook!", pic: '',
        c1: "It's a person.", c2: 'This person has a boss.', c3: 'This person is paid every month.', c4: 'This person works for a company.', c5: "It's someone who is paid to work for a person or company." },
      { id: "b1-cb-soundtrack", word: "soundtrack", unit: "Unit 16 · Lights, Camera, Action!", pic: "", c1: "It's a film word.", c2: "You hear it, but you don't see it.", c3: "It's often sold separately from the film.", c4: "Some are more famous than the films.", c5: "It's the music of a film." },
      { id: "b1-cb-paparazzi", word: "paparazzi", unit: "Unit 16 · Lights, Camera, Action!", pic: "", c1: "They're people.", c2: "They're often found near the red carpet.", c3: "They're usually carrying cameras.", c4: "Celebrities often try to avoid them.", c5: "They're photographers who follow famous people." },
      { id: "b1-cb-director", word: "director", unit: "Unit 16 · Lights, Camera, Action!", pic: "", c1: "It's a person.", c2: "This person is in charge on the film set.", c3: "This person tells the actors what to do.", c4: "Evan, 16, is one of the youngest people to do this job on a feature film.", c5: "It's the person who directs a film." },
      { id: "b1-cb-apologise", word: "apologise", unit: "Unit 17 · Getting the Message", pic: "", c1: "It's a verb of communication.", c2: "It's followed by 'for'.", c3: "People do it after they've done something wrong.", c4: "It isn't always easy to do it.", c5: "It means say sorry." },
      { id: "b1-cb-remind", word: "remind", unit: "Unit 17 · Getting the Message", pic: "", c1: "It's a verb of communication.", c2: "It's followed by a person and 'to'.", c3: "Parents often do it when children forget things.", c4: "Could you ___ me to buy some milk?", c5: "It means help someone remember something." },
      { id: "b1-cb-message-bottle", word: "message in a bottle", unit: "Unit 17 · Getting the Message", pic: "", c1: "It's an unusual way to communicate.", c2: "It can travel for years.", c3: "It's usually found on a beach.", c4: "Nobody knows who will read it.", c5: "You write a note, put it in a bottle and throw it into the sea." },
      { id: "b1-cb-1219-whether", word: "whether", unit: "Unit 17 \u00b7 Getting the Message", pic: "", c1: "It's a small word.", c2: "It's used in reported questions.", c3: "It means the same as 'if' here.", c4: "She asked ___ I had ever lost my phone.", c5: "It sounds like 'weather'." },
      { id: "b1-cb-1219-fairly", word: "fairly", unit: "Unit 17 \u00b7 Getting the Message", pic: "", c1: "It's an adverb of degree.", c2: "It goes before an adjective.", c3: "It makes the adjective less strong.", c4: "It means the same as 'pretty' or 'quite'.", c5: "It starts with F: ___ confident." },
      { id: "b1-cb-1219-opinion", word: "opinion", unit: "Unit 17 \u00b7 Getting the Message", pic: "", c1: "It's a noun.", c2: "Everybody has one.", c3: "You give it when you write an article.", c4: "Other people may think..., but this is mine.", c5: "In my ___, ..." },
      { id: "b1-cb-1219-role-model", word: "role model", unit: "Unit 18 \u00b7 We Love Celebs!", pic: "", c1: "It's a person.", c2: "It can be a celebrity or someone in your family.", c3: "Some celebrities are good ones, some aren't.", c4: "Young people copy how they behave.", c5: "It's someone young people want to be like." },
      { id: "b1-cb-1219-mansion", word: "mansion", unit: "Unit 18 \u00b7 We Love Celebs!", pic: "", c1: "It's a place.", c2: "Many celebrities live in one.", c3: "Reporters and paparazzi often wait outside it.", c4: "It's very expensive.", c5: "It's a very big house." },
      { id: "b1-cb-1219-delighted", word: "delighted", unit: "Unit 18 \u00b7 We Love Celebs!", pic: "", c1: "It's an adjective.", c2: "It's a positive feeling.", c3: "Fans feel like this when a star takes a selfie with them.", c4: "It's stronger than 'pleased'.", c5: "It means very happy." }
    ]
  },
  /* ---------- 4-6. IELTS: not made for these levels ---------- */
  { cards: [] },
  { cards: [] },
  { cards: [] }
];
/* Screen text & timing, per level. */
WU.content.cluesScreen = {
  shared: {
    id: 'clues-screen',
    tag: 'CLUE BY CLUE', unitShow: true,
    task: 'What is it? Shout it out!', pts: 'POINTS',
    got: 'GOT IT!', nobody: 'The answer is...',
    write: 'Now write it! Check your spelling.', writeShow: true,
    pics: false,
    demo: 'TEACHER DEMO: together!', demoShow: false
  },
  levels: [
    { pics: true, demoShow: true },
    { pics: true },
    {},
    {},
    {},
    {},
    {}
  ]
};
