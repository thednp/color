/*!
 * Color CJS v2.0.0 (http://github.com/thednp/color)
 * Copyright 2022-2026 © thednp
 * Licensed under MIT (https://github.com/thednp/color/blob/main/LICENSE)
 */
/**
 * Rounds a color component to an integer.
 *
 * @param v - Numeric value.
 * @returns Nearest integer, with `.5` rounded up.
 */
declare const roundPart: (v: number) => number;
/**
 * Checks whether text is a supported CSS non-color keyword.
 *
 * @param str - Input string.
 * @returns Whether the string is a supported non-color keyword.
 */
declare const isNonColor: <T extends string>(str: T) => boolean;
/**
 * Checks whether an object contains every key in a reference color shape.
 *
 * @param obj - Candidate input value.
 * @param inst - Reference object whose keys define a color family.
 * @returns Whether `obj` contains all reference keys.
 */
declare const isColorType: <T extends Record<string, number | string>>(
  obj: unknown,
  inst: T,
) => obj is T;
/**
 * Detects decimal `1` so it can be treated as `100%`.
 *
 * @param n - Numeric or string input.
 * @returns Whether the value is decimal one.
 *
 * @see http://stackoverflow.com/questions/7422072/javascript-how-to-detect-number-as-a-decimal-including-1-0
 */
declare const isOnePointZero: (n: string | number) => boolean;
/**
 * Checks whether an input is a CSS percentage string.
 *
 * @param n - Numeric or string input.
 * @returns Whether the input is a percentage string.
 */
declare const isPercentage: (n: string | number) => n is string;
/**
 * Checks whether a value looks like a supported CSS unit.
 *
 * @param comp - Numeric or string value.
 * @returns Whether the value matches a CSS unit pattern.
 */
declare const isValidCSSUnit: (comp?: string | number) => comp is number;
/** CSS keywords that are recognized but do not describe a numeric color. */
type NonColor = "transparent" | "currentColor" | "inherit" | "revert" | "initial";
/**
 * Checks whether a string is a named web colour.
 *
 * @param color - Lowercase input string.
 * @returns Whether the string is a known web colour.
 *
 * @see https://stackoverflow.com/a/16994164
 */
declare const isColorName: (color: string) => color is NonColor;
/**
 * Takes input from `[0, 100|255|360]` and returns it as `[0, 1]`.
 *
 * @param input - Numeric or CSS unit value.
 * @param max - Reference maximum, usually `100`, `255`, or `360`.
 * @returns Normalized value in `[0, 1]`.
 *
 * @see https://github.com/thednp/solid-color-picker/issues/2
 */
declare const bound01: (input: string | number, max: number) => number;
/**
 * Returns a valid alpha value in `[0, 1]`; invalid values become `1`.
 *
 * @param a - Numeric or CSS alpha value.
 * @returns Alpha in `[0, 1]`.
 */
declare const boundAlpha: (a: string | number) => number;
/**
 * Forces a number into `[0, 1]`.
 *
 * @param v - Numeric value.
 * @returns Value clamped to `[0, 1]`.
 */
declare const clamp01: (v: number) => number;
/**
 * Forces a hexadecimal value to contain two characters.
 *
 * @param c - String representation of a hexadecimal value.
 * @returns Padded hexadecimal string.
 */
declare const pad2: (c: string) => string;
/** An RGB colour, with channels normalized to `[0, 1]`. */
interface RGB {
  /** Red channel in `[0, 1]`. */
  r: number;
  /** Green channel in `[0, 1]`. */
  g: number;
  /** Blue channel in `[0, 1]`. */
  b: number;
}
/**
 * Returns the RGB value of a named web colour.
 *
 * @param name - Case-insensitive web-color name.
 * @returns A new normalized RGB object in `[0, 1]`.
 * @throws When `name` is not a known web colour.
 */
declare const getRGBFromName: (name: string) => RGB;
/**
 * Converts a hexadecimal channel value to a normalized decimal value.
 *
 * @param h - Two hexadecimal digits.
 * @returns Normalized channel value in `[0, 1]`.
 */
