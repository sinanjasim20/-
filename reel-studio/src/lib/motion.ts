import { Easing, interpolate } from "remotion";

export const FPS = 30;

/** Seconds to frames. */
export const fr = (seconds: number) => Math.round(seconds * FPS);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 0 to 1: arrives fast and settles. */
export const land = (frame: number, at: number, duration = 8) =>
  interpolate(frame, [at, at + duration], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

/** 0 to 1 with a small overshoot, so it lands with weight. */
export const punch = (frame: number, at: number, duration = 9) =>
  interpolate(frame, [at, at + duration], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.3, 1.55, 0.5, 1),
  });

/** 0 to 1, speeding up: for things that fall away. */
export const drop = (frame: number, at: number, duration = 10) =>
  interpolate(frame, [at, at + duration], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.5, 0, 0.9, 0.4),
  });

export const mix = (progress: number, from: number, to: number) => from + (to - from) * progress;
