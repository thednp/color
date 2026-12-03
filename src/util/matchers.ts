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

/** Optional legacy separator, including a CSS4 alpha slash. */
const SEP2 = "(?:[,|\\/\\s]*)?";

/** Parentheses and commas are optional; whitespace may replace separators. */
const PERMISSIVE_MATCH = `${START_MATCH}(${CSS_UNIT2})${SEP}(${CSS_UNIT})${SEP}(${CSS_UNIT})${SEP2}(${CSS_UNIT})?${END_MATCH}`;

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

export default matchers;