declare const convertHexToDecimal: (h: string) => number;
/**
 * Converts a normalized decimal channel value to hexadecimal.
 *
 * @param d - Normalized channel value in `[0, 1]`.
 * @returns Two-digit hexadecimal channel value.
 */
declare const convertDecimalToHex: (d: number) => string;
/**
 * Converts a base-16 hexadecimal value into a base-10 integer.
 *
 * @param val - One or more hexadecimal digits.
 * @returns Base-10 integer value.
 */
declare const parseIntFromHex: (val: string) => number;
/** An HSL colour, with all values normalized to `[0, 1]`. */
interface HSL {
  /** Hue in `[0, 1]`, where `1` represents 360 degrees. */
  h: number;
  /** Saturation in `[0, 1]`. */
  s: number;
  /** Lightness in `[0, 1]`. */
  l: number;
}
/**
 * Converts an RGB colour value to HSL.
 *
 * @param r - Red channel in `[0, 1]`.
 * @param g - Green channel in `[0, 1]`.
 * @param b - Blue channel in `[0, 1]`.
 * @returns HSL values in `[0, 1]`.
 */
declare const rgbToHsl: (r: number, g: number, b: number) => HSL;
/**
 * Returns a normalized RGB component value for an HSL hue segment.
 *
 * @param p - First intermediate HSL value.
 * @param q - Second intermediate HSL value.
 * @param t - Hue offset in `[0, 1]`.
 * @returns Normalized RGB channel value in `[0, 1]`.
 */
declare const hueToRgb: (p: number, q: number, t: number) => number;
/** An HWB colour, with all values normalized to `[0, 1]`. */
interface HWB {
  /** Hue in `[0, 1]`, where `1` represents 360 degrees. */
  h: number;
  /** Whiteness in `[0, 1]`. */
  w: number;
  /** Blackness in `[0, 1]`. */
  b: number;
}
/**
 * Returns an HWB colour object from an RGB colour object.
 *
 * @param r - Red channel in `[0, 1]`.
 * @param g - Green channel in `[0, 1]`.
 * @param b - Blue channel in `[0, 1]`.
 * @returns HWB values in `[0, 1]`.
 *
 * @link https://www.w3.org/TR/css-color-4/#hwb-to-rgb
 * @link http://alvyray.com/Papers/CG/hwb2rgb.htm
 */
declare const rgbToHwb: (r: number, g: number, b: number) => HWB;
/**
 * Returns an RGB colour object from an HWB colour.
 *
 * @param H - Hue in `[0, 1]`.
 * @param W - Whiteness in `[0, 1]`.
 * @param B - Blackness in `[0, 1]`.
 * @returns Normalized RGB channels.
 *
 * @link https://www.w3.org/TR/css-color-4/#hwb-to-rgb
 * @link http://alvyray.com/Papers/CG/hwb2rgb.htm
 */
declare const hwbToRgb: (H: number, W: number, B: number) => RGB;
/** An HSV colour, with all values normalized to `[0, 1]`. */
interface HSV {
  /** Hue in `[0, 1]`, where `1` represents 360 degrees. */
  h: number;
  /** Saturation in `[0, 1]`. */
  s: number;
  /** Value, or brightness, in `[0, 1]`. */
  v: number;
}
/**
 * Converts an RGB colour value to HSV.
 *
 * @param r - Red channel in `[0, 1]`.
 * @param g - Green channel in `[0, 1]`.
 * @param b - Blue channel in `[0, 1]`.
 * @returns HSV values in `[0, 1]`.
 */
declare const rgbToHsv: (r: number, g: number, b: number) => HSV;
/**
 * Converts an HSV colour value to RGB.
 *
 * @param H - Hue in `[0, 1]`.
 * @param S - Saturation in `[0, 1]`.
 * @param V - Value, or brightness, in `[0, 1]`.
 * @returns Normalized RGB channels.
 */
