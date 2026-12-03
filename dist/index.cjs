/*!
 * Color CJS v2.0.0 (http://github.com/thednp/color)
 * Copyright 2022-2026 © thednp
 * Licensed under MIT (https://github.com/thednp/color/blob/main/LICENSE)
 */
"use strict";
// src/util/nonColors.ts
/**
 * A list of explicit default non-color values.
 */
const nonColors = ["transparent", "currentColor", "inherit", "revert", "initial"];
// src/util/roundPart.ts
/**
 * Rounds a color component to an integer.
 *
 * @param v - Numeric value.
 * @returns Nearest integer, with `.5` rounded up.
 */
const roundPart = (v) => {
  const floor = Math.floor(v);
  return v - floor < 0.5 ? floor : Math.round(v);
};
// src/util/webColors.ts
/**
 * 148 Web Colors
 * <https://en.wikipedia.org/wiki/Web_colors>
 */
const webColors = [
  [
    "aliceblue",
    {
      r: 240,
      g: 248,
      b: 255,
    },
  ],
  [
    "antiquewhite",
    {
      r: 250,
      g: 235,
      b: 215,
    },
  ],
  [
    "aqua",
    {
      r: 0,
      g: 255,
      b: 255,
    },
  ],
  [
    "aquamarine",
    {
      r: 127,
      g: 255,
      b: 212,
    },
  ],
  [
    "azure",
    {
      r: 240,
      g: 255,
      b: 255,
    },
  ],
  [
    "beige",
    {
      r: 245,
      g: 245,
      b: 220,
    },
  ],
  [
    "bisque",
    {
      r: 255,
      g: 228,
      b: 196,
    },
  ],
  [
    "black",
    {
      r: 0,
      g: 0,
      b: 0,
    },
  ],
  [
    "blanchedalmond",
    {
      r: 255,
      g: 235,
      b: 205,
    },
  ],
  [
    "blue",
    {
      r: 0,
      g: 0,
      b: 255,
    },
  ],
  [
    "blueviolet",
    {
      r: 138,
      g: 43,
      b: 226,
    },
  ],
  [
    "brown",
    {
      r: 165,
      g: 42,
      b: 42,
    },
  ],
  [
    "burlywood",
    {
      r: 222,
      g: 184,
      b: 135,
    },
  ],
  [
    "cadetblue",
    {
      r: 95,
      g: 158,
      b: 160,
    },
  ],
  [
    "chartreuse",
    {
      r: 127,
      g: 255,
      b: 0,
    },
  ],
  [
    "chocolate",
    {
      r: 210,
      g: 105,
      b: 30,
    },
  ],
  [
    "coral",
    {
      r: 255,
      g: 127,
      b: 80,
    },
  ],
  [
    "cornflowerblue",
    {
      r: 100,
      g: 149,
      b: 237,
    },
  ],
  [
    "cornsilk",
    {
      r: 255,
      g: 248,
      b: 220,
    },
  ],
  [
    "crimson",
    {
      r: 220,
      g: 20,
      b: 60,
    },
  ],
  [
    "cyan",
    {
      r: 0,
      g: 255,
      b: 255,
    },
  ],
  [
    "darkblue",
    {
      r: 0,
      g: 0,
      b: 139,
    },
  ],
  [
    "darkcyan",
    {
      r: 0,
      g: 139,
      b: 139,
    },
  ],
  [
    "darkgoldenrod",
    {
      r: 184,
      g: 134,
      b: 11,
    },
  ],
  [
    "darkgray",
    {
      r: 169,
      g: 169,
      b: 169,
    },
  ],
  [
    "darkgreen",
    {
      r: 0,
      g: 100,
      b: 0,
    },
  ],
  [
    "darkgrey",
    {
      r: 169,
      g: 169,
      b: 169,
    },
  ],
  [
    "darkkhaki",
    {
      r: 189,
      g: 183,
      b: 107,
    },
  ],
  [
    "darkmagenta",
    {
      r: 139,
      g: 0,
      b: 139,
    },
  ],
  [
    "darkolivegreen",
    {
      r: 85,
      g: 107,
      b: 47,
    },
  ],
  [
    "darkorange",
    {
      r: 255,
      g: 140,
      b: 0,
    },
  ],
  [
    "darkorchid",
    {
      r: 153,
      g: 50,
      b: 204,
    },
  ],
  [
    "darkred",
    {
      r: 139,
      g: 0,
      b: 0,
    },
  ],
  [
    "darksalmon",
    {
      r: 233,
      g: 150,
      b: 122,
    },
  ],
  [
    "darkseagreen",
    {
      r: 143,
      g: 188,
      b: 143,
    },
  ],
  [
    "darkslateblue",
    {
      r: 72,
      g: 61,
      b: 139,
    },
  ],
  [
    "darkslategray",
    {
      r: 47,
      g: 79,
      b: 79,
    },
  ],
  [
    "darkslategrey",
    {
      r: 47,
      g: 79,
      b: 79,
    },
  ],
  [
    "darkturquoise",
    {
      r: 0,
      g: 206,
      b: 209,
    },
  ],
  [
    "darkviolet",
    {
      r: 148,
      g: 0,
      b: 211,
    },
  ],
  [
    "deeppink",
    {
      r: 255,
      g: 20,
      b: 147,
    },
  ],
  [
    "deepskyblue",
    {
      r: 0,
      g: 191,
      b: 255,
    },
  ],
  [
    "dimgray",
    {
      r: 105,
      g: 105,
      b: 105,
    },
  ],
  [
    "dimgrey",
    {
      r: 105,
      g: 105,
      b: 105,
    },
  ],
  [
    "dodgerblue",
    {
      r: 30,
      g: 144,
      b: 255,
    },
  ],
  [
    "firebrick",
    {
      r: 178,
      g: 34,
      b: 34,
    },
  ],
  [
    "floralwhite",
    {
      r: 255,
      g: 250,
      b: 240,
    },
  ],
  [
    "forestgreen",
    {
      r: 34,
      g: 139,
      b: 34,
    },
  ],
  [
    "fuchsia",
    {
      r: 255,
      g: 0,
      b: 255,
    },
  ],
  [
    "gainsboro",
    {
      r: 220,
      g: 220,
      b: 220,
    },
  ],
  [
    "ghostwhite",
    {
      r: 248,
      g: 248,
      b: 255,
    },
  ],
  [
    "goldenrod",
    {
      r: 218,
      g: 165,
      b: 32,
    },
  ],
  [
    "gold",
    {
      r: 255,
      g: 215,
      b: 0,
    },
  ],
  [
    "gray",
    {
      r: 128,
      g: 128,
      b: 128,
    },
  ],
  [
    "green",
    {
      r: 0,
      g: 128,
      b: 0,
    },
  ],
  [
    "greenyellow",
    {
      r: 173,
      g: 255,
      b: 47,
    },
  ],
  [
    "grey",
    {
      r: 128,
      g: 128,
      b: 128,
    },
  ],
  [
    "honeydew",
    {
      r: 240,
      g: 255,
      b: 240,
    },
  ],
  [
    "hotpink",
    {
      r: 255,
      g: 105,
      b: 180,
    },
  ],
  [
    "indianred",
    {
      r: 205,
      g: 92,
      b: 92,
    },
  ],
  [
    "indigo",
    {
      r: 75,
      g: 0,
      b: 130,
    },
  ],
  [
    "ivory",
    {
      r: 255,
      g: 255,
      b: 240,
    },
  ],
  [
    "khaki",
    {
      r: 240,
      g: 230,
      b: 140,
    },
  ],
  [
    "lavenderblush",
    {
      r: 255,
      g: 240,
      b: 245,
    },
  ],
  [
    "lavender",
    {
      r: 230,
      g: 230,
      b: 250,
    },
  ],
  [
    "lawngreen",
    {
      r: 124,
      g: 252,
      b: 0,
    },
  ],
  [
    "lemonchiffon",
    {
      r: 255,
      g: 250,
      b: 205,
    },
  ],
  [
    "lightblue",
    {
      r: 173,
      g: 216,
      b: 230,
    },
  ],
  [
    "lightcoral",
    {
      r: 240,
      g: 128,
      b: 128,
    },
  ],
  [
    "lightcyan",
    {
      r: 224,
      g: 255,
      b: 255,
    },
  ],
  [
    "lightgoldenrodyellow",
    {
      r: 250,
      g: 250,
      b: 210,
    },
  ],
  [
    "lightgray",
    {
      r: 211,
      g: 211,
      b: 211,
    },
  ],
  [
    "lightgreen",
    {
      r: 144,
      g: 238,
      b: 144,
    },
  ],
  [
    "lightgrey",
    {
      r: 211,
      g: 211,
      b: 211,
    },
  ],
  [
    "lightpink",
    {
      r: 255,
      g: 182,
      b: 193,
    },
  ],
  [
    "lightsalmon",
    {
      r: 255,
      g: 160,
      b: 122,
    },
  ],
  [
    "lightseagreen",
    {
      r: 32,
      g: 178,
      b: 170,
    },
  ],
  [
    "lightskyblue",
    {
      r: 135,
      g: 206,
      b: 250,
    },
  ],
  [
    "lightslategray",
    {
      r: 119,
      g: 136,
      b: 153,
    },
  ],
  [
    "lightslategrey",
    {
      r: 119,
      g: 136,
      b: 153,
    },
  ],
  [
    "lightsteelblue",
    {
      r: 176,
      g: 196,
      b: 222,
    },
  ],
  [
    "lightyellow",
    {
      r: 255,
      g: 255,
      b: 224,
    },
  ],
  [
    "lime",
    {
      r: 0,
      g: 255,
      b: 0,
    },
  ],
  [
    "limegreen",
    {
      r: 50,
      g: 205,
      b: 50,
    },
  ],
  [
    "linen",
    {
      r: 250,
      g: 240,
      b: 230,
    },
  ],
  [
    "magenta",
    {
      r: 255,
      g: 0,
      b: 255,
    },
  ],
  [
    "maroon",
    {
      r: 128,
      g: 0,
      b: 0,
    },
  ],
  [
    "mediumaquamarine",
    {
      r: 102,
      g: 205,
      b: 170,
    },
  ],
  [
    "mediumblue",
    {
      r: 0,
      g: 0,
      b: 205,
    },
  ],
  [
    "mediumorchid",
    {
      r: 186,
      g: 85,
      b: 211,
    },
  ],
  [
    "mediumpurple",
    {
      r: 147,
      g: 112,
      b: 219,
    },
  ],
  [
    "mediumseagreen",
    {
      r: 60,
      g: 179,
      b: 113,
    },
  ],
  [
    "mediumslateblue",
    {
      r: 123,
      g: 104,
      b: 238,
    },
  ],
  [
    "mediumspringgreen",
    {
      r: 0,
      g: 250,
      b: 154,
    },
  ],
  [
    "mediumturquoise",
    {
      r: 72,
      g: 209,
      b: 204,
    },
  ],
  [
    "mediumvioletred",
    {
      r: 199,
      g: 21,
      b: 133,
    },
  ],
  [
    "midnightblue",
    {
      r: 25,
      g: 25,
      b: 112,
    },
  ],
  [
    "mintcream",
    {
      r: 245,
      g: 255,
      b: 250,
    },
  ],
  [
    "mistyrose",
    {
      r: 255,
      g: 228,
      b: 225,
    },
  ],
  [
    "moccasin",
    {
      r: 255,
      g: 228,
      b: 181,
    },
  ],
  [
    "navajowhite",
    {
      r: 255,
      g: 222,
      b: 173,
    },
  ],
  [
    "navy",
    {
      r: 0,
      g: 0,
      b: 128,
    },
  ],
  [
    "oldlace",
    {
      r: 253,
      g: 245,
      b: 230,
    },
  ],
  [
    "olive",
    {
      r: 128,
      g: 128,
      b: 0,
    },
  ],
  [
    "olivedrab",
    {
      r: 107,
      g: 142,
      b: 35,
    },
  ],
  [
    "orange",
    {
      r: 255,
      g: 165,
      b: 0,
    },
  ],
  [
    "orangered",
    {
      r: 255,
      g: 69,
      b: 0,
    },
  ],
  [
    "orchid",
    {
      r: 218,
      g: 112,
      b: 214,
    },
  ],
  [
    "palegoldenrod",
    {
      r: 238,
      g: 232,
      b: 170,
    },
  ],
  [
    "palegreen",
    {
      r: 152,
      g: 251,
      b: 152,
    },
  ],
  [
    "paleturquoise",
    {
      r: 175,
      g: 238,
      b: 238,
    },
  ],
  [
    "palevioletred",
    {
      r: 219,
      g: 112,
      b: 147,
    },
  ],
  [
    "papayawhip",
    {
      r: 255,
      g: 239,
      b: 213,
    },
  ],
  [
    "peachpuff",
    {
      r: 255,
      g: 218,
      b: 185,
    },
  ],
  [
    "peru",
    {
      r: 205,
      g: 133,
      b: 63,
    },
  ],
  [
    "pink",
    {
      r: 255,
      g: 192,
      b: 203,
    },
  ],
  [
    "plum",
    {
      r: 221,
      g: 160,
      b: 221,
    },
  ],
  [
    "powderblue",
    {
      r: 176,
      g: 224,
      b: 230,
    },
  ],
  [
    "purple",
    {
      r: 128,
      g: 0,
      b: 128,
    },
  ],
  [
    "rebeccapurple",
    {
      r: 102,
      g: 51,
      b: 153,
    },
  ],
  [
    "red",
    {
      r: 255,
      g: 0,
      b: 0,
    },
  ],
  [
    "rosybrown",
    {
      r: 188,
      g: 143,
      b: 143,
    },
  ],
  [
    "royalblue",
    {
      r: 65,
      g: 105,
      b: 225,
    },
  ],
  [
    "saddlebrown",
    {
      r: 139,
      g: 69,
      b: 19,
    },
  ],
  [
    "salmon",
    {
      r: 250,
      g: 128,
      b: 114,
    },
  ],
  [
    "sandybrown",
    {
      r: 244,
      g: 164,
      b: 96,
    },
  ],
  [
    "seagreen",
    {
      r: 46,
      g: 139,
      b: 87,
    },
  ],
  [
    "seashell",
    {
      r: 255,
      g: 245,
      b: 238,
    },
  ],
  [
    "sienna",
    {
      r: 160,
      g: 82,
      b: 45,
    },
  ],
  [
    "silver",
    {
      r: 192,
      g: 192,
      b: 192,
    },
  ],
  [
    "skyblue",
    {
      r: 135,
      g: 206,
      b: 235,
    },
  ],
  [
    "slateblue",
    {
      r: 106,
      g: 90,
      b: 205,
    },
  ],
  [
    "slategray",
    {
      r: 112,
      g: 128,
      b: 144,
    },
  ],
  [
    "slategrey",
    {
      r: 112,
      g: 128,
      b: 144,
    },
  ],
  [
    "snow",
    {
      r: 255,
      g: 250,
      b: 250,
    },
  ],
  [
    "springgreen",
    {
      r: 0,
      g: 255,
      b: 127,
    },
  ],
  [
    "steelblue",
    {
      r: 70,
      g: 130,
      b: 180,
    },
  ],
  [
    "tan",
    {
      r: 210,
      g: 180,
      b: 140,
    },
  ],
  [
    "teal",
    {
      r: 0,
      g: 128,
      b: 128,
    },
  ],
  [
    "thistle",
    {
      r: 216,
      g: 191,
      b: 216,
    },
  ],
  [
    "tomato",
    {
      r: 255,
      g: 99,
      b: 71,
    },
  ],
  [
    "turquoise",
    {
      r: 64,
      g: 224,
      b: 208,
    },
  ],
  [
    "violet",
    {
      r: 238,
      g: 130,
      b: 238,
    },
  ],
  [
    "wheat",
    {
      r: 245,
      g: 222,
      b: 179,
    },
  ],
  [
    "white",
    {
      r: 255,
      g: 255,
      b: 255,
    },
  ],
  [
    "whitesmoke",
    {
      r: 245,
      g: 245,
      b: 245,
    },
  ],
  [
    "yellow",
    {
      r: 255,
      g: 255,
      b: 0,
    },
  ],
  [
    "yellowgreen",
    {
      r: 154,
      g: 205,
      b: 50,
    },
  ],
];
// src/util/matchers.ts
/** Supported CSS hue-angle unit names. */
const ANGLES = "deg|rad|grad|turn";
/** CSS integer pattern, including an optional percentage. */
const CSS_INTEGER = "[-\\+]?\\d+%?";
/** CSS decimal-number pattern, including an optional percentage. */
const CSS_NUMBER = "[-\\+]?\\d*\\.\\d+%?";
/** CSS angle pattern used by CSS4 hue values. */
const CSS_ANGLE = `[-\\+]?\\d*\\.?\\d+(?:${ANGLES})?`;
/** Either a CSS integer or decimal number. */
const CSS_UNIT = `(?:${CSS_NUMBER})|(?:${CSS_INTEGER})`;
/** A CSS unit that may also omit a value, for permissive legacy parsing. */
const CSS_UNIT2 = `(?:${CSS_UNIT})|(?:${CSS_ANGLE}?)`;
/** Optional whitespace, an opening parenthesis, and whitespace. */
const START_MATCH = "(?:[\\s|\\(\\s|\\s\\(\\s]+)?";
/** Optional whitespace and a closing parenthesis. */
const END_MATCH = "(?:[\\s|\\)\\s]+)?";
/** Legacy comma, pipe, or whitespace separator. */
const SEP = "(?:[,|\\s]+)";
/** Parentheses and commas are optional; whitespace may replace separators. */
const PERMISSIVE_MATCH = `${START_MATCH}(${CSS_UNIT2})${SEP}(${CSS_UNIT})${SEP}(${CSS_UNIT})(?:[,|\\/\\s]*)?(${CSS_UNIT})?${END_MATCH}`;
/** CSS Color 4 number-or-percentage pattern. */
const CSS_COLOR_NUMBER = `[-+]?(?:\\d+\\.?\\d*|\\.\\d+)%?`;
/** CSS Color 4 number-or-angle pattern. */
const CSS_COLOR_ANGLE = `[-+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:${ANGLES})?`;
/** Three whitespace-separated components with optional CSS Color 4 alpha. */
const OKLAB_ARGUMENTS = `\\s*(${CSS_COLOR_NUMBER})\\s+(${CSS_COLOR_NUMBER})\\s+(${CSS_COLOR_NUMBER})(?:\\s*\\/\\s*(${CSS_COLOR_NUMBER}))?\\s*`;
/** OKLCH arguments; the hue accepts an angle unit. */
const OKLCH_ARGUMENTS = `\\s*(${CSS_COLOR_NUMBER})\\s+(${CSS_COLOR_NUMBER})\\s+(${CSS_COLOR_ANGLE})(?:\\s*\\/\\s*(${CSS_COLOR_NUMBER}))?\\s*`;
/** Three whitespace-separated CIE Lab components with optional alpha. */
const LAB_ARGUMENTS = OKLAB_ARGUMENTS;
/** CIE LCH arguments; the hue accepts an angle unit. */
const LCH_ARGUMENTS = OKLCH_ARGUMENTS;
/** Named regular expressions used by the public parser and color utilities. */
const matchers = {
  /** Generic CSS unit matcher. */
  CSS_UNIT: new RegExp(CSS_UNIT2),
  /** Hue-angle unit alternation. */
  ANGLES,
  /** CSS angle pattern. */
  CSS_ANGLE,
  /** CSS integer pattern. */
  CSS_INTEGER,
  /** CSS decimal-number pattern. */
  CSS_NUMBER,
  /** Permissive CSS unit pattern. */
  CSS_UNIT2,
  /** Reusable permissive three-component pattern. */
  PERMISSIVE_MATCH,
  /** Legacy and modern HWB matcher. */
  hwb: new RegExp(`hwb${PERMISSIVE_MATCH}`),
  /** Legacy and modern RGB matcher. */
  rgb: new RegExp(`rgb(?:a)?${PERMISSIVE_MATCH}`),
  /** Legacy and modern HSL matcher. */
  hsl: new RegExp(`hsl(?:a)?${PERMISSIVE_MATCH}`),
  /** Legacy and modern HSV matcher. */
  hsv: new RegExp(`hsv(?:a)?${PERMISSIVE_MATCH}`),
  /** Three-digit hexadecimal matcher. */
  hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
  /** Six-digit hexadecimal matcher. */
  hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
  /** Four-digit hexadecimal matcher. */
  hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
  /** Eight-digit hexadecimal matcher. */
  hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
  /** CSS Color 4 CIE Lab matcher. */
  lab: new RegExp(`^lab\\(${LAB_ARGUMENTS}\\)`),
  /** CSS Color 4 CIE LCH matcher. */
  lch: new RegExp(`^lch\\(${LCH_ARGUMENTS}\\)`),
  /** CSS Color 4 OKLab matcher. */
  oklab: new RegExp(`oklab\\(${OKLAB_ARGUMENTS}\\)`),
  /** CSS Color 4 OKLCH matcher. */
  oklch: new RegExp(`oklch\\(${OKLCH_ARGUMENTS}\\)`),
};
// src/util/isNonColor.ts
/**
 * Checks whether text is a supported CSS non-color keyword.
 *
 * @param str - Input string.
 * @returns Whether the string is a supported non-color keyword.
 */
