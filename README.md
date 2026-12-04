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

Latest benchmark: 2026-12-04 with Node v26.14.0.
Values are operations per second; higher is better. The baseline is the
vendored ESM bundle in `bench/fixtures/index.mjs`, built from
`@thednp/color@1.0.14`.

```sh
vpr bench
```

| Operation          |    Current | 1.0.14 baseline |  Change |
| ------------------ | ---------: | --------------: | ------: |
| named color        |    925,616 |         311,071 | +197.6% |
| CSS4 RGB           |    910,619 |         816,350 |  +11.5% |
| hex                |    852,404 |         745,218 |  +14.4% |
| HSL                |    698,714 |         666,821 |   +4.8% |
| HWB                |    635,227 |         591,222 |   +7.4% |
| RGB object         |  1,890,820 |       1,576,557 |  +19.9% |
| HSV object         |  1,843,772 |       1,623,136 |  +13.6% |
| HSL object         |  1,602,020 |       1,612,049 |   -0.6% |
| HWB object         |  1,645,745 |       1,426,698 |  +15.4% |
| toHwb              | 20,481,555 |      19,128,281 |   +7.1% |
| toHsl              | 20,223,288 |      17,726,768 |  +14.1% |
| toRgb              | 18,957,395 |      13,147,140 |  +44.2% |
| toHsv              | 18,868,964 |      16,982,377 |  +11.1% |
| toRgbString        |  9,267,891 |       7,666,686 |  +20.9% |
| toHslString        |  8,012,706 |       8,509,719 |   -5.8% |
| toString           |  7,639,976 |       7,248,745 |   +5.4% |
| toHex8String       |  3,395,057 |       2,408,962 |  +40.9% |
| manipulation chain |    577,222 |         496,450 |  +16.3% |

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
