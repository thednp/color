## Color

[![Coverage Status](https://coveralls.io/repos/github/thednp/color/badge.svg)](https://coveralls.io/github/thednp/color)
[![ci](https://github.com/thednp/color/actions/workflows/ci.yml/badge.svg)](https://github.com/thednp/color/actions/workflows/ci.yml)
[![NPM Version](https://img.shields.io/npm/v/@thednp/color.svg)](https://www.npmjs.com/package/@thednp/color)
[![NPM Downloads](https://img.shields.io/npm/dm/@thednp/color.svg)](http://npm-stat.com/charts.html?package=@thednp/color)
[![jsDeliver](https://img.shields.io/jsdelivr/npm/hw/@thednp/color)](https://www.jsdelivr.com/package/npm/@thednp/color)

A strict TypeScript library for parsing, converting, formatting, and manipulating CSS colors.

### Install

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

### Quick Usage

```js
import Color from "@thednp/color";

const color = new Color("oklch(0.628 0.258 29.234deg)", "hex");

color.toString(); // => "#ff0000"
color.toRgb(); // => { r: 255, g: 0, b: 0, a: 1 }
color.toOklchString(); // => "oklch(0.62796 0.25768 29.23389deg)"
```

### Documentation

- [Wiki overview](./wiki/README.md): supported formats, project background, and documentation map.
- [Quick start](./wiki/QUICKSTART.md): installation and common usage patterns.
- [Usage and API](./wiki/USAGE.md): constructor, getters, conversions, and manipulation methods.

<!-- BENCHMARK:START -->

### Benchmark

Latest benchmark: 2026-12-21 with Node v26.15.1.
Values are operations per second; higher is better. The baseline is the
vendored ESM bundle in `bench/fixtures/index.mjs`, built from
`@thednp/color@1.0.14`.

```sh
vpr bench
```

| Operation          |    Current | 1.0.14 baseline |  Change |
| ------------------ | ---------: | --------------: | ------: |
| CSS4 RGB           |    894,396 |         810,748 |  +10.3% |
| hex                |    895,595 |         741,141 |  +20.8% |
| named color        |    871,922 |         310,430 | +180.9% |
| HSL                |    710,200 |         703,774 |   +0.9% |
| HWB                |    684,152 |         651,475 |   +5.0% |
| RGB object         |  1,976,152 |       1,533,464 |  +28.9% |
| HSV object         |  1,930,815 |       1,519,298 |  +27.1% |
| HSL object         |  1,592,972 |       1,417,972 |  +12.3% |
| HWB object         |  1,594,873 |       1,261,964 |  +26.4% |
| toHwb              | 20,227,071 |      20,682,861 |   -2.2% |
| toHsv              | 20,200,742 |      19,310,078 |   +4.6% |
| toRgb              | 18,679,283 |      17,161,672 |   +8.8% |
| toHsl              | 18,952,582 |      19,114,929 |   -0.8% |
| toHslString        |  9,123,045 |       8,979,769 |   +1.6% |
| toRgbString        |  8,994,988 |       7,928,267 |  +13.5% |
| toString           |  8,480,189 |       7,091,751 |  +19.6% |
| toHex8String       |  3,783,368 |       2,573,831 |  +47.0% |
| manipulation chain |    575,055 |         499,157 |  +15.2% |

<!-- BENCHMARK:END -->

### About

**Color** is a TypeScript-flavored fork of the excellent
[TinyColor](https://github.com/bgrins/TinyColor), optimized for
[ColorPicker](https://github.com/thednp/color-picker). The fork adds support
for HWB(a), CSS Color 4 syntax, OKLab/OKLCH, and CIE Lab/LCH. It also provides
modern CSS Color 4 string output by default, improved regular expressions,
better tree shaking, faster hot paths, and stronger types.

### Thanks

- Brian Grinstead for his original [TinyColor](https://github.com/bgrins/TinyColor)
- Scott Cooper for his awesome version of [TinyColor](https://github.com/scttcper/tinycolor)

### License

**Color** is released under the [MIT License](https://github.com/thednp/color/blob/master/LICENSE)
