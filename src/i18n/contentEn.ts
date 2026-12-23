import type { CgId } from '../data/assets';
import type { EndingId } from '../types/game';
import type { ProfileMetaRow } from '../data/profiles';
import type { SceneTransitionMeta } from '../data/transitions';
import { STORY_CH1_EN } from './storyCh1En';
import { STORY_CH2_EN } from './storyCh2En';
import { STORY_CH3_EN } from './storyCh3En';
import { STORY_CH4_EN } from './storyCh4En';
import { STORY_CH5_AND_ENDINGS_EN } from './storyCh5AndEndingsEn';

export interface ProfileTranslation {
  name: string;
  title: string;
  orderHeader?: string;
  metaRows?: ProfileMetaRow[];
  keywords?: string[];
  bio: string;
  historicalNote?: string;
}

export const PROFILES_EN: Record<string, ProfileTranslation> = {
  player: {
    name: 'You (New Secretary)',
    title: 'Transfer Student / Newly Conscripted Attendant Secretary',
    orderHeader: 'WHAMPOA ACADEMY · APPOINTMENT ORDER',
    metaRows: [
      { label: 'Division', value: 'Student Council Attendant Office' },
      { label: 'Position', value: 'Transfer Student & Personal Secretary' },
      { label: 'Reason Drafted', value: 'Neat handwriting (seized on sight)' },
      { label: 'Current Status', value: 'Surviving Directives & Suspicious Tea' },
    ],
    bio: 'An ordinary transfer student at Whampoa Academy. Drafted on day one by the Student Council President to serve as her personal secretary, all you wanted was a peaceful school life—instead you are dodging Handwritten Directives, physical house arrests, and suspiciously fragrant black tea.',
  },
  jieshi: {
    name: 'Jieshi-chan',
    title: 'Student Council President / Supreme Commander of the Attendant Office',
    keywords: ['Micromanagement', 'Top-Secret Diary', 'Iron-Fisted Tsundere'],
    bio: 'The stern, uniformed Student Council President famous for issuing numbered Handwritten Directives down to a 51.4°C broth temperature. Cold and strict on the outside, yet secretly writing blushing confessions inside her top-secret diary.',
    historicalNote: 'Inspired by Chiang Kai-shek, known for handwritten orders, lifelong “Avenge this humiliation.” diary entries, and strict military discipline.',
  },
  xueliang: {
    name: 'Young Marshal Xueliang',
    title: 'Heir of the Manchurian Campus / Special Trustee Representative',
    keywords: ['Tiger-Embroidered Coat', 'Wealthy Heir', 'House Arrest'],
    bio: 'A dashing, lavish heir draped in a dark overcoat embroidered with golden Manchurian tigers. Charming and playful on the surface—yet alarmingly committed to locking people she cares about indoors for a “heart-to-heart talk.”',
    historicalNote: 'Inspired by the “Young Marshal” Zhang Xueliang, who launched the 1936 Xi’an Incident and spent half a century under house arrest.',
  },
  meiling: {
    name: 'Meiling-senpai',
    title: 'Foreign Affairs Minister / Overseas Sister-School Liaison',
    keywords: ['Cosmopolitan', 'Overseas Aid', 'Crisis Savior'],
    bio: 'An effortlessly poised upperclassman with transatlantic elegance. She secures overseas grants and private flights over afternoon tea, and is one of the very few people who can instantly calm down the raging President.',
    historicalNote: 'Inspired by Soong May-ling, US-educated diplomat who helped mediate the Xi’an Incident and championed the Flying Tigers and Allied aid.',
  },
  runzhi: {
    name: 'Runzhi Mao',
    title: 'Literature Club President / Chief Editor of the Campus Journal',
    keywords: ['Thread-Bound Poetry', 'Braised Pork', 'Arch-Rival'],
    bio: 'A serene, fox-smiling poet never seen without her calligraphy brush, thread-bound books, or a plate of braised pork. Soft-spoken in debate, yet she is the Student Council’s sharpest rival—able to dismantle 300 regulations with a single verse.',
    historicalNote: 'Inspired by Mao Zedong (courtesy name Runzhi), famed for “Snow” poetry, guerrilla warfare doctrine, the “paper tiger” metaphor, and Hunan braised pork.',
  },
  yunong: {
    name: 'Yunong',
    title: 'Head of Disciplinary Intelligence / Chief Campus Surveillance Officer',
    keywords: ['Leather Gloves', 'Vintage Camera', 'Special Black Tea'],
    bio: 'The elusive intelligence chief of the Disciplinary Committee, armed with black leather gloves and a telephoto camera. Always smiling politely as she pours a suspiciously strong cup of “special black tea,” she allegedly knows every secret on campus.',
    historicalNote: 'Inspired by Dai Li (courtesy name Yunong), spymaster and head of the Nationalist intelligence bureau Juntong.',
  },
};

