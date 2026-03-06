export type SupportedLanguage = 'ko' | 'ja' | 'en';
export type AnimaleseOptions = {
    language: SupportedLanguage;
    seed?: number;
    baseDurationMs?: number;
    pitchMin?: number;
    pitchMax?: number;
    restDurationMs?: number;
};
export type SequenceEvent = {
    token: string;
    frequencyHz: number;
    durationMs: number;
    playbackRate: number;
    gain: number;
    isRest?: boolean;
};
//# sourceMappingURL=types.d.ts.map