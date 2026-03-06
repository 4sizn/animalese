export function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

export function randomBetween(random: () => number, min: number, max: number): number {
  return min + (max - min) * random();
}
