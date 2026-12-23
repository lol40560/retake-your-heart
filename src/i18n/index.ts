import { CG_ASSETS, type CgId } from '../data/assets';
import type { CharacterProfile } from '../data/profiles';
import { HISTORY_TIPS, findTipMatches, type HistoryTip, type TipMatch } from '../data/tips';
import { SCENE_TRANSITIONS, type SceneTransitionMeta } from '../data/transitions';
import type { EndingMeta, StoryNode } from '../types/game';
import { CG_TITLES_EN, ENDINGS_EN, PROFILES_EN, STORY_EN, TIPS_EN, TRANSITIONS_EN } from './contentEn';
import type { Locale } from './types';
import { SPEAKER_NAMES_EN, UI_STRINGS, type UiStrings } from './ui';

export type { Locale, UiStrings };

export function getUi(locale: Locale): UiStrings {
  return UI_STRINGS[locale];
}

export function localizeNode(node: StoryNode, locale: Locale): StoryNode {
  if (locale === 'zh-TW') return node;
  const tr = STORY_EN[node.id];
  const speaker =
    tr?.speaker ??
    (node.speakerId && node.speakerId in SPEAKER_NAMES_EN
      ? SPEAKER_NAMES_EN[node.speakerId]
      : node.speaker);

  return {
    ...node,
    chapterLabel:
      tr?.chapterLabel ?? (node.chapter > 0 ? `Chapter ${node.chapter}` : node.chapterLabel),
    sceneTitle: tr?.sceneTitle ?? node.sceneTitle,
    speaker,
    text: tr?.text ?? node.text,
    glitchReplace:
      node.glitchReplace && tr?.glitchOriginal && tr?.glitchTampered
        ? { original: tr.glitchOriginal, tampered: tr.glitchTampered }
        : node.glitchReplace,
    choices: node.choices?.map((c) => ({
      ...c,
      label: tr?.choiceLabels?.[c.id] ?? c.label,
      hint: tr?.choiceHints?.[c.id] ?? c.hint,
    })),
  };
}

export function localizeTransition(
  nodeId: string,
  locale: Locale
): SceneTransitionMeta | undefined {
  if (locale === 'en' && TRANSITIONS_EN[nodeId]) return TRANSITIONS_EN[nodeId];
  return SCENE_TRANSITIONS[nodeId];
}

export function localizeEnding(meta: EndingMeta, locale: Locale): EndingMeta {
  if (locale === 'zh-TW') return meta;
  const tr = ENDINGS_EN[meta.id];
  if (!tr) return meta;
  return { ...meta, ...tr };
}

export function localizeCgTitle(cgId: CgId, locale: Locale): string {
  if (locale === 'en' && CG_TITLES_EN[cgId]) return CG_TITLES_EN[cgId];
  return CG_ASSETS[cgId].title;
}

export function localizeProfile(profile: CharacterProfile, locale: Locale): CharacterProfile {
  if (locale === 'zh-TW') return profile;
  const tr = PROFILES_EN[profile.id];
  if (!tr) return profile;
  return {
    ...profile,
    name: tr.name,
    title: tr.title,
    orderHeader: tr.orderHeader ?? profile.orderHeader,
    metaRows: tr.metaRows ?? profile.metaRows,
    keywords: tr.keywords ?? profile.keywords,
    bio: tr.bio,
    historicalNote: tr.historicalNote ?? profile.historicalNote,
  };
}

export function localizeTip(tip: HistoryTip, locale: Locale): HistoryTip {
  if (locale === 'zh-TW') return tip;
  const tr = TIPS_EN[tip.id];
  if (!tr) return tip;
  return {
    ...tip,
    term: tr.term,
    keywords: tr.keywords,
    eraNote: tr.eraNote,
    jokeNote: tr.jokeNote,
  };
}

const EN_SORTED_KEYWORDS = HISTORY_TIPS.flatMap((tip) => {
  const tr = TIPS_EN[tip.id];
  if (!tr) return [];
  return tr.keywords.map((keyword) => ({ keyword, tipId: tip.id }));
}).sort((a, b) => b.keyword.length - a.keyword.length);

export function findLocalizedTipMatches(text: string, locale: Locale): TipMatch[] {
  if (!text) return [];
  if (locale === 'zh-TW') return findTipMatches(text);

  // If line is still Chinese fallback text, match Chinese keywords so TIPS remain clickable
  if (/[\u4e00-\u9fff]/.test(text)) {
    return findTipMatches(text);
  }

  const lower = text.toLowerCase();
  const occupied = new Uint8Array(text.length);
  const matches: TipMatch[] = [];

  for (const entry of EN_SORTED_KEYWORDS) {
    const kw = entry.keyword.toLowerCase();
    let from = 0;
    while (from < lower.length) {
      const idx = lower.indexOf(kw, from);
      if (idx === -1) break;
      const end = idx + kw.length;
      let overlaps = false;
      for (let i = idx; i < end; i++) {
        if (occupied[i]) {
          overlaps = true;
          break;
        }
      }
      if (!overlaps) {
        for (let i = idx; i < end; i++) occupied[i] = 1;
        matches.push({ start: idx, end, tipId: entry.tipId });
      }
      from = end;
    }
  }

  matches.sort((a, b) => a.start - b.start);
  return matches;
}
