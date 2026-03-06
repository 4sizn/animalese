# Animalese JS Monorepo

TypeScript 기반 Animalese 라이브러리입니다.

## Packages
- `@animalese/core`: 언어별 토큰화 + 시퀀스 생성(플랫폼 중립)
- `@animalese/web`: Web Audio 플레이어
- `@animalese/demo`: Vite 데모 앱

## 지원 언어
- 한국어(`ko`)
- 일본어(`ja`)
- 영어(`en`)

## 개발 실행
```bash
npm install
npm run test --workspace @animalese/core
npm run build
npm run dev:demo
```

## 샘플 음원 생성 (ja/en)
```bash
./scripts/generate-language-samples.sh
```

## 라이브러리 사용 예시 (Web)
```ts
import { createWebAnimalesePlayer } from '@animalese/web';

const player = createWebAnimalesePlayer();

await player.speak('동물의 숲에 오신 걸 환영합니다', {
  language: 'ko',
  seed: 42,
  sampleBaseUrls: {
    ko: '/samples/ko',
    ja: '/samples/ja',
    en: '/samples/en'
  }
});
```

## Core만 사용하는 예시
```ts
import { tokenizeByLanguage, createSequence } from '@animalese/core';

const tokens = tokenizeByLanguage('どうぶつの森へようこそ', 'ja');
const sequence = createSequence('Welcome to Animalese village', { language: 'en', seed: 7 });
```

## 외부 배포 체크리스트
- `@animalese/core`, `@animalese/web`은 `dist` 산출물을 엔트리로 사용합니다.
- 소비자는 `sampleBaseUrls`로 샘플 파일 위치를 명시해야 합니다.
- 샘플 파일은 프로젝트 CDN/public 경로에 배치하면 됩니다.
