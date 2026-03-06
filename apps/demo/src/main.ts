import './style.css';
import { createWebAnimalesePlayer } from '@animalese/web';

type SupportedLanguage = 'ko' | 'ja' | 'en';

const player = createWebAnimalesePlayer();

const text = document.querySelector<HTMLTextAreaElement>('#text');
const language = document.querySelector<HTMLSelectElement>('#language');
const seed = document.querySelector<HTMLInputElement>('#seed');
const duration = document.querySelector<HTMLInputElement>('#duration');
const pitchMin = document.querySelector<HTMLInputElement>('#pitchMin');
const pitchMax = document.querySelector<HTMLInputElement>('#pitchMax');
const status = document.querySelector<HTMLElement>('#status');
const play = document.querySelector<HTMLButtonElement>('#play');
const stop = document.querySelector<HTMLButtonElement>('#stop');

const DEFAULT_PITCH: Record<SupportedLanguage, { min: number; max: number }> = {
  ko: { min: 0.96, max: 1.15 },
  ja: { min: 1.32, max: 1.8 },
  en: { min: 1.2, max: 1.62 }
};

const DEFAULT_TEXT: Record<SupportedLanguage, string> = {
  ko: '동물의 숲에 오신 걸 환영합니다',
  ja: 'どうぶつの森へようこそ',
  en: 'Welcome to Animalese village'
};

function setStatus(message: string) {
  if (status) {
    status.textContent = message;
  }
}

language?.addEventListener('change', () => {
  if (!language || !pitchMin || !pitchMax) return;
  const target = DEFAULT_PITCH[language.value as SupportedLanguage];
  const defaultText = DEFAULT_TEXT[language.value as SupportedLanguage];
  if (!target) return;
  pitchMin.value = String(target.min);
  pitchMax.value = String(target.max);
  if (text && defaultText) {
    text.value = defaultText;
  }
});

play?.addEventListener('click', async () => {
  if (!text || !language || !seed || !duration || !pitchMin || !pitchMax) return;

  try {
    await player.speak(text.value, {
      language: language.value as SupportedLanguage,
      seed: Number(seed.value),
      baseDurationMs: Number(duration.value),
      pitchMin: Number(pitchMin.value),
      pitchMax: Number(pitchMax.value)
    });
    setStatus('재생 스케줄링 완료');
  } catch (error) {
    setStatus(`오류: ${(error as Error).message}`);
  }
});

stop?.addEventListener('click', () => {
  player.stop();
  setStatus('정지');
});
