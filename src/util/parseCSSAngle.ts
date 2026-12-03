/**
 * Parses a CSS `<hue>` value and normalizes it to degrees in `[0, 360)`.
 *
 * @param value - Number of degrees or a CSS angle.
 * @returns Hue angle in degrees in `[0, 360)`.
 *
 * @see https://www.w3.org/TR/css-color-4/#typedef-hue
 */
const parseCSSAngle = (value: string | number): number => {
  const input = `${value}`.trim().toLowerCase();
  const amount = Number.parseFloat(input);
  let degrees = amount;

  if (input.endsWith("turn")) degrees = amount * 360;
  else if (input.endsWith("grad")) degrees = amount * 0.9;
  else if (input.endsWith("rad")) degrees = (amount * 180) / Math.PI;

  return ((degrees % 360) + 360) % 360;
};

export default parseCSSAngle;