const isNonColor = (str) => {
  return nonColors.includes(str);
};
// src/util/isColorType.ts
/**
 * Checks whether an object contains every key in a reference color shape.
 *
 * @param obj - Candidate input value.
 * @param inst - Reference object whose keys define a color family.
 * @returns Whether `obj` contains all reference keys.
 */
const isColorType = (obj, inst) => {
  return obj !== null && typeof obj === "object" && Object.keys(inst).every((c) => c in obj);
};
// src/util/isOnePointZero.ts
/**
 * Detects decimal `1` so it can be treated as `100%`.
 *
 * @param n - Numeric or string input.
 * @returns Whether the value is decimal one.
 *
 * @see http://stackoverflow.com/questions/7422072/javascript-how-to-detect-number-as-a-decimal-including-1-0
 */
const isOnePointZero = (n) => {
  return `${n}`.includes(".") && parseFloat(n) === 1;
};
// src/util/isPercentage.ts
/**
 * Checks whether an input is a CSS percentage string.
 *
 * @param n - Numeric or string input.
 * @returns Whether the input is a percentage string.
 */
const isPercentage = (n) => {
  return typeof n === "string" && n.includes("%");
};
// src/util/isValidCSSUnit.ts
/**
 * Checks whether a value looks like a supported CSS unit.
 *
 * @param comp - Numeric or string value.
 * @returns Whether the value matches a CSS unit pattern.
 */
