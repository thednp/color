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

Latest benchmark: 2026-12-06 with Node v26.14.0.
Values are operations per second; higher is better. The baseline is the
vendored ESM bundle in `bench/fixtures/index.mjs`, built from
`@thednp/color@1.0.14`.

```sh
vpr bench
```

| Operation          |    Current | 1.0.14 baseline |  Change |
| ------------------ | ---------: | --------------: | ------: |
| CSS4 RGB           |    980,388 |         866,863 |  +13.1% |
| hex                |    896,762 |         798,627 |  +12.3% |
| named color        |    848,193 |         300,150 | +182.6% |
| HSL                |    758,835 |         720,900 |   +5.3% |
| HWB                |    670,674 |         540,870 |  +24.0% |
| RGB object         |  1,931,297 |       1,603,342 |  +20.5% |
| HSV object         |  1,808,694 |       1,513,706 |  +19.5% |
| HWB object         |  1,618,162 |       1,434,676 |  +12.8% |
| HSL object         |  1,614,834 |       1,506,750 |   +7.2% |
| toHsv              | 20,791,414 |      18,150,299 |  +14.6% |
| toHwb              | 19,823,157 |      18,632,765 |   +6.4% |
| toRgb              | 18,639,158 |      16,587,263 |  +12.4% |
| toHsl              | 18,213,293 |      19,127,804 |   -4.8% |
| toRgbString        |  8,926,100 |       7,630,777 |  +17.0% |
| toHslString        |  8,648,890 |       8,309,214 |   +4.1% |
| toString           |  7,667,132 |       6,965,231 |  +10.1% |
| toHex8String       |  3,410,668 |       2,308,835 |  +47.7% |
| manipulation chain |    536,582 |         462,475 |  +16.0% |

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
