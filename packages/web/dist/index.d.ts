import type { AnimaleseOptions } from '@animalese/core';
type SpeakOptions = AnimaleseOptions & {
    koSampleBaseUrl?: string;
    sampleBaseUrls?: Partial<Record<AnimaleseOptions['language'], string>>;
};
export type WebAnimalesePlayer = {
    speak: (text: string, options: SpeakOptions) => Promise<void>;
    stop: () => void;
};
export declare function createWebAnimalesePlayer(audioContext?: AudioContext): WebAnimalesePlayer;
export {};
//# sourceMappingURL=index.d.ts.map