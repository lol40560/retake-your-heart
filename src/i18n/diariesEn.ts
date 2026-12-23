import { buildDiaryEntry, type DiaryEntryContent } from '../data/diaries';
import type { DiaryId, GameFlags } from '../types/game';
import type { Locale } from './types';

export function buildLocalizedDiaryEntry(
  id: DiaryId,
  flags: GameFlags,
  locale: Locale
): DiaryEntryContent {
  if (locale === 'zh-TW') {
    return buildDiaryEntry(id, flags);
  }

  switch (id) {
    case 'diary_ch1': {
      const obey = flags.ch1_noodleChoice !== 'rebel';
      return {
        id,
        theme: 'parchment',
        stampText: 'TOP SECRET',
        bookTitle: 'Jieshi’s Diary',
        dateLabel: 'October 10',
        weatherLabel: 'Clear',
        paragraphs: obey
          ? [
              'Took the newly appointed Secretary to lunch to inspect his bearing and discipline. Issued multiple Handwritten Directives detailing proper noodle protocol—only for the clumsy fool to splash broth upon my cape. Reprimanded him harshly out of high expectations.',
              'Yet reflecting on the march back: though awkward, he obeyed every Directive without a single complaint, staring wide-eyed as he studied each memo… which was mildly endearing. The cape is already at the cleaners. I shall show leniency tomorrow.',
            ]
          : [
              'Humiliation beyond measure! Today the new Secretary brazenly ignored my chain of Directives—open insubordination! Worse still, he dared transfer the largest piece of braised beef into my bowl and remarked that I had chili oil upon my lip!',
              'How could a Student Council President permit such mockery from a subordinate? I ordered him banished to the track immediately to preserve command authority.',
              '…Though the beef was remarkably tender. And when he leaned over smiling gently, my pulse faltered dangerously, forcing a hasty tactical withdrawal. Such a menace cannot be tolerated—and yet cannot be released.',
            ],
        closing: obey
          ? 'Avenge this humiliation.'
          : 'Avenge this humiliation. Avenge this humiliation. Avenge this humiliation.',
        xuechiDelta: obey ? 1 : 3,
        stickerNote: obey
          ? 'Cape at the cleaners · Goldfish sticker affixed'
          : 'Pen pressed hard enough to nearly tear the paper!',
      };
    }

    case 'diary_ch2': {
      const protectedJieshi = flags.ch2_xianChoice !== 'sign_xueliang';
      return {
        id,
        theme: 'parchment',
        stampText: 'TOP SECRET',
        bookTitle: 'Jieshi’s Diary',
        dateLabel: 'December 12',
        weatherLabel: 'Heavy Snow',
        paragraphs: [
          'Humiliation beyond measure! A lifetime of disciplined command, only to be locked inside Huaqing Pool by Zhang Xueliang—and mocked as “Old Chiang” before witnesses! Forced to conduct a window egress toward the snowy rockery, sacrificing one bunny-ear slipper along the retreat. Truly my darkest hour!',
          'Mercifully, Meiling arrived from the skies in time to restore dignity and order.',
          protectedJieshi
            ? '…Yet in the biting dawn cold, the Secretary neither laughed at my pajamas nor wavered. He wrapped his warm coat over my shoulders and helped put my slipper back on. Such loyalty… narrowly clears the Huaqing test.'
            : '…Yet that Secretary had the audacity to sign the absurd dating demands right in front of me! Infuriating! Though insisting that Xueliang fetch hot ginger soup for me showed at least a shred of conscience…',
          'Hmph. Since Xueliang volunteers to return and face penance, I shall confine her to the Yangmingshan villa to reflect. As for the Secretary—once we land, he shall experience the full majesty of my Directives twice over!',
        ],
        closing: 'Avenge this humiliation. Avenge this humiliation. Double quota today.',
        xuechiDelta: 2,
        stickerNote: 'In memory of the lost right bunny-ear slipper',
      };
    }

    case 'diary_ch3': {
      const splitJieshi = flags.ch3_cakeChoice !== 'poem_runzhi';
      return {
        id,
        theme: 'parchment',
        stampText: 'TOP SECRET',
        bookTitle: 'Jieshi’s Diary',
        dateLabel: 'October 10 (Double-Ten Special)',
        weatherLabel: 'Overcast & Rainy',
        paragraphs: [
          'Extraordinary! I dispatched three invitations assuming that cunning fox Runzhi Mao would never dare visit Chongqing Café—yet she strolled in alone, mocked my directives as a “Paper Tiger,” and teased me as “lacking in literary grace”! Compounding matters, Coach Stilwell referred to me as “Peanut” and “Chang Kai-shen.” A most vexing day!',
          'Fortunately, Meiling’s preparation held my composure steady—otherwise I might have shouted right across the café.',
          splitJieshi
            ? '…Worst of all, she tried tempting my Secretary with braised pork and silky verse! Thankfully the boy showed shrewd judgment, splitting the Mont Blanc fairly and awarding the sweetest glazed chestnut to me alone! A delicious chestnut. One small victory salvaged over Mao.'
            : '…Infuriatingly, that Secretary actually fell under the fox’s spell, trading verses and handing over the entire cake! My hand shook hard enough to snap my fountain pen! Tomorrow I order Yunong to place him under strict surveillance—no stepping near Yan’an Academy!',
          'Hmph. The agreement is signed, yet the campaign has only begun. Time shall prove who truly deserves the title of hero.',
        ],
        closing: 'Avenge this humiliation. Both Mao and Stilwell go in the ledger today.',
        xuechiDelta: 1,
        stickerNote: 'Note: “Peanut” has been crossed out in black ink',
      };
    }

    case 'diary_ch4_yunong': {
      const drank = flags.ch4_teaChoice === 'drink_care';
      return {
        id,
        theme: 'dark_leather',
        stampText: 'CLASSIFIED',
        bookTitle: 'Yunong’s Surveillance Log · #0417',
        dateLabel: 'October 12',
        weatherLabel: 'Basement · Damp',
        paragraphs: [
          '[SUBJECT]: Newly appointed Secretary, Whampoa Attendant Office',
          'Conducted routine lunch-hour interview.',
          drank
            ? 'Subject consumed the entire cup of special black tea without flinching, then expressed concern about my lack of sleep. Highly anomalous. Heart rate spiked abnormally for three seconds. Reclassified to permanent close-range observation.'
            : 'Subject attempted escape via locked steel door, though later spent a remarkably pleasant afternoon with the President beside the stream. President removed her cap and smiled genuinely for the first time in months.',
          'Addendum: Printed three copies of the telephoto stream photos. One archived, one slipped quietly into the President’s desk drawer, and the third… retained in my personal custody.',
        ],
        closing: 'Entry sealed. Negatives locked inside Intelligence Safe #3.',
        xuechiDelta: 0,
        stickerNote: 'Tea blend: Double Chamomile Black Tea',
      };
    }

    case 'diary_ch4_jieshi': {
      const watched = flags.ch4_fishChoice !== 'biology_roast';
      return {
        id,
        theme: 'parchment',
        stampText: 'TOP SECRET',
        bookTitle: 'Jieshi’s Diary',
        dateLabel: 'October 12',
        weatherLabel: 'Clear & Breezy',
        paragraphs: [
          'Alarmed at noon to learn Yunong had detained my Secretary in the basement for “special black tea.” Marched down immediately to retrieve him! Her loyalty is commendable, yet excessive—I must tighten Intelligence Bureau oversight before she scares off an aide I’ve just finished training.',
          'Took the afternoon off-campus by the mountain brook to unwind and observe the little fish swimming upstream.',
          watched
            ? 'He actually understood completely—watching beside me in quiet focus and promising to be my rock against the current! Momentarily softened, I nearly leaned my head upon his shoulder… wildly improper! Yet the sunlight was warm, and his shoulder felt… surprisingly dependable.'
            : 'Yet the utter philistine interrupted my grand historical reflection to lecture on “rheotaxis” from a biology textbook! Infuriating! I splashed him thoroughly as punishment—and we ended up chasing each other drenched along the bank. Improper conduct… yet I haven’t laughed like that in years.',
          '…Hmph. Regardless, none of today may enter official academy chronicles! Still, next week’s joint Double-Ten Festival—and that increasingly suspicious courtyard statue—make me fear a storm is brewing.',
        ],
        closing: 'Avenge this humiliation. …Wait, my calligraphy looks far too gentle today. Rewrite! AVENGE THIS HUMILIATION!!',
        xuechiDelta: 2,
        stickerNote: 'Three tiny fish stickers pasted in the corner',
      };
    }

    case 'diary_final_jieshi':
    default: {
      return {
        id: 'diary_final_jieshi',
        theme: 'parchment',
        stampText: 'PERMANENT ARCHIVE',
        bookTitle: 'Jieshi’s Diary · Final Page',
        dateLabel: 'One Afternoon, Three Months Later',
        weatherLabel: 'Clear Skies',
        paragraphs: [
          'Shared braised beef noodles with the Secretary today. Chewy noodles, tender brisket; foolish aide, yet deeply to my liking.',
          'Latest Presidential Directive: From this day forward, half of every diary page stays blank so you may finish writing it with me. Insubordination is strictly forbidden!',
        ],
        closing: '(Crossed out: “Avenge this humiliation.”) No humiliation left to avenge today—only a very happy heart.',
        xuechiDelta: 0,
        stickerNote: 'Two tiny beef noodle stamps side by side',
      };
    }
  }
}
