/**
 * Converts a gamma-encoded sRGB channel in `[0, 1]` to linear light.
 *
 * @param channel - Gamma-encoded sRGB channel value.
 * @returns Linear-light channel value.
 *
 * @see https://www.w3.org/TR/css-color-4/#color-conversion-code
 */
const srgbToLinear = (channel: number): number => {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
};

export default srgbToLinear;