const isValidCSSUnit = (comp) => {
  return Boolean(matchers.CSS_UNIT.exec(`${comp}`));
};
// src/util/colorFormat.ts
/** Format identifiers that `toString()` can serialize directly. */
const COLOR_FORMAT = ["rgb", "hex", "hsl", "hsv", "hwb", "lab", "lch", "oklab", "oklch"];
// src/util/isColorName.ts
/**
 * Checks whether a string is a named web colour.
 *
 * @param color - Lowercase input string.
 * @returns Whether the string is a known web colour.
 *
 * @see https://stackoverflow.com/a/16994164
 */
const isColorName = (color) => {
  if (nonColors.includes(color) || ["#", ...COLOR_FORMAT].some((f) => color.includes(f)))
    return false;
  return webColors.some(([c]) => color === c);
};
// src/util/bound01.ts
/** Tolerance used to snap floating-point values to normalized bounds. */
const EPSILON$2 = 1e-6;
/**
 * Snaps values within epsilon of `0` or `1` to those bounds.
 *
 * @param n - Normalized value.
 * @param max - Reference maximum used by the original unit.
 * @returns Normalized value with boundary noise removed.
 */
const roundAroundEpsilon = (n, max) =>
  Math.abs(n * max - max) < EPSILON$2 ? 1 : n < EPSILON$2 ? 0 : n;