export interface TipTranslation {
  term: string;
  keywords: string[];
  eraNote: string;
  jokeNote: string;
}

export const TIPS_EN: Record<string, TipTranslation> = {
  whampoa_academy: {
    term: 'Whampoa Military Academy',
    keywords: ['Whampoa Academy', 'Whampoa'],
    eraNote: 'Founded in 1924 near Guangzhou by Sun Yat-sen with Chiang Kai-shek as its first commandant, training China’s modern officer corps.',
    jokeNote: 'Reimagined here as an anime high school run by militarized student clubs and a tsundere president.',
  },
  attendant_office: {
    term: 'Attendant Office (Shicongshi)',
    keywords: ['Attendant Office'],
    eraNote: 'Chiang Kai-shek’s personal secretariat overseeing intelligence, appointments, and direct orders.',
    jokeNote: 'You get conscripted into this overworked office on day one purely because your handwriting looks neat.',
  },
  handwritten_orders: {
    term: 'Handwritten Directives & Micromanagement',
    keywords: ['Handwritten Directives', 'Handwritten Directive', 'Directive', 'Directives', 'micromanagement', 'micromanage'],
    eraNote: 'Chiang was notorious for bypassing generals with personal handwritten orders and direct phone calls to front-line units.',
    jokeNote: 'In academy form, she issues numbered orders dictating how many noodles to lift and how long to blow on your soup.',
  },
  niang_xi_pi: {
    term: '“Niang Xi Pi!”',
    keywords: ['Niang Xi Pi'],
    eraNote: 'A classic Zhejiang regional swear word often associated with Chiang Kai-shek’s temper in historical dramas and memoirs.',
    jokeNote: 'Jieshi-chan’s signature tsundere outburst whenever you push her buttons past the breaking point.',
  },
  diary_xuechi: {
    term: '“Avenge This Humiliation.” (Diary Habit)',
    keywords: ['Avenge this humiliation', 'humiliation'],
    eraNote: 'Chiang kept a diary for decades, frequently ending entries with “雪恥” (avenge the humiliation) after setbacks.',
    jokeNote: 'Turned into peak gap-moe: scolding you all day, then furiously blushing in her top-secret diary at midnight.',
  },
  advantage_is_mine: {
    term: '“The Advantage Is Mine!”',
    keywords: ['The advantage is mine', 'advantage is mine', 'ADVANTAGE IS MINE'],
    eraNote: 'A popular meme parodying overly optimistic civil war dispatches and TV drama proclamations.',
    jokeNote: 'When her affection meter crashes, a delusion filter rewrites every complaint into a romantic confession.',
  },
  map_expansion: {
    term: 'Map Expansion (Victory on Paper)',
    keywords: ['map expansion', 'Map Expansion', 'map out the head table', 'wedding seating chart'],
    eraNote: 'A Taiwanese internet trope mocking regimes that claim vast territories on paper while losing control on the ground.',
    jokeNote: 'Even a romance Bad End declares total victory by redrawing the wedding seating chart on a tabletop.',
  },
  strategic_retreat: {
    term: 'Strategic Retreat',
    keywords: ['Strategic Retreat', 'strategic retreat'],
    eraNote: 'A classic wartime euphemism framing a retreat or withdrawal as a proactive tactical adjustment.',
    jokeNote: 'Our game’s rollback button and Bad End rewind are solemnly renamed “Strategic Retreat.”',
  },
  huaqing_xian: {
    term: 'Huaqing Pool & the Xi’an Incident',
    keywords: ['Huaqing Pool', 'Five-Hall Pavilion', 'Xi’an Incident', 'armed persuasion', 'mutiny'],
    eraNote: 'In December 1936, Zhang Xueliang detained Chiang Kai-shek at Xi’an’s Huaqing Pool; Chiang fled into the snowy rockery at dawn.',
    jokeNote: 'Here it becomes Young Marshal Xueliang locking down a hot-spring villa for an aggressive “heart-to-heart.”',
  },
  eight_demands: {
    term: 'The Eight Demands',
    keywords: ['Eight Dating Demands', 'Eight Demands'],
    eraNote: 'The eight political demands presented to Chiang during the Xi’an Incident urging a united front against Japan.',
    jokeNote: 'Rewritten by Xueliang into an absurd dating contract demanding a ski trip to Manchuria.',
  },
  yangmingshan_custody: {
    term: '50 Years on Yangmingshan',
    keywords: ['Yangmingshan', 'house arrest', 'fifty years'],
    eraNote: 'Following the Xi’an Incident, Zhang Xueliang lived under house arrest for half a century, later residing near Yangmingshan in Taipei.',
    jokeNote: 'In Chapter 2 you can flip the script and lock up both academy leaders to play Go for fifty years.',
  },
  us_aid_flying_tigers: {
    term: 'American Aid & the Flying Tigers',
    keywords: ['American Aid', 'Flying Tigers', 'overseas aid'],
    eraNote: 'Wartime China relied heavily on US supplies and the American Volunteer Group (Flying Tigers), championed by Soong May-ling.',
    jokeNote: 'Meiling-senpai’s literal superpower: unlimited budgets, private flights, and luxury pastries on demand.',
  },
  stilwell_peanut: {
    term: 'Stilwell, “Peanut” & “Chang Kai-shen”',
    keywords: ['Cash-My-Check', 'Chang Kai-shen', 'Chang Kai-shek', 'Stilwell', 'Peanut'],
    eraNote: 'US General Joseph Stilwell nicknamed Chiang “Peanut”; “Chang Kai-shek” is a famous Chinese re-mistranslation meme of his English name.',
    jokeNote: 'Forbidden words crossed out in black ink inside Jieshi-chan’s Double-Ten diary.',
  },
  chongqing_talks: {
    term: 'Chongqing Negotiations & Double-Ten Agreement',
    keywords: ['Double-Ten Agreement', 'Chongqing Café', 'Chongqing'],
    eraNote: 'In 1945 Mao Zedong flew to Chongqing to negotiate with Chiang, signing the Double-Ten Agreement on October 10.',
    jokeNote: 'Reimagined as a rainy café showdown over who gets the best festival booth.',
  },
  paper_tiger: {
    term: '“Paper Tiger”',
    keywords: ['paper tiger', 'Paper Tiger'],
    eraNote: 'Mao’s famous 1946 metaphor describing intimidating rivals as outwardly fierce yet hollow inside.',
    jokeNote: 'Used by Runzhi Mao to mock Jieshi-chan’s five-centimeter-thick rulebook to her face.',
  },
  qinyuanchun_snow: {
    term: '“Spring in a Pleasure Garden: Snow”',
    keywords: ['lacking in literary grace', 'heroes of the age', 'penned half a poem', 'half a poem'],
    eraNote: 'Mao’s famous poem published during the Chongqing talks caused a sensation for teasing emperors as “short on literary grace.”',
    jokeNote: 'Runzhi drops poetic lines while slipping sugar cubes into your tea just to tease the President.',
  },
  braised_pork: {
    term: 'Mao-Style Braised Pork',
    keywords: ['braised pork', 'Braised Pork'],
    eraNote: 'A glossy, caramelized Hunan pork belly dish famously loved by Mao Zedong.',
    jokeNote: 'Deployed as Runzhi’s ultimate culinary weapon to poach the Secretary from Jieshi-chan’s beef noodles.',
  },
  guerrilla_tactics: {
    term: '16-Character Guerrilla Doctrine',
    keywords: ['enemy advances, we retreat', 'guerrilla'],
    eraNote: '“When the enemy advances, we retreat…” summarized early Red Army hit-and-run guerrilla strategy.',
    jokeNote: 'Runzhi somehow turns a military textbook doctrine into a smooth romantic confession.',
  },
  transport_captain: {
    term: '“Captain of Logistics”',
    keywords: ['Captain of Logistics', 'logistics captain'],
    eraNote: 'A sarcastic nickname mocking how captured Nationalist US-made equipment supplied the opposing side.',
    jokeNote: 'A botched Handwritten Directive accidentally delivers top-tier speakers and lights straight to Runzhi’s booth.',
  },
  dai_li_juntong: {
    term: 'Juntong & Dai Li (Yunong)',
    keywords: ['Juntong', 'Dai Li', 'spy', 'infiltrator'],
    eraNote: 'Dai Li (courtesy name Yunong) led the secret intelligence bureau Juntong as Chiang’s most trusted spymaster.',
    jokeNote: 'Transformed into a leather-gloved telephoto paparazzi running a live “Suspicion Meter” on you.',
  },
  drink_tea: {
    term: '“Have Some Tea”',
    keywords: ['special black tea', 'have some tea', 'tea interrogation'],
    eraNote: 'A common euphemism for being summoned for questioning by security agencies, blended here with the “sleepy tea” internet meme.',
    jokeNote: 'Whether to drink Yunong’s suspiciously aromatic tea is Chapter 4’s most nerve-wracking choice.',
  },
  upstream_fish: {
    term: 'Watching Fish Swim Upstream',
    keywords: ['swim upstream', 'upstream'],
    eraNote: 'An old Taiwanese elementary-school textbook story claiming young Chiang found his ambition watching fish battle a current.',
    jokeNote: 'Chapter 4 turns it into a mandatory 30-second minigame with a button to roast biology class instead.',
  },
  statue_switch_legs: {
    term: 'Campus Legend: The Leg-Switching Statue',
    keywords: ['switch legs', 'statue'],
    eraNote: 'A beloved Taiwanese school urban legend: statues of Chiang Kai-shek supposedly switch standing legs at midnight.',
    jokeNote: 'By Chapter 5’s midnight finale, the legend erupts into the most chaotic boss crisis in the game.',
  },
  yanan_base: {
    term: 'Yan’an Base',
    keywords: ['Yan’an', 'Yanan'],
    eraNote: 'The northern Shaanxi stronghold serving as the wartime headquarters of the Chinese Communist Party.',
    jokeNote: 'Reimagined as Whampoa’s rival sister academy constantly poaching students, funding, and secretaries.',
  },
};

