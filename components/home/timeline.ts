/** Hero scroll timeline, as fractions of the scroll distance. */
export const TRAVEL_START = 0.55;

export const span = (v: number, from: number, to: number) => Math.min(1, Math.max(0, (v - from) / (to - from)));
/** Gentle sine ease, symmetrical so scrolling back feels the same. */
export const easeInOut = (v: number) => 0.5 - Math.cos(Math.PI * v) / 2;
