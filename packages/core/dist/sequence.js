import { createSeededRandom, randomBetween } from './random';
import { tokenizeByLanguage } from './tokenize';
function hashToken(token, languageSalt) {
    let hash = languageSalt;
    for (let i = 0; i < token.length; i += 1) {
        hash = (hash * 31 + token.charCodeAt(i)) >>> 0;
    }
    return hash;
}
function languageSalt(language) {
    if (language === 'ko')
        return 1009;
    if (language === 'ja')
        return 2003;
    return 3001;
}
export function createSequence(text, options) {
    const baseDurationMs = options.baseDurationMs ?? 95;
    const restDurationMs = options.restDurationMs ?? 45;
    const pitchMin = options.pitchMin ?? (options.language === 'ko' ? 0.96 : options.language === 'ja' ? 1.3 : 1.18);
    const pitchMax = options.pitchMax ?? (options.language === 'ko' ? 1.15 : options.language === 'ja' ? 1.78 : 1.55);
    const random = createSeededRandom(options.seed ?? 42);
    const tokens = tokenizeByLanguage(text, options.language);
    const salt = languageSalt(options.language);
    return tokens.map((token) => {
        if (token === ' ' && options.language !== 'ko') {
            return {
                token,
                frequencyHz: 0,
                durationMs: restDurationMs,
                playbackRate: 1,
                gain: 0,
                isRest: true
            };
        }
        const tokenHash = hashToken(token, salt);
        const frequencyHz = 220 + (tokenHash % 420);
        const pitchBase = options.language === 'ko'
            ? 2 ** (2 * randomBetween(random, pitchMin, pitchMax))
            : randomBetween(random, pitchMin, pitchMax);
        return {
            token,
            frequencyHz,
            durationMs: baseDurationMs,
            playbackRate: pitchBase,
            gain: 0.18
        };
    });
}
//# sourceMappingURL=sequence.js.map