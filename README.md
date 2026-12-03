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

Latest benchmark: 2026-12-03 with Node v26.14.0.
Values are operations per second; higher is better. The baseline is the vendored
ESM bundle in `bench/fixtures/index.mjs`, built from `@thednp/color@1.0.14`.

```sh
vpr bench
```

| Operation          |    Current | 1.0.14 baseline |  Change |
| ------------------ | ---------: | --------------: | ------: |
| named color        |    839,163 |         294,983 | +184.5% |
| CSS4 RGB           |    784,813 |         803,386 |   -2.3% |
| hex                |    737,300 |         755,357 |   -2.4% |
| HSL                |    631,594 |         662,685 |   -4.7% |
| HWB                |    567,581 |         588,934 |   -3.6% |
| RGB object         |  1,985,347 |       1,682,057 |  +18.0% |
| HSV object         |  1,829,261 |       1,503,478 |  +21.7% |
| HSL object         |  1,674,841 |       1,556,926 |   +7.6% |
| HWB object         |  1,395,231 |       1,292,093 |   +8.0% |
| toRgb              | 20,417,593 |      17,440,246 |  +17.1% |
| toHsl              | 19,831,900 |      17,253,240 |  +14.9% |
| toHwb              | 18,827,332 |      18,705,259 |   +0.7% |
| toHsv              | 18,225,399 |      18,113,569 |   +0.6% |
| toRgbString        |  9,398,285 |       7,286,958 |  +29.0% |
| toHslString        |  8,039,895 |       8,249,364 |   -2.5% |
| toString           |  7,596,013 |       7,075,256 |   +7.4% |
| toHex8String       |  3,501,255 |       2,517,528 |  +39.1% |
| manipulation chain |    525,941 |         491,903 |   +6.9% |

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