declare const hsvToRgb: (H: number, S: number, V: number) => RGB;
/**
 * Converts an RGB colour to hexadecimal.
 *
 * @param r - Red channel in `[0, 255]`.
 * @param g - Green channel in `[0, 255]`.
 * @param b - Blue channel in `[0, 255]`.
 * @param allow3Char - Allow 3-digit shorthand when digit pairs repeat.
 * @returns 3 or 6 hexadecimal digits without a leading `#`.
 */
declare const rgbToHex: (r: number, g: number, b: number, allow3Char?: boolean) => string;
/**
 * Converts an RGBA color plus alpha transparency to hexadecimal.
 *
 * @param r - Red channel in `[0, 255]`.
 * @param g - Green channel in `[0, 255]`.
 * @param b - Blue channel in `[0, 255]`.
 * @param a - Alpha in `[0, 1]`.
 * @param allow4Char - Allow 4-digit shorthand when all digit pairs repeat.
 * @returns 4, 6, or 8 hexadecimal digits without a leading `#`.
 */
declare const rgbaToHex: (
  r: number,
  g: number,
  b: number,
  a: number,
  allow4Char?: boolean,
) => string;
/** Input-friendly RGBA values. */
interface RGBALike {
  /** Red as a number in `[0, 255]` or a percentage. */
  r: number | string;
  /** Green as a number in `[0, 255]` or a percentage. */
  g: number | string;
  /** Blue as a number in `[0, 255]` or a percentage. */
  b: number | string;
  /** Alpha as a number in `[0, 1]` or a percentage. */
  a: number | string;
  /** Detected color format. */
  format: string;
  /** Whether parsing succeeded. */
  ok: boolean;
}
/** Input-friendly HSLA values. */
interface HSLALike {
  /** Hue as a number in `[0, 360]`, a percentage, or a CSS angle. */
  h: number | string;
  /** Saturation as a number in `[0, 100]` or a percentage. */
  s: number | string;
  /** Lightness as a number in `[0, 100]` or a percentage. */
  l: number | string;
  /** Alpha as a number in `[0, 1]` or a percentage. */
  a: number | string;
  /** Detected color format. */
  format: string;
  /** Whether parsing succeeded. */
  ok: boolean;
}
/** Input-friendly HWBA values. */
interface HWBALike {
  /** Hue as a number in `[0, 360]`, a percentage, or a CSS angle. */
  h: number | string;
  /** Whiteness as a number in `[0, 100]` or a percentage. */
  w: number | string;
  /** Blackness as a number in `[0, 100]` or a percentage. */
  b: number | string;
  /** Alpha as a number in `[0, 1]` or a percentage. */
  a: number | string;
  /** Detected color format. */
  format: string;
  /** Whether parsing succeeded. */
  ok: boolean;
}
/** Input-friendly HSVA values. */
interface HSVALike {
  /** Hue as a number in `[0, 360]`, a percentage, or a CSS angle. */
  h: number | string;
  /** Saturation as a number in `[0, 100]` or a percentage. */
  s: number | string;
  /** Value, or brightness, as a number in `[0, 100]` or a percentage. */
  v: number | string;
  /** Alpha as a number in `[0, 1]` or a percentage. */
  a: number | string;
  /** Detected color format. */
  format: string;
  /** Whether parsing succeeded. */
  ok: boolean;
}
/** Input-friendly OKLab values with alpha. */
interface OKLabALike {
  l: number | string;
  a: number | string;
  b: number | string;
  alpha: number | string;
  format: string;
  ok: boolean;
}
/** Input-friendly OKLCH values with alpha. */
interface OKLCHALike {
  l: number | string;
  c: number | string;
  h: number | string;
  alpha: number | string;
  format: string;
  ok: boolean;
}
/** Input-friendly CIE Lab values with alpha. */
interface LabALike {
  l: number | string;
  a: number | string;
  b: number | string;
  alpha: number | string;
  format: string;
  ok: boolean;
}
/** Input-friendly CIE LCH values with alpha. */
interface LCHALike {
  l: number | string;
  c: number | string;
  h: number | string;
  alpha: number | string;
  format: string;
  ok: boolean;
}
/**
 * Parses a CSS color string into a format-specific, input-friendly object.
 *
 * @param input - CSS Color 3 or CSS Color 4 color string.
 * @returns Parsed color values with format and parsing metadata.
 */
