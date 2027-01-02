/**
 * ─────────────────────────────────────────────────────────────
 *  ALAALA 2026 — EDIT EVERYTHING HERE
 * ─────────────────────────────────────────────────────────────
 *  Every word on the site lives in this file. Change it freely.
 *
 *  Photos are not listed here. They live in public/photos named with
 *  their slot number, so a missing number keeps its placeholder:
 *    01      = cover photo in the opening
 *    02–13   = keepsakes 01–12, in order
 *    14+     = optional extra keepsakes before the envelope
 *
 *  These keepsakes are gathered at the end of 2026, but they span
 *  the whole story — not just one calendar year.
 */

export type ArtType =
  | 'smile'
  | 'padula'
  | 'message'
  | 'flowers'
  | 'calls'
  | 'pool'
  | 'deans'
  | 'cebu'
  | 'anniversary'
  | 'skyrim'
  | 'games'
  | 'interns';

export type ChapterPhoto = {
  slot: number;
  alt: string;
  label: string;
  /** How a real photo fills its print window. Defaults to cover. */
  fit?: 'cover' | 'contain';
  /** CSS object-position, e.g. 'center 30%' to keep faces in frame. */
  position?: string;
};

export type Chapter = {
  id: string;
  number: string;
  tag: string;
  title: string;
  accent: string;
  paragraphs: string[];
  handNote: string;
  photo: ChapterPhoto;
  art: ArtType;
};

