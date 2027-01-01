/**
 * ─────────────────────────────────────────────────────────────
 *  ALAALA 2026 — EDIT EVERYTHING HERE
 * ─────────────────────────────────────────────────────────────
 *  Every word on the site lives in this file. Change it freely.
 *
 *  In the letter, wrap words in **double asterisks** to give them
 *  a yellow highlighter stroke, or *single asterisks* to italicise.
 *
 *  Photos are not listed here. Drop them into public/photos:
 *    01      = cover photo in the opening
 *    02–12   = keepsakes 01–11, in order
 *    13+     = optional extra keepsakes before the envelope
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
  | 'interns';

export type Chapter = {
  id: string;
  number: string;
  tag: string;
  title: string;
  accent: string;
  paragraphs: string[];
  handNote: string;
  photo: { slot: number; alt: string; label: string };
  art: ArtType;
};

export const story = {
  meta: {
    title: 'Alaala 2026 — For LJ, from Karl',
    description:
      'A year-end memory box for LJ Caballero, from Karl Angelo Medina. Eleven keepsakes on one red thread, one sealed letter, and a heart to press.',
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
      'Before the year ends, I wanted you to have somewhere to keep it all: the waiting, the late-night calls, the hard parts, the ridiculous PowerPoint, and every little thing that still makes me laugh. Eleven keepsakes from two years and one month.',
    scrollCue: 'Start with the smile',
    index: ['11 keepsakes', '1 letter', '1 heart to press'],
    photo: {
      slot: 1,
      alt: 'Karl and LJ together',
      label: 'us, somewhere along the way',
    },
    printCaption: 'us, somewhere along the way',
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
        alt: 'A photo from Karl and LJ’s first year at Saint Columban College',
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
      photo: { slot: 3, alt: 'Karl and LJ being silly together', label: 'us being ridiculous' },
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
        alt: 'A photo from the early days of Karl and LJ’s conversations',
        label: 'where it all started',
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
      photo: { slot: 5, alt: 'Karl and LJ on their first date at Rotonda', label: 'our first date' },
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
        alt: 'Karl and LJ on one of their long video calls',
        label: 'sleepless nights, full heart',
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
        alt: 'LJ working on her studies or celebrating her Dean’s Lister award',
        label: 'her hard work paid off',
      },
      art: 'deans',
    },
    {
      id: 'cebu',
      number: '08',
      tag: 'The trip that tested us',
      title: 'Cebu. The trip that almost ended everything.',
      accent: 'almost ended everything',
      paragraphs: [
        'We had already separated once before, so Cebu scared me in a way I didn’t know how to say. It was supposed to be a happy trip with our friends, but a misunderstanding between us turned into a fight that followed us through much of it.',
        'When we got home, I thought we had reached the end again. Then you dropped your things at your house and came straight to mine. We talked. We made up.',
        'I never forgot that. Even after everything, we found our way back to each other.',
      ],
      handNote: 'You came straight to my house. I’ll never forget that.',
      photo: {
        slot: 9,
        alt: 'Karl and LJ on their trip to Cebu with friends',
        label: 'Cebu, with our friends',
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
        'I hurt you with my words, and I hurt you with my hands. I kicked you. I nearly strangled you. I can name the places — Dapitan, my birthday — but naming them doesn’t make them lighter. There is no excuse for any of it. Not exhaustion, not anger, not how much I was carrying. I was responsible for my hands and my mouth, and I wasn’t safe. I’m sorry.',
        'I’m learning to notice when I’m close to my limit, to step back and set boundaries before I reach that edge, so I never put you in that position again. That has to be shown in my actions, not just written here. You don’t owe me trust; I have to earn it back slowly. Two years meant something to me, even if we were never officially boyfriend and girlfriend. It still does.',
      ],
      handNote: 'I’m sorry for every time I made it unsafe. I’m working on being someone safe.',
      photo: {
        slot: 10,
        alt: 'Karl and LJ together around their second anniversary',
        label: 'two years of us',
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
      photo: { slot: 11, alt: 'A funny photo of Karl and LJ being ridiculous together', label: 'us being ridiculous' },
      art: 'skyrim',
    },
    {
      id: 'december',
      number: '11',
      tag: 'December 2026',
      title: 'Different desks. Same story.',
      accent: 'Same story',
      paragraphs: [
        'Right now, we’re finishing our internships at different places. You’re at DILG; I’m at GSIS. Different offices, different people, different days.',
        'We still talk. We still check in on each other. We still have the occasional misunderstanding. But as of tonight, we’re still in our mutual understanding, still growing, and I’m grateful for that.',
        'The biggest thing that changed this year wasn’t something that happened between us. It’s happening inside me. I’m slowly finding myself again: my focus, my friends, my work, my future. I’m learning that I can care for you, support you, and love you without abandoning myself or trying to fix everything in your life. I’m learning to see when I’m close to my limit and to set boundaries before my exhaustion turns into something you have to survive.',
      ],
      handNote: 'Two desks, one thread. Still finding my way back to me.',
      photo: { slot: 12, alt: 'Karl and LJ in December 2026', label: 'December 2026 — still here' },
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
      lines: ['With our friends', 'A fight that followed us home', 'Still came back to each other'],
      stamp: 'MADE IT BACK',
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
    alt: 'An extra photo of Karl and LJ',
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
    envelopeFrom: 'from Karl, with all my heart',
    stampTop: 'FOR LJ',
    stampBottom: '2026',
    postmark: 'DEC 31 · 2026 · K & LJ',
    openAgain: 'Open it again',
    close: 'Fold it back',
    closeHint: 'You can open it whenever you need it.',
  },

  letter: {
    dateline: 'December 31, 2026',
    salutation: 'My dearest LJ,',
    body: [
      'I’m writing this on the last night of 2026, and I keep thinking about a girl I saw during my first year at Saint Columban College. I didn’t know it then, but that smile would change so much of my life. I waited almost two years before I found the courage to tell you I liked you. **I’m still glad I did.**',
      'Thank you for Rotonda and the first flowers I ever gave you. Thank you for the sleepless 24/7 calls, for Lei’s Resort, for hugging me from behind in the pool, and for every ordinary message that somehow became the best part of my day. Thank you for letting me be part of your Dean’s List journey. I was so proud of you then, and I still am.',
      'I’m sorry for the chapters that weren’t pretty. I hurt you with my words, and I hurt you with my hands — I kicked you, and I nearly strangled you. I won’t dress that up or call it anything smaller than it was. Exhaustion doesn’t excuse it. Anger doesn’t excuse it. You deserved patience, safety, and gentleness, and I wasn’t safe. I’m responsible for that, and for learning to see when I’m close to my limit, to step back and set boundaries before I reach that edge.',
      'Somewhere in trying to be everything for you, I forgot to take care of myself. I’m finding my way back: my focus, my friends, my work, my future. I’m learning that loving you doesn’t mean disappearing. It doesn’t mean carrying your whole world on my back, or letting my whole world shrink to one person. I want to love you honestly, gently, and without making you responsible for my happiness.',
      'You call me “love.” I call you “mi amore,” and sometimes “ame.” Those little names are still my favorite words. I don’t know what 2027 will look like for us. I know we’re still in our mutual understanding, and I’m not writing this to rush you into a label. I’ve waited **two years and one month**, and I’m learning that waiting alone can’t be the foundation. Whatever comes next has to be built by both of us: trust, respect, accountability, and the willingness to keep choosing something healthy.',
      '**I love you, LJ.** Not because I need you to complete me, but because I’ve seen your heart, your strength, and the way you keep trying, and I’m grateful I get to love you. What I want most is for you to be happy, to grow, to heal, and to become everything you hope to be. Whether I get to be beside you for all of it or only some of it, I’ll be thankful for the part I had.',
      'Thank you for this year. Thank you for trying. **Thank you for being you.** I’m sorry for every time I made it unsafe. You deserved safer, and I’m working on being someone who is safe.',
      'Here’s to becoming someone safer, steadier, and more whole. Here’s to you, LJ. Here’s to us, whatever comes next.',
    ],
    signOff: 'Always, with all my heart,',
    signature: 'Karl Angelo Medina',
    ps: 'P.S. I still think you should have bought me Skyrim. (Kidding. Mostly.)',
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
      'Ame. Love. Mi amore. All of it.',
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
  },
};
