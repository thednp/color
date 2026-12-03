# Color Wiki

**Color** is a strict TypeScript library for parsing, converting, formatting,
and manipulating CSS colors. Its canonical color model is normalized sRGB, and
it can read and write CSS Color 3 and CSS Color 4 syntax.

## Documentation

- [Quick start](./QUICKSTART.md): installation and common usage patterns.
- [Usage and API](./USAGE.md): constructor, getters, conversions, and color
  manipulation.
- [Project README](../README.md): installation summary, benchmarks, and
  project background.
- [Agent guide](../AGENTS.md): repository layout, commands, conventions, and
  contribution boundaries.
- [Changelog](../CHANGELOG.md): release history.
- [LLM guide](../llms.txt): machine-readable project and source map.

## Supported Input

- Named web colors and non-color keywords such as `transparent`.
- Hexadecimal colors, including 3, 4, 6, and 8 digit forms.
- CSS Color 3 and CSS Color 4 RGB syntax.
- HSL, HSV, and HWB syntax.
- CSS Color 4 `lab()`, `lch()`, `oklab()`, and `oklch()` syntax.
- Color objects and existing `Color` instances.

## Supported Output

- RGB(A), HEX, HEX8, HSL(A), HSV(A), and HWB(A).
- CSS Color 4 `lab()`, `lch()`, `oklab()`, and `oklch()`.
- Perceptual getters for luminance, brightness, darkness, and nearest web
  color name.
- Manipulation methods for alpha, saturation, lightness, and hue.

## Behavior Notes

- `toString()` uses the most modern CSS Color 4 form available for the
  configured format.
- `toRgbString()` and `toHslString()` remain available for CSS Color 3 output
  but are deprecated in 2.0.0.
- Most manipulation methods mutate the current `Color` instance and return it
  for chaining. Use `clone()` when the original color must be preserved.
- CIE Lab/LCH and OKLab/OKLCH are converted to canonical sRGB. Values outside
  the sRGB gamut are clamped.
- Object literals with `{ l, a, b }` default to OKLab, and `{ l, c, h }`
  default to OKLCH. Include `format: "lab"` or `format: "lch"` to initialize a
  CIE Lab/LCH object.

## About

**Color** is a TypeScript-flavored fork of the excellent
[TinyColor](https://github.com/bgrins/TinyColor), optimized for
[ColorPicker](https://github.com/thednp/color-picker). The fork adds HWB,
CSS Color 4 syntax, OKLab/OKLCH, CIE Lab/LCH, modern string output, stronger
types, improved tree shaking, and faster hot paths.

Thanks to Brian Grinstead for TinyColor and Scott Cooper for his TinyColor
version.
