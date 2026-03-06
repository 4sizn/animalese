const KO_ONSETS = [
    'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'
];
const JA_GROUPS = [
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
function normalizeKoChar(ch) {
    const code = ch.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) {
        const onsetIndex = Math.floor((code - 0xac00) / 588);
        return KO_ONSETS[onsetIndex] ?? null;
    }
    if (KO_ONSETS.includes(ch)) {
        return ch;
    }
    return null;
}
function normalizeJaChar(ch) {
    for (const group of JA_GROUPS) {
        if (group.chars.includes(ch)) {
            return group.token;
        }
    }
    return null;
}
function normalizeEnChar(ch) {
    const lower = ch.toLowerCase();
    return /[a-z]/.test(lower) ? lower : null;
}
export function tokenizeByLanguage(text, language) {
    const tokens = [];
    for (const ch of text) {
        if (ch === ' ') {
            tokens.push(' ');
            continue;
        }
        let normalized = null;
        if (language === 'ko') {
            normalized = normalizeKoChar(ch);
        }
        else if (language === 'ja') {
            normalized = normalizeJaChar(ch);
        }
        else {
            normalized = normalizeEnChar(ch);
        }
        if (normalized) {
            tokens.push(normalized);
        }
    }
    return tokens;
}
//# sourceMappingURL=tokenize.js.map