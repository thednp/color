# Quick Start

## Install

```sh
npm install @thednp/color
```

```sh
pnpm add @thednp/color
```

```sh
bun add @thednp/color
```

```sh
vp add @thednp/color
```

## Parse a Color

```js
import Color from "@thednp/color";

const color = new Color("oklch(0.628 0.258 29.234deg)");

color.ok; // => true
color.format; // => "oklch"
color.toRgb(); // => { r: 255, g: 0, b: 0, a: 1 }
color.toString(); // => "oklch(0.62796 0.25768 29.23389deg)"
```

## Choose an Output Format

The second constructor argument pins the output format:

```js
new Color("red", "hex").toString(); // => "#ff0000"
new Color("red", "rgb").toString(); // => "rgb(255 0 0)"
new Color("red", "hsl").toString(); // => "hsl(0deg 100% 50%)"
new Color("red", "hwb").toString(); // => "hwb(0deg 0% 0%)"
new Color("red", "oklab").toString(); // => "oklab(0.62796 0.22486 0.12585)"
new Color("red", "oklch").toString(); // => "oklch(0.62796 0.25768 29.23389deg)"
new Color("red", "lab").toString(); // => "lab(54.29054 80.80493 69.89096)"
new Color("red", "lch").toString(); // => "lch(54.29054 106.83718 40.85766deg)"
```

## Work with Alpha

```js
const color = new Color("rgb(255 0 0 / 50%)");

color.a; // => 0.5
color.toString(); // => "rgb(255 0 0 / 50%)"
color.clone().setAlpha(1).toString(); // => "rgb(255 0 0)"
```

## Use Color Objects

```js
import Color from "@thednp/color";

const rgb = new Color({ r: 255, g: 0, b: 0, a: 0.5 });
const hsl = new Color({ h: 0, s: 1, l: 0.5, a: 1 });
const oklch = new Color({ l: 0.628, c: 0.258, h: 29.234, alpha: 1 });
const lab = new Color({ l: 50, a: 10, b: -10, format: "lab", alpha: 1 });
```

Object literals with `{ l, a, b }` default to OKLab and `{ l, c, h }` default
to OKLCH. Include `format: "lab"` or `format: "lch"` for CIE Lab/LCH objects.

## Tree Shaking

The package marks itself as side-effect free:

```js
import Color from "@thednp/color";
```

Modern bundlers can remove unused paths while you continue to import the
public `Color` class from the package root.

## Next Steps

See [Usage and API](./USAGE.md) for the complete public surface, or return to
the [wiki overview](./README.md).
