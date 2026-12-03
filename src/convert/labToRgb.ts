import linearToSrgb from "./linearToSrgb.ts";
import clamp01 from "../util/clamp01.ts";
import type { Lab } from "../interface/lab.ts";
import type { RGB } from "../interface/rgb.ts";

/** D50 reference white used by CIE Lab. */
const D50 = [0.3457 / 0.3585, 1, (1 - 0.3457 - 0.3585) / 0.3585];

/** Bradford chromatic adaptation from D50 to D65. */
const D50_TO_D65 = [
  [0.955473421488075, -0.02309845494876471, 0.06325924320057072],
  [-0.0283697093338637, 1.0099953980813041, 0.021041441191917323],
  [0.012314014864481998, -0.020507649298898964, 1.330365926242124],
];

/** XYZ (D65) to linear-light sRGB. */
const XYZ_TO_SRGB = [
  [3.2409699419045226, -1.537383177570094, -0.4986107602930034],
  [-0.9692436362808796, 1.8759675015077202, 0.04155505740717559],
  [0.05563007969699366, -0.20397695888897652, 1.0569715142428786],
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
 * Converts CIE Lab (D50) to gamma-encoded normalized sRGB. Values outside the
 * sRGB gamut are clamped to the nearest sRGB boundary.
 *
 * @param color - CIE Lab values, with `l` in `[0, 100]`.
 * @returns Clamped, gamma-encoded normalized RGB channels.
 *
 * @see https://www.w3.org/TR/css-color-4/#color-conversion-code
 */
const labToRgb = ({ l, a, b }: Lab): RGB => {
  const lightness116 = l / 116;
  const a500 = a / 500;
  const b200 = b / 200;
  const fY = lightness116 + 16 / 116;
  const fX = fY + a500;
  const fZ = fY - b200;

  const xyzD50 = [
    fX ** 3 > EPSILON ? fX ** 3 : (lightness116 + a500) * (116 / KAPPA),
    l > KAPPA * EPSILON ? ((l + 16) / 116) ** 3 : l / KAPPA,
    fZ ** 3 > EPSILON ? fZ ** 3 : (lightness116 - b200) * (116 / KAPPA),
  ].map((value, index) => value * D50[index]);

  const xyzD65 = multiply(D50_TO_D65, xyzD50);
  const linear = multiply(XYZ_TO_SRGB, xyzD65);

  return {
    r: clamp01(linearToSrgb(linear[0])),
    g: clamp01(linearToSrgb(linear[1])),
    b: clamp01(linearToSrgb(linear[2])),
  };
};

export default labToRgb;
