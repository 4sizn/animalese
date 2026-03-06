export function createSeededRandom(seed) {
    let state = seed >>> 0;
    return () => {
        state = (1664525 * state + 1013904223) >>> 0;
        return state / 0x100000000;
    };
}
export function randomBetween(random, min, max) {
    return min + (max - min) * random();
}
//# sourceMappingURL=random.js.map