/**
 * Takes input from `[0, 100|255|360]` and returns it as `[0, 1]`.
 *
 * @param input - Numeric or CSS unit value.
 * @param max - Reference maximum, usually `100`, `255`, or `360`.
 * @returns Normalized value in `[0, 1]`.
 *
 * @see https://github.com/thednp/solid-color-picker/issues/2
 */
const bound01 = (input, max) => {
  let n = input;
  if (isOnePointZero(input)) n = "100%";
  if (isPercentage(n)) return Number.parseFloat(n) / 100;
  n = typeof n !== "number" ? Number.parseFloat(n) : n;
  if (max === 360) n = (n < 0 ? (n % max) + max : n > 360 ? n % max : n) / max;
  else {
    n = Math.min(max, Math.max(0, n));
    n = n / max;
  }
  return roundAroundEpsilon(n, max);
};
// src/util/boundAlpha.ts
/**
 * Returns a valid alpha value in `[0, 1]`; invalid values become `1`.
 *
 * @param a - Numeric or CSS alpha value.
 * @returns Alpha in `[0, 1]`.
 */
const boundAlpha = (a) => {
  let na = parseFloat(a);
  if (Number.isNaN(na) || na < 0 || na > 1) na = 1;
  return na;
};
// src/util/clamp01.ts
/**
 * Forces a number into `[0, 1]`.
 *
 * @param v - Numeric value.
 * @returns Value clamped to `[0, 1]`.
 */
const clamp01 = (v) => {
  return Math.min(1, Math.max(0, v));
};
// src/util/pad2.ts
/**
 * Forces a hexadecimal value to contain two characters.
 *
 * @param c - String representation of a hexadecimal value.
 * @returns Padded hexadecimal string.
 */
const pad2 = (c) => {
  return c.length === 1 ? `0${c}` : String(c);
};
// src/util/getRGBFromName.ts
/** Case-sensitive name lookup for the bundled web-color table. */
const webColorsByName = new Map(webColors.map(([name, rgb]) => [name, rgb]));
/**
 * Returns the RGB value of a named web colour.
 *
 * @param name - Case-insensitive web-color name.
 * @returns A new normalized RGB object in `[0, 1]`.
 * @throws When `name` is not a known web colour.
 */
const getRGBFromName = (name) => {
  const rgbValue = webColorsByName.get(name.toLowerCase());
  if (!rgbValue) throw new Error(`Unknown web colour: ${name}`);
  return {
    r: rgbValue.r,
    g: rgbValue.g,
    b: rgbValue.b,
  };
};
// src/convert/parseIntFromHex.ts
/**
 * Converts a base-16 hexadecimal value into a base-10 integer.
 *
 * @param val - One or more hexadecimal digits.
 * @returns Base-10 integer value.
 */
const parseIntFromHex = (val) => {
  return parseInt(val, 16);
};
// src/convert/convertHexToDecimal.ts
/**
 * Converts a hexadecimal channel value to a normalized decimal value.
 *
 * @param h - Two hexadecimal digits.
 * @returns Normalized channel value in `[0, 1]`.
 */
const convertHexToDecimal = (h) => {
  return parseIntFromHex(h) / 255;
};
// src/convert/convertDecimalToHex.ts
/**
 * Converts a normalized decimal channel value to hexadecimal.
 *
 * @param d - Normalized channel value in `[0, 1]`.
 * @returns Two-digit hexadecimal channel value.
 */
const convertDecimalToHex = (d) => {
  return roundPart(d * 255).toString(16);
};
// src/convert/rgbToHsl.ts
/**
 * Converts an RGB colour value to HSL.
 *
 * @param r - Red channel in `[0, 1]`.
 * @param g - Green channel in `[0, 1]`.
 * @param b - Blue channel in `[0, 1]`.
 * @returns HSL values in `[0, 1]`.
 */
const rgbToHsl = (r, g, b) => {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max === min) {
    s = 0;
    h = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    if (max === g) h = (b - r) / d + 2;
    if (max === b) h = (r - g) / d + 4;
    h /= 6;
  }
  return {
    h,
    s,
    l,
  };
};
// src/convert/hueToRgb.ts
/**
 * Returns a normalized RGB component value for an HSL hue segment.
 *
 * @param p - First intermediate HSL value.
 * @param q - Second intermediate HSL value.
 * @param t - Hue offset in `[0, 1]`.
 * @returns Normalized RGB channel value in `[0, 1]`.
 */
const hueToRgb = (p, q, t) => {
  let T = t;
  if (T < 0) T += 1;
  if (T > 1) T -= 1;
  if (T < 1 / 6) return p + (q - p) * (6 * T);
  if (T < 0.5) return q;
  if (T < 2 / 3) return p + (q - p) * (2 / 3 - T) * 6;
  return p;
};
// src/convert/hslToRgb.ts
/**
 * Converts an HSL colour value to RGB.
 *
 * @param h - Hue in `[0, 1]`.
 * @param s - Saturation in `[0, 1]`.
 * @param l - Lightness in `[0, 1]`.
 * @returns Normalized RGB channels.
 */
