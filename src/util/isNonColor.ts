import nonColors from "./nonColors.ts";

/**
 * Checks whether text is a supported CSS non-color keyword.
 *
 * @param str - Input string.
 * @returns Whether the string is a supported non-color keyword.
 */
const isNonColor = <T extends string>(str: T): boolean => {
  return (nonColors as T[]).includes(str);
};

export default isNonColor;
