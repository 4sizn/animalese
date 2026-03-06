import { describe, expect, it } from 'vitest';
import { createSequence, tokenizeByLanguage } from '../src';

describe('tokenizeByLanguage', () => {
  it('tokenizes Korean by onset', () => {
    expect(tokenizeByLanguage('동물의 숲', 'ko')).toEqual(['ㄷ', 'ㅁ', 'ㅇ', ' ', 'ㅅ']);
  });

  it('tokenizes Japanese by kana group', () => {
    expect(tokenizeByLanguage('どうぶつの森', 'ja')).toEqual(['t', 'a', 'h', 't', 'n']);
  });

  it('tokenizes English as letters', () => {
    expect(tokenizeByLanguage('Animalese!', 'en')).toEqual(['a', 'n', 'i', 'm', 'a', 'l', 'e', 's', 'e']);
  });

  it('creates deterministic sequence with seed', () => {
    const a = createSequence('abc', { language: 'en', seed: 7 });
    const b = createSequence('abc', { language: 'en', seed: 7 });
    expect(a).toEqual(b);
  });
});
