/**
 * Rounds a color component to an integer.
 *
 * @param v - Numeric value.
 * @returns Nearest integer, with `.5` rounded up.
 */
const roundPart = (v: number): number => {
  const floor = Math.floor(v);
  return v - floor < 0.5 ? floor : Math.round(v);
};

export default roundPart;
