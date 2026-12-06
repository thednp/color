# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.2] - 2026-12-06

### Added

- Added publish check section to `AGENTS.md` covering `istanbul ignore` checks,
  documentation sync, package version/dependency verification, 100% test
  coverage, CI workflow review, Deno tooling absence, README installation order,
  IIFE-only banner placement, and build/smoke verification.
- Added installation commands (`npm install`, `pnpm add`, `bun add`, `vp add`)
  to `README.md` and `llms.txt`.

### Changed

- Updated TypeScript to `7.1.0-beta` for the supported declaration generator.
- Enabled `declaration` and `declarationMap` in `tsconfig.json`.
- Made `lab()`, `lch()`, `oklab()`, and `oklch()` string parsing as permissive
  as the RGB-family matchers: optional parentheses, comma or whitespace
  separators, and comma/whitespace/slash alpha.
- Increased benchmark sampling time for more stable results.
- Benchmark suite now compares the built `dist/index.mjs` bundle against the
  vendored 1.0.14 baseline, so cross-module call overhead in the test runner no
  longer skews conversion benchmarks.
- Excluded generated `dist/` output from formatting and lint checks.
- Converted Chai property assertions in tests to explicit equality assertions.

### Fixed

- Resolved parser performance regressions for CSS4 RGB, HEX, HSL, and HWB.
- Resolved conversion/formatting regressions for `toHsl`, `toHsv`, `toHwb`, and
  `toHslString` by benchmarking the bundled output instead of source modules.
- Added alpha-aware HSL, HSV, and HWB conversion helpers so public conversions
  return their final objects without intermediate allocations.
- Anchored the `oklab` and `oklch` matchers so garbage-prefixed strings such as
  `xoklab(0.5 0.1 -0.1)` no longer parse as valid colors.

## [2.0.1] - 2026-12-04

### Changed

- Moved CSS Color 4 parser matchers after common RGB, HSL, HSV, HWB, and HEX
  matchers to avoid extra work for common color formats.
- Added alpha-aware HSL, HSV, and HWB conversion helpers so public conversions
  return their final objects without intermediate allocations.
- Updated TypeScript to `7.1.0-beta` to use the supported declaration
  generator.
- Enabled declaration source maps for generated type artifacts.
- Increased benchmark sampling time for more stable results.
- Excluded generated `dist/` output from formatting and lint checks.
- Converted Chai property assertions in tests to explicit equality assertions.

### Fixed

- Resolved parser performance regressions for CSS4 RGB, HEX, HSL, and HWB.

## [2.0.0] - 2026-12-04

### Added

- Added CIE Lab and LCH parsing, conversion, objects, string methods, and
  constructor formats using CSS Color 4 syntax.
- Added OKLab and OKLCH parsing, conversion, objects, string methods, and
  constructor formats using CSS Color 4 syntax.
- Added modern CSS Color 4 string output for RGB, HSL, and HWB through
  `toString()`.
- Added agent and machine-readable guidance through `AGENTS.md`, `CLAUDE.md`,
  and `llms.txt`.
- Added linked project documentation in `wiki/`.
- Added Vite+ as the unified toolchain for formatting, linting, type checking,
  testing, packaging, and task execution.
- Added Vite+ library packaging for IIFE, ESM, CommonJS, declarations, and
  source maps.
- Added `sideEffects: false` to the package manifest.
- Added repeatable benchmark comparisons through `vpr bench`.
- Added the vendored `@thednp/color@1.0.14` ESM baseline and source map at
  `bench/fixtures/`.
- Added `bench/fixtures/update-bench.mjs` to update the README benchmark section
  after every benchmark run.
- Added compatibility guardrail tests for parsing, conversion, formatting,
  manipulation, invalid input, and web-color lookup behavior.

### Changed

- **Breaking:** `toString()` now returns CSS Color 4 output for RGB, HSL, and
  HWB formats.
- Moved benchmarks from `test/` to `bench/`.
- Replaced the baseline development dependency with the vendored benchmark
  fixture.
- Updated scripts to use `vp`, `vpr`, and `vpx`.
- Updated tests to import from `vite-plus/test`.
- Updated the build to use Vite+ library packaging.
- Updated development dependencies to Vite+ managed catalogs, Vite+-provided
  Vitest tooling, Vite 8, TypeScript 7, and Node.js 26 type definitions.
- Tightened the `ColorFormats` type to the supported format literals.
- Updated package type resolution to `dist/index.d.mts`.
- Optimized color input handling to stop checking remaining input families
  after a matching family is found.
- Optimized HSV and HWB conversion and Color conversion/formatting methods to
  avoid temporary arrays and objects.
- Optimized nearest web-color lookup to use a single-pass minimum search.
- Optimized exact web-color lookup with a name map.

### Deprecated

- Deprecated CSS Color 3 helpers `toRgbString()` and `toHslString()`. They
  remain available for compatibility in 2.0.0; use `toRgbCSS4String()` and
  `toHslCSS4String()` instead.

### Removed

- Removed direct `vitest` and `@vitest/ui` dependencies. Vitest is provided by
  Vite+ through `vite-plus/test`.
- Removed the dedicated UI test script. Use `vp test watch` for terminal watch
  mode.

### Fixed

- Web-color lookup no longer returns shared color objects that can be mutated
  while parsing a named color.
- Updated CI to install and validate the project with Vite+.
- Updated CodeQL workflow triggers for Vite+ configuration files.