const hslToRgb = (h, s, l) => {
  let r = 0;
  let g = 0;
  let b = 0;
  if (s === 0) {
    g = l;
    b = l;
    r = l;
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hueToRgb(p, q, h + 1 / 3);
    g = hueToRgb(p, q, h);
    b = hueToRgb(p, q, h - 1 / 3);
  }
  return {
    r,
    g,
    b,
  };
};
// src/convert/rgbToHwb.ts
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
const rgbToHwb = (r, g, b) => {
  let f = 0;
  let i = 0;
  const whiteness = Math.min(r, g, b);
  const max = Math.max(r, g, b);
  const black = 1 - max;
  if (max === whiteness)
    return {
      h: 0,
      w: whiteness,
      b: black,
    };
  if (r === whiteness) {
    f = g - b;
    i = 3;
  } else {
    f = g === whiteness ? b - r : r - g;
    i = g === whiteness ? 5 : 1;
  }
  const h = (i - f / (max - whiteness)) / 6;
  return {
    h: h === 1 ? 0 : h,
    w: whiteness,
    b: black,
  };
};
// src/convert/hwbToRgb.ts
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
const hwbToRgb = (H, W, B) => {
  if (W + B >= 1) {
    const gray = W / (W + B);
    return {
      r: gray,
      g: gray,
      b: gray,
    };
  }
  const { r: sourceR, g: sourceG, b: sourceB } = hslToRgb(H, 1, 0.5);
  const range = 1 - W - B;
  return {
    r: sourceR * range + W,
    g: sourceG * range + W,
    b: sourceB * range + W,
  };
};
// src/convert/rgbToHsv.ts
/**
 * Converts an RGB colour value to HSV.
 *
 * @param r - Red channel in `[0, 1]`.
 * @param g - Green channel in `[0, 1]`.
 * @param b - Blue channel in `[0, 1]`.
 * @returns HSV values in `[0, 1]`.
 */
const rgbToHsv = (r, g, b) => {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  const v = max;
  const d = max - min;
  const s = max === 0 ? 0 : d / max;
  if (max === min) h = 0;
  else {
    if (r === max) h = (g - b) / d + (g < b ? 6 : 0);
    if (g === max) h = (b - r) / d + 2;
    if (b === max) h = (r - g) / d + 4;
    h /= 6;
  }
  return {
    h,
    s,
    v,
  };
};
// src/convert/hsvToRgb.ts
/**
 * Converts an HSV colour value to RGB.
 *
 * @param H - Hue in `[0, 1]`.
 * @param S - Saturation in `[0, 1]`.
 * @param V - Value, or brightness, in `[0, 1]`.
 * @returns Normalized RGB channels.
 */
const hsvToRgb = (H, S, V) => {
  const h = H * 6;
  const s = S;
  const v = V;
  const i = Math.floor(h);
  const f = h - i;
  const p = v * (1 - s);
  const q = v * (1 - f * s);
  const t = v * (1 - (1 - f) * s);
  const mod = i % 6;
  let r;
  let g;
  let b;
  switch (mod) {
    case 0:
      r = v;
      g = t;
      b = p;
      break;
    case 1:
      r = q;
      g = v;
      b = p;
      break;
    case 2:
      r = p;
      g = v;
      b = t;
      break;
    case 3:
      r = p;
      g = q;
      b = v;
      break;
    case 4:
      r = t;
      g = p;
      b = v;
      break;
    default:
      r = v;
      g = p;
      b = q;
  }
  return {
    r,
    g,
    b,
  };
};
// src/convert/rgbToHex.ts
/**
 * Converts an RGB colour to hexadecimal.
 *
 * @param r - Red channel in `[0, 255]`.
 * @param g - Green channel in `[0, 255]`.
 * @param b - Blue channel in `[0, 255]`.
 * @param allow3Char - Allow 3-digit shorthand when digit pairs repeat.
 * @returns 3 or 6 hexadecimal digits without a leading `#`.
 */
const rgbToHex = (r, g, b, allow3Char) => {
  const hex = [
    pad2(roundPart(r).toString(16)),
    pad2(roundPart(g).toString(16)),
    pad2(roundPart(b).toString(16)),
  ];
  if (
    allow3Char &&
    hex[0].charAt(0) === hex[0].charAt(1) &&
    hex[1].charAt(0) === hex[1].charAt(1) &&
    hex[2].charAt(0) === hex[2].charAt(1)
  )
    return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0);
  return hex.join("");
};
// src/convert/rgbaToHex.ts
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
const rgbaToHex = (r, g, b, a, allow4Char) => {
  const hex = [
    pad2(roundPart(r).toString(16)),
    pad2(roundPart(g).toString(16)),
    pad2(roundPart(b).toString(16)),
    pad2(convertDecimalToHex(a)),
  ];
  if (
    allow4Char &&
    hex[0].charAt(0) === hex[0].charAt(1) &&
    hex[1].charAt(0) === hex[1].charAt(1) &&
    hex[2].charAt(0) === hex[2].charAt(1) &&
    hex[3].charAt(0) === hex[3].charAt(1)
  )
    return hex[0].charAt(0) + hex[1].charAt(0) + hex[2].charAt(0) + hex[3].charAt(0);
  return hex.join("");
};
// src/convert/srgbToLinear.ts
/**
 * Converts a gamma-encoded sRGB channel in `[0, 1]` to linear light.
 *
 * @param channel - Gamma-encoded sRGB channel value.
 * @returns Linear-light channel value.
 *
 * @see https://www.w3.org/TR/css-color-4/#color-conversion-code
 */
const srgbToLinear = (channel) => {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
};
// src/convert/rgbToOklab.ts
/**
 * Converts gamma-encoded normalized sRGB to OKLab.
 *
 * @param r - Red channel in `[0, 1]`.
 * @param g - Green channel in `[0, 1]`.
 * @param b - Blue channel in `[0, 1]`.
 * @returns OKLab values, with `l` in `[0, 1]`.
 *
 * @see https://bottosson.github.io/posts/oklab/
 * @see https://www.w3.org/TR/css-color-4/#color-conversion-code
 */
const rgbToOklab = (r, g, b) => {
  const linearR = srgbToLinear(r);
  const linearG = srgbToLinear(g);
  const linearB = srgbToLinear(b);
  const l = 0.4122214708 * linearR + 0.5363325363 * linearG + 0.0514459929 * linearB;
  const m = 0.2119034982 * linearR + 0.6806995451 * linearG + 0.1073969566 * linearB;
  const s = 0.0883024619 * linearR + 0.2817188376 * linearG + 0.6299787005 * linearB;
  const lRoot = Math.cbrt(l);
  const mRoot = Math.cbrt(m);
  const sRoot = Math.cbrt(s);
  return {
    l: 0.2104542553 * lRoot + 0.793617785 * mRoot - 0.0040720468 * sRoot,
    a: 1.9779984951 * lRoot - 2.428592205 * mRoot + 0.4505937099 * sRoot,
    b: 0.0259040371 * lRoot + 0.7827717662 * mRoot - 0.808675766 * sRoot,
  };
};
// src/convert/oklabToOklch.ts
/** OKLCH epsilon below which hue is powerless. */
const HUE_EPSILON$1 = 4e-6;
/**
 * Converts OKLab to OKLCH. A powerless hue is normalized to `0`.
 *
 * @param color - OKLab values, with `l` in `[0, 1]`.
 * @returns OKLCH values, with hue in degrees.
 *
 * @see https://www.w3.org/TR/css-color-4/#lab-to-lch
 */
