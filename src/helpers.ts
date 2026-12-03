import { interpolate } from "remotion";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export const lerp = (
  frame: number,
  input: [number, number],
  output: [number, number]
) => interpolate(frame, input, output, clamp);

export const sceneFade = (frame: number, duration: number, fade = 8) =>
  interpolate(frame, [0, fade, duration - fade, duration], [0, 1, 1, 0], clamp);