declare const stringInputToObject: (
  input?: string,
) => RGBALike | HSLALike | HSVALike | HWBALike | LabALike | LCHALike | OKLabALike | OKLCHALike;
/** All CSS string and object forms accepted by the `Color` constructor. */
type ColorInputTypes =
  | string
  | Partial<
      RGBALike | HSVALike | HSLALike | HWBALike | LabALike | LCHALike | OKLabALike | OKLCHALike
    >;
/** An RGB colour with alpha, with all values normalized to `[0, 1]`. */
interface RGBA extends RGB {
  /** Alpha in `[0, 1]`. */
  a: number;
}
/** A normalized RGBA result with parsing metadata. */
interface RGBAObject extends RGBA {
  /** Whether parsing succeeded. */
  ok: boolean;
  /** Detected color format. */
  format: string;
}
/**
 * Converts any supported color input into canonical normalized RGBA data.
 *
 * @param input - CSS color string, color object, `Color` instance, or undefined.
 * @returns Normalized RGBA result with format and parsing metadata.
 */
declare const inputToRGB: (input?: ColorInputTypes) => RGBAObject;
/** Supported output-format identifiers accepted by the `Color` constructor. */
type ColorFormats =
  | "rgb"
  | "hex"
  | "hex3"
  | "hex4"
  | "hex6"
  | "hex8"
  | "hsl"
  | "hsv"
  | "hwb"
  | "lab"
  | "lch"
  | "oklab"
  | "oklch";
/** An HSL colour with alpha, with all values normalized to `[0, 1]`. */
interface HSLA extends HSL {
  /** Alpha in `[0, 1]`. */
  a: number;
}
/** An HSV colour with alpha, with all values normalized to `[0, 1]`. */
interface HSVA extends HSV {
  /** Alpha in `[0, 1]`. */
  a: number;
}
/** An HWB colour with alpha, with all values normalized to `[0, 1]`. */
interface HWBA extends HWB {
  /** Alpha in `[0, 1]`. */
  a: number;
}
/** An OKLab colour, with all values normalized to CSS Color 4 units. */
interface OKLab {
  /** Perceived lightness in `[0, 1]`. */
  l: number;
  /** Green-red axis; CSS reference range is `[-0.4, 0.4]` for percentages. */
  a: number;
  /** Blue-yellow axis; CSS reference range is `[-0.4, 0.4]` for percentages. */
  b: number;
}
/** An OKLab colour with alpha. */
interface OKLabA extends OKLab {
  /** Alpha in `[0, 1]`. */
  alpha: number;
}
/** An OKLCH colour, with all values normalized to CSS Color 4 units. */
interface OKLCH {
  /** Perceived lightness in `[0, 1]`. */
  l: number;
  /** Chroma; CSS percentage reference range is `[0, 0.4]`. */
  c: number;
  /** Hue angle in degrees in `[0, 360)`. */
  h: number;
}
/** An OKLCH colour with alpha. */
interface OKLCHA extends OKLCH {
  /** Alpha in `[0, 1]`. */
  alpha: number;
}
/** A CIE Lab colour, with L in `[0, 100]` and signed a/b axes. */
interface Lab {
  /** CIE lightness in `[0, 100]`. */
  l: number;
  /** Green-red axis; CSS percentage reference range is `[-125, 125]`. */
  a: number;
  /** Blue-yellow axis; CSS percentage reference range is `[-125, 125]`. */
  b: number;
}
/** A CIE Lab colour with alpha. */
interface LabA extends Lab {
  /** Alpha in `[0, 1]`. */
  alpha: number;
}
/** A CIE LCH colour, with L in `[0, 100]`, chroma, and hue degrees. */
interface LCH {
  /** CIE lightness in `[0, 100]`. */
  l: number;
  /** Chroma; CSS percentage reference range is `[0, 150]`. */
  c: number;
  /** Hue angle in degrees in `[0, 360)`. */
  h: number;
}
/** A CIE LCH colour with alpha. */
interface LCHA extends LCH {
  /** Alpha in `[0, 1]`. */
  alpha: number;
}
/**
 * A mutable color value with parsing, conversion, formatting, and manipulation
 * methods.
 *
 * Most manipulation methods mutate the instance and return it for chaining.
 *
 * @see https://github.com/bgrins/TinyColor
 */
