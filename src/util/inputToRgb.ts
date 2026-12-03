import ColorInputTypes from "./colorInputTypes.ts";
import stringInputToObject from "./stringInputToObject.ts";
import isColorType from "./isColorType.ts";
import isValidCSSUnit from "./isValidCSSUnit.ts";
import isPercentage from "./isPercentage.ts";
import bound01 from "./bound01.ts";
import boundAlpha from "./boundAlpha.ts";
import hsvToRgb from "../convert/hsvToRgb.ts";
import hslToRgb from "../convert/hslToRgb.ts";
import hwbToRgb from "../convert/hwbToRgb.ts";
import rgbToRgb from "../convert/rgbToRgb.ts";
import oklabToRgb from "../convert/oklabToRgb.ts";
import oklchToOklab from "../convert/oklchToOklab.ts";
import labToRgb from "../convert/labToRgb.ts";
import lchToLab from "../convert/lchToLab.ts";
import parseOKComponent from "./parseOKComponent.ts";
import parseCSSAngle from "./parseCSSAngle.ts";
import clamp01 from "./clamp01.ts";

import type { RGBAObject } from "../interface/rgbaObject.ts";
import type { RGB } from "../interface/rgb.ts";
import type { OKLabALike } from "../interface/oklabALike.ts";
import type { OKLCHALike } from "../interface/oklchALike.ts";
import type { LabALike } from "../interface/labALike.ts";
import type { LCHALike } from "../interface/lchALike.ts";

/**
 * Given a string or object, convert that input to RGB
 *
 * Possible string inputs:
 * ```
 * "red"
 * "#f00" or "f00"
 * "#ff0000" or "ff0000"
 * "#ff000000" or "ff000000" // CSS4 Module
 * "rgb 255 0 0" or "rgb (255, 0, 0)"
 * "rgb 1.0 0 0" or "rgb (1, 0, 0)"
 * "rgba(255, 0, 0, 1)" or "rgba 255, 0, 0, 1"
 * "rgba(1.0, 0, 0, 1)" or "rgba 1.0, 0, 0, 1"
 * "rgb(255 0 0 / 10%)" or "rgb 255 0 0 0.1" // CSS4 Module
 * "hsl(0, 100%, 50%)" or "hsl 0 100% 50%"
 * "hsla(0, 100%, 50%, 1)" or "hsla 0 100% 50%, 1"
 * "hsl(0deg 100% 50% / 50%)" or "hsl 0 100 50 50" // CSS4 Module
 * "hsv(0, 100%, 100%)" or "hsv 0 100% 100%"
 * "hsva(0, 100%, 100%, 0.1)" or "hsva 0 100% 100% 0.1"
 * "hsv(0deg 100% 100% / 10%)" or "hsv 0 100 100 0.1" // CSS4 Module
 * "hwb(0deg, 100%, 100%, 100%)" or "hwb 0 100% 100% 0.1" // CSS4 Module
 * "oklab(0.5 0.1 -0.1)" or "oklab(50% 25% -25% / 50%)" // CSS Color 4
 * "oklch(0.5 0.1 30deg)" or "oklch(50% 25% 30 / 50%)" // CSS Color 4
 * "lab(50 10 -10)" or "lab(50% 8% -8% / 50%)" // CSS Color 4
 * "lch(50 20 30deg)" or "lch(50% 13.33% 30 / 50%)" // CSS Color 4
 * ```
 */
/**
 * Resolves alpha from either CSS Color 4 `alpha` metadata or legacy `a` data.
 *
 * @param color - Parsed color object or arbitrary input.
 * @returns Alpha in `[0, 1]`, defaulting to `1`.
 */
const resolveAlpha = (color: unknown): number => {
  if (typeof color !== "object" || color === null) return 1;

  const source = color as Record<string, unknown>;
  const rawAlpha = "alpha" in source ? source.alpha : source.a;

  if (!isValidCSSUnit(rawAlpha as number | string)) return 1;

  let alpha = rawAlpha as number | string;
  if (isPercentage(alpha) || parseFloat(`${alpha}`) > 1) {
    alpha = bound01(alpha, 100);
  }

  return boundAlpha(alpha);
};

/**
 * Combines normalized RGB channels with parsing metadata and alpha.
 *
 * @param rgb - Normalized RGB channels.
 * @param format - Detected or configured color format.
 * @param ok - Whether the input parsed successfully.
 * @param color - Original input used to resolve alpha.
 * @returns Normalized RGBA result with parsing metadata.
 */
const toRGBResult = (rgb: RGB, format: string, ok: boolean, color: unknown): RGBAObject => {
  return {
    ...rgb,
    a: resolveAlpha(color),
    format,
    ok,
  };
};

/**
 * Converts any supported color input into canonical normalized RGBA data.
 *
 * @param input - CSS color string, color object, `Color` instance, or undefined.
 * @returns Normalized RGBA result with format and parsing metadata.
 */
