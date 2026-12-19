/* Warm Up: content for MISTAKE DETECTIVE (reading + writing). A short text from the taught units hides 3 or 4 mistakes
   (the mistakes the groups made in class). Pairs read it and write the right sentences; then the mistakes are revealed
   one by one (or the class calls out a line and the teacher checks it).
   Built from the taught lessons in the Lesson Plan Builder (weekly job, 2026-11-28; topped up 2026-12-19).
   texts[level]: { id, title, unit, l1 ... l6 }
     l1 ... l6 = the lines of the text (3 to 6; empty = not used). Mark a mistake like this: [wrong|right]
       "He [drive|drives] a big lorry every day." shows "He drive a big lorry every day." and reveals "drives".
       One mistake per line works best. Lines without [ ] have no mistake (the class may still say they do).
     title = shown at the top. unit = the taught unit (tag).
   id is PERMANENT: teacher edits (Edit mode) point at it. Never change or reuse an id. */
window.WU = window.WU || {}; WU.content = WU.content || {};
WU.content.detective = [
  /* ---------- 0. Beginner (A1): Unit 11 My Digital Life, Unit 12 Working Life; Unit 0 In the Classroom, Unit 1 All About Me, Unit 2 My Family, Unit 4 My Things p.28-29 (added 2026-12-12); Unit 3 My Home, Unit 4 My Things Part 2 p.30-31 (added 2026-12-19) ---------- */
  {
    texts: [
      { id: 'a1-md-my-dad', title: 'My dad', unit: 'Unit 12 · Working Life',
        l1: 'My dad is a lorry driver.', l2: 'He [drive|drives] a big lorry every day.', l3: 'He [travels often|often travels] to Samarkand.',
        l4: "Today he isn't working.", l5: 'He [plays|is playing] football in the park now!', l6: '' },
      { id: 'a1-md-in-the-cafe', title: 'In the café', unit: 'Unit 12 · Working Life',
        l1: 'Waiter: Good afternoon!', l2: 'Customer: Can I [to have|have] a sandwich, please?', l3: 'Waiter: Yes, of course. Would you like a drink?',
        l4: 'Customer: Yes, please. Can I have [an|a] cup of tea?', l5: 'Customer: And can you clean this table, please?', l6: 'Waiter: [Yes, please.|Yes, of course.]' },
      { id: 'a1-md-my-phone', title: 'My phone', unit: 'Unit 11 · My Digital Life',
        l1: "I've got a smartphone.", l2: 'I [send often|often send] texts to my friends.', l3: '[How much|How many] photos do I take? Lots!',
        l4: 'I [don\'t never|never] play games on it.', l5: 'I sometimes watch films on my laptop.', l6: '' },
      { id: 'a1-md-jose', title: 'José', unit: 'Unit 11 · My Digital Life',
        l1: 'José is famous in Brazil.', l2: 'He [are|is] living in Britain now.', l3: 'He [uses often|often uses] the internet.',
        l4: 'He likes watching movies.', l5: 'He [don\'t watch|doesn\'t watch] a lot of TV.', l6: 'He has a lot of fans.' },
      { id: 'a1-md-megans-family', title: "Megan's family", unit: 'Unit 12 · Working Life',
        l1: "Megan's mum is a musician.", l2: 'She [write|writes] music every day.', l3: 'Today she [eats|is eating] a big ice cream on the beach.',
        l4: "Megan's dad is a doctor.", l5: 'He [is helping|helps] people at work every day.', l6: '' },
      { id: "a1-md-my-desk", title: "My desk", unit: "Unit 0 · In the Classroom", l1: "This is my desk. It's grey.", l2: "This is [a|an] apple.", l3: "[This|These] pens are blue.", l4: "That pencil case is red.", l5: "Those [book|books] are green.", l6: "" },
      { id: "a1-md-what-colour", title: "What colour is it?", unit: "Unit 0 · In the Classroom", l1: "What colour [are|is] the board? It's white.", l2: "What colour are these rulers? [It's|They're] yellow.", l3: "[That|Those] pencils are black.", l4: "This is an orange. It's orange!", l5: "My birthday is [on|in] November.", l6: "" },
      { id: "a1-md-my-friend", title: "My friend", unit: "Unit 1 · All About Me", l1: "Hi! [I|I'm] Lyra.", l2: "I'm from Russia. I'm [Russia|Russian].", l3: "This is my friend. [She|Her] name is Rosa.", l4: "She's from Spain. She's Spanish.", l5: "Paolo [from|is from] Italy. He's 13.", l6: "" },
      { id: "a1-md-hello", title: "Hello!", unit: "Unit 1 · All About Me", l1: "Clara: Hi, [I|I'm] Clara.", l2: "Nick: Hi, Clara. [I name is|My name's] Nick.", l3: "Nick: And this is Maya. [She|She's] from Mexico.", l4: "Clara: Where are you from, Nick?", l5: "Nick: I'm from England. [I amn't|I'm not] Spanish.", l6: "Clara: See you later!" },
      { id: "a1-md-rubys-family", title: "Ruby's family", unit: "Unit 2 · My Family", l1: "This is Ruby. She's eleven.", l2: "Oscar is [Ruby brother|Ruby's brother].", l3: "[They|Their] mum is Helena.", l4: "Helena and David are [Ruby parents|Ruby's parents].", l5: "Oscar is the baby. [He|He's] one.", l6: "" },
      { id: "a1-md-are-you-hungry", title: "Are you hungry?", unit: "Unit 2 · My Family", l1: "Mum: [You are|Are you] hungry, Bella?", l2: "Bella: Yes, [I'm|I am]!", l3: "Mum: Is Dad hungry too?", l4: "Bella: No, he [not|isn't]. He's tired.", l5: "Mum: [Is|Are] the children bored?", l6: "Bella: Yes, they are." },
      { id: "a1-md-my-bag", title: "In my bag", unit: "Unit 4 · My Things", l1: "This is my bag.", l2: "I've got a water bottle and a banana.", l3: "I [haven't|haven't got] a phone.", l4: "My brother [have got|has got] a football in his bag.", l5: "He [haven't got|hasn't got] his keys!", l6: "" },
      { id: "a1-md-janas-bag", title: "Jana's bag", unit: "Unit 4 · My Things", l1: "This is Jana's bag.", l2: "She's got her coat and her gloves.", l3: "She [haven't got|hasn't got] her scarf.", l4: "[Has got she|Has she got] a hat? No, she hasn't.", l5: "Jana and Pia [has got|have got] chocolate!", l6: "" },
      { id: "a1-md-1219-paolos-house", title: "Paolo's house", unit: "Unit 3 · My Home", l1: "This is Paolo's house. It's big.", l2: "[There is|There are] three bedrooms.", l3: "There's a bath [on|in] the bathroom.", l4: "There [are|is] a big table in the kitchen.", l5: "The walls in the living room are white.", l6: "" },
      { id: "a1-md-1219-my-room", title: "My room", unit: "Unit 3 · My Home", l1: "This is my bedroom. It's small.", l2: "It [have got|has got] blue walls.", l3: "I've got a bed and a desk.", l4: "I've [got also|also got] a computer.", l5: "My sister [have got|has got] two pet fish!", l6: "" },
      { id: "a1-md-1219-lost-property", title: "Lost property", unit: "Unit 4 · My Things", l1: "Man: Good morning. Can I help you?", l2: "Emma: Yes. [You have got|Have you got] my coat?", l3: "Man: What colour is it?", l4: "Emma: It's [a grey old coat|an old grey coat].", l5: "Man: Is this your coat?", l6: "Emma: Yes, [it's|it is]! Thank you!" },
      { id: "a1-md-1219-a-pencil", title: "Have you got a pencil?", unit: "Unit 4 · My Things", l1: "Have you got a pencil, Tom?", l2: "No, I [haven't got|haven't].", l3: "[Have|Has] Sara got a pencil?", l4: "Yes, she has. It's [a red long|a long red] pencil.", l5: "Great! Thank you, Sara!", l6: "" }
    ]
  },
  /* ---------- 1. Elementary (A2): Unit 11 Eating Out, Unit 12 The Latest Technology, Unit 13 Healthy Bodies (added 2026-12-05), Unit 15 Mysteries in Nature, Unit 16 Amazing Animals Part 1 (added 2026-12-12); Unit 16 Amazing Animals Part 2, Unit 17 What Are You Watching? (added 2026-12-19) ---------- */
  {
    texts: [
      { id: "a2-md-whats-the-matter", title: "At the doctor's", unit: "Unit 13 · Healthy Bodies", l1: "Doctor: Hello! What's the matter?", l2: "Ali: I've got [headache|a headache] and my eye hurts.", l3: "Doctor: You [should to rest|should rest] at home today.", l4: "You [don't should|shouldn't] watch TV late.", l5: "And you should [drinks|drink] a lot of water.", l6: "" },
      { id: "a2-md-keep-fit", title: "Advice for runners", unit: "Unit 13 · Healthy Bodies", l1: "Do you want to [do fit|keep fit]?", l2: "Running is [more good|better] than going to the gym.", l3: "You should [buying|buy] good trainers.", l4: "You shouldn't run every day. Have a rest between runs.", l5: "Maybe one day you can [stay|enter] a race!", l6: "" },
      { id: 'a2-md-pizza-palace', title: 'Pizza Palace', unit: 'Unit 11 · Eating Out',
        l1: 'Pizza Palace is my favourite restaurant.', l2: "It's [more cheaper|cheaper] than Easy Burgers.", l3: 'The pizzas are [biger|bigger] too!',
        l4: "It isn't [expensive as|as expensive as] the burger restaurant.", l5: 'And the desserts are [more nice|nicer]!', l6: '' },
      { id: 'a2-md-food-stall', title: 'At the food stall', unit: 'Unit 11 · Eating Out',
        l1: 'Excuse me, what are you selling?', l2: "Noodles with vegetables. They're wonderful!", l3: '[How many|How much] is it?',
        l4: "It's £4.50 for a small plate.", l5: 'Great. [I have|I\'ll have] a small plate, please.', l6: 'And can I have a [slice|bowl] of ice cream?' },
      { id: 'a2-md-new-phone', title: 'My new phone', unit: 'Unit 12 · The Latest Technology',
        l1: 'Yesterday I bought a new phone.', l2: "It's [the most fast|the fastest] phone in the shop.", l3: 'It has [the most big|the biggest] screen too.',
        l4: "It wasn't [the cheaper|the cheapest] phone, but it's great!", l5: 'My old phone was [the baddest|the worst] phone in the world.', l6: '' },
      { id: 'a2-md-did-you-know', title: 'Did you know?', unit: 'Unit 12 · The Latest Technology',
        l1: 'Did you know?', l2: 'Football is [the famous|the most famous] game in the world.', l3: 'A tablet is [more light|lighter] than a laptop.',
        l4: 'Is a phone [as big than|as big as] a tablet? No, it isn\'t.', l5: 'The [most biggest|biggest] screen in my house is the TV.', l6: '' },
      { id: 'a2-md-eating-out', title: 'Eating out', unit: 'Unit 11 · Eating Out',
        l1: 'We eat out every Friday.', l2: 'I always have pasta with tomato sauce.', l3: 'My sister has a [slice|bowl] of soup.',
        l4: 'Fresh vegetables are [more healthy|healthier] than chips.', l5: 'But chips are [popularer|more popular]!', l6: '' },
      { id: "a2-md-explorers", title: "The explorers", unit: "Unit 15 · Mysteries in Nature", l1: "Eric Shipton and his team [was|were] exploring the mountains.", l2: "They were walking through deep snow.", l3: "Then they [are seeing|saw] some very big footprints.", l4: "[Were they look|Were they looking] for the Yeti? Nobody knows!", l5: "Today, DNA tests show the samples came from dogs and bears.", l6: "" },
      { id: "a2-md-at-loch-ness", title: "At Loch Ness", unit: "Unit 15 · Mysteries in Nature", l1: "Last summer, Peter [is camping|was camping] near Loch Ness.", l2: "On Wednesday it was [fogy|foggy].", l3: "Peter was sitting and watching the loch.", l4: "His friend Sam [were|was] sleeping in the tent.", l5: "Suddenly Peter saw something in the water. It was a duck!", l6: "" },
      { id: "a2-md-seasons", title: "The weather in my city", unit: "Unit 15 · Mysteries in Nature", l1: "In winter it's often cold and [icey|icy].", l2: "In spring it's often [rain|rainy].", l3: "In summer it's hot and [suny|sunny].", l4: "In autumn it's windy and cloudy.", l5: "Yesterday it [snowing|was snowing] all day!", l6: "" },
      { id: "a2-md-bear-rescue", title: "Bear to the rescue", unit: "Unit 16 · Amazing Animals", l1: "In May, Jack [walked|was walking] in the mountains.", l2: "While he [watched|was watching] the bears, something hit him.", l3: "A mountain lion [was jumping|jumped] onto his back!", l4: "While he was fighting it, the mother bear ran to help.", l5: "She [was pulling|pulled] the lion off his back, and it ran away.", l6: "" },
      { id: "a2-md-what-happened", title: "What happened?", unit: "Unit 16 · Amazing Animals", l1: "When I [waited|was waiting] for the bus, I saw a rabbit.", l2: "While I was coming home, I [was dropping|dropped] my keys.", l3: "When we were walking beside the lake, we [were hearing|heard] a duck.", l4: "It was snowing when I went to the farm.", l5: "My sister [was falling|fell] off her bike while she was riding in the park.", l6: "" },
      { id: "a2-md-1219-animal-helpers", title: "Animal helpers", unit: "Unit 16 · Amazing Animals", l1: "My grandad is blind, so he has a guide dog.", l2: "The dog helps him [get in|get on] the bus.", l3: "Yesterday, while they [crossed|were crossing] the road, a car stopped suddenly.", l4: "At home, the dog can even [turn of|turn off] the TV!", l5: "We all [look for|look after] the dog very well.", l6: "" },
      { id: "a2-md-1219-pets", title: "Looking after a pet", unit: "Unit 16 · Amazing Animals", l1: "You should feed your pet every day.", l2: "Animals get hungry and [thirst|thirsty], like us.", l3: "Clean the cage [one|once] a week.", l4: "Pets aren't toys, so be [kindly|kind] to them.", l5: "While I [cleaned|was cleaning] the cage, my rabbit ran away!", l6: "" },
      { id: "a2-md-1219-saturday-plans", title: "Saturday plans", unit: "Unit 17 · What Are You Watching?", l1: "On Saturday, I'm going to [watched|watch] the match.", l2: "[I going|I'm going] to watch it live at Charlie's house.", l3: "Ella [not going|isn't going] to come. She's busy.", l4: "[You are going|Are you going] to watch it too?", l5: "It's on Channel 6 at eight o'clock.", l6: "" },
      { id: "a2-md-1219-talent-show", title: "The talent show", unit: "Unit 17 · What Are You Watching?", l1: "Last night I watched a talent show on TV.", l2: "Three singers were in [final|the final].", l3: "Everyone [vote|voted] for their favourite singer.", l4: "Kris was the [winer|winner]!", l5: "Next year, I'm going to [entering|enter] the competition.", l6: "" }
    ]
  },
  /* ---------- 2. Pre-Intermediate (A2+): Unit 13 Mixed Feelings, Unit 14 On Screen, Unit 15 Digital Life (added 2026-12-05), Unit 16 Amazing Science, Unit 17 Talented Part 1 (added 2026-12-12); Unit 17 Talented Part 2, Unit 18 The World of Work (added 2026-12-19) ---------- */
  {
    texts: [
      { id: "a2p-md-did-you-know", title: "Did you know?", unit: "Unit 15 · Digital Life", l1: "Millions of apps [downloaded|are downloaded] every day.", l2: "The password 123456 [is use|is used] by a lot of people.", l3: "Most smartphones [made|are made] in Asia.", l4: "Anti-virus software is downloaded by millions of people.", l5: "More than $200 billion [are spent|is spent] on apps every year.", l6: "" },
      { id: "a2p-md-my-laptop", title: "My old laptop", unit: "Unit 15 · Digital Life", l1: "My laptop is old and very slow.", l2: "Yesterday I [plugged in it|plugged it in] and turned it on.", l3: "Then I [made|did] a search for a new laptop.", l4: "My brother's music was too loud, so I asked him to [turn down it|turn it down].", l5: "I found a great laptop. It [is recommend|is recommended] by lots of people.", l6: "" },
      { id: 'a2p-md-kates-saturday', title: "Kate's Saturday", unit: 'Unit 13 · Mixed Feelings',
        l1: "It's only ten o'clock, but Kate has [already tidy|already tidied] her room.", l2: 'She [just has|has just] finished her breakfast.', l3: "She hasn't [yet done her homework|done her homework yet].",
        l4: "She's a bit [stressing|stressed] about it.", l5: "But first she wants to watch a film. She's a big fan of comedies!", l6: '' },
      { id: 'a2p-md-boring-film', title: 'A boring film', unit: 'Unit 13 · Mixed Feelings',
        l1: 'Last night I watched a horror film.', l2: 'It was really [bored|boring].', l3: "I wasn't scared at all. I was just [tiring|tired]!",
        l4: 'My brother is [scared from|scared of] horror films.', l5: "I'm [a big fan for|a big fan of] comedies, so next time I'll choose!", l6: '' },
      { id: 'a2p-md-film-extra', title: 'My cousin, the film extra', unit: 'Unit 14 · On Screen',
        l1: 'My cousin is a film extra.', l2: 'She has [just appear|just appeared] in a period drama.', l3: "She hasn't seen the film [already|yet].",
        l4: 'In the film she wears old clothes, because it takes place in the past.', l5: 'She was so [exciting|excited] on her first day!', l6: '' },
      { id: 'a2p-md-my-week', title: 'What a week!', unit: 'Unit 13 · Mixed Feelings',
        l1: "What a week! I'm completely [exhausting|exhausted].", l2: "I've [already finish|already finished] two projects.", l3: 'But I [didn\'t clean|haven\'t cleaned] my room yet.',
        l4: 'My mum is a bit [annoying|annoyed] with me.', l5: "I've just made her a cup of tea. I'm grateful for her help!", l6: '' },
      { id: 'a2p-md-tv-tonight', title: 'TV tonight', unit: 'Unit 14 · On Screen',
        l1: "What's on TV tonight?", l2: "There's a chat show with a famous actor.", l3: "I'm not [a big fan from|a big fan of] chat shows.",
        l4: 'Have you [watch|watched] the new science fiction series yet?', l5: 'No, I [didn\'t see|haven\'t seen] it yet. Let\'s watch it!', l6: '' },
      { id: "a2p-md-kitchen-science", title: "Kitchen science", unit: "Unit 16 · Amazing Science", l1: "If you heat water to 100°C, it [boil|boils].", l2: "When you [will drop|drop] an egg into very salty water, it floats.", l3: "Ice [float|floats] if you put it in water.", l4: "Toast falls buttered side down 80% of the time.", l5: "Your hands get warm [unless|if] you rub them together.", l6: "" },
      { id: "a2p-md-experiment", title: "Tomorrow's experiment", unit: "Unit 16 · Amazing Science", l1: "If it [will rain|rains] tomorrow, we'll do the experiment inside.", l2: "We won't have time [unless we don't start|unless we start] early.", l3: "We'll [carry out it|carry it out] in the science room.", l4: "If the results are good, our teacher [is|will be] very happy.", l5: "Then we'll work out the answers together.", l6: "" },
      { id: "a2p-md-ig-nobel", title: "The Ig Nobel Prize", unit: "Unit 16 · Amazing Science", l1: "The Nobel Prize is for a great [science|scientific] achievement.", l2: "The Ig Nobel Prize makes people smile, then think.", l3: "One [scientific|scientist] showed that cows with names give more milk.", l4: "Another [made a frog to float|made a frog float] in the air.", l5: "Edison was a famous [invention|inventor].", l6: "" },
      { id: "a2p-md-arts-weekend", title: "My arts weekend", unit: "Unit 17 · Talented", l1: "On Saturday I went to the [studio|gallery] to see some paintings.", l2: "The [paintings|sculptures] were made of stone and metal.", l3: "On Sunday I read a [novel|biography] about the life of a famous actor.", l4: "In the evening I watched a film with my favourite actor.", l5: "The [public|audience] clapped at the end.", l6: "" },
      { id: "a2p-md-real-artists", title: "Who are the real artists?", unit: "Unit 17 · Talented", l1: "Some celebrities are [too|so] busy that other people do their work.", l2: "Some singers pay a ghostwriter [for write|to write] their songs.", l3: "Many celebrity books are written [from|by] ghostwriters.", l4: "Daniel Craig has a stunt double [who's|whose] job is very dangerous.", l5: "Is it fair? What do you think?", l6: "" },
      { id: "a2p-md-1219-swimming-coach", title: "At the swimming pool", unit: "Unit 17 · Talented", l1: "Our swimming coach is very strict.", l2: "Yesterday he told us [don't run|not to run] near the pool.", l3: "He [said us|told us] to wear a swimming cap.", l4: "He warned me [to not|not to] jump into the water.", l5: "He also reminded us [bring|to bring] a towel next time.", l6: "" },
      { id: "a2p-md-1219-biography", title: "A short biography", unit: "Unit 17 · Talented", l1: "Taylor Swift was born in 1989.", l2: "[In|At] the age of 14, she moved to Nashville.", l3: "She made her first album when she was 16.", l4: "Her videos are [colourfull|colourful] and original.", l5: "[Nowdays|Nowadays], she is famous all over the world.", l6: "" },
      { id: "a2p-md-1219-dream-job", title: "If I were...", unit: "Unit 18 · The World of Work", l1: "If I [would be|were] a journalist, I'd write about fashion.", l2: "If I had a weekend job, I [will|would] save money.", l3: "My brother is a [pharmacy|pharmacist].", l4: "If he [has|had] more time, he'd be a football coach.", l5: "What would you do if you [are|were] a politician?", l6: "" },
      { id: "a2p-md-1219-weekend-jobs", title: "Weekend jobs", unit: "Unit 18 · The World of Work", l1: "What about [walk|walking] dogs at the weekend?", l2: "The problem [of|with] walking dogs is the rain.", l3: "If I were you, I'd [to work|work] in a café.", l4: "My cousin is a [guitarian|guitarist] in a band.", l5: "I'm not so sure. I'd prefer babysitting.", l6: "" }
    ]
  },
  /* ---------- 3. Intermediate (B1): Unit 13 #NoFilter, Unit 14 Let's Cook!, Unit 15 City or Country? (added 2026-12-05), Unit 16 Lights, Camera, Action!, Unit 17 Getting the Message Part 1 (added 2026-12-12); Unit 17 Getting the Message Part 2, Unit 18 We Love Celebs! (added 2026-12-19) ---------- */
  {
    texts: [
      { id: "b1-md-my-town", title: "My town", unit: "Unit 15 · City or Country?", l1: "I live in [the small town|a small town] near the sea.", l2: "[The life|Life] here is quiet, but I like it.", l3: "There's [a|an] old castle in the centre.", l4: "When friends visit, I always [show around them|show them around].", l5: "[Despite of the rain|Despite the rain], we always have fun.", l6: "" },
      { id: "b1-md-sydney", title: "Life in Sydney", unit: "Unit 15 · City or Country?", l1: "Harry lives in [the Sydney|Sydney], in Australia.", l2: "He loves the city because it's close to [ocean|the ocean].", l3: "He rarely stays in at the weekend.", l4: "He often [catches up|catches up with] his friends at the beach.", l5: "There's [a lot of pollutions|a lot of pollution] in the centre, however.", l6: "" },
      { id: 'b1-md-airbrush', title: "Don't airbrush me!", unit: 'Unit 13 · #NoFilter',
        l1: 'Photos in magazines [are often change|are often changed] with software.', l2: 'In the beginning, it [used|was used] to tidy up small problems.', l3: 'Now, almost anything [can do|can be done] on a computer.',
        l4: 'Many people think these photos are bad for our body image.', l5: 'Some teenagers are campaigning for real photos.', l6: '' },
      { id: 'b1-md-my-post', title: 'My post', unit: 'Unit 13 · #NoFilter',
        l1: 'Last week I posted a photo and tagged my friend Pippa.', l2: 'Lots of people [commented my photo|commented on my photo].', l3: "But Pippa didn't like it, so she asked me to [take down it|take it down].",
        l4: 'Some people wrote horrible comments, so I [blocked to them|blocked them].', l5: '[At the end|In the end], I deleted the photo.', l6: '' },
      { id: 'b1-md-kitchen-rules', title: 'Rules for the school kitchen', unit: "Unit 14 · Let's Cook!",
        l1: 'Hands must [wash|be washed] before you start.', l2: 'Mobile phones must not [be use|be used] in the kitchen.', l3: 'The vegetables must [be mix|be mixed] with the eggs.',
        l4: 'Bread [is baking|is baked] in the oven for 30 minutes.', l5: 'Please keep this area clear.', l6: '' },
      { id: 'b1-md-how-to-cook', title: 'How is it cooked?', unit: "Unit 14 · Let's Cook!",
        l1: "Rice is cooked over boiling water. It's [boiled|steamed].", l2: 'Cakes and bread are [roasted|baked] in the oven.', l3: 'Meat and potatoes are often [baked|roasted] in the oven with oil.',
        l4: 'Keep stirring the soup, or it will burn.', l5: 'This curry is very [spice|spicy]!', l6: '' },
      { id: 'b1-md-review', title: 'Online review: headphones', unit: 'Unit 13 · #NoFilter',
        l1: 'I bought these headphones last month.', l2: 'For a start, the sound is amazing.', l3: '[Other advantage|Another advantage] is that they are very light.',
        l4: 'The only disadvantage is that they [made|are made] of cheap plastic.', l5: '[At general|In general], I would recommend them.', l6: '' },
      { id: "b1-md-what-evan-said", title: "What Evan said", unit: "Unit 16 · Lights, Camera, Action!", l1: "Evan said that he [has|had] always enjoyed making films.", l2: "He [said us|told us] that he had filmed his toy cars.", l3: "He said [I|he] wanted to be a director.", l4: "He explained that he had taken the lead role in Round of your Life.", l5: "His teacher suggested [him to take|that he take] film classes.", l6: "" },
      { id: "b1-md-film-night", title: "Film night", unit: "Unit 16 · Lights, Camera, Action!", l1: "The new animated film [goes out|comes out] next Friday.", l2: "My brother [insisted to go|insisted that we go] on the first night.", l3: "I loved the [role|performance] of the main actor: he was brilliant!", l4: "The soundtrack was great too.", l5: "Mum asked if we [will|would] go again next week.", l6: "" },
      { id: "b1-md-messages", title: "Messages", unit: "Unit 17 · Getting the Message", l1: "Sorry, Paola! I apologise [to be|for being] late.", l2: "My neighbour complained [for|about] the noise last night.", l3: "Can you [remind to me|remind me] to buy bread?", l4: "Mum warned me [for|about] the ice on the road.", l5: "I promise I'll keep in touch!", l6: "" },
      { id: "b1-md-bottle", title: "Message in a bottle", unit: "Unit 17 · Getting the Message", l1: "Last summer, my cousin found a message in a bottle on the beach.", l2: "At first, we wondered [that|if] it was genuine.", l3: "The writer apologised [to|for] his bad handwriting.", l4: "He promised [sending|to send] a present to the finder.", l5: "We [said|told] my grandad about it, and he joked that it was from a pirate.", l6: "" },
      { id: "b1-md-1219-questionnaire", title: "The questionnaire", unit: "Unit 17 · Getting the Message", l1: "Yesterday a researcher asked me some questions.", l2: "She asked me where [did I live|I lived].", l3: "Then she wanted to know [do I|if I] used social media.", l4: "She asked whether I [have|had] ever lost my phone.", l5: "Finally, she asked me how many songs [had I|I had] downloaded.", l6: "" },
      { id: "b1-md-1219-time-online", title: "Time online", unit: "Unit 17 · Getting the Message", l1: "[On|In] my opinion, teenagers don't spend too much time online.", l2: "I'm [a quite|quite a] confident person, and I use social media a lot.", l3: "Many people [thinks|think] it's a waste of time.", l4: "[I think it isn't|I don't think it's] a problem if you do your homework first.", l5: "Other people may think differently, but I think it's pretty useful.", l6: "" },
      { id: "b1-md-1219-have-it-done", title: "Have it done!", unit: "Unit 18 · We Love Celebs!", l1: "Last week I [had cut my hair|had my hair cut] at a new place.", l2: "My dad has the car [service|serviced] every year.", l3: "Last night we [had delivered pizza|had pizza delivered].", l4: "At the concert, my brother [had stolen his phone|had his phone stolen].", l5: "", l6: "" },
      { id: "b1-md-1219-caring-celebs", title: "Caring celebs", unit: "Unit 18 · We Love Celebs!", l1: "Some celebrities are rude to their fans, but others are [charmed|charming].", l2: "[Despite of|Despite] the rain, the fans camped out all night.", l3: "According to one report, the singer had lunch with a fan for two hours.", l4: "The fan was [delighting|delighted]!", l5: "[Instead of go|Instead of going] home, the star stayed and signed photos.", l6: "" }
    ]
  },
  /* ---------- 4-6. IELTS: not made for these levels ---------- */
  { texts: [] },
  { texts: [] },
  { texts: [] }
];
/* Screen text & timing, per level. */
WU.content.detectiveScreen = {
  shared: {
    id: 'detective-screen',
    tag: 'MISTAKE DETECTIVE', unitShow: true,
    count: '{n} MISTAKES',
    read: 'Find the mistakes! Write the right sentences.', readSec: 90,
    call: 'Which line? Say its number!',
    found: 'FOUND!', none: 'NO MISTAKE!',
    done: 'Case closed! Check your sentences.',
    ask: '{name}, read the whole text!',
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