export const ENDINGS_EN: Record<
  EndingId,
  { title: string; subtitle: string; quote: string; description: string }
> = {
  true_end_jieshi: {
    title: 'Heart Successfully Retaken',
    subtitle: 'Jieshi-chan True End',
    quote: 'No humiliation left to avenge today—only a very happy heart.',
    description: 'Setting aside her cap and directives, the President saves half of her diary blank just for you.',
  },
  end_xueliang: {
    title: '50 Years on Yangmingshan (Mutual Custody)',
    subtitle: 'Young Marshal Xueliang End',
    quote: 'If you’re the one keeping me locked up, I’ll surrender to this mutiny in the next life too.',
    description: 'On the autumn maple terrace, the Young Marshal presses the keys to the Yangmingshan villa into your hand.',
  },
  end_runzhi: {
    title: 'A Single Spark Can Ignite a Heart',
    subtitle: 'Runzhi Mao End',
    quote: 'Every horizon and poem ahead, little Secretary—you’re watching them slowly with me.',
    description: 'Beneath crimson maples, braised pork and unfinished love poems declare a permanent truce.',
  },
  end_yunong: {
    title: 'Cleared Without Inspection',
    subtitle: 'Yunong End',
    quote: 'On my lifelong personal watch list, there’s only one name left now.',
    description: 'Far from the basement tea room, she finally sets aside her leather gloves in the rooftop sun.',
  },
  end_meiling: {
    title: 'Silver Wings & Unlimited Aid',
    subtitle: 'Meiling-senpai End',
    quote: 'All my lifetime overseas grants and the co-pilot seat are exclusively approved for you.',
    description: 'Above golden clouds at thirty thousand feet, your first-class cabin sails toward an open sky.',
  },
  secret_end_05_retreat: {
    title: 'Strategic Retreat Failed',
    subtitle: 'Secret Easter Egg (Option F)',
    quote: 'You can retreat to an outer island, but you can never outrun all five heroines.',
    description: 'You transferred overnight—only to see a joint air-sea-land landing at the school gate by day three.',
  },
  bad_end_01_map: {
    title: 'Map Expansion',
    subtitle: 'Ch. 1 · Delusional Victory',
    quote: 'If my map is big enough, every campus beauty is automatically my fiancée.',
    description: 'The second you dipped a chopstick in soy sauce to sketch a wedding seating chart, you lost completely.',
  },
  secret_end_02_50years: {
    title: '50 Years on Yangmingshan (Double Lockdown)',
    subtitle: 'Ch. 2 · Reverse House Arrest',
    quote: 'Congrats—you finished a fifty-year achievement half a century ahead of schedule.',
    description: 'You snatched the brass keys and locked both campus titans inside together.',
  },
  bad_end_03_peace: {
    title: 'Unprecedented Historic Consensus',
    subtitle: 'Ch. 3 · Stole the Mont Blanc',
    quote: 'With a single chestnut cake—and your own dignity—you briefly achieved impossible campus peace.',
    description: 'Jieshi-chan and Runzhi Mao jointly marched you into the kitchen to scrub 300 coffee cups.',
  },
  bad_end_04_spy: {
    title: 'The Spy Was Next to You',
    subtitle: 'Ch. 4 · Backfired Bluff',
    quote: 'Never try the “actually I’m the mole” routine on the head of intelligence.',
    description: 'Fifteen pots of special black tea later, you graduated immune to all known herbs.',
  },
};