const inputToRGB = (input?: ColorInputTypes): RGBAObject => {
  let color: unknown = input;
  let ok = false;

  if (!color || typeof color === "string") {
    color = stringInputToObject(color as string | undefined);
    ok = (color as RGBAObject).ok || ok;
  }

  if (
    isColorType(color, { r: 0, g: 0, b: 0 }) &&
    isValidCSSUnit((color as RGB).r) &&
    isValidCSSUnit((color as RGB).g) &&
    isValidCSSUnit((color as RGB).b)
  ) {
    // Check if the input is already a `Color` instance or an equivalent result.
    if (["format", "ok", "originalInput"].every((key) => key in color)) {
      return { ...(color as RGBAObject) };
    }

    const { r, g, b } = color as RGB;
    const format = "format" in color ? (color as RGBAObject).format : "rgb";

    return toRGBResult(rgbToRgb(r, g, b), format, ok, color);
  }

  if (
    isColorType(color, { h: 0, s: 0, v: 0 }) &&
    isValidCSSUnit((color as { h: number | string }).h) &&
    isValidCSSUnit((color as { s: number | string }).s) &&
    isValidCSSUnit((color as { v: number | string }).v)
  ) {
    const { h, s, v } = color as { h: number | string; s: number | string; v: number | string };

    return toRGBResult(
      hsvToRgb(bound01(h, 360), bound01(s, 100), bound01(v, 100)),
      "hsv",
      ok,
      color,
    );
  }

  if (
    isColorType(color, { h: 0, s: 0, l: 0 }) &&
    isValidCSSUnit((color as { h: number | string }).h) &&
    isValidCSSUnit((color as { s: number | string }).s) &&
    isValidCSSUnit((color as { l: number | string }).l)
  ) {
    const { h, s, l } = color as { h: number | string; s: number | string; l: number | string };

    return toRGBResult(
      hslToRgb(bound01(h, 360), bound01(s, 100), bound01(l, 100)),
      "hsl",
      ok,
      color,
    );
  }

  if (
    isColorType(color, { h: 0, w: 0, b: 0 }) &&
    isValidCSSUnit((color as { h: number | string }).h) &&
    isValidCSSUnit((color as { w: number | string }).w) &&
    isValidCSSUnit((color as { b: number | string }).b)
  ) {
    const { h, w, b } = color as { h: number | string; w: number | string; b: number | string };

    return toRGBResult(
      hwbToRgb(bound01(h, 360), bound01(w, 100), bound01(b, 100)),
      "hwb",
      ok,
      color,
    );
  }

  if (
    isColorType(color, { l: 0, a: 0, b: 0 }) &&
    "format" in color &&
    (color as LabALike).format === "lab" &&
    isValidCSSUnit((color as LabALike).l) &&
    isValidCSSUnit((color as LabALike).a) &&
    isValidCSSUnit((color as LabALike).b)
  ) {
    const { l, a, b } = color as LabALike;

    return toRGBResult(
      labToRgb({
        l: Math.min(100, Math.max(0, parseOKComponent(l, 100))),
        a: parseOKComponent(a, 125),
        b: parseOKComponent(b, 125),
      }),
      "lab",
      ok,
      color,
    );
  }

  if (
    isColorType(color, { l: 0, c: 0, h: 0 }) &&
    "format" in color &&
    (color as LCHALike).format === "lch" &&
    isValidCSSUnit((color as LCHALike).l) &&
    isValidCSSUnit((color as LCHALike).c) &&
    isValidCSSUnit((color as LCHALike).h)
  ) {
    const { l, c, h } = color as LCHALike;

    return toRGBResult(
      labToRgb(
        lchToLab({
          l: Math.min(100, Math.max(0, parseOKComponent(l, 100))),
          c: Math.max(0, parseOKComponent(c, 150)),
          h: parseCSSAngle(h),
        }),
      ),
      "lch",
      ok,
      color,
    );
  }

  if (
    isColorType(color, { l: 0, a: 0, b: 0 }) &&
    isValidCSSUnit((color as OKLabALike).l) &&
    isValidCSSUnit((color as OKLabALike).a) &&
    isValidCSSUnit((color as OKLabALike).b)
  ) {
    const { l, a, b } = color as OKLabALike;

    return toRGBResult(
      oklabToRgb({
        l: clamp01(parseOKComponent(l)),
        a: parseOKComponent(a, 0.4),
        b: parseOKComponent(b, 0.4),
      }),
      "oklab",
      ok,
      color,
    );
  }

  if (
    isColorType(color, { l: 0, c: 0, h: 0 }) &&
    isValidCSSUnit((color as OKLCHALike).l) &&
    isValidCSSUnit((color as OKLCHALike).c) &&
    isValidCSSUnit((color as OKLCHALike).h)
  ) {
    const { l, c, h } = color as OKLCHALike;

    return toRGBResult(
      oklabToRgb(
        oklchToOklab({
          l: clamp01(parseOKComponent(l)),
          c: Math.max(0, parseOKComponent(c, 0.4)),
          h: parseCSSAngle(h),
        }),
      ),
      "oklch",
      ok,
      color,
    );
  }

  return toRGBResult({ r: 0, g: 0, b: 0 }, "rgb", ok, color);
};

export default inputToRGB;