export default class Color {
  /** Public parsing and conversion utilities retained for compatibility. */
  static matchers: {
    CSS_UNIT: RegExp;
    ANGLES: string;
    CSS_ANGLE: string;
    CSS_INTEGER: string;
    CSS_NUMBER: string;
    CSS_UNIT2: string;
    PERMISSIVE_MATCH: string;
    hwb: RegExp;
    rgb: RegExp;
    hsl: RegExp;
    hsv: RegExp;
    hex3: RegExp;
    hex6: RegExp;
    hex4: RegExp;
    hex8: RegExp;
    lab: RegExp;
    lch: RegExp;
    oklab: RegExp;
    oklch: RegExp;
  };
  static isOnePointZero: typeof isOnePointZero;
  static isPercentage: typeof isPercentage;
  static isValidCSSUnit: typeof isValidCSSUnit;
  static isNonColor: typeof isNonColor;
  static isColorName: typeof isColorName;
  static isColorType: typeof isColorType;
  static pad2: typeof pad2;
  static clamp01: typeof clamp01;
  static bound01: typeof bound01;
  static boundAlpha: typeof boundAlpha;
  static getRGBFromName: typeof getRGBFromName;
  static convertHexToDecimal: typeof convertHexToDecimal;
  static convertDecimalToHex: typeof convertDecimalToHex;
  static rgbToHsl: typeof rgbToHsl;
  static rgbToHex: typeof rgbToHex;
  static rgbToHsv: typeof rgbToHsv;
  static rgbToHwb: typeof rgbToHwb;
  static rgbaToHex: typeof rgbaToHex;
  static hslToRgb: typeof hsvToRgb;
  static hsvToRgb: typeof hsvToRgb;
  static hueToRgb: typeof hueToRgb;
  static hwbToRgb: typeof hwbToRgb;
  static parseIntFromHex: typeof parseIntFromHex;
  static stringInputToObject: typeof stringInputToObject;
  static inputToRGB: typeof inputToRGB;
  static roundPart: typeof roundPart;
  static webColors: [string, RGB][];
  static nonColors: string[];
  static version: string;
  /** Red channel in `[0, 1]`. */
  r: number;
  /** Green channel in `[0, 1]`. */
  g: number;
  /** Blue channel in `[0, 1]`. */
  b: number;
  /** Alpha in `[0, 1]`. */
  a: number;
  /** Detected or configured color format. */
  format: string;
  /** Whether constructor input parsed successfully. */
  ok: boolean;
  /** Original constructor input. */
  originalInput?: string | Color | ColorInputTypes;
  /**
   * Creates a `Color` from CSS syntax, a color object, or an existing color.
   *
   * @param input - Supported CSS color input, color object, or `Color`.
   * @param config - Optional output format used by `toString()`.
   */
  constructor(input?: ColorInputTypes | Partial<Color>, config?: ColorFormats);
  /**
   * Checks if the current input value is a valid colour.
   *
   * @returns Whether parsing succeeded.
   */
  get isValid(): boolean;
  /**
   * Checks if the current colour requires a light text colour.
   *
   * @returns Whether perceived brightness is below the dark threshold.
   */
  get isDark(): boolean;
  /**
   * Returns the perceived luminance of a colour.
   *
   * @returns WCAG relative luminance in `[0, 1]`.
   *
   * @see http://www.w3.org/TR/2008/REC-WCAG20-20081211/#relativeluminancedef
   */
  get luminance(): number;
  /**
   * Returns the perceived brightness of the colour.
   *
   * @returns Brightness in `[0, 255]`.
   */
  get brightness(): number;
  /**
   * Returns the web colour name closest to the current colour.
   *
   * @returns Lowercase web-color name.
   */
  get name(): string;
  /**
   * Returns the colour as an RGBA object.
   *
   * @returns RGB channels in `[0, 255]` and alpha in `[0, 1]`.
   */
  toRgb(): RGBA;
  /**
   * Returns the RGBA values concatenated into a CSS3 Module string format.
   * * rgb(255,255,255)
   * * rgba(255,255,255,0.5)
   *
   * @deprecated Use `toRgbCSS4String()` for modern CSS output. This method is
   * kept for backwards compatibility in 2.0.0.
   *
   * @returns CSS Color 3 RGB string.
   */
  toRgbString(): string;
  /**
   * Returns the RGBA values concatenated into a CSS4 Module string format.
   * * rgb(255 255 255)
   * * rgb(255 255 255 / 50%)
   *
   * @returns CSS Color 4 RGB string.
   */
  toRgbCSS4String(): string;
  /**
   * Returns the hexadecimal value of the colour. When the parameter is *true*
   * it will find a 3 characters shorthand of the decimal value.
   *
   * @param allow3Char - Allow three-digit shorthand when possible.
   * @returns Hexadecimal RGB or RGBA digits without `#`.
   */
  toHex(allow3Char?: boolean): string;
  /**
   * Returns the CSS valid hexadecimal value of the colour. When the parameter
   * is *true* it will find a three-character shorthand of the value.
   *
   * @param allow3Char - Allow three-digit shorthand when possible.
   * @returns CSS hexadecimal string.
   */
  toHexString(allow3Char?: boolean): string;
  /**
   * Returns the HEX8 value of the colour.
   *
   * @param allow4Char - Allow four-digit shorthand when possible.
   * @returns Hexadecimal RGB or RGBA digits without `#`.
   */
  toHex8(allow4Char?: boolean): string;
  /**
   * Returns the HEX8 value of the colour as a CSS hexadecimal string.
   *
   * @param allow4Char - Allow four-digit shorthand when possible.
   * @returns CSS hexadecimal string.
   */
  toHex8String(allow4Char?: boolean): string;
  /**
   * Returns the colour as a HSVA object.
   *
   * @returns HSV and alpha values in `[0, 1]`.
   */
  toHsv(): HSVA;
  /**
   * Returns the colour as an HSLA object.
   *
   * @returns HSL and alpha values in `[0, 1]`.
   */
  toHsl(): HSLA;
  /**
   * Returns the HSLA values concatenated into a CSS3 Module format string.
   * * `hsl(150, 100%, 50%)`
   * * `hsla(150, 100%, 50%, 0.5)`
   *
   * @deprecated Use `toHslCSS4String()` for modern CSS output. This method is
   * kept for backwards compatibility in 2.0.0.
   *
   * @returns CSS Color 3 HSL string.
   */
  toHslString(): string;
  /**
   * Returns the HSLA values concatenated into a CSS4 Module format string.
   * * `hsl(150deg 100% 50%)`
   * * `hsl(150deg 100% 50% / 50%)`
   *
   * @returns CSS Color 4 HSL string.
   */
  toHslCSS4String(): string;
  /**
   * Returns the colour as an HWBA object.
   *
   * @returns HWB and alpha values in `[0, 1]`.
   */
  toHwb(): HWBA;
  /**
   * Returns the HWBA values concatenated into a string.
   *
   * @returns CSS Color 4 HWB string.
   */
  toHwbString(): string;
  /**
   * Returns the colour as an OKLab object with alpha.
   *
   * @returns OKLab values and alpha in CSS Color 4 units.
   */
  toOklab(): OKLabA;
  /**
   * Returns the colour as an OKLCH object with alpha.
   *
   * @returns OKLCH values in CSS Color 4 units and alpha in `[0, 1]`.
   */
  toOklch(): OKLCHA;
  /**
   * Returns the OKLab values concatenated into a CSS Color 4 string.
   * * `oklab(0.5 0.1 -0.1)`
   * * `oklab(0.5 0.1 -0.1 / 50%)`
   *
   * @returns CSS Color 4 OKLab string.
   */
  toOklabString(): string;
  /**
   * Returns the OKLCH values concatenated into a CSS Color 4 string.
   * * `oklch(0.5 0.1 30deg)`
   * * `oklch(0.5 0.1 30deg / 50%)`
   *
   * @returns CSS Color 4 OKLCH string.
   */
  toOklchString(): string;
  /**
   * Returns the colour as a CIE Lab object with alpha.
   *
   * @returns CIE Lab values in CSS Color 4 units and alpha in `[0, 1]`.
   */
  toLab(): LabA;
  /**
   * Returns the colour as a CIE LCH object with alpha.
   *
   * @returns CIE LCH values in CSS Color 4 units and alpha in `[0, 1]`.
   */
  toLch(): LCHA;
  /**
   * Returns the CIE Lab values concatenated into a CSS Color 4 string.
   * * `lab(50 10 -10)`
   * * `lab(50 10 -10 / 0.5)`
   *
   * @returns CSS Color 4 CIE Lab string.
   */
  toLabString(): string;
  /**
   * Returns the CIE LCH values concatenated into a CSS Color 4 string.
   * * `lch(50 20 30deg)`
   * * `lch(50 20 30deg / 0.5)`
   *
   * @returns CSS Color 4 CIE LCH string.
   */
  toLchString(): string;
  /**
   * Sets the alpha value of the current colour.
   *
   * @param alpha - New alpha in `[0, 1]`; omitted values leave it unchanged.
   * @returns The current `Color` instance.
   */
  setAlpha(alpha?: number): Color;
  /**
   * Saturate the colour with a given amount.
   *
   * @param amount - Saturation amount in `[0, 100]`.
   * @returns The current `Color` instance.
   */
  saturate(amount?: number): Color;
  /**
   * Desaturate the colour with a given amount.
   *
   * @param amount - Desaturation amount in `[0, 100]`.
   * @returns The current `Color` instance.
   */
  desaturate(amount?: number): Color;
  /**
   * Completely desaturates a colour into greyscale.
   * Same as calling `desaturate(100)`.
   *
   * @returns The current `Color` instance.
   */
  greyscale(): Color;
  /**
   * Increase the colour lightness with a given amount.
   *
   * @param amount - Lightness amount in `[0, 100]`.
   * @returns The current `Color` instance.
   */
  lighten(amount?: number): Color;
  /**
   * Decrease the colour lightness with a given amount.
   *
   * @param amount - Darkness amount in `[0, 100]`.
   * @returns The current `Color` instance.
   */
  darken(amount?: number): Color;
  /**
   * Spin takes a positive or negative amount within [-360, 360] indicating the change of hue.
   * Values outside of this range will be wrapped into this range.
   *
   * @param amount - Hue rotation in degrees.
   * @returns The current `Color` instance.
   */
  spin(amount?: number): Color;
  /**
   * Returns a clone of the current `Color` instance.
   *
   * @returns A new independent `Color`.
   */
  clone(): Color;
  /**
   * Returns the colour value in the most modern CSS Color 4 string format
   * supported for the current colour format.
   *
   * @param allowShort - Allow hexadecimal shorthand when the format is HEX.
   * @returns CSS Color 4 string for the configured format.
   */
  toString(allowShort?: boolean): string;
}
export type {
  ColorFormats,
  ColorInputTypes,
  HSL,
  HSLA,
  HSLALike,
  HSV,
  HSVA,
  HSVALike,
  HWB,
  HWBA,
  HWBALike,
  LCH,
  LCHA,
  LCHALike,
  Lab,
  LabA,
  LabALike,
  OKLCH,
  OKLCHA,
  OKLCHALike,
  OKLab,
  OKLabA,
  OKLabALike,
  RGB,
  RGBA,
  RGBALike,
  RGBAObject,
};
//# sourceMappingURL=index.d.cts.map