export const TRANSITIONS_EN: Record<string, SceneTransitionMeta> = {
  ch1_intro_01: {
    eyebrow: 'Chapter 1 · Oct 10, Noon',
    title: 'Fuxing Beef Noodles',
    subtitle: 'Your very first lunch on duty for the Whampoa Student Council Attendant Office.',
  },
  ch1_end_01: {
    eyebrow: 'Chapter 1 · That Night',
    title: 'Student Council Office',
    subtitle: 'Cool moonlight slips through the window onto a secret diary left open on the mahogany desk.',
  },
  ch2_01: {
    eyebrow: 'Chapter 2 · Dec 11, Evening',
    title: 'Xi’an · Huaqing Pool',
    subtitle: 'Snow blankets the northern courtyard as Young Marshal Xueliang hosts an extravagant banquet.',
  },
  ch2_act2_01: {
    eyebrow: 'Chapter 2 · Dec 12, 5:00 AM',
    title: 'Five-Hall Pavilion Corridor',
    subtitle: 'Before dawn, a heavy metallic clank shatters the quiet snow outside the wooden doors.',
  },
  ch2_end_05: {
    eyebrow: 'Chapter 2 · Return Flight',
    title: 'Meiling Private Cabin',
    subtitle: 'Propellers hum softly above the clouds as the crisis cools—for now.',
  },
  ch3_01: {
    eyebrow: 'Chapter 3 · Oct 9, Afternoon',
    title: 'Foreign Affairs Salon',
    subtitle: 'A gramophone plays softly where afternoon tea meets transatlantic aid negotiations.',
  },
  ch3_act2_01: {
    eyebrow: 'Chapter 3 · Oct 10, Afternoon',
    title: 'Chongqing Café',
    subtitle: 'Rain taps against tall windows as a summit that will decide the festival begins.',
  },
  ch3_end_02: {
    eyebrow: 'Chapter 3 · Dusk',
    title: 'Rainy Chongqing Street',
    subtitle: 'With the agreement signed, wet streetlamps cast long reflections across the flagstones.',
  },
  ch4_01: {
    eyebrow: 'Chapter 4 · Oct 12, Lunch',
    title: 'B1 · Intelligence Tea Room',
    subtitle: 'Inside a windowless room, a steaming cup of suspiciously aromatic black tea awaits.',
  },
  ch4_act3_01: {
    eyebrow: 'Chapter 4 · Afternoon',
    title: 'Mountain Stream Valley',
    subtitle: 'Out of the cellar at last, crisp mountain air and rushing water wash away the chill.',
  },
  ch4_act4_01: {
    eyebrow: 'Chapter 4 · Dusk',
    title: 'Central Courtyard',
    subtitle: 'Amber sunset paints the bricks as the courtyard statue casts a long, uneasy shadow.',
  },
  ch5_01: {
    eyebrow: 'Chapter 5 · Double-Ten Festival',
    title: 'Whampoa Main Avenue',
    subtitle: 'Banners wave over a once-in-a-century joint festival between Whampoa and Yan’an.',
  },
  ch5_act2_01: {
    eyebrow: 'Chapter 5 · Midnight',
    title: 'Central Courtyard · 00:00',
    subtitle: 'The crowds vanish, leaving cold moonlight on the statue rumored to switch legs at midnight.',
  },
};

export interface StoryNodeTranslation {
  chapterLabel?: string;
  sceneTitle?: string;
  speaker?: string;
  text: string;
  choiceLabels?: Record<string, string>;
  choiceHints?: Record<string, string>;
  glitchOriginal?: string;
  glitchTampered?: string;
}

/**
 * Combined English script translations (transcreated chapter by chapter).
 * Remaining untranslated nodes cleanly fall back to zh-TW.
 */
export const CG_TITLES_EN: Record<CgId, string> = {
  cg_upstream_fish: 'Afternoon Breeze Upstream',
  cg_end_jieshi: 'Heart Successfully Retaken',
  cg_end_xueliang: '50 Years on Yangmingshan',
  cg_end_runzhi: 'A Single Spark Can Ignite a Heart',
  cg_end_yunong: 'Cleared Without Inspection',
  cg_end_meiling: 'Silver Wings & Unlimited Aid',
};

export const STORY_EN: Record<string, StoryNodeTranslation> = {
  ...STORY_CH1_EN,
  ...STORY_CH2_EN,
  ...STORY_CH3_EN,
  ...STORY_CH4_EN,
  ...STORY_CH5_AND_ENDINGS_EN,
};
