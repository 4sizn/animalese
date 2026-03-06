# Animalese Monorepo Design (Core + Web)

## Goal
PyAnimalese의 핵심 방법론(텍스트를 언어별 토큰으로 분해 -> 토큰별 기본 음색 매핑 -> 랜덤 피치 변조 -> 순차 재생)을 TypeScript로 재구성한다. 초기 타겟은 `core` + `web` + `demo`이며 한국어/일본어/영어를 지원한다.

## Scope
- Monorepo 구조
  - `packages/core`: 언어 처리/토큰화/시퀀스 생성(플랫폼 중립)
  - `packages/web`: Web Audio 기반 재생 엔진
  - `apps/demo`: Vite 데모 페이지
- 언어별 규칙
  - ko: 한글 초성 기반 토큰화
  - ja: 히라가나/가타카나를 행 기반 자모 토큰으로 정규화
  - en: 알파벳 문자 토큰화
- 임시 샘플 전략
  - 사전 녹음 대신 토큰별 음색 파라미터(주파수/파형/엔벨로프)로 베이스 톤 생성
  - 각 토큰 이벤트에 랜덤 피치 변조를 적용

## Architecture
1. Core
- 입력 텍스트를 언어별 토큰 스트림으로 변환
- 토큰 스트림을 재생 이벤트 목록으로 변환(주파수/지속시간/재생속도/볼륨)
- 시드 기반 PRNG로 재현 가능한 랜덤 피치 제공

2. Web
- Core 이벤트를 Web Audio scheduling으로 재생
- stop/cancel API 제공

3. Demo
- 텍스트 입력, 언어 선택, seed/rate 설정
- 재생/정지 버튼

## Error Handling
- 미지원 문자는 skip 처리
- 공백/구두점은 짧은 휴지 이벤트로 변환
- 빈 입력은 no-op

## Testing
- core: 토큰화/시퀀스 생성 단위 테스트
- web/demo: 수동 검증(브라우저 콘솔 에러 없음, 모바일 브라우저에서 재생 버튼 동작)