const oklabToOklch = ({ l, a, b }) => {
  const c = Math.sqrt(a * a + b * b);
  let h = (Math.atan2(b, a) * 180) / Math.PI;
  if (h < 0) h += 360;
  if (c <= HUE_EPSILON$1) h = 0;
  return {
    l,
    c,
    h,
  };
};
// src/convert/rgbToLab.ts
/** D50 reference white used by CIE Lab. */
const D50$1 = [0.3457 / 0.3585, 1, 0.2958 / 0.3585];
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
const EPSILON$1 = 216 / 24389;
/** CIE Lab linear-light slope constant. */
const KAPPA$1 = 24389 / 27;
/**
 * Multiplies a three-component column vector by a 3x3 matrix.
 *
 * @param matrix - Row-major 3x3 matrix.
 * @param vector - Three-component vector.
 * @returns Transformed three-component vector.
 */
const multiply$1 = (matrix, vector) =>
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
const rgbToLab = (r, g, b) => {
  const xyzD65 = multiply$1(SRGB_TO_XYZ, [srgbToLinear(r), srgbToLinear(g), srgbToLinear(b)]);
  const f = multiply$1(D65_TO_D50, xyzD65)
    .map((value, index) => value / D50$1[index])
    .map((value) => (value > EPSILON$1 ? Math.cbrt(value) : (KAPPA$1 * value + 16) / 116));
  return {
    l: 116 * f[1] - 16,
    a: 500 * (f[0] - f[1]),
    b: 200 * (f[1] - f[2]),
  };
};
// src/convert/labToLch.ts
/** CIE LCH epsilon below which hue is powerless. */
const HUE_EPSILON = 0.0015;
/**
 * Converts CIE Lab to CIE LCH. A powerless hue is normalized to `0`.
 *
 * @param color - CIE Lab values, with `l` in `[0, 100]`.
 * @returns CIE LCH values, with hue in degrees.
 *
 * @see https://www.w3.org/TR/css-color-4/#lab-to-lch
 */
const labToLch = ({ l, a, b }) => {
  const c = Math.sqrt(a * a + b * b);
  let h = (Math.atan2(b, a) * 180) / Math.PI;
  if (h < 0) h += 360;
  if (c <= HUE_EPSILON)
    return {
      l,
      c: 0,
      h: 0,
    };
  return {
    l,
    c,
    h,
  };
};
// src/util/stringInputToObject.ts
/**
 * Parses a CSS color string into a format-specific, input-friendly object.
 *
 * @param input - CSS Color 3 or CSS Color 4 color string.
 * @returns Parsed color values with format and parsing metadata.
 */
const stringInputToObject = (input) => {
  const color = String(input).trim().toLowerCase();
  if (isColorName(color))
    return Object.assign(getRGBFromName(color), {
      a: 1,
      format: "rgb",
      ok: true,
    });
  if (isNonColor(color))
    return {
      r: 0,
      g: 0,
      b: 0,
      a: color === "transparent" ? 0 : 1,
      format: "rgb",
      ok: true,
    };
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
  let [, m1, m2, m3, m4] = matchers.rgb.exec(color) || [];
  if (m1 && m2 && m3)
    return {
      r: m1,
      g: m2,
      b: m3,
      a: m4 !== void 0 ? m4 : 1,
      format: "rgb",
      ok: true,
    };
  [, m1, m2, m3, m4] = matchers.hsl.exec(color) || [];
  if (m1 && m2 && m3)
    return {
      h: m1,
      s: m2,
      l: m3,
      a: m4 !== void 0 ? m4 : 1,
      format: "hsl",
      ok: true,
    };
  [, m1, m2, m3, m4] = matchers.hsv.exec(color) || [];
  if (m1 && m2 && m3)
    return {
      h: m1,
      s: m2,
      v: m3,
      a: m4 !== void 0 ? m4 : 1,
      format: "hsv",
      ok: true,
    };
  [, m1, m2, m3, m4] = matchers.hwb.exec(color) || [];
  if (m1 && m2 && m3)
    return {
      h: m1,
      w: m2,
      b: m3,
      a: m4 !== void 0 ? m4 : 1,
      format: "hwb",
      ok: true,
    };
  [, m1, m2, m3, m4] = matchers.hex8.exec(color) || [];
  if (m1 && m2 && m3 && m4)
    return {
      r: parseIntFromHex(m1),
      g: parseIntFromHex(m2),
      b: parseIntFromHex(m3),
      a: convertHexToDecimal(m4),
      format: "hex",
      ok: true,
    };
  [, m1, m2, m3] = matchers.hex6.exec(color) || [];
  if (m1 && m2 && m3)
    return {
      r: parseIntFromHex(m1),
      g: parseIntFromHex(m2),
      b: parseIntFromHex(m3),
      a: 1,
      format: "hex",
      ok: true,
    };
  [, m1, m2, m3, m4] = matchers.hex4.exec(color) || [];
  if (m1 && m2 && m3 && m4)
    return {
      r: parseIntFromHex(m1 + m1),
      g: parseIntFromHex(m2 + m2),
      b: parseIntFromHex(m3 + m3),
      a: convertHexToDecimal(m4 + m4),
      format: "hex",
      ok: true,
    };
  [, m1, m2, m3] = matchers.hex3.exec(color) || [];
  if (m1 && m2 && m3)
    return {
      r: parseIntFromHex(m1 + m1),
      g: parseIntFromHex(m2 + m2),
      b: parseIntFromHex(m3 + m3),
      a: 1,
      format: "hex",
      ok: true,
    };
  return {
    r: 0,
    g: 0,
    b: 0,
    a: 1,
    format: "rgb",
    ok: !input ? true : false,
  };
};
// src/convert/rgbToRgb.ts
/**
 * Normalizes and bounds RGB input values.
 *
 * @param r - Red value in `[0, 255]` or percentage syntax.
 * @param g - Green value in `[0, 255]` or percentage syntax.
 * @param b - Blue value in `[0, 255]` or percentage syntax.
 * @returns RGB channels in `[0, 1]`.
 */
const rgbToRgb = (r, g, b) => {
  return {
    r: bound01(r, 255),
    g: bound01(g, 255),
    b: bound01(b, 255),
  };
};
// src/convert/linearToSrgb.ts
/**
 * Converts a linear-light sRGB channel to gamma-encoded `[0, 1]`.
 *
 * @param channel - Linear-light channel value.
 * @returns Gamma-encoded sRGB channel value.
 *
 * @see https://www.w3.org/TR/css-color-4/#color-conversion-code
 */
const linearToSrgb = (channel) => {
  return channel <= 0.0031308 ? channel * 12.92 : 1.055 * channel ** (1 / 2.4) - 0.055;
};
// src/convert/oklabToRgb.ts
/**
 * Converts OKLab to gamma-encoded normalized sRGB. Values outside the sRGB
 * gamut are clamped to the nearest sRGB boundary.
 *
 * @param color - OKLab values, with `l` in `[0, 1]`.
 * @returns Clamped, gamma-encoded normalized RGB channels.
 *
 * @see https://bottosson.github.io/posts/oklab/
 * @see https://www.w3.org/TR/css-color-4/#color-conversion-code
 */