export const story = {
  meta: {
    title: 'Alaala 2026 — For LJ, from Karl',
    description:
      'A year-end memory box for LJ Caballero, from Karl Angelo Medina. Twelve keepsakes on one red thread, one sealed letter, and a heart to press.',
    themeColor: '#180a2e',
  },

  preloader: {
    hand: 'for LJ',
    caption: 'opening the memory box',
    skip: 'Skip intro',
  },

  hero: {
    dateline: 'December 31, 2026',
    time: '11:58 PM',
    handNote: 'for LJ, my mi amore',
    year: '2026',
    headline: 'It started with a smile I couldn’t forget.',
    accent: 'smile',
    intro:
      'Before the year ends, I wanted you to have somewhere to keep it all: the waiting, the late-night calls, the hard parts, the ridiculous PowerPoint, the games, and every little thing that still makes me laugh. Twelve keepsakes from two years and one month.',
    scrollCue: 'Start with the smile',
    index: ['12 keepsakes', '1 letter', '1 heart to press'],
    photo: {
      slot: 1,
      alt: 'Karl and LJ at the Doomsday showing at Robinson’s Movieworld',
      label: 'us, at the Doomsday showing',
    },
    printCaption: 'us, at the movies',
    postmarkTop: 'DEC 31 · 2026',
    postmarkBottom: 'FOR LJ',
  },

  chapters: [
    {
      id: 'smile',
      number: '01',
      tag: 'First year · SCC',
      title: 'The girl whose smile I couldn’t forget.',
      accent: 'smile',
      paragraphs: [
        'It started in my first year at Saint Columban College. I saw you, and something about your smile caught me and never really let go.',
        'We hadn’t even properly talked yet. I just knew I wanted to know you. But you were still with your ex, and I wasn’t going to force my way into a place that wasn’t mine.',
        'The onstage moment with your ex — the hand I saw — stayed with me longer than I’d like to admit. I wasn’t in a place to be jealous, so I kept it to myself and kept my distance.',
        'I waited. Almost two years.',
      ],
      handNote: 'I didn’t even know you yet. I just knew.',
      photo: {
        slot: 2,
        alt: 'Karl and LJ in class at Saint Columban College',
        label: 'the girl with the smile',
      },
      art: 'smile',
    },
    {
      id: 'padula',
      number: '02',
      tag: 'PADULA',
      title: 'My first attempt to talk to you.',
      accent: 'first attempt',
      paragraphs: [
        'PADULA was a school sports event, and it gave me my first real chance to talk to you. I was so nervous that I did something ridiculous.',
        'I walked up and told you I had fallen for someone else. A lie, obviously. I had liked you for so long that I forgot how to act normal around you.',
        'It wasn’t the smooth first conversation I had rehearsed in my head. But I got to talk to you. That was a start.',
      ],
      handNote: 'Smooth, Karl. Real smooth.',
      photo: { slot: 3, alt: 'Her teasing Karl at recollection', label: 'her teasing me' },
      art: 'padula',
    },
    {
      id: 'november',
      number: '03',
      tag: 'November 1',
      title: 'The day I finally told you.',
      accent: 'finally told you',
      paragraphs: [
        'You kept showing up on my TikTok. I used that as my excuse to message you, and somehow a simple conversation turned into the bravest thing I had done in almost two years.',
        'I told you I liked you. After keeping it to myself for so long, you finally knew.',
        'November 1 is the day those feelings stopped being a secret. It’s also where the conversations that brought us closer began.',
      ],
      handNote: 'Two years of quiet, and then: “I like you.”',
      photo: {
        slot: 4,
        alt: 'The November 1 chat screenshot where Karl confessed',
        label: 'where it all started',
        fit: 'contain',
      },
      art: 'message',
    },
    {
      id: 'flowers',
      number: '04',
      tag: 'Our first date',
      title: 'Rotonda, and the first flowers I ever gave you.',
      accent: 'first flowers',
      paragraphs: [
        'Our first date was at Rotonda. I wanted the day to feel special, so I bought you flowers. They cost around ₱1,700, and I would have spent it a hundred times over.',
        'It was the first time I had ever given you flowers. It wasn’t really about the bouquet. It was about finally being able to do something I had only imagined while admiring you from a distance.',
      ],
      handNote: 'I still remember how it felt to hand them to you.',
      photo: {
        slot: 5,
        alt: 'LJ holding the first flowers Karl gave her at Rotonda',
        label: 'our first date',
        position: 'center 35%',
      },
      art: 'flowers',
    },
    {
      id: 'calls',
      number: '05',
      tag: 'Then, every night',
      title: 'We talked like the night would wait for us.',
      accent: 'the night would wait',
      paragraphs: [
        'For a while, we spent almost every possible hour on video calls. We would stay up until we were too tired to think, neither of us wanting to be the first to hang up.',
        'Nothing special had to happen. Seeing your face and hearing whatever was on your mind was enough for me.',
        'Those sleepless nights were how I learned that missing someone can feel a lot like happiness.',
      ],
      handNote: '24 hours a day, if we could.',
      photo: {
        slot: 6,
        alt: 'LJ teasing Karl on a video call',
        label: 'sleepless nights, full heart',
        position: 'center 30%',
      },
      art: 'calls',
    },
    {
      id: 'resort',
      number: '06',
      tag: 'With our friends',
      title: 'The hugs I still remember.',
      accent: 'still remember',
      paragraphs: [
        'We went to Lei’s Resort with our friends. We swam, we laughed, and sometimes you would hug me from behind in the pool.',
        'It was such a small thing. But it stayed with me. Maybe because the best memories rarely announce themselves. They just happen, and then you carry them.',
      ],
      handNote: 'A simple hug, and I still remember exactly how it felt.',
      photo: {
        slot: 7,
        alt: 'Karl and LJ with friends at Lei’s Resort',
        label: 'Lei’s Resort with the gang',
      },
      art: 'pool',
    },
    {
      id: 'deans',
      number: '07',
      tag: 'Her dream, our effort',
      title: 'I watched you become a Dean’s Lister.',
      accent: 'Dean’s Lister',
      paragraphs: [
        'I knew how much that meant to you. You wanted to prove yourself to your family, to the people who worked hard to support your studies, and to yourself.',
        'So I gave my time, my energy, and my brain to help you get there. I wanted you to pass. I wanted you to be proud. I wanted the people behind you to see what I already saw in you.',
        'Somewhere in all that giving, I started to run on empty. I don’t regret cheering for you. I just wish I had learned sooner that I was allowed to take care of me, too.',
      ],
      handNote: 'Your name on that list. I was so proud of you.',
      photo: {
        slot: 8,
        alt: 'Karl, LJ, and their friends holding their Dean’s Lister certificates',
        label: 'her hard work paid off',
      },
      art: 'deans',
    },
    {
      id: 'cebu',
      number: '08',
      tag: 'The trip I got wrong',
      title: 'Cebu. I hurt you, and I won’t dress it up.',
      accent: 'I hurt you',
      paragraphs: [
        'I used to tell Cebu as a misunderstanding, a fight that followed us through a trip with our friends. I have to say it plainer than that. Cebu was almost the same as Dapitan, but worse. Because of my pride and ego, I hit you. I punched you. I kicked you. I hurt your body, and no amount of pride, ego, or misunderstanding makes that okay.',
        'We almost broke up after we got home. You left your things at your house and came to me a day later. We talked. I said sorry. I promised you I wouldn’t do it again. I still regret it — the hitting, the fear, all of it. I’m not writing this to make the trip sound romantic, and I’m not asking you to call it healed.',
        'I’m writing what I did, plainly, because you deserved safety on that trip and every day since. The sorry is mine to carry, and my actions are the only thing that can give it weight.',
      ],
      handNote: 'There is no excuse for my hands or my pride. I’m sorry.',
      photo: {
        slot: 9,
        alt: 'Karl and LJ by the seaside at SM Cebu',
        label: 'Cebu, with our friends',
        position: 'center 32%',
      },
      art: 'cebu',
    },
    {
      id: 'anniversary',
      number: '09',
      tag: 'Our second anniversary',
      title: 'Two years. We didn’t pretend it was perfect.',
      accent: 'didn’t pretend',
      paragraphs: [
        'When our second anniversary came, I didn’t want to hand you a pretty message that skipped over the hard parts. I wanted to remember everything: the waiting, the misunderstandings, the ways I lost myself, and the ways I hurt you.',
        'I hurt you with my words, and I hurt you with my hands. I kicked you. I nearly strangled you. I can name the places — Dapitan, Cebu, my birthday — but naming them doesn’t make them lighter. There is no excuse for any of it. Not exhaustion, not anger, not how much I was carrying. I was responsible for my hands and my mouth, and I wasn’t safe. I’m sorry.',
        'I’m learning to notice when I’m close to my limit, to step back and set boundaries before I reach that edge, so I never put you in that position again. That has to be shown in my actions, not just written here. You don’t owe me trust; I have to earn it back slowly. Two years meant something to me, even if we were never officially boyfriend and girlfriend. It still does.',
      ],
      handNote: 'I’m sorry for every time I made it unsafe. I’m working on being someone safe.',
      photo: {
        slot: 10,
        alt: 'The promise ring Karl gave LJ, on her finger',
        label: 'the promise ring',
        position: 'center 40%',
      },
      art: 'anniversary',
    },
    {
      id: 'skyrim',
      number: '10',
      tag: 'Intermission',
      title: 'I once made a whole PowerPoint to convince you to buy me Skyrim.',
      accent: 'Skyrim',
      paragraphs: [
        'Not every memory is heavy. One of my favorites is still ridiculous: I made an entire slide presentation, transitions and all, arguing why buying me Skyrim Special Edition plus the Anniversary Edition would be a wise investment.',
        'You didn’t stand a chance against my business case. HAHAHAHA.',
        'I like remembering this one. It reminds me that even in the middle of everything, we still had room for jokes, games, and laughing at nothing.',
      ],
      handNote: 'A whole presentation. I regret nothing.',
      photo: {
        slot: 11,
        alt: 'The title slide of Karl’s Skyrim PowerPoint proposal',
        label: 'a very serious proposal',
        fit: 'contain',
      },
      art: 'skyrim',
    },
    {
      id: 'games',
      number: '11',
      tag: 'Intermission II · games',
      title: 'The games we kept coming back to.',
      accent: 'kept coming back',
      paragraphs: [
        'Not every keepsake is heavy, and not every one is a grand gesture. Some of my favorite ordinary hours were spent in games: Mobile Legends: Bang Bang, The Forest, Left 4 Dead 2, Valorant, and Wuthering Waves.',
        'Some of them we played together, some we played apart, and one of them turned into a date — there’s a Wuthering Waves screenshot in here to prove it. I liked having something silly to share that wasn’t about fixing anything or carrying anything. Just “one more game?”',
        'I hope there are plenty more game nights ahead. I’d still pick you for my team — even when we lose.',
      ],
      handNote: 'One more game? (The answer is always yes.)',
      photo: {
        slot: 12,
        alt: 'Karl and LJ on a date in Wuthering Waves',
        label: 'a Wuthering Waves date',
        fit: 'contain',
      },
      art: 'games',
    },
    {
      id: 'december',
      number: '12',
      tag: 'December 2026',
      title: 'Different desks. Same story.',
      accent: 'Same story',
      paragraphs: [
        'Right now, we’re finishing our internships at different places. You’re at DILG; I’m at GSIS. Different offices, different people, different days.',
        'You call me love, mi amore, and Dolce. And since November 1, straight through the holidays, I’ve been your kap — and I’d be lying if I said it didn’t make me smile every time. Whatever name you use, I’m glad it’s me you’re calling.',
        'We still talk. We still check in on each other. We still have the occasional misunderstanding. But as of tonight, we’re still in our mutual understanding, still growing, and I’m grateful for that.',
        'The biggest thing that changed this year wasn’t something that happened between us. It’s happening inside me. I’m slowly finding myself again: my focus, my friends, my work, my future. I’m learning that I can care for you, support you, and love you without abandoning myself or trying to fix everything in your life. I’m learning to see when I’m close to my limit and to set boundaries before my exhaustion turns into something you have to survive.',
      ],
      handNote: 'Two desks, one thread. Still finding my way back to me.',
      photo: {
        slot: 13,
        alt: 'Karl and LJ in December 2026',
        label: 'December 2026 — still here',
      },
      art: 'interns',
    },
  ] as Chapter[],

  keepsakes: {
    smile: {
      stickyTop: 'first year · SCC',
      stickyNote: 'I liked you before I even knew you.',
    },
    padula: {
      title: 'PADULA',
      venue: 'SCC Sports Event',
      admit: 'ADMIT ONE',
      line1: 'First attempt at talking to you',
      line2: 'A very smooth confession (not)',
      barcodeNote: 'NO. 001 · KEEP THIS STUB',
    },
    message: {
      stamp: 'NOV 1',
      time: 'delivered',
      bubbles: [
        'okay this is random but you keep showing up on my TikTok',
        'there’s something I’ve been keeping to myself for almost two years...',
        'I like you.',
      ],
    },
    flowers: {
      title: 'FLOWERS FOR LJ',
      line1: 'First bouquet · First date',
      line2: 'Rotonda',
      priceLabel: 'TOTAL',
      price: '₱1,700',
      total: 'Worth every peso',
      date: 'A day I’ll keep',
    },
    calls: {
      big: '24/7',
      status: 'CALL CONNECTED',
      start: 'late night',
      end: 'early morning',
      caption: 'ended by: sleep (not by choice)',
      tagline: 'Every night, if we could.',
    },
    pool: {
      title: 'LEI’S RESORT',
      subtitle: 'Swimming pass',
      lines: ['Good for one sunny day', 'With our friends', 'Hugs from behind: unlimited'],
      stamp: 'POOL DAY',
    },
    deans: {
      school: 'Saint Columban College',
      award: 'Dean’s Lister',
      name: 'LJ Caballero',
      line: 'For the hard work, the late nights, and the strength you kept finding.',
      sealTop: 'PROUD',
      sealBottom: 'OF YOU',
    },
    cebu: {
      title: 'CEBU',
      sub: 'Boarding pass · round trip',
      lines: ['With our friends', 'I hit, punched, and kicked you', 'I said sorry. I still regret it.'],
      stamp: 'NO EXCUSES',
    },
    anniversary: {
      big: '2',
      label: 'YEARS',
      lines: ['Not perfect. Not pretend.', 'Thank you for trying.', 'I’m sorry for the times I made it unsafe.'],
      stamp: 'STILL GROWING',
    },
    skyrim: {
      deckLabel: 'A business proposal · by Karl Angelo Medina',
      slides: [
        {
          heading: 'Why you should buy me Skyrim',
          body: 'Special Edition + Anniversary Edition',
          foot: 'For the consideration of LJ Caballero',
        },
        {
          heading: 'The investment',
          body: 'One game. Hundreds of hours. One very happy Karl. Both editions included.',
          foot: 'A wise financial decision, probably',
        },
        {
          heading: 'The return',
          body: 'You get to watch me shout at dragons. I get to tell you about my character. Endless quality time.',
          foot: 'Projected happiness: yes',
        },
        {
          heading: 'The ask',
          body: 'So... what do you think, mi amore?',
          foot: 'Thank you for your consideration.',
        },
      ],
      next: 'Next slide',
      prev: 'Previous slide',
      counter: 'Slide',
    },
    games: {
      label: 'THE GAMES WE PLAYED',
      foot: 'player two, on and off the screen',
      items: [
        { name: 'Mobile Legends: Bang Bang', meta: '5v5 · one more match', tone: 'berry' },
        { name: 'The Forest', meta: 'survive together', tone: 'forest' },
        { name: 'Left 4 Dead 2', meta: 'co-op chaos', tone: 'violet' },
        { name: 'Valorant', meta: 'clutch or laugh', tone: 'coral' },
        { name: 'Wuthering Waves', meta: 'a date, kind of', tone: 'gold' },
      ],
    },
    interns: {
      badges: [
        { agency: 'GSIS', name: 'KARL', role: 'Intern · finding his way back' },
        { agency: 'DILG', name: 'LJ', role: 'Intern · making herself proud' },
      ],
      note: 'Different offices, same thread.',
    },
  },

  extras: {
    title: 'Little things I didn’t want to leave out.',
    accent: 'Little things',
    hand: 'more of us, in no particular order',
    label: 'extra keepsake',
    alt: 'A photo of Karl and LJ',
    captions: {
      14: 'a random Chowking date because she was hungry',
      15: 'meeting her cousin',
      16: 'a random morning-or-afternoon call',
      17: 'Opening of Plaza, 2025',
      18: 'a random morning call',
      19: 'the flower-in-my-ear call (worth it)',
      20: 'Dapitan Snow World — pretending we were okay',
      21: 'my birthday, 2025, at Shakey’s',
      22: 'my birthday, 2026 — the gifts she gave me',
      23: 'our date at Brewkid',
      24: 'before the Doomsday showing',
      25: 'a random library moment',
      26: 'a random picture at my house',
      27: 'her and her cat (pure randomness)',
      28: 'the boat to Cebu',
    } as Record<number, string>,
  },

  letterSection: {
    title: 'Some things needed their own envelope.',
    accent: 'own envelope',
    hand: 'open it when you’re ready',
    aside: 'No rush. It’ll keep.',
    sealPrompt: 'Press the seal to open',
    sealAria: 'Open Karl’s letter to LJ',
    envelopeTo: 'For LJ',
    envelopeToSub: 'my mi amore',
    envelopeFrom: 'from Karl — your Dolce, your kap',
    stampTop: 'FOR LJ',
    stampBottom: '2026',
    postmark: 'DEC 31 · 2026 · K & LJ',
    letterAria: 'Karl’s letter to LJ',
    openAgain: 'Open it again',
    close: 'Fold it back',
    closeHint: 'You can open it whenever you need it.',
    burnLabel: 'Click me',
    burnNote: 'the letter burns. something grows.',
    burningStatus: 'The letter is catching fire…',
    roseKicker: 'where the letter was',
    roseTitle: 'A rose, for you.',
    roseLine: 'What burns away doesn’t get the last word. For my mi amore, from her kap.',
    roseAria: 'A red rose blooming while petals fall around it',
    roseAgain: 'Read it again',
    roseAgainHint: 'The letter is still here whenever you want it.',
  },

  letter: {
    /* Verbatim from "New Year 2026 LSM.docx" — every paragraph, unedited.
       Do not add a salutation, sign-off or P.S. inside this letter. */
    paragraphs: [
      "Happy New Year, mi amoreee. ❤️",
      "Hala, ambot asa ko magsugod ani HAHAHA. Daghan kaayo kog gusto isulti nimo, and sometimes I feel like bisan unsa pa kadaghan akong words, murag kulang gihapon para ma-express tanan nga naa sa akong heart. But I still want to try, kay I want you to know how much you mean to me, how thankful I am nga niabot ka sa akong life, and how much I appreciate you every single day.",
      "Sometimes makahuna-huna ko sa atong beginning, katong first year pa nato sa SCC. Kinsa gud tawon magtuo nga ang woman nga akong nakita from my very own eyes kay naay very beautiful na smile would eventually become someone na ing-ani ka importante sa akong life? Love at first sight jud siguro to or something HAHAHA. I still remember how I had to keep my distance for a long time, waiting for the right moment, kay I knew nga naa pa kay someone at that time. I never really knew nga ang simple nga admiration nako nimo would turn into something na ing-ani ka deep.",
      "Then came PADULA, katong random kaayo na pagduol nako nimo HAHAHA. I still laugh whenever I remember how I made up that story na naa koy na-fall na lain just to have a reason to interact with you. And then November 1 came, when I noticed na sige kag gawas sa akong TikTok, so I finally messaged you. Simple ra kaayo akong reason ato, but deep inside, I was just looking for a chance to talk to you. I even confessed na I liked you. Imagine, gikan ra sa random TikTok appearances, here we are now. Who would've thought, noh?",
      "And I'll never forget our first date sa Rotonda. The flowers, the nervousness, the excitement, and the happiness na finally naka-spend kog time with you like that. First time jud nako naghatag og flowers, and I wanted it to be special because you were special to me. I hope you remember that moment the way I do. Maybe para sa uban kay ordinary ra siya na date, but for me, it was one of those memories na dili gyud nako gusto malimtan.",
      "Then naa pa jud tong atong 24/7 video calls. HAHAHAHA. Kanang dili na ta matulog just because we still wanted to talk to each other. Sometimes wala na gani tay klarong topic, pero sige gihapon ta og storya kay basta magkauban lang ta, happy na ta. Even the silence felt comfortable. I miss those days sometimes, kanang murag wala tay lain gihunahuna kundi ang pag-enjoy sa time na naa ta together.",
      "And of course, Lei's Resort! Katong swimming ta with our friends, and those little moments na imo kong e hug from behind while naa ta sa tubig. Ambot if you still remember those moments, but I do. I remember the smallest details, even the things na basin nakalimtan na nimo. Kay sometimes, it's not really the big moments that stay with us. It's those little, unexpected things na makapasmile nato even when we're just remembering them.",
      "Pero mi amore, kabalo man ta na dili tanan parte sa atong story kay puro happy memories.",
      "We've had our fair share of struggles. Daghan tag naagian na misunderstandings, disappointments, arguments, and moments na murag dili na nato mahibaw-an unsaon pag-fix sa tanan. We both entered this connection carrying our own experiences and pain. Naa kay mga things from your past na naka-affect sa imo, and naa pud koy kaugalingong struggles na dugay na nako gidala even before pa ta nagkaila.",
      "I know there were times na I tried so hard to help you understand things, especially those situations from your past na I believed were hurting you. I wanted you to see your worth, to recognize na you deserved better, and to understand na dili nimo kinahanglan magpabilin sa something na makapahurt nimo. Maybe there were times na sobra ra pud ko ka-insistent because I wanted you to realize those things immediately. But I hope you know that my intention was never to make you feel small or make decisions for you. I wanted you to have the chance to see yourself the way I saw you; as someone valuable, capable, and deserving of genuine happiness.",
      "I also remember how much I wanted to support you with your studies. Kanang Dean's Lister na goal nimo, I really wanted to see you achieve it. Dili lang because of the award itself, but because I knew how much it meant to you. I knew na gusto nimo mapakita sa imong parents and sa imong uncle na nag-support sa imong education na kaya nimo. I wanted you to feel proud of yourself. I wanted you to experience that feeling na after all the effort, sleepless nights, and sacrifices, naa jud kay something nga maingon nimo na, \"I did it.\"",
      "And I hope you never forget na proud kaayo ko nimo. Even if sometimes I don't say it enough, I see your efforts. I see how hard you try, and I know na dili lalim ang imong mga responsibilities. I hope you continue believing in yourself because you're capable of achieving so many things. Dili kinahanglan na pirmi ka successful para mahimong worthy of appreciation. Even on your difficult days, even when you feel like you're falling behind, you're still someone worth being proud of.",
      "But somewhere along the way, I also started forgetting about myself.",
      "I became so focused on making sure na okay ka, na happy ka, na makab-ot nimo imong goals, and na dili ka mag-inusara sa imong struggles. I kept giving whatever time and energy I had, even during moments na ako mismo wala na pud koy nahibilin. There were times nga nasakitan ko but chose to keep quiet. There were moments nga I ignored my own feelings because I thought na mas importante na ma-fix nato ang situation.",
      "Eventually, I started losing parts of myself. Katong sweet, caring, patient, understanding, and loving nga version sa akong kaugalingon na familiar kaayo nako sauna. I became exhausted, numb, and disconnected from the things I used to enjoy. Even my hobbies, my friendships, my interests, and the things I loved doing started feeling distant.",
      "There were moments na bisan akong own health, eating habits, sleep, and even my studies, wala na kaayo nako gi-prioritize. I was so concerned about your progress na sometimes I forgot na naa pud koy kaugalingong future na kinahanglan atimanon. As long as I knew na okay raka, na makapasar ka, and you were doing well, murag okay ra nako bisan ako mismo naglisod.",
      "But I eventually realized na dili diay healthy na mawala nako akong kaugalingon just to make sure na dili mawala ang usa ka person. I can care for you deeply without abandoning myself. I can support you without forgetting my own dreams. And I can love someone while also learning how to take care of my own heart.",
      "I know na naa pud koy mga moments na dili ko proud of. There were times na tungod sa akong exhaustion and frustrations, dali ra kaayo ko ma-trigger, masuko, or ma-irritate, even when you were already trying to make things better. I know there were times na nasakitan ka tungod sa akong words and actions. And I want you to know na I am genuinely sorry for those moments.",
      "Dili nako gusto gamiton akong past, akong exhaustion, or whatever struggles akong naagian as an excuse for hurting you. What happened was still my responsibility. You didn't deserve to be treated badly, and I understand that sorry alone cannot erase the pain na akong nahatag. I want to keep working on myself, not just by saying na magbag-o ko, but by showing it through my actions, my patience, and the way I handle difficult situations.",
      "I want you to feel safe, respected, and appreciated. I want to become someone who can communicate properly instead of letting anger speak for me. Someone who knows when to pause, when to listen, and when to take responsibility. Kay if naa man koy gusto na mahatag nimo, it's a kind of care na dili makapahadlok or makapasakit nimo.",
      "And I also want to acknowledge your efforts. I know na there came a point when you started realizing na daghan na kaayo ang nahitabo and kinahanglan na jud nato i-work out ang mga things. I noticed the changes you were trying to make. I noticed when you tried to understand me, when you made an effort to fix things, and when you tried to meet me halfway. Dili man siguro perfect tanan, but I appreciate those efforts, mi amore. I hope you know na nakita nako na permi, even when I don't always say it.",
      "Kabalo ka, there were moments na confusing kaayo akong feelings. Part of me was exhausted and hurt, but another part of me couldn't imagine simply letting you go. There were times na gusto na nako mo-distance because I didn't know how to handle everything, but at the same time, sakit pud kaayo ang thought na mawala ka. I was caught between wanting to protect myself and wanting to keep holding on.",
      "But I'm learning na love shouldn't mean constantly hurting ourselves just to prove na willing ta magpabilin. I want us to have something healthier. Something na dili nato kinahanglan i-sacrifice atong peace just to maintain. I want us to be able to talk about things without being afraid of each other's reactions. I want us to understand each other without making one person carry all the emotional weight.",
      "I still remember the times na nasakitan ta tungod sa mga situations involving your past. There were moments na dili jud lalim para nako, and I know there are details na dili na kinahanglan nato balik-balikon. I remember how we even reached a point na nagbulag ta temporarily because I couldn't handle seeing certain things anymore. And I remember that moment sa stage, when someone who liked you held your hand while you were singing. Maybe other people didn't know what was happening inside me, but it hurt a lot. I witnessed something na lisod kaayo nako i-process at that time.",
      "But I don't want our entire story to be defined by those painful moments. I don't want to spend the rest of our time together constantly looking backward. I want us to learn from what happened, understand what hurt us, and make better decisions moving forward.",
      "Even that Cebu trip with our friends taught me something. I know na na-misunderstand nimo akong intention when I held my best friend's girlfriend's hand for that brief moment, even though they both gave me permission. I was trying to understand a feeling I had been longing for, but I failed to communicate it properly to you. I understand why it hurt and confused you. We spent the rest of that trip having disagreements when we were supposed to be enjoying ourselves with our friends.",
      "And I'll never forget how, after we got home, you went to my place after dropping your things at yours. We were almost at the point of giving up, but somehow, we still found a way to talk and make up. That moment reminded me na sometimes, we really need to stop and listen to each other before making conclusions. We can't expect each other to understand everything without proper communication.",
      "And now, look at us. We're both doing our internships, you at DILG and me at GSIS. Lahi na atong environment, lahi na atong responsibilities, and we're both slowly getting closer to the things we've been working toward. I'm happy na we're finally experiencing this stage of our lives. I hope you're enjoying your internship, learning new things, meeting people, and discovering more about what you're capable of.",
      "I'm also happy because I'm slowly finding myself again. Slowly but surely, murag nabalik na nako ang parts sa akong self na dugay nakong wala na-feel. I'm starting to reconnect with my interests, my dreams, my skills, and the things that make me feel alive. And I hope I continue doing that, because I want to become a better version of myself; not only for you, but also for me.",
      "I want to graduate, build my career, improve my skills, and become someone na proud pud ko sa akong kaugalingon. I want you to have those things, too. I want both of us to succeed independently while still being able to celebrate each other's achievements. Dili kinahanglan na mag-unahan ta. Dili kinahanglan na i-compare nato atong progress. We have our own timelines, and I hope we continue encouraging each other along the way.",
      "Mi amore, please don't forget to take care of yourself, ha? Ayaw pirmi pagpa-stress sa imong responsibilities. Eat properly, drink your water, get enough sleep, and take breaks when you need them. I know sometimes daghan kaayo kag gihunahuna, and you tend to focus on what needs to be done next, but please remember na ikaw pud kinahanglan atimanon. Your body, your mind, and your happiness matter.",
      "And please, don't be too hard on yourself. If naa kay mistakes, learn from them. If naa kay bad days, allow yourself to rest. If things don't go according to plan, it doesn't mean na failure naka. You don't have to prove everything to everyone all the time. I hope you eventually become as kind to yourself as you are when you're trying to comfort other people.",
      "I want to keep seeing you grow. I want to see you achieve your dreams, graduate, and experience all the things you've been looking forward to. I want to see you smile because you're genuinely happy with where you are in life. And I hope that when those moments come, you'll remember na naa kay mga days na kapoy kaayo, but you still chose to keep going.",
      "I also want more ordinary days with you. Kanang random dates na wala kaayoy plano, random food trips, spontaneous laag, silly conversations, and those moments na magkatawa ta sa mga butang na kita ra duha ang makasabot. I want more late-night talks, more pictures, more adventures, and more memories na someday atong balikan while saying, \"Remember when we did that?\"",
      "I want to experience more of life with you, but I also want us to have room to grow individually. I don't want either of us to feel like we have to give up everything just to prove our feelings. I want us to be each other's encouragement, not each other's limitation. I want us to be able to say na, \"I'm happy you're doing well,\" even when we're busy with our own lives.",
      "And about us, I know na wala pa gihapon tay official label. We've been through two years and one month of this journey, and sometimes funny gihapon hunahunaon na ing-ani na kadugay. HAHAHA. But I don't want you to feel pressured because of the time I've spent waiting. I don't want you to feel like you owe me a certain answer or that you need to rush anything just because of our history.",
      "I just want you to know na what I feel for you has been genuine. The time, effort, memories, and affection I've shared with you were never things I did just to receive something in return. I chose to stay because you mattered to me, and I still hope that whatever direction our story takes, we continue treating each other with honesty and respect.",
      "You know, I still love those little names we have for each other. Mi amore, ame, and love, and maskin unsa ra gud HAHAHA. Simple ra kaayo paminawon, but somehow, they make me smile. Sometimes, one little message from you can make an ordinary day feel a little lighter. Even the random updates you send, the little things you share, and the stories about your day mean something to me. I hope you never think na kinahanglan nimo maghatag og grand gestures just to make me happy. Sometimes, knowing that you're okay is already enough to make me smile.",
      "Thank you for the beautiful memories, mi amore. Thank you for the laughs, the random calls, the dates, the hugs, the little conversations, and even the moments when we learned something difficult about ourselves. Thank you for allowing me to become part of your life and for sharing parts of yourself with me.",
      "I'm sorry for the moments when I wasn't gentle enough with your feelings. Sorry for the times I failed to understand you, for the times I let my emotions get ahead of me, and for the times when I made things harder than they needed to be. I know that we both have things to improve, and I hope we continue doing that with sincerity.",
      "I don't expect us to suddenly become perfect. I don't expect every misunderstanding to disappear overnight. What I hope is that we continue choosing healthier ways to deal with things. That we become more honest, more patient, and more understanding. That we learn how to apologize properly and, more importantly, how to change the behaviors that caused the hurt in the first place.",
      "And if there is one thing I want you to remember from this very long message, it's this: you are important, you are appreciated, and you deserve to be happy.",
      "I hope life becomes kinder to you. I hope your worries become lighter, your dreams become closer, and your efforts eventually turn into the achievements you've been praying and working for. I hope you never lose that beautiful smile na una nakong nakita sa SCC. And even if life gets difficult, I hope you never forget na you are more than your struggles, your mistakes, or the expectations other people have for you.",
      "Sometimes I wonder what would happen if I could go back to that first year of college, to that moment when I first saw you. Knowing everything I know now; the happy memories, the difficult moments, the misunderstandings, the lessons, and how much we've both changed, I would still be grateful that our paths crossed. Not because everything was easy, but because I got to know someone who became such a meaningful part of my life.",
      "I don't know exactly what tomorrow holds, but I hope we continue making the most of the days we have. I hope we get to create more memories, experience more milestones, and celebrate more achievements. I hope we become people who can look back at our younger selves and say na, \"We've grown so much.\"",
      "So ayaw kalimot na proud ko nimo, ha? Proud ko sa imong progress, sa imong efforts, and sa person na slowly nimo ginabuild yourself into. And I hope you are proud of yourself, too.",
      "Thank you for being you, Mi amore. Thank you for being the girl whose smile caught my attention, the girl I admired from a distance, the girl I eventually got to talk to, and the person who became a big part of my everyday thoughts and memories.",
      "I love you, mi amore. I hope you feel that love through the way I speak to you, the way I listen, and most importantly, through the way I treat you. I still have a lot to learn, and I know I won't always get everything right, but I want to keep growing into someone who can give you the respect, kindness, patience, and genuine care that you deserve.",
      "Amping pirmi, akong ame. Don't forget to smile, don't forget to rest, and don't forget na naa kay kaugalingong dreams na worth fighting for.",
      "Here's to more peaceful days, more genuine laughter, more growth, more understanding, and hopefully, many more beautiful memories together.",
      "Iloveyousomuch, mi amore. Always take care of yourself, okay? You deserve all the good things life has to offer. Once again, Happy New Year! And Happy 2 years and 2 Months! Bahalag late hehe. ❤️",
    ],
  },

  finale: {
    title: 'Our story is still being written.',
    accent: 'still being written',
    sub: 'Two years and one month. Still mi amore. Still growing. I don’t know what the next chapter holds, but I know I want it honest, gentle, and ours to write.',
    status: 'December 31, 2026 · still in our mutual understanding · still growing',
    buttonLabel: 'Press the heart',
    prompt: 'It’s yours. Press it.',
    afterPressHint: 'Press it again. There’s more where that came from.',
    notes: [
      'You’ll always be my mi amore, LJ.',
      'I’m grateful for you — for trying, for being you, and for how far we’ve both come.',
      'I’m learning to love you better, and to take care of myself too.',
      'Whatever 2027 brings, I’m glad I got to love you through 2026.',
      'Dolce. Kap. Love. Mi amore. Ame. I’ll answer to all of them.',
    ],
  },

  footer: {
    hand: 'from the first smile, to whatever comes next',
    identityLead: 'I’m Karl Angelo Medina.',
    identityTail: 'She’s LJ Caballero,',
    identityAccent: 'my mi amore.',
    note: 'This is our story: from the first smile, through everything we’ve experienced, to whatever comes next.',
    still: 'Our story is still being written.',
    metaDate: 'December 31, 2026',
    metaMade: 'Made with all my heart, for LJ.',
    replay: 'Read it again from the top',
  },

  music: {
    play: 'Play our song',
    pause: 'Pause our song',
    statusBlocked: 'The song is ready. Press Play our song to start it.',
  },
};
