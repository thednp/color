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
const parseOKComponent = (value: string | number, reference = 1): number => {
  const input = `${value}`;

  return input.endsWith("%")
    ? (Number.parseFloat(input) / 100) * reference
    : Number.parseFloat(input);
};

export default parseOKComponent;
