/**
 * Forces a number into `[0, 1]`.
 *
 * @param v - Numeric value.
 * @returns Value clamped to `[0, 1]`.
 */
const clamp01 = (v: number): number => {
  return Math.min(1, Math.max(0, v));
};

export default clamp01;
