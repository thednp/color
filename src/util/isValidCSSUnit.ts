import matchers from "./matchers.ts";

/**
 * Checks whether a value looks like a supported CSS unit.
 *
 * @param comp - Numeric or string value.
 * @returns Whether the value matches a CSS unit pattern.
 */
const isValidCSSUnit = (comp?: string | number): comp is number => {
  return Boolean(matchers.CSS_UNIT.exec(`${comp}`));
};

export default isValidCSSUnit;
