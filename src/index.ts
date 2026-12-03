"use strict";
import nonColors from "./util/nonColors.ts";
import roundPart from "./util/roundPart.ts";
import webColors from "./util/webColors.ts";
import matchers from "./util/matchers.ts";
import isNonColor from "./util/isNonColor.ts";
import isColorType from "./util/isColorType.ts";
import isOnePointZero from "./util/isOnePointZero.ts";
import isPercentage from "./util/isPercentage.ts";
import isValidCSSUnit from "./util/isValidCSSUnit.ts";
import isColorName from "./util/isColorName.ts";
import bound01 from "./util/bound01.ts";
import boundAlpha from "./util/boundAlpha.ts";
import clamp01 from "./util/clamp01.ts";
import pad2 from "./util/pad2.ts";
import COLOR_FORMAT from "./util/colorFormat.ts";
import getRGBFromName from "./util/getRGBFromName.ts";
import convertHexToDecimal from "./convert/convertHexToDecimal.ts";
import convertDecimalToHex from "./convert/convertDecimalToHex.ts";
import parseIntFromHex from "./convert/parseIntFromHex.ts";
import rgbToHsl from "./convert/rgbToHsl.ts";
import hueToRgb from "./convert/hueToRgb.ts";
import hslToRgb from "./convert/hslToRgb.ts";
import rgbToHwb from "./convert/rgbToHwb.ts";
import hwbToRgb from "./convert/hwbToRgb.ts";
import rgbToHsv from "./convert/rgbToHsv.ts";
import hsvToRgb from "./convert/hsvToRgb.ts";
import rgbToHex from "./convert/rgbToHex.ts";
import rgbaToHex from "./convert/rgbaToHex.ts";
import rgbToOklab from "./convert/rgbToOklab.ts";
import oklabToOklch from "./convert/oklabToOklch.ts";
import rgbToLab from "./convert/rgbToLab.ts";
import labToLch from "./convert/labToLch.ts";
import stringInputToObject from "./util/stringInputToObject.ts";
import inputToRGB from "./util/inputToRgb.ts";
import roundTo from "./util/roundTo.ts";

import type ColorFormats from "./util/colorFormats.ts";
import type ColorInputTypes from "./util/colorInputTypes.ts";
import type { RGB } from "./interface/rgb.ts";
import type { RGBA } from "./interface/rgba.ts";
import type { HSL } from "./interface/hsl.ts";
import type { HSLA } from "./interface/hsla.ts";
import type { HSV } from "./interface/hsv.ts";
import type { HSVA } from "./interface/hsva.ts";
import type { HWB } from "./interface/hwb.ts";
import type { HWBA } from "./interface/hwba.ts";
import type { OKLab } from "./interface/oklab.ts";
import type { OKLabA } from "./interface/oklabA.ts";
import type { OKLCH } from "./interface/oklch.ts";
import type { OKLCHA } from "./interface/oklchA.ts";
import type { Lab } from "./interface/lab.ts";
import type { LabA } from "./interface/labA.ts";
import type { LCH } from "./interface/lch.ts";
import type { LCHA } from "./interface/lchA.ts";
import { HSLALike } from "./interface/hslaLike.ts";
import { HSVALike } from "./interface/hsvaLike.ts";
import { HWBALike } from "./interface/hwbaLike.ts";
import { RGBALike } from "./interface/rgbaLike.ts";
import { RGBAObject } from "./interface/rgbaObject.ts";
import { OKLabALike } from "./interface/oklabALike.ts";
import { OKLCHALike } from "./interface/oklchALike.ts";
import { LabALike } from "./interface/labALike.ts";
import { LCHALike } from "./interface/lchALike.ts";

import plg from "../package.json" with { type: "JSON" };

