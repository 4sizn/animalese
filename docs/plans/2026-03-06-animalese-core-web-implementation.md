# Animalese Core/Web Monorepo Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 한국어/일본어/영어를 지원하는 TypeScript Animalese 라이브러리(core+web)와 테스트 가능한 Vite 데모 페이지를 만든다.

**Architecture:** 모노레포에서 `core`는 언어별 토큰화와 재생 이벤트 생성을 담당하고, `web`은 Web Audio로 이벤트를 재생한다. 데모 앱은 `web` 패키지를 사용해 입력 텍스트를 재생한다.

**Tech Stack:** TypeScript, Vite, Vitest, npm workspaces, Web Audio API

---

### Task 1: Workspace Scaffold

**Files:**
- Create: `package.json`
- Create: `tsconfig.base.json`
- Create: `tsconfig.json`
- Create: `README.md`

**Step 1: Write failing check**
- Run: `npm run build`
- Expected: missing script/file error

**Step 2: Add workspace configs**
- npm workspaces, 공통 scripts, TS base config 추가

**Step 3: Verify**
- Run: `npm run build`
- Expected: packages missing 오류(다음 task로 진행 가능)

### Task 2: Core Package

**Files:**
- Create: `packages/core/package.json`
- Create: `packages/core/tsconfig.json`
- Create: `packages/core/src/types.ts`
- Create: `packages/core/src/random.ts`
- Create: `packages/core/src/tokenize.ts`
- Create: `packages/core/src/sequence.ts`
- Create: `packages/core/src/index.ts`
- Create: `packages/core/vitest.config.ts`
- Create: `packages/core/test/tokenize.test.ts`

**Step 1: Write failing tests**
- ko/ja/en 토큰화 및 빈 입력 케이스 테스트 작성

**Step 2: Run tests to fail**
- Run: `npm run test --workspace @animalese/core`

**Step 3: Implement minimal core**
- 언어별 토큰화 + 이벤트 시퀀서 + seeded random

**Step 4: Run tests to pass**
- Run: `npm run test --workspace @animalese/core`

### Task 3: Web Package

**Files:**
- Create: `packages/web/package.json`
- Create: `packages/web/tsconfig.json`
- Create: `packages/web/src/index.ts`

**Step 1: Implement web renderer**
- `createWebAnimalesePlayer` 생성
- `speak`, `stop` 메서드 구현

**Step 2: Verify build**
- Run: `npm run build --workspace @animalese/web`

### Task 4: Demo App

**Files:**
- Create: `apps/demo/package.json`
- Create: `apps/demo/tsconfig.json`
- Create: `apps/demo/index.html`
- Create: `apps/demo/src/main.ts`
- Create: `apps/demo/src/style.css`

**Step 1: Implement demo UI**
- 언어 선택/텍스트 입력/seed/rate/pitch UI
- play/stop 버튼

**Step 2: Verify demo build**
- Run: `npm run build --workspace @animalese/demo`

### Task 5: Integration Verification

**Files:**
- Modify: `README.md`

**Step 1: Install and run validation**
- Run: `npm install`
- Run: `npm run test --workspace @animalese/core`
- Run: `npm run build`

**Step 2: Document usage**
- root README에 workspace 실행법, 데모 실행법 추가