const oklabToRgb = ({ l, a, b }) => {
  const lRoot = l + 0.3963377774 * a + 0.2158037573 * b;
  const mRoot = l - 0.1055613458 * a - 0.0638541728 * b;
  const sRoot = l - 0.0894841775 * a - 1.291485548 * b;
  const L = lRoot ** 3;
  const M = mRoot ** 3;
  const S = sRoot ** 3;
  return {
    r: clamp01(linearToSrgb(4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S)),
    g: clamp01(linearToSrgb(-1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S)),
    b: clamp01(linearToSrgb(-0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S)),
  };
};
// src/convert/oklchToOklab.ts
/**
 * Converts OKLCH to OKLab.
 *
 * @param color - OKLCH values, with hue in degrees.
 * @returns OKLab values, with `l` in `[0, 1]`.
 *
 * @see https://www.w3.org/TR/css-color-4/#lch-to-lab
 */
const oklchToOklab = ({ l, c, h }) => {
  const angle = (h * Math.PI) / 180;
  return {
    l,
    a: c * Math.cos(angle),
    b: c * Math.sin(angle),
  };
};
// src/convert/labToRgb.ts
/** D50 reference white used by CIE Lab. */
const D50 = [0.3457 / 0.3585, 1, 0.2958 / 0.3585];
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
const multiply = (matrix, vector) =>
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
const labToRgb = ({ l, a, b }) => {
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
// src/convert/lchToLab.ts
/**
 * Converts CIE LCH to CIE Lab.
 *
 * @param color - CIE LCH values, with hue in degrees.
 * @returns CIE Lab values, with `l` in `[0, 100]`.
 *
 * @see https://www.w3.org/TR/css-color-4/#lch-to-lab
 */
const lchToLab = ({ l, c, h }) => {
  const angle = (h * Math.PI) / 180;
  return {
    l,
    a: c * Math.cos(angle),
    b: c * Math.sin(angle),
  };
};
// src/util/parseOKComponent.ts
/**
 * Parses a CSS Color 4 OKLab/OKLCH component. Percentages are converted using
 * the component's percentage reference range.
 *
 * @param value - Number or percentage.
 * @param reference - Absolute value represented by `100%`.
 * @returns Numeric component value.
 *
 * @see https://www.w3.org/TR/css-color-4/#specifying-oklab-oklch
 */
const parseOKComponent = (value, reference = 1) => {
  const input = `${value}`;
  return input.endsWith("%")
    ? (Number.parseFloat(input) / 100) * reference
    : Number.parseFloat(input);
};
// src/util/parseCSSAngle.ts
/**
 * Parses a CSS `<hue>` value and normalizes it to degrees in `[0, 360)`.
 *
 * @param value - Number of degrees or a CSS angle.
 * @returns Hue angle in degrees in `[0, 360)`.
 *
 * @see https://www.w3.org/TR/css-color-4/#typedef-hue
 */
const parseCSSAngle = (value) => {
  const input = `${value}`.trim().toLowerCase();
  const amount = Number.parseFloat(input);
  let degrees = amount;
  if (input.endsWith("turn")) degrees = amount * 360;
  else if (input.endsWith("grad")) degrees = amount * 0.9;
  else if (input.endsWith("rad")) degrees = (amount * 180) / Math.PI;
  return ((degrees % 360) + 360) % 360;
};
// src/util/inputToRgb.ts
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
const resolveAlpha = (color) => {
  if (typeof color !== "object" || color === null) return 1;
  const source = color;
  const rawAlpha = "alpha" in source ? source.alpha : source.a;
  if (!isValidCSSUnit(rawAlpha)) return 1;
  let alpha = rawAlpha;
  if (isPercentage(alpha) || parseFloat(`${alpha}`) > 1) alpha = bound01(alpha, 100);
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
const toRGBResult = (rgb, format, ok, color) => {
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
const inputToRGB = (input) => {
  let color = input;
  let ok = false;
  if (!color || typeof color === "string") {
    color = stringInputToObject(color);
    ok = color.ok || ok;
  }
  if (
    isColorType(color, {
      r: 0,
      g: 0,
      b: 0,
    }) &&
    isValidCSSUnit(color.r) &&
    isValidCSSUnit(color.g) &&
    isValidCSSUnit(color.b)
  ) {
    if (["format", "ok", "originalInput"].every((key) => key in color)) return { ...color };
    const { r, g, b } = color;
    const format = "format" in color ? color.format : "rgb";
    return toRGBResult(rgbToRgb(r, g, b), format, ok, color);
  }
  if (
    isColorType(color, {
      h: 0,
      s: 0,
      v: 0,
    }) &&
    isValidCSSUnit(color.h) &&
    isValidCSSUnit(color.s) &&
    isValidCSSUnit(color.v)
  ) {
    const { h, s, v } = color;
    return toRGBResult(
      hsvToRgb(bound01(h, 360), bound01(s, 100), bound01(v, 100)),
      "hsv",
      ok,
      color,
    );
  }
  if (
    isColorType(color, {
      h: 0,
      s: 0,
      l: 0,
    }) &&
    isValidCSSUnit(color.h) &&
    isValidCSSUnit(color.s) &&
    isValidCSSUnit(color.l)
  ) {
    const { h, s, l } = color;
    return toRGBResult(
      hslToRgb(bound01(h, 360), bound01(s, 100), bound01(l, 100)),
      "hsl",
      ok,
      color,
    );
  }
  if (
    isColorType(color, {
      h: 0,
      w: 0,
      b: 0,
    }) &&
    isValidCSSUnit(color.h) &&
    isValidCSSUnit(color.w) &&
    isValidCSSUnit(color.b)
  ) {
    const { h, w, b } = color;
    return toRGBResult(
      hwbToRgb(bound01(h, 360), bound01(w, 100), bound01(b, 100)),
      "hwb",
      ok,
      color,
    );
  }
  if (
    isColorType(color, {
      l: 0,
      a: 0,
      b: 0,
    }) &&
    "format" in color &&
    color.format === "lab" &&
    isValidCSSUnit(color.l) &&
    isValidCSSUnit(color.a) &&
    isValidCSSUnit(color.b)
  ) {
    const { l, a, b } = color;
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
    isColorType(color, {
      l: 0,
      c: 0,
      h: 0,
    }) &&
    "format" in color &&
    color.format === "lch" &&
    isValidCSSUnit(color.l) &&
    isValidCSSUnit(color.c) &&
    isValidCSSUnit(color.h)
  ) {
    const { l, c, h } = color;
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
    isColorType(color, {
      l: 0,
      a: 0,
      b: 0,
    }) &&
    isValidCSSUnit(color.l) &&
    isValidCSSUnit(color.a) &&
    isValidCSSUnit(color.b)
  ) {
    const { l, a, b } = color;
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
    isColorType(color, {
      l: 0,
      c: 0,
      h: 0,
    }) &&
    isValidCSSUnit(color.l) &&
    isValidCSSUnit(color.c) &&
    isValidCSSUnit(color.h)
  ) {
    const { l, c, h } = color;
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
  return toRGBResult(
    {
      r: 0,
      g: 0,
      b: 0,
    },
    "rgb",
    ok,
    color,
  );
};
// src/util/roundTo.ts
/**
 * Rounds a number to a fixed number of decimal places, retaining numeric
 * trailing-zero omission in string output.
 *
 * @param value - Numeric value.
 * @param decimals - Decimal places, defaults to `5`.
 * @returns Rounded numeric value.
 */
const roundTo = (value, decimals = 5) => {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
};
// package.json
var version = "2.0.0";
// src/index.ts
/**
 * A mutable color value with parsing, conversion, formatting, and manipulation
 * methods.
 *
 * Most manipulation methods mutate the instance and return it for chaining.
 *
 * @see https://github.com/bgrins/TinyColor
 */
var Color = class Color {
  /** Public parsing and conversion utilities retained for compatibility. */
  static matchers = matchers;
  static isOnePointZero = isOnePointZero;
  static isPercentage = isPercentage;
  static isValidCSSUnit = isValidCSSUnit;
  static isNonColor = isNonColor;
  static isColorName = isColorName;
  static isColorType = isColorType;
  static pad2 = pad2;
  static clamp01 = clamp01;
  static bound01 = bound01;
  static boundAlpha = boundAlpha;
  static getRGBFromName = getRGBFromName;
  static convertHexToDecimal = convertHexToDecimal;
  static convertDecimalToHex = convertDecimalToHex;
  static rgbToHsl = rgbToHsl;
  static rgbToHex = rgbToHex;
  static rgbToHsv = rgbToHsv;
  static rgbToHwb = rgbToHwb;
  static rgbaToHex = rgbaToHex;
  static hslToRgb = hsvToRgb;
  static hsvToRgb = hsvToRgb;
  static hueToRgb = hueToRgb;
  static hwbToRgb = hwbToRgb;
  static parseIntFromHex = parseIntFromHex;
  static stringInputToObject = stringInputToObject;
  static inputToRGB = inputToRGB;
  static roundPart = roundPart;
  static webColors = webColors;
  static nonColors = nonColors;
  static version = version;
  /** Red channel in `[0, 1]`. */
  r;
  /** Green channel in `[0, 1]`. */
  g;
  /** Blue channel in `[0, 1]`. */
  b;
  /** Alpha in `[0, 1]`. */
  a;
  /** Detected or configured color format. */
  format;
  /** Whether constructor input parsed successfully. */
  ok;
  /** Original constructor input. */
  originalInput;
  /**
   * Creates a `Color` from CSS syntax, a color object, or an existing color.
   *
   * @param input - Supported CSS color input, color object, or `Color`.
   * @param config - Optional output format used by `toString()`.
   */
  constructor(input, config) {
    const configFormat = config && COLOR_FORMAT.includes(config) ? config : "";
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
  get isValid() {
    return this.ok;
  }
  /**
   * Checks if the current colour requires a light text colour.
   *
   * @returns Whether perceived brightness is below the dark threshold.
   */
  get isDark() {
    return this.brightness < 120;
  }
  /**
   * Returns the perceived luminance of a colour.
   *
   * @returns WCAG relative luminance in `[0, 1]`.
   *
   * @see http://www.w3.org/TR/2008/REC-WCAG20-20081211/#relativeluminancedef
   */
  get luminance() {
    const { r, g, b } = this;
    let R = 0;
    let G = 0;
    let B = 0;
    if (r <= 0.03928) R = r / 12.92;
    else R = ((r + 0.055) / 1.055) ** 2.4;
    if (g <= 0.03928) G = g / 12.92;
    else G = ((g + 0.055) / 1.055) ** 2.4;
    if (b <= 0.03928) B = b / 12.92;
    else B = ((b + 0.055) / 1.055) ** 2.4;
    return 0.2126 * R + 0.7152 * G + 0.0722 * B;
  }
  /**
   * Returns the perceived brightness of the colour.
   *
   * @returns Brightness in `[0, 255]`.
   */
  get brightness() {
    const { r, g, b } = this.toRgb();
    return (r * 299 + g * 587 + b * 114) / 1e3;
  }
  /**
   * Returns the web colour name closest to the current colour.
   *
   * @returns Lowercase web-color name.
   */
  get name() {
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
  toRgb() {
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
  toRgbString() {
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
  toRgbCSS4String() {
    const { r, g, b, a } = this.toRgb();
    return `rgb(${roundPart(r)} ${roundPart(g)} ${roundPart(b)}${a === 1 ? "" : ` / ${roundPart(a * 100)}%`})`;
  }
  /**
   * Returns the hexadecimal value of the colour. When the parameter is *true*
   * it will find a 3 characters shorthand of the decimal value.
   *
   * @param allow3Char - Allow three-digit shorthand when possible.
   * @returns Hexadecimal RGB or RGBA digits without `#`.
   */
  toHex(allow3Char) {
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
  toHexString(allow3Char) {
    return `#${this.toHex(allow3Char)}`;
  }
  /**
   * Returns the HEX8 value of the colour.
   *
   * @param allow4Char - Allow four-digit shorthand when possible.
   * @returns Hexadecimal RGB or RGBA digits without `#`.
   */
  toHex8(allow4Char) {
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
  toHex8String(allow4Char) {
    return `#${this.toHex8(allow4Char)}`;
  }
  /**
   * Returns the colour as a HSVA object.
   *
   * @returns HSV and alpha values in `[0, 1]`.
   */
  toHsv() {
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
  toHsl() {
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
  toHslString() {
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
  toHslCSS4String() {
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
  toHwb() {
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
  toHwbString() {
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
  toOklab() {
    const { r, g, b, a } = this;
    const oklab = rgbToOklab(r, g, b);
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
  toOklch() {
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
  toOklabString() {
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
  toOklchString() {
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
  toLab() {
    const { r, g, b, a } = this;
    const lab = rgbToLab(r, g, b);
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
  toLch() {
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
  toLabString() {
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
  toLchString() {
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
  setAlpha(alpha) {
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
  saturate(amount) {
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
  desaturate(amount) {
    return typeof amount === "number" ? this.saturate(-amount) : this;
  }
  /**
   * Completely desaturates a colour into greyscale.
   * Same as calling `desaturate(100)`.
   *
   * @returns The current `Color` instance.
   */
  greyscale() {
    return this.saturate(-100);
  }
  /**
   * Increase the colour lightness with a given amount.
   *
   * @param amount - Lightness amount in `[0, 100]`.
   * @returns The current `Color` instance.
   */
  lighten(amount) {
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
  darken(amount) {
    return typeof amount === "number" ? this.lighten(-amount) : this;
  }
  /**
   * Spin takes a positive or negative amount within [-360, 360] indicating the change of hue.
   * Values outside of this range will be wrapped into this range.
   *
   * @param amount - Hue rotation in degrees.
   * @returns The current `Color` instance.
   */
  spin(amount) {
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
  clone() {
    return new Color(this);
  }
  /**
   * Returns the colour value in the most modern CSS Color 4 string format
   * supported for the current colour format.
   *
   * @param allowShort - Allow hexadecimal shorthand when the format is HEX.
   * @returns CSS Color 4 string for the configured format.
   */
  toString(allowShort) {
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
};
module.exports = Color;

//# sourceMappingURL=index.cjs.map