/** Public color value and input types re-exported from the package root. */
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
  OKLab,
  OKLabA,
  OKLabALike,
  OKLCH,
  OKLCHA,
  OKLCHALike,
  Lab,
  LabA,
  LabALike,
  LCH,
  LCHA,
  LCHALike,
  RGB,
  RGBA,
  RGBALike,
  RGBAObject,
};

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
  public static matchers = matchers;
  public static isOnePointZero = isOnePointZero;
  public static isPercentage = isPercentage;
  public static isValidCSSUnit = isValidCSSUnit;
  public static isNonColor = isNonColor;
  public static isColorName = isColorName;
  public static isColorType = isColorType;
  public static pad2 = pad2;
  public static clamp01 = clamp01;
  public static bound01 = bound01;
  public static boundAlpha = boundAlpha;
  public static getRGBFromName = getRGBFromName;
  public static convertHexToDecimal = convertHexToDecimal;
  public static convertDecimalToHex = convertDecimalToHex;
  public static rgbToHsl = rgbToHsl;
  public static rgbToHex = rgbToHex;
  public static rgbToHsv = rgbToHsv;
  public static rgbToHwb = rgbToHwb;
  public static rgbaToHex = rgbaToHex;
  public static hslToRgb = hsvToRgb;
  public static hsvToRgb = hsvToRgb;
  public static hueToRgb = hueToRgb;
  public static hwbToRgb = hwbToRgb;
  public static parseIntFromHex = parseIntFromHex;
  public static stringInputToObject = stringInputToObject;
  public static inputToRGB = inputToRGB;
  public static roundPart = roundPart;
  public static webColors = webColors;
  public static nonColors = nonColors;
  public static version = plg.version;

  /** Red channel in `[0, 1]`. */
  public r: number;
  /** Green channel in `[0, 1]`. */
  public g: number;
  /** Blue channel in `[0, 1]`. */
  public b: number;
  /** Alpha in `[0, 1]`. */
  public a: number;
  /** Detected or configured color format. */
  public format: string;
  /** Whether constructor input parsed successfully. */
  public ok: boolean;
  /** Original constructor input. */
  public originalInput?: string | Color | ColorInputTypes;

  /**
   * Creates a `Color` from CSS syntax, a color object, or an existing color.
   *
   * @param input - Supported CSS color input, color object, or `Color`.
   * @param config - Optional output format used by `toString()`.
   */
  constructor(input?: ColorInputTypes | Partial<Color>, config?: ColorFormats) {
    const configFormat = config && COLOR_FORMAT.includes(config) ? config : "";

    // If input is already a `Color` or compatible object, clone its values
    const { r, g, b, a, ok, format } = inputToRGB(input);

    this.originalInput = input;
    this.r = r;
    this.g = g;
    this.b = b;
    this.a = a;
    this.ok = ok;
    this.format = configFormat || format;
  }

  /**
   * Checks if the current input value is a valid colour.
   *
   * @returns Whether parsing succeeded.
   */
  get isValid(): boolean {
    return this.ok;
  }

  /**
   * Checks if the current colour requires a light text colour.
   *
   * @returns Whether perceived brightness is below the dark threshold.
   */
  get isDark(): boolean {
    return this.brightness < 120;
  }

  /**
   * Returns the perceived luminance of a colour.
   *
   * @returns WCAG relative luminance in `[0, 1]`.
   *
   * @see http://www.w3.org/TR/2008/REC-WCAG20-20081211/#relativeluminancedef
   */
  get luminance(): number {
    const { r, g, b } = this;
    let R = 0;
    let G = 0;
    let B = 0;

    if (r <= 0.03928) {
      R = r / 12.92;
    } else {
      R = ((r + 0.055) / 1.055) ** 2.4;
    }
    if (g <= 0.03928) {
      G = g / 12.92;
    } else {
      G = ((g + 0.055) / 1.055) ** 2.4;
    }
    if (b <= 0.03928) {
      B = b / 12.92;
    } else {
      B = ((b + 0.055) / 1.055) ** 2.4;
    }
    return 0.2126 * R + 0.7152 * G + 0.0722 * B;
  }

  /**
   * Returns the perceived brightness of the colour.
   *
   * @returns Brightness in `[0, 255]`.
   */
  get brightness(): number {
    const { r, g, b } = this.toRgb();
    return (r * 299 + g * 587 + b * 114) / 1000;
  }

  /**
   * Returns the web colour name closest to the current colour.
   *
   * @returns Lowercase web-color name.
   */
  get name(): string {
    const { r, g, b } = this.toRgb();
    let colorName = webColors[0][0];
    let closest = Number.POSITIVE_INFINITY;

    for (const [name, rgb] of webColors) {
      const distance =
        ((rgb.r - r) * 0.3) ** 2 + ((rgb.g - g) * 0.6) ** 2 + ((rgb.b - b) * 0.1) ** 2;
      if (distance < closest) {
        closest = distance;
        colorName = name;
      }
    }

    return colorName;
  }

  /**
   * Returns the colour as an RGBA object.
   *
   * @returns RGB channels in `[0, 255]` and alpha in `[0, 1]`.
   */
  toRgb(): RGBA {
    const { r, g, b, a } = this;

    return {
      r: roundPart(r * 255 * 100) / 100,
      g: roundPart(g * 255 * 100) / 100,
      b: roundPart(b * 255 * 100) / 100,
      a: roundPart(a * 100) / 100,
    };
  }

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
  toRgbString(): string {
    const { r, g, b, a } = this.toRgb();
    const R = roundPart(r);
    const G = roundPart(g);
    const B = roundPart(b);

    return a === 1 ? `rgb(${R}, ${G}, ${B})` : `rgba(${R}, ${G}, ${B}, ${a})`;
  }

  /**
   * Returns the RGBA values concatenated into a CSS4 Module string format.
   * * rgb(255 255 255)
   * * rgb(255 255 255 / 50%)
   *
   * @returns CSS Color 4 RGB string.
   */
  toRgbCSS4String(): string {
    const { r, g, b, a } = this.toRgb();
    const R = roundPart(r);
    const G = roundPart(g);
    const B = roundPart(b);
    const A = a === 1 ? "" : ` / ${roundPart(a * 100)}%`;

    return `rgb(${R} ${G} ${B}${A})`;
  }

  /**
   * Returns the hexadecimal value of the colour. When the parameter is *true*
   * it will find a 3 characters shorthand of the decimal value.
   *
   * @param allow3Char - Allow three-digit shorthand when possible.
   * @returns Hexadecimal RGB or RGBA digits without `#`.
   */
  toHex(allow3Char?: boolean): string {
    const { r, g, b, a } = this;
    const R = roundPart(r * 255);
    const G = roundPart(g * 255);
    const B = roundPart(b * 255);
    const A = roundPart(a * 100) / 100;

    return A === 1 ? rgbToHex(R, G, B, allow3Char) : rgbaToHex(R, G, B, A, allow3Char);
  }

  /**
   * Returns the CSS valid hexadecimal value of the colour. When the parameter
   * is *true* it will find a three-character shorthand of the value.
   *
   * @param allow3Char - Allow three-digit shorthand when possible.
   * @returns CSS hexadecimal string.
   */
  toHexString(allow3Char?: boolean): string {
    return `#${this.toHex(allow3Char)}`;
  }

  /**
   * Returns the HEX8 value of the colour.
   *
   * @param allow4Char - Allow four-digit shorthand when possible.
   * @returns Hexadecimal RGB or RGBA digits without `#`.
   */
  toHex8(allow4Char?: boolean): string {
    const { r, g, b, a } = this;
    const R = roundPart(r * 255);
    const G = roundPart(g * 255);
    const B = roundPart(b * 255);
    const A = roundPart(a * 100) / 100;

    return A === 1 ? rgbToHex(R, G, B, allow4Char) : rgbaToHex(R, G, B, A, allow4Char);
  }

  /**
   * Returns the HEX8 value of the colour as a CSS hexadecimal string.
   *
   * @param allow4Char - Allow four-digit shorthand when possible.
   * @returns CSS hexadecimal string.
   */
  toHex8String(allow4Char?: boolean): string {
    return `#${this.toHex8(allow4Char)}`;
  }

  /**
   * Returns the colour as a HSVA object.
   *
   * @returns HSV and alpha values in `[0, 1]`.
   */
  toHsv(): HSVA {
    const { r, g, b, a } = this;
    const { h, s, v } = rgbToHsv(r, g, b);

    return {
      h,
      s,
      v,
      a,
    };
  }

  /**
   * Returns the colour as an HSLA object.
   *
   * @returns HSL and alpha values in `[0, 1]`.
   */
  toHsl(): HSLA {
    const { r, g, b, a } = this;
    const { h, s, l } = rgbToHsl(r, g, b);

    return {
      h,
      s,
      l,
      a,
    };
  }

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
  toHslString(): string {
    let { h, s, l, a } = this.toHsl();
    h = roundPart(h * 360);
    s = roundPart(s * 100);
    l = roundPart(l * 100);
    a = roundPart(a * 100) / 100;

    return a === 1 ? `hsl(${h}, ${s}%, ${l}%)` : `hsla(${h}, ${s}%, ${l}%, ${a})`;
  }

  /**
   * Returns the HSLA values concatenated into a CSS4 Module format string.
   * * `hsl(150deg 100% 50%)`
   * * `hsl(150deg 100% 50% / 50%)`
   *
   * @returns CSS Color 4 HSL string.
   */
  toHslCSS4String(): string {
    let { h, s, l, a } = this.toHsl();
    h = roundPart(h * 360);
    s = roundPart(s * 100);
    l = roundPart(l * 100);
    a = roundPart(a * 100);
    const A = a < 100 ? ` / ${roundPart(a)}%` : "";

    return `hsl(${h}deg ${s}% ${l}%${A})`;
  }

  /**
   * Returns the colour as an HWBA object.
   *
   * @returns HWB and alpha values in `[0, 1]`.
   */
  toHwb(): HWBA {
    const { r, g, b, a } = this;
    const { h, w, b: bl } = rgbToHwb(r, g, b);
    return {
      h,
      w,
      b: bl,
      a,
    };
  }

  /**
   * Returns the HWBA values concatenated into a string.
   *
   * @returns CSS Color 4 HWB string.
   */
  toHwbString(): string {
    let { h, w, b, a } = this.toHwb();
    h = roundPart(h * 360);
    w = roundPart(w * 100);
    b = roundPart(b * 100);
    a = roundPart(a * 100);
    const A = a < 100 ? ` / ${roundPart(a)}%` : "";

    return `hwb(${h}deg ${w}% ${b}%${A})`;
  }

  /**
   * Returns the colour as an OKLab object with alpha.
   *
   * @returns OKLab values and alpha in CSS Color 4 units.
   */
  toOklab(): OKLabA {
    const { r, g, b, a } = this;
    const oklab: OKLab = rgbToOklab(r, g, b);

    return {
      l: oklab.l,
      a: oklab.a,
      b: oklab.b,
      alpha: a,
    };
  }

  /**
   * Returns the colour as an OKLCH object with alpha.
   *
   * @returns OKLCH values in CSS Color 4 units and alpha in `[0, 1]`.
   */
  toOklch(): OKLCHA {
    const { a } = this;
    const oklch = oklabToOklch(rgbToOklab(this.r, this.g, this.b));

    return {
      l: oklch.l,
      c: oklch.c,
      h: oklch.h,
      alpha: a,
    };
  }

  /**
   * Returns the OKLab values concatenated into a CSS Color 4 string.
   * * `oklab(0.5 0.1 -0.1)`
   * * `oklab(0.5 0.1 -0.1 / 50%)`
   *
   * @returns CSS Color 4 OKLab string.
   */
  toOklabString(): string {
    const { l, a, b } = this.toOklab();
    const alpha = this.a;
    const A = alpha === 1 ? "" : ` / ${roundPart(alpha * 100)}%`;

    return `oklab(${roundTo(l)} ${roundTo(a)} ${roundTo(b)}${A})`;
  }

  /**
   * Returns the OKLCH values concatenated into a CSS Color 4 string.
   * * `oklch(0.5 0.1 30deg)`
   * * `oklch(0.5 0.1 30deg / 50%)`
   *
   * @returns CSS Color 4 OKLCH string.
   */
  toOklchString(): string {
    const { l, c, h } = this.toOklch();
    const alpha = this.a;
    const A = alpha === 1 ? "" : ` / ${roundPart(alpha * 100)}%`;

    return `oklch(${roundTo(l)} ${roundTo(c)} ${roundTo(h)}deg${A})`;
  }

  /**
   * Returns the colour as a CIE Lab object with alpha.
   *
   * @returns CIE Lab values in CSS Color 4 units and alpha in `[0, 1]`.
   */
  toLab(): LabA {
    const { r, g, b, a } = this;
    const lab: Lab = rgbToLab(r, g, b);

    return {
      l: lab.l,
      a: lab.a,
      b: lab.b,
      alpha: a,
    };
  }

  /**
   * Returns the colour as a CIE LCH object with alpha.
   *
   * @returns CIE LCH values in CSS Color 4 units and alpha in `[0, 1]`.
   */
  toLch(): LCHA {
    const { a } = this;
    const lch = labToLch(rgbToLab(this.r, this.g, this.b));

    return {
      l: lch.l,
      c: lch.c,
      h: lch.h,
      alpha: a,
    };
  }

  /**
   * Returns the CIE Lab values concatenated into a CSS Color 4 string.
   * * `lab(50 10 -10)`
   * * `lab(50 10 -10 / 0.5)`
   *
   * @returns CSS Color 4 CIE Lab string.
   */
  toLabString(): string {
    const { l, a, b } = this.toLab();
    const alpha = roundTo(this.a, 5);
    const A = alpha === 1 ? "" : ` / ${alpha}`;

    return `lab(${roundTo(l)} ${roundTo(a)} ${roundTo(b)}${A})`;
  }

  /**
   * Returns the CIE LCH values concatenated into a CSS Color 4 string.
   * * `lch(50 20 30deg)`
   * * `lch(50 20 30deg / 0.5)`
   *
   * @returns CSS Color 4 CIE LCH string.
   */
  toLchString(): string {
    const { l, c, h } = this.toLch();
    const alpha = roundTo(this.a, 5);
    const A = alpha === 1 ? "" : ` / ${alpha}`;

    return `lch(${roundTo(l)} ${roundTo(c)} ${roundTo(h)}deg${A})`;
  }

  /**
   * Sets the alpha value of the current colour.
   *
   * @param alpha - New alpha in `[0, 1]`; omitted values leave it unchanged.
   * @returns The current `Color` instance.
   */
  setAlpha(alpha?: number): Color {
    if (typeof alpha !== "number") return this;
    this.a = boundAlpha(alpha);
    return this;
  }

  /**
   * Saturate the colour with a given amount.
   *
   * @param amount - Saturation amount in `[0, 100]`.
   * @returns The current `Color` instance.
   */
  saturate(amount?: number): Color {
    if (typeof amount !== "number") return this;
    const { h, s, l } = this.toHsl();
    const { r, g, b } = hslToRgb(h, clamp01(s + amount / 100), l);

    this.r = r;
    this.g = g;
    this.b = b;
    return this;
  }

  /**
   * Desaturate the colour with a given amount.
   *
   * @param amount - Desaturation amount in `[0, 100]`.
   * @returns The current `Color` instance.
   */
  desaturate(amount?: number): Color {
    return typeof amount === "number" ? this.saturate(-amount) : this;
  }

  /**
   * Completely desaturates a colour into greyscale.
   * Same as calling `desaturate(100)`.
   *
   * @returns The current `Color` instance.
   */
  greyscale(): Color {
    return this.saturate(-100);
  }

  /**
   * Increase the colour lightness with a given amount.
   *
   * @param amount - Lightness amount in `[0, 100]`.
   * @returns The current `Color` instance.
   */
  lighten(amount?: number): Color {
    if (typeof amount !== "number") return this;

    const { h, s, l } = this.toHsl();
    const { r, g, b } = hslToRgb(h, s, clamp01(l + amount / 100));

    this.r = r;
    this.g = g;
    this.b = b;
    return this;
  }

  /**
   * Decrease the colour lightness with a given amount.
   *
   * @param amount - Darkness amount in `[0, 100]`.
   * @returns The current `Color` instance.
   */
  darken(amount?: number): Color {
    return typeof amount === "number" ? this.lighten(-amount) : this;
  }

  /**
   * Spin takes a positive or negative amount within [-360, 360] indicating the change of hue.
   * Values outside of this range will be wrapped into this range.
   *
   * @param amount - Hue rotation in degrees.
   * @returns The current `Color` instance.
   */
  spin(amount?: number): Color {
    if (typeof amount !== "number") return this;

    const { h, s, l } = this.toHsl();
    const { r, g, b } = hslToRgb(clamp01(((h * 360 + amount) % 360) / 360), s, l);

    this.r = r;
    this.g = g;
    this.b = b;
    return this;
  }

  /**
   * Returns a clone of the current `Color` instance.
   *
   * @returns A new independent `Color`.
   */
  clone(): Color {
    return new Color(this);
  }

  /**
   * Returns the colour value in the most modern CSS Color 4 string format
   * supported for the current colour format.
   *
   * @param allowShort - Allow hexadecimal shorthand when the format is HEX.
   * @returns CSS Color 4 string for the configured format.
   */
  toString(allowShort?: boolean): string {
    const { format } = this;

    if (format === "hex") return this.toHexString(allowShort);
    if (format === "hsl") return this.toHslCSS4String();
    if (format === "hwb") return this.toHwbString();
    if (format === "oklab") return this.toOklabString();
    if (format === "oklch") return this.toOklchString();
    if (format === "lab") return this.toLabString();
    if (format === "lch") return this.toLchString();

    return this.toRgbCSS4String();
  }
}
