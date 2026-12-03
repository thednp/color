import webColors from "./webColors.ts";

import type { RGB } from "../interface/rgb.ts";

/** Case-sensitive name lookup for the bundled web-color table. */
const webColorsByName = new Map(webColors.map(([name, rgb]) => [name, rgb]));

/**
 * Returns the RGB value of a named web colour.
 *
 * @param name - Case-insensitive web-color name.
 * @returns A new normalized RGB object in `[0, 1]`.
 * @throws When `name` is not a known web colour.
 */
const getRGBFromName = (name: string): RGB => {
  const rgbValue = webColorsByName.get(name.toLowerCase());

  if (!rgbValue) {
    throw new Error(`Unknown web colour: ${name}`);
  }

  // Return a copy so parsing metadata cannot mutate shared web-colour data.
  return {
    r: rgbValue.r,
    g: rgbValue.g,
    b: rgbValue.b,
  };
};

export default getRGBFromName;
