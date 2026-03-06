import type { SupportedLanguage } from './types';

const KO_ONSETS = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'
] as const;

const JA_GROUPS: Array<{ chars: string; token: string }> = [
  { chars: 'あいうえおアイウエオぁぃぅぇぉァィゥェォ', token: 'a' },
  { chars: 'かきくけこがぎぐげごカキクケコガギグゲゴ', token: 'k' },
  { chars: 'さしすせそざじずぜぞサシスセソザジズゼゾ', token: 's' },
  { chars: 'たちつてとだぢづでどタチツテトダヂヅデド', token: 't' },
  { chars: 'なにぬねのナニヌネノ', token: 'n' },
  { chars: 'はひふへほばびぶべぼぱぴぷぺぽハヒフヘホバビブベボパピプペポ', token: 'h' },
  { chars: 'まみむめもマミムメモ', token: 'm' },
  { chars: 'やゆよヤユヨゃゅょャュョ', token: 'y' },
  { chars: 'らりるれろラリルレロ', token: 'r' },
  { chars: 'わをんワヲンゔヴ', token: 'w' }
];

function normalizeKoChar(ch: string): string | null {
  const code = ch.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) {
    const onsetIndex = Math.floor((code - 0xac00) / 588);
    return KO_ONSETS[onsetIndex] ?? null;
  }
  if (KO_ONSETS.includes(ch as (typeof KO_ONSETS)[number])) {
    return ch;
  }
  return null;
}

function normalizeJaChar(ch: string): string | null {
  for (const group of JA_GROUPS) {
    if (group.chars.includes(ch)) {
      return group.token;
    }
  }
  return null;
}

function normalizeEnChar(ch: string): string | null {
  const lower = ch.toLowerCase();
  return /[a-z]/.test(lower) ? lower : null;
}

export function tokenizeByLanguage(text: string, language: SupportedLanguage): string[] {
  const tokens: string[] = [];
  for (const ch of text) {
    if (ch === ' ') {
      tokens.push(' ');
      continue;
    }

    let normalized: string | null = null;
    if (language === 'ko') {
      normalized = normalizeKoChar(ch);
    } else if (language === 'ja') {
      normalized = normalizeJaChar(ch);
    } else {
      normalized = normalizeEnChar(ch);
    }

    if (normalized) {
      tokens.push(normalized);
    }
  }
  return tokens;
}
