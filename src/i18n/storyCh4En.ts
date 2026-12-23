import type { StoryNodeTranslation } from './contentEn';

export const STORY_CH4_EN: Record<string, StoryNodeTranslation> = {
  // ============ 【第一幕：風紀暗部喝茶室】 ============
  ch4_01: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'B1 · Intelligence Tea Room',
    text: 'The day after the Chongqing summit, I stepped out of the Attendant Office hoping to grab a pork-floss bun from the tuck shop. Two blinks later, I was somehow seated inside an unmarked basement interrogation room that does not exist on any campus map.',
  },
  ch4_02: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Special Black Tea',
    text: '“Good afternoon, Secretary. Won’t you have some of our special black tea? Go on, take a sip—you’ll feel completely… relaxed. Sleepy, even. Please, don’t be shy.”',
  },
  ch4_03: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Tea Interrogation',
    text: '…Wait a second. Why does this tea smell suspiciously strong? A ten-centimeter-thick black photo album slams onto the table, overflowing with razor-sharp telephoto snapshots of me—from Fuxing Beef Noodles to the snowy rockery at Huaqing Pool, all the way down to individual sugar crystals in Chongqing Café!',
  },
  ch4_04: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Total Surveillance',
    text: '“Whenever the President’s safety or emotional stability is involved, our lenses leave zero blind spots. Incidentally, regarding your unauthorized reading of Jieshi’s Diary—since she seemed oddly cheerful the next morning, that file remains ‘under observation.’”',
  },
  ch4_05: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'The Question',
    text: '“So tell me: are you an elite Yan’an infiltrator sent to dismantle the President’s defenses… or merely an ordinary student foolish enough to try monopolizing her for yourself?”',
  },
  ch4_choice_1: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Tea Interrogation Choice',
    text: 'Yunong leans in with a polite, chilling smile. How do you survive this cup of tea?',
    choiceLabels: {
      ch4_1a: 'Drink it in one gulp: “Great brew! More importantly, Senpai—you haven’t slept, have you?”',
      ch4_1b: '“The advantage is mine! Actually I’m an undercover auditor sent to bust your overtime!”',
      ch4_1c: 'Bolt straight for the steel door: “Help! Illegal detention!”',
    },
    choiceHints: {
      ch4_1a: 'Suspicion drops to 0% / Yunong Affection +25',
      ch4_1b: 'Warning: may trigger Bad End 04',
      ch4_1c: 'Suspicion +50% (failed escape)',
    },
  },

  // Branch 1-A
  ch4_1a_01: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Careless Kindness',
    text: '“Remarkably well brewed, thank you, Senpai. (Whoa—double chamomile black tea! Actually super smooth!) I’m nobody’s spy. I just don’t like watching the President shoulder everything alone. …You haven’t slept properly in days, have you? Doesn’t your wrist ache crouching with a telephoto lens all day?”',
  },
  ch4_1a_02: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Composed Facade Cracks',
    text: '“…Wh-what does my wrist aching have to do with anything?! Surveillance is my solemn duty—no concern of yours! And… nobody has ever finished my special tea without fleeing, let alone asked if I’d gotten enough sleep… You really are more dangerous than Runzhi Mao.”',
  },
  ch4_1a_03: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Secret Pineapple Cake',
    text: 'Despite the scolding, she quietly shuts the black album, slips it into a drawer—and nudges a private pineapple cake across the table onto my saucer.',
  },

  // Bad End 04
  ch4_1b_01: {
    chapterLabel: 'Bad End 04',
    sceneTitle: 'Fatal Bluff',
    text: '“Ha! The advantage is mine! In truth, I’m a confidential inspector from the Principal’s Office investigating unauthorized surveillance of students and faculty! Hand over the film reels immediately!”',
  },
  ch4_1b_02: {
    chapterLabel: 'Bad End 04',
    sceneTitle: 'Steel Door Deadbolted',
    text: '“…I see. If you are a ‘confidential inspector,’ then I simply cannot risk releasing you back into the open. Do enjoy fifteen more pots of special black tea while reciting all eight hundred pages of the Whampoa Disciplinary Code from memory.”',
  },
  ch4_1b_03: {
    chapterLabel: 'Bad End 04',
    sceneTitle: 'The Spy Was Next to You',
    text: 'And so, through sheer arrogance, I bluffed myself straight into permanent detention in the Intelligence Bureau. By graduation day I had become immune to every herb known to science—and hadn’t seen sunlight in years.',
  },

  // Branch 1-C
  ch4_1c_01: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Electromagnetic Lock',
    text: '“Secretary, that door is secured with a dual-sided magnetic lock. Without my fingerprint, it does not budge. Incidentally, attempting to flee an interview raises your suspicion index by fifty percent.”',
  },

  // ============ 【第二幕：委員長破門護短】 ============
  ch4_act2_01: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Supreme Override!',
    text: '“DAI! YU! NONG! Who authorized you—without my Handwritten Directive!—to haul a secretary of the Attendant Office down into the basement to ‘have some tea’?! Interrogating my own staff—is this a mutiny?!”',
  },
  ch4_act2_02: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Crisp Ninety-Degree Bow',
    text: '“Reporting to the President: merely a routine counter-infiltration briefing, with zero intent to overstep. Since you have arrived to collect him personally, I shall withdraw at once.”',
  },
  ch4_act2_03: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Skipping Class Hand-in-Hand',
    text: '“Come along, foolish secretary! Always giving me headaches—getting lured into a basement just buying a bun! This afternoon I am taking you off campus for ‘field terrain inspection.’ No arguments—move out!”',
  },
  ch4_act2_04: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Soft Shutter Click',
    text: '“…Hm. It really has been a long time since the President looked that lively. Still, Secretary—if I ever catch you making her cry again, chamomile won’t be the only thing steeped in your next cup.”',
  },

  // ============ 【第三幕：後山溪邊看小魚逆流而上】 ============
  ch4_act3_01: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Mountain Stream Valley',
    text: '“Field terrain inspection” turns out to mean the Student Council President herself leading me off to skip class by the clear mountain brook. Beside a mossy boulder, Jieshi-chan finally removes her signature officer’s cap—letting her silver hair catch the afternoon breeze.',
  },
  ch4_act3_02: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Without the Cap',
    text: '“…Whew. Quiet at last. Back on campus, Xueliang wants to lock doors, Runzhi smiles with daggers tucked in her sleeves, Meiling says I’m too stiff, and even Yunong… looks ready to declare war on the planet on my behalf.”',
  },
  ch4_act3_03: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Without the Cap',
    text: '“They all genuinely care about you, President—their affection just tends to be a little… heavily militarized. Wearing that cap and holding command posture all day must get exhausting, right?”',
  },
  ch4_act3_04: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'The Textbook Moment!',
    text: '“—Look! Secretary, look at those tiny fish in the rapids! Do you see them?! Facing relentless rushing currents, they neither complain about the flow, nor beg for American Aid, nor declare a Strategic Retreat! By sheer unyielding willpower, they swim upstream!”',
  },
  ch4_fish_minigame: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Watching Fish Swim Upstream · 30s',
    text: 'In the sparkling current, tiny fish thrash bravely against the rushing stream…',
  },

  // Branch 2-A: Full 30s Holy Light CG
  ch4_2a_01: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Golden Halo Descends!',
    text: '“Yeah… I get it now. You’re just like those little fish, aren’t you, President? No matter how hard the current pushes back, you’ve never once given up. …You don’t have to fight the stream alone anymore. I’ll stand beside you like a rock and break half the waves for you.”',
  },
  ch4_2a_02: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Afternoon Breeze Upstream',
    text: '“…You ridiculous secretary. When you talk like that occasionally, it’s dangerously unfair. …Do not move. Stay right here and watch the fish with me for five more minutes. That is a verbal Presidential Directive—insubordination is forbidden.”',
  },

  // Branch 2-B: Skip & Roast Biology Textbook
  ch4_2b_01: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Literal Biology Check',
    text: '“Uh… President, this is really inspiring and all, but didn’t biology class explain last week that fish face upstream because of ‘rheotaxis’—so water flows easily through their gills and washes bugs straight into their mouths…?”',
  },
  ch4_2b_02: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Creek Splash Ambush',
    text: '“…Niang Xi Pi!! You utterly unpoetic blockhead! Who authorized you to cite a biology textbook during a profoundly historic moment of inspiration?! Take this—live-fire upstream combat drill!”',
  },
  ch4_2b_03: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Silver Laughter',
    text: 'Watching her eyes crinkle into bright crescents, water droplets glittering like prisms in her silver hair—I decide that moment is worth far more than any textbook biography.',
  },

  // ============ 【第四幕：黃昏中庭銅像怪談與雙重日記】 ============
  ch4_act4_01: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Central Courtyard · Dusk',
    text: 'By the time we return to campus, amber sunset stains the sky. Passing the bronze statue of the academy’s founding commander in the central courtyard, I freeze and rub my eyes.',
  },
  ch4_act4_02: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'The Statue Mystery',
    text: '“Huh? President, I swear when I walked past this morning, the statue had its LEFT foot forward… Why is its RIGHT foot forward now?”',
  },
  ch4_act4_03: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'The Statue Mystery',
    text: '“N-nonsense! How could a bronze statue switch legs by itself?! You stared at those fish too long! Walk faster—we still have club budgets to approve!”',
  },
  ch4_act4_04: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Crimson Wax Invitation',
    text: 'Glancing back at the statue’s stone plinth in the fading light, something catches my eye: an envelope sealed in crimson wax, addressed “To the Whampoa Student Council & Yan’an Representatives”…',
  },
  ch4_act4_05: {
    chapterLabel: 'Chapter 4',
    sceneTitle: 'Twin Diaries',
    text: 'After reading that spine-chilling surveillance log, another familiar sheet of rice paper stamped with a vermilion seal waits right beneath it…',
  },
};
