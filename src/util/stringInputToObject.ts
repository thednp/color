import isColorName from "./isColorName.ts";
import isNonColor from "./isNonColor.ts";
import getRGBFromName from "./getRGBFromName.ts";
import matchers from "./matchers.ts";
import parseIntFromHex from "../convert/parseIntFromHex.ts";
import convertHexToDecimal from "../convert/convertHexToDecimal.ts";

import type { RGBALike } from "../interface/rgbaLike.ts";
import type { HSLALike } from "../interface/hslaLike.ts";
import type { HWBALike } from "../interface/hwbaLike.ts";
import type { HSVALike } from "../interface/hsvaLike.ts";
import type { OKLabALike } from "../interface/oklabALike.ts";
import type { OKLCHALike } from "../interface/oklchALike.ts";
import type { LabALike } from "../interface/labALike.ts";
import type { LCHALike } from "../interface/lchALike.ts";

/**
 * Parses a CSS color string into a format-specific, input-friendly object.
 *
 * @param input - CSS Color 3 or CSS Color 4 color string.
 * @returns Parsed color values with format and parsing metadata.
 */
const stringInputToObject = (
  input?: string,
): RGBALike | HSLALike | HSVALike | HWBALike | LabALike | LCHALike | OKLabALike | OKLCHALike => {
  const color: string = String(input).trim().toLowerCase();

  if (isColorName(color)) {
    return Object.assign(getRGBFromName(color), {
      a: 1,
      format: "rgb",
      ok: true,
    });
  }
  if (isNonColor(color)) {
    const a = color === "transparent" ? 0 : 1;
    return {
      r: 0,
      g: 0,
      b: 0,
      a,
      format: "rgb",
      ok: true,
    };
  }

  // Try to match string input using regular expressions.
  // Keep most of the number bounding out of this function,
  //   don't worry about [0,1] or [0,100] or [0,360]
  // Just return an object and let the conversion functions handle that.
  // This way the result will be the same whether Color is initialized with string or object.
  let [, m1, m2, m3, m4] = matchers.rgb.exec(color) || [];
  if (m1 && m2 && m3 /* && m4 */) {
    return {
      r: m1,
      g: m2,
      b: m3,
      a: m4 !== undefined ? m4 : 1,
      format: "rgb",
      ok: true,
    };
  }

  [, m1, m2, m3, m4] = matchers.hsl.exec(color) || [];
  if (m1 && m2 && m3 /* && m4 */) {
    return {
      h: m1,
      s: m2,
      l: m3,
      a: m4 !== undefined ? m4 : 1,
      format: "hsl",
      ok: true,
    };
  }

  [, m1, m2, m3, m4] = matchers.hsv.exec(color) || [];
  if (m1 && m2 && m3 /* && m4 */) {
    return {
      h: m1,
      s: m2,
      v: m3,
      a: m4 !== undefined ? m4 : 1,
      format: "hsv",
      ok: true,
    };
  }

  [, m1, m2, m3, m4] = matchers.hwb.exec(color) || [];
  if (m1 && m2 && m3) {
    return {
      h: m1,
      w: m2,
      b: m3,
      a: m4 !== undefined ? m4 : 1,
      format: "hwb",
      ok: true,
    };
  }

  [, m1, m2, m3, m4] = matchers.hex8.exec(color) || [];
  if (m1 && m2 && m3 && m4) {
    return {
      r: parseIntFromHex(m1),
      g: parseIntFromHex(m2),
      b: parseIntFromHex(m3),
      a: convertHexToDecimal(m4),
      format: "hex",
      ok: true,
    };
  }

  [, m1, m2, m3] = matchers.hex6.exec(color) || [];
  if (m1 && m2 && m3) {
    return {
      r: parseIntFromHex(m1),
      g: parseIntFromHex(m2),
      b: parseIntFromHex(m3),
      a: 1,
      format: "hex",
      ok: true,
    };
  }

  [, m1, m2, m3, m4] = matchers.hex4.exec(color) || [];
  if (m1 && m2 && m3 && m4) {
    return {
      r: parseIntFromHex(m1 + m1),
      g: parseIntFromHex(m2 + m2),
      b: parseIntFromHex(m3 + m3),
      a: convertHexToDecimal(m4 + m4),
      format: "hex",
      ok: true,
    };
  }

  [, m1, m2, m3] = matchers.hex3.exec(color) || [];
  if (m1 && m2 && m3) {
    return {
      r: parseIntFromHex(m1 + m1),
      g: parseIntFromHex(m2 + m2),
      b: parseIntFromHex(m3 + m3),
      a: 1,
      format: "hex",
      ok: true,
    };
  }

  // CSS Color 4 functions are less common than RGB, HSL, HSV, HWB, and HEX, so
  // they are tried after the legacy matchers.
  const lab = matchers.lab.exec(color);
  if (lab) {
    const [, l, a, b, alpha] = lab;
    return {
      l,
      a,
      b,
      alpha: alpha ?? 1,
      format: "lab",
      ok: true,
    };
  }

  const lch = matchers.lch.exec(color);
  if (lch) {
    const [, l, c, h, alpha] = lch;
    return {
      l,
      c,
      h,
      alpha: alpha ?? 1,
      format: "lch",
      ok: true,
    };
  }

  const oklab = matchers.oklab.exec(color);
  if (oklab) {
    const [, l, a, b, alpha] = oklab;
    return {
      l,
      a,
      b,
      alpha: alpha ?? 1,
      format: "oklab",
      ok: true,
    };
  }

  const oklch = matchers.oklch.exec(color);
  if (oklch) {
    const [, l, c, h, alpha] = oklch;
    return {
      l,
      c,
      h,
      alpha: alpha ?? 1,
      format: "oklch",
      ok: true,
    };
  }

  return {
    r: 0,
    g: 0,
    b: 0,
    a: 1,
    format: "rgb",
    ok: !input ? true : false,
  };
};

export default stringInputToObject;
