import { createSequence } from '@animalese/core';
const KO_SAMPLE_INDEX = {
    'ㄱ': '01',
    'ㄲ': '02',
    'ㄴ': '03',
    'ㄷ': '04',
    'ㄸ': '05',
    'ㄹ': '06',
    'ㅁ': '07',
    'ㅂ': '08',
    'ㅃ': '09',
    'ㅅ': '10',
    'ㅆ': '11',
    'ㅇ': '12',
    'ㅈ': '13',
    'ㅉ': '14',
    'ㅊ': '15',
    'ㅋ': '16',
    'ㅌ': '17',
    'ㅍ': '18',
    'ㅎ': '19',
    ' ': '20'
};
const JA_SAMPLE_INDEX = {
    a: 'a',
    k: 'k',
    s: 's',
    t: 't',
    n: 'n',
    h: 'h',
    m: 'm',
    y: 'y',
    r: 'r',
    w: 'w'
};
const EN_SAMPLE_INDEX = Object.fromEntries('abcdefghijklmnopqrstuvwxyz'.split('').map((ch) => [ch, ch]));
const SAMPLE_INDEX_BY_LANGUAGE = {
    ko: KO_SAMPLE_INDEX,
    ja: JA_SAMPLE_INDEX,
    en: EN_SAMPLE_INDEX
};
export function createWebAnimalesePlayer(audioContext) {
    const context = audioContext ?? new AudioContext();
    let activeNodes = [];
    const bufferCacheByLanguage = new Map();
    const cacheBaseUrlByLanguage = new Map();
    const clearNodes = () => {
        for (const node of activeNodes) {
            try {
                if ('stop' in node) {
                    node.stop();
                }
                node.disconnect();
            }
            catch {
                // ignore disconnect races
            }
        }
        activeNodes = [];
    };
    const scheduleOscEvent = (startTime, event) => {
        if (event.isRest)
            return event.durationMs / 1000;
        const osc = context.createOscillator();
        const gain = context.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(event.frequencyHz * event.playbackRate, startTime);
        const attack = 0.01;
        const release = 0.03;
        const endTime = startTime + event.durationMs / 1000;
        gain.gain.setValueAtTime(0.0001, startTime);
        gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, event.gain), startTime + attack);
        gain.gain.exponentialRampToValueAtTime(0.0001, Math.max(startTime + attack + 0.005, endTime - release));
        osc.connect(gain);
        gain.connect(context.destination);
        osc.start(startTime);
        osc.stop(endTime);
        activeNodes.push(osc, gain);
        return event.durationMs / 1000;
    };
    const ensureLanguageBuffers = async (language, baseUrl) => {
        const cached = bufferCacheByLanguage.get(language);
        const cachedBaseUrl = cacheBaseUrlByLanguage.get(language);
        if (cached && cachedBaseUrl === baseUrl) {
            return cached;
        }
        const sampleIndex = SAMPLE_INDEX_BY_LANGUAGE[language];
        const entries = await Promise.all(Object.entries(sampleIndex).map(async ([token, index]) => {
            const res = await fetch(`${baseUrl}/${index}.padata`);
            if (!res.ok) {
                throw new Error(`Failed to load sample: ${index}.padata`);
            }
            const arr = await res.arrayBuffer();
            const buffer = await context.decodeAudioData(arr);
            return [token, buffer];
        }));
        const nextCache = new Map(entries);
        bufferCacheByLanguage.set(language, nextCache);
        cacheBaseUrlByLanguage.set(language, baseUrl);
        return nextCache;
    };
    const scheduleSampleEvent = (startTime, event, buffers, language) => {
        const buffer = buffers.get(event.token);
        if (!buffer) {
            return scheduleOscEvent(startTime, event);
        }
        const source = context.createBufferSource();
        const gain = context.createGain();
        source.buffer = buffer;
        source.playbackRate.setValueAtTime(event.playbackRate, startTime);
        const rawDuration = buffer.duration / Math.max(0.001, event.playbackRate);
        let effectiveDuration = rawDuration;
        if (language === 'ko') {
            gain.gain.setValueAtTime(event.gain, startTime);
        }
        else {
            const attack = 0.006;
            const maxSnippetSec = language === 'ja' ? 0.072 : 0.085;
            effectiveDuration = Math.min(rawDuration, maxSnippetSec);
            const release = Math.min(0.025, effectiveDuration * 0.4);
            const peakGain = language === 'ja' ? event.gain * 0.76 : event.gain * 0.85;
            gain.gain.setValueAtTime(0.0001, startTime);
            gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, peakGain), startTime + attack);
            gain.gain.exponentialRampToValueAtTime(0.0001, Math.max(startTime + attack + 0.004, startTime + effectiveDuration - release));
        }
        source.connect(gain);
        gain.connect(context.destination);
        source.start(startTime);
        source.stop(startTime + effectiveDuration);
        activeNodes.push(source, gain);
        return effectiveDuration;
    };
    return {
        async speak(text, options) {
            if (!text.trim())
                return;
            if (context.state === 'suspended') {
                await context.resume();
            }
            clearNodes();
            const sequence = createSequence(text, options);
            const sampleBaseUrl = options.sampleBaseUrls?.[options.language] ??
                (options.language === 'ko' ? options.koSampleBaseUrl : undefined) ??
                `/samples/${options.language}`;
            const buffers = await ensureLanguageBuffers(options.language, sampleBaseUrl).catch(() => null);
            let cursor = context.currentTime + 0.02;
            for (const event of sequence) {
                const duration = buffers
                    ? scheduleSampleEvent(cursor, event, buffers, options.language)
                    : scheduleOscEvent(cursor, event);
                cursor += duration;
            }
        },
        stop() {
            clearNodes();
        }
    };
}
//# sourceMappingURL=index.js.map