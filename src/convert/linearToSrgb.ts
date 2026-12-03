/**
 * Converts a linear-light sRGB channel to gamma-encoded `[0, 1]`.
 *
 * @param channel - Linear-light channel value.
 * @returns Gamma-encoded sRGB channel value.
 *
 * @see https://www.w3.org/TR/css-color-4/#color-conversion-code
 */
const linearToSrgb = (channel: number): number => {
  return channel <= 0.0031308 ? channel * 12.92 : 1.055 * channel ** (1 / 2.4) - 0.055;
};

export default linearToSrgb;
