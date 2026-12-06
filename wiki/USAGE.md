# Usage and API

Return to the [wiki overview](./README.md) or the [quick start](./QUICKSTART.md).

## Constructor

```js
new Color(input?, format?);
```

### Parameters

- `input`: `string | object | Color | undefined` — a CSS color string, a color
  object, an existing `Color`, or empty for black.
- `format`: `undefined | "rgb" | "hex" | "hsl" | "hsv" | "hwb" | "lab" | "lch" | "oklab" | "oklch"` —
  the format used by `toString()`. When omitted, the detected input format is
  retained.

### String Inputs

```js
new Color("red");
new Color("#f00");
new Color("#ff000080");
new Color("rgb(255 0 0 / 50%)");
new Color("hsl(0deg 100% 50% / 50%)");
new Color("hsv(0 100% 100% / 50%)");
new Color("hwb(0deg 0% 0% / 50%)");
new Color("lab(54.29054 80.80493 69.89096 / 0.5)");
new Color("lch(54.29054 106.83718 40.85766deg / 0.5)");
new Color("oklab(0.62796 0.22486 0.12585 / 50%)");
new Color("oklch(0.62796 0.25768 29.23389deg / 50%)");
```

Like the RGB-family functions, all functional notations are parsed
permissively: parentheses and separators are optional, components may be
comma- or whitespace-separated, and alpha may follow a comma, whitespace, or
`/` (`lab(54.29 80.8 69.89 / 0.5)`, `lch(54.29, 106.84, 40.86deg, 0.5)`,
`oklab 0.628 0.225 0.126`). Hue components in `lch()`/`oklch()` accept `deg`,
`rad`, `grad`, and `turn` units.

Invalid input produces a `Color` with `ok: false` and normalized black values.

### Object Inputs

```js
new Color({ r: 255, g: 0, b: 0, a: 1 });
new Color({ h: 0, s: 1, l: 0.5, a: 1 });
new Color({ h: 0, s: 1, v: 1, a: 1 });
new Color({ h: 0, w: 0, b: 0, a: 1 });
new Color({ l: 0.62796, a: 0.22486, b: 0.12585, alpha: 1 });
new Color({ l: 0.62796, c: 0.25768, h: 29.23389, alpha: 1 });
new Color({ l: 54.29054, a: 80.80493, b: 69.89096, format: "lab", alpha: 1 });
new Color({ l: 54.29054, c: 106.83718, h: 40.85766, format: "lch", alpha: 1 });
```

Because OKLab and CIE Lab share `{ l, a, b }`, and OKLCH and CIE LCH share
`{ l, c, h }`, object literals default to OKLab/OKLCH. Include
`format: "lab"` or `format: "lch"` for CIE color objects.

## Instance Properties

- `r`, `g`, `b`: normalized red, green, and blue channels in `[0, 1]`.
- `a`: alpha in `[0, 1]`.
- `format`: detected or configured color format.
- `ok`: whether parsing succeeded.
- `originalInput`: the original constructor input.

## Getters

### `isValid`

Returns whether the input parsed successfully.

```js
new Color("red").isValid; // => true
new Color("wombat").isValid; // => false
```

### `isDark`

Returns whether the color is perceived as dark.

```js
new Color("red").isDark; // => true
new Color("yellow").isDark; // => false
```

### `luminance`

Returns WCAG relative luminance in `[0, 1]`.

```js
new Color("red").luminance; // => 0.2126
```

### `brightness`

Returns perceived brightness in `[0, 255]`.

```js
new Color("red").brightness; // => 76.245
```

### `name`

Returns the closest named web color.

```js
new Color("rgb(150 0 200)").name; // => "darkviolet"
```

## Conversions

### `toRgb()`

Returns `{ r, g, b, a }` with RGB channels in `[0, 255]`.

```js
new Color("red").toRgb(); // => { r: 255, g: 0, b: 0, a: 1 }
```

### `toRgbString()`

Returns CSS Color 3 RGB output.

**Deprecated:** use `toRgbCSS4String()`.

```js
new Color("rgba(255 0 0 / 50%)").toRgbString(); // => "rgba(255, 0, 0, 0.5)"
```

### `toRgbCSS4String()`

Returns CSS Color 4 RGB output.

```js
new Color("rgba(255 0 0 / 50%)").toRgbCSS4String(); // => "rgb(255 0 0 / 50%)"
```

### `toHex()` and `toHexString()`

Return hexadecimal RGB output. Pass `true` to allow 3-digit shorthand when
possible.

```js
new Color("red").toHex(); // => "ff0000"
new Color("red").toHexString(); // => "#ff0000"
new Color("red").toHexString(true); // => "#f00"
```

### `toHex8()` and `toHex8String()`

Return hexadecimal RGB output including alpha. Pass `true` to allow 4-digit
shorthand when possible.

```js
new Color("rgba(255 0 0 / 50%)").toHex8String(); // => "#ff000080"
new Color("rgba(255 0 0 / 50%)").toHex8String(true); // => "#f008"
```

### `toHsl()` and `toHslString()`

`toHsl()` returns normalized `{ h, s, l, a }` values. `toHslString()` returns
CSS Color 3 output.

**Deprecated:** use `toHslCSS4String()` for modern CSS output.

```js
new Color("red").toHsl(); // => { h: 0, s: 1, l: 0.5, a: 1 }
new Color("red").toHslString(); // => "hsl(0, 100%, 50%)"
```

### `toHslCSS4String()`

Returns CSS Color 4 HSL output.

```js
new Color("rgba(255 0 0 / 50%)").toHslCSS4String(); // => "hsl(0deg 100% 50% / 50%)"
```

### `toHsv()`

Returns normalized `{ h, s, v, a }` values. HSV has no CSS serialization.

```js
new Color("red").toHsv(); // => { h: 0, s: 1, v: 1, a: 1 }
```

### `toHwb()` and `toHwbString()`

Return normalized HWB values and CSS Color 4 HWB output.

```js
new Color("red").toHwb(); // => { h: 0, w: 0, b: 0, a: 1 }
new Color("rgba(255 0 0 / 50%)").toHwbString(); // => "hwb(0deg 0% 0% / 50%)"
```

### `toOklab()` and `toOklabString()`

Return OKLab values and CSS Color 4 output. `l` is in `[0, 1]`; `a` and `b`
use signed OKLab units.

```js
new Color("red").toOklab(); // => { l: 0.62796, a: 0.22486, b: 0.12585, alpha: 1 }
new Color("red").toOklabString(); // => "oklab(0.62796 0.22486 0.12585)"
```

### `toOklch()` and `toOklchString()`

Return OKLCH values and CSS Color 4 output. `h` is in degrees.

```js
new Color("red").toOklch(); // => { l: 0.62796, c: 0.25768, h: 29.23389, alpha: 1 }
new Color("red").toOklchString(); // => "oklch(0.62796 0.25768 29.23389deg)"
```

### `toLab()` and `toLabString()`

Return CIE Lab values and CSS Color 4 output. `l` is in `[0, 100]`; `a` and
`b` use signed CIE Lab units.

```js
new Color("red").toLab(); // => { l: 54.29054, a: 80.80493, b: 69.89096, alpha: 1 }
new Color("red").toLabString(); // => "lab(54.29054 80.80493 69.89096)"
```

### `toLch()` and `toLchString()`

Return CIE LCH values and CSS Color 4 output. `h` is in degrees.

```js
new Color("red").toLch(); // => { l: 54.29054, c: 106.83718, h: 40.85766, alpha: 1 }
new Color("red").toLchString(); // => "lch(54.29054 106.83718 40.85766deg)"
```

## Manipulation

Most manipulation methods mutate the current instance and return it for
chaining. Use `clone()` when the original must remain unchanged.

### `setAlpha()`

```js
new Color("red").setAlpha(0.5).toRgbCSS4String(); // => "rgb(255 0 0 / 50%)"
```

### `saturate()` and `desaturate()`

Amounts use the `[0, 100]` scale.

```js
new Color("#e61919").saturate(10).toHexString(); // => "#ff0000"
new Color("#ff0000").desaturate(10).toHexString(); // => "#e61919"
```

### `greyscale()`

Removes saturation.

```js
new Color("#ff0000").greyscale().toHexString(); // => "#808080"
```

### `lighten()` and `darken()`

Amounts use the `[0, 100]` scale.

```js
new Color("#ff0000").lighten(10).toHexString(); // => "#ff3333"
new Color("#ff0000").darken(10).toHexString(); // => "#cc0000"
```

### `spin()`

Rotates hue by an amount in `[-360, 360]`.

```js
new Color("#ff0000").spin(120).toHexString(); // => "#00ff00"
```

### `clone()`

Returns an independent `Color`.

```js
const red = new Color("red");
const green = red.clone().spin(120);
```

## Serialization

`toString()` returns the most modern CSS Color 4 form available for the
configured format. The optional argument enables hexadecimal shorthand.

```js
new Color("red", "rgb").toString(); // => "rgb(255 0 0)"
new Color("red", "hsl").toString(); // => "hsl(0deg 100% 50%)"
new Color("red", "hwb").toString(); // => "hwb(0deg 0% 0%)"
new Color("red", "oklch").toString(); // => "oklch(0.62796 0.25768 29.23389deg)"
new Color("#006699", "hex").toString(true); // => "#069"
```

CSS Color 3 helpers remain available but deprecated:

- `toRgbString()`
- `toHslString()`

Use `toRgbCSS4String()` and `toHslCSS4String()` instead.
