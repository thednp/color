import srgbToLinear from "./srgbToLinear.ts";
import type { Lab } from "../interface/lab.ts";

/** D50 reference white used by CIE Lab. */
const D50 = [0.3457 / 0.3585, 1, (1 - 0.3457 - 0.3585) / 0.3585];

/** Bradford chromatic adaptation from D65 to D50. */
const D65_TO_D50 = [
  [1.0479297925449969, 0.022946870601609652, -0.05019226628920524],
  [0.02962780877005599, 0.9904344267538799, -0.017073799063418826],
  [-0.009243040646204504, 0.015055191490298152, 0.7518742814281371],
];

/** Linear-light sRGB (D65) to XYZ (D65). */
const SRGB_TO_XYZ = [
  [0.41239079926595934, 0.357584339383878, 0.1804807884018343],
  [0.21263900587151027, 0.715168678767756, 0.07219231536073371],
  [0.01933081871559182, 0.11919477979462598, 0.9505321522496607],
];

/** CIE Lab linear-light threshold. */
const EPSILON = 216 / 24389;

/** CIE Lab linear-light slope constant. */
const KAPPA = 24389 / 27;

/**
 * Multiplies a three-component column vector by a 3x3 matrix.
 *
 * @param matrix - Row-major 3x3 matrix.
 * @param vector - Three-component vector.
 * @returns Transformed three-component vector.
 */
const multiply = (matrix: number[][], vector: number[]): number[] =>
  matrix.map((row) =>
    row.reduce((sum, coefficient, index) => sum + coefficient * vector[index], 0),
  );

/**
 * Converts gamma-encoded normalized sRGB to CIE Lab (D50).
 *
 * @param r - Red channel in `[0, 1]`.
 * @param g - Green channel in `[0, 1]`.
 * @param b - Blue channel in `[0, 1]`.
 * @returns CIE Lab values, with `l` in `[0, 100]`.
 *
 * @see https://www.w3.org/TR/css-color-4/#color-conversion-code
 */
const rgbToLab = (r: number, g: number, b: number): Lab => {
  const xyzD65 = multiply(SRGB_TO_XYZ, [srgbToLinear(r), srgbToLinear(g), srgbToLinear(b)]);
  const xyzD50 = multiply(D65_TO_D50, xyzD65);
  const relative = xyzD50.map((value, index) => value / D50[index]);
  const f = relative.map((value) =>
    value > EPSILON ? Math.cbrt(value) : (KAPPA * value + 16) / 116,
  );

  return {
    l: 116 * f[1] - 16,
    a: 500 * (f[0] - f[1]),
    b: 200 * (f[1] - f[2]),
  };
};

export default rgbToLab;
