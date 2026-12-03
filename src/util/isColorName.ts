import nonColors from "./nonColors.ts";
import COLOR_FORMAT from "./colorFormat.ts";
import webColors from "./webColors.ts";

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
const isColorName = (color: string): color is NonColor => {
  if (nonColors.includes(color) || ["#", ...COLOR_FORMAT].some((f) => color.includes(f))) {
    return false;
  }

  return webColors.some(([c]) => color === c);
};

export default isColorName;
