# @thednp/color

## Project Overview

`@thednp/color` is a TypeScript color parsing, conversion, and manipulation
library. It is a fork of TinyColor with strong types and support for RGB(a),
HSL(a), HSV(a), HWB(a), CIE Lab/LCH, OKLab/OKLCH, hexadecimal, and named web
colors.

The default export is the mutable `Color` class in `src/index.ts`. Most
manipulation methods mutate the instance and return `this`; use `clone()` when
the original color must remain unchanged.

## Documentation

- [Wiki overview](wiki/README.md): supported formats, behavior notes, and
  documentation map.
- [Quick start](wiki/QUICKSTART.md): installation and common usage patterns.
- [Usage and API](wiki/USAGE.md): constructor, getters, conversions, and
  manipulation methods.
- [Changelog](CHANGELOG.md): release history.

## Project Map

- `src/index.ts`: public `Color` API, static utilities, and exported types.
- `src/convert/`: focused color-space and hexadecimal conversion helpers,
  including CIE Lab/LCH, OKLab/OKLCH, and sRGB transfer functions.
- `src/interface/`: public color input and output types.
- `src/util/`: parsing, normalization, validation, matchers, and color names.
- `test/index.test.ts`: main behavior and regression suite.
- `test/color-behavior.test.ts`: compatibility guardrails for benchmarked
  behavior.
- `test/fixtures/`: reference color data used by tests.
- `bench/color.bench.ts`: benchmark comparisons against the vendored baseline.
- `bench/fixtures/index.mjs`: ESM bundle built from `@thednp/color@1.0.14`.
- `bench/fixtures/index.mjs.map`: matching source map for the baseline bundle.
- `bench/fixtures/update-bench.mjs`: README benchmark section updater.
- `experiments/`: local browser experiments, specifications, and planning
  notes; not library source.
- `wiki/`: linked user documentation for usage and the public API.
- `vite.config.ts`: Vite+ build, check, test, and staged-file configuration.
- `dist/`: generated package bundles and declarations; never edit by hand.

## Development Commands

Use Vite+ commands from the repository root:

```sh
vp install                 # Install dependencies after pulling changes.
vp check                   # Check formatting, lint, and TypeScript types.
vp check --fix             # Apply safe formatting and lint fixes.
vp test                    # Run the test suite once.
vp test watch              # Run tests in watch mode.
vp pack                    # Build the library into dist/.
vpr bench                  # Build, benchmark, and update the README section.
vp run dev                 # Run the package.json development script.
vp toolchain               # Inspect active Vite+ tool versions.
```

`vp test`, `vp build`, and `vp dev` are built-in commands. Use `vp run <name>`
when intentionally invoking a `package.json` script or configured task with
that name. Run TypeScript scripts with `vpx <file>` rather than adding `tsx` or
`ts-node`.

The migration is still in progress. Preserve existing migration edits and do
not reintroduce Deno, direct Vitest, or standalone Vite commands into new work.

## Code Conventions

- Follow the existing strict TypeScript configuration and avoid `any` in new
  library code.
- Keep relative source imports consistent with existing files, including their
  `.ts` extensions. Tests may use the `~` alias for `src`.
- Keep conversion helpers small and focused. Place shared parsing and
  normalization logic in `src/util/`, not in the public class.
- Internal color channels and most conversion components are normalized to
  `[0, 1]`; public RGB output uses `[0, 255]`. CIE Lab/LCH use native CSS units
  (`L` in `[0, 100]`), while OKLab/OKLCH use normalized CSS units. All modern
  RGB-bound formats convert to canonical sRGB and clamp out-of-gamut values.
  Check the relevant types and converters before changing units.
- Object literals `{ l, a, b }` default to OKLab and `{ l, c, h }` default to
  OKLCH. To initialize CIE Lab/LCH objects, include `format: "lab"` or
  `format: "lch"`.
- Preserve CSS3/CSS4 parsing behavior, clamping, rounding, and output spacing
  unless a reviewed bug fix or approved API change requires it.
- `toString()` uses modern CSS Color 4 output for RGB, HSL, and HWB. Keep the
  deprecated CSS3 methods `toRgbString()` and `toHslString()` compatible while
  they remain public.
- Preserve the public `Color` constructor, exports, method signatures, and
  mutable/chainable behavior unless a specification explicitly approves a
  breaking change.
- Add or update JSDoc for public API changes. Update `README.md` and the
  relevant pages in `wiki/` when consumer-facing behavior or usage changes.

## Testing

Import test APIs from `vite-plus/test`. Add regression coverage for every bug
fix and tests for every new public behavior. Tests and benchmarks run in the
terminal; Vitest is provided by Vite+, so neither `vitest` nor `@vitest/ui` is
a direct dependency.

Cover relevant input forms and boundaries, including CSS3/CSS4 syntax, alpha,
hue wrapping, channel clamping, invalid input, rounding, and conversion
round-trips. Compare with existing fixtures or an independent reference rather
than deriving expectations only from the implementation being tested.

Run `vp check` and `vp test` for source or test changes. Also run `vp pack`
when changing package entry points, build configuration, declarations, or
public exports. Run `vpr bench` for performance-sensitive changes and use the
benchmark table to compare against the published baseline. Use
`vp check --continue-on-error` when collecting multiple independent
diagnostics.

## Boundaries

- Always preserve unrelated and uncommitted user work.
- Always add regression tests for correctness fixes.
- Ask before adding dependencies, changing public API compatibility, altering
  package exports, or making broad architectural changes.
- Never commit secrets or edit `node_modules/`, `coverage/`, or `dist/` by hand.
- Never edit `bench/fixtures/index.mjs` or its source map by hand; refresh both
  from the published baseline package when the benchmark baseline changes.
- Never remove or weaken failing tests merely to make validation pass.
- Do not modify the generated Vite+ section by hand; `vp config` owns the
  content between its markers. Keep project-specific guidance outside them.

## Publish Check

Before publishing or tagging a release, verify all of the following:

- **No `istanbul ignore` comments in dist:** Grep `dist/` for `istanbul ignore`
  comments. Instrumented coverage scaffolding must not ship to consumers.
- **Wiki, README, AGENTS.md, and llms.txt are current:** Public API changes,
  new methods, changed options, or renamed exports must be reflected in
  `wiki/USAGE.md`, `wiki/QUICKSTART.md`, `README.md`, `AGENTS.md`, and
  `llms.txt`.
- **package.json version and dependencies:** Confirm `package.json` version was
  bumped (e.g. `2.0.1` → `2.0.2` or `2.1.0`) and that `devDependencies` contain
  only intended packages. Vitest is provided by Vite+ via `vite-plus/test`;
  `@vitest/ui` and direct `vitest` are not project dependencies.
- **All tests pass with 100% coverage:** `vp test` passes and Istanbul reports
  no uncovered statements, branches, functions, or lines.
- **CI workflows are up to date:** `.github/workflows/ci.yml` matches the
  project tooling. Vite+ is installed via `voidzero-dev/setup-vp`, `vp check`,
  `vp test`, and `vp pack` are used, and Deno tooling is absent. Playwright
  install/usage appears in CI only if `@playwright/test` or
  `@vitest/browser-playwright` is a direct dependency in `package.json`; it
  must not be installed otherwise.
- **No Deno tooling:** No `deno fmt`, `deno lint`, `deno test`, or
  `denoland/setup-deno` references remain anywhere in the repo.
- **README.md installation section:** Install commands are listed in this exact
  order: `npm install`, `pnpm add`, `bun add`, `vp add`.
- **Banner placement:** Only the IIFE/UMD format gets a comment banner in
  `vite.config.ts` `pack` options. ESM and CJS formats do not include a banner.
- **Build and smoke test:** `vp build` succeeds and the built artifacts load in
  IIFE, ESM, and CommonJS.

<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Imports

Import `defineConfig` from `vite-plus` in `vite.config.ts`. Import test APIs from `vite-plus/test`, for example `import { describe, expect, it } from 'vite-plus/test'`, not from `vitest`. A single `vite-plus` install provides them.

## Running Scripts

Run TypeScript and JavaScript files with `vpx <file>`, for example `vpx ./scripts/seed.ts --dry-run`. It handles enums, decorators, JSX, and tsconfig `paths`, so do not add `tsx` or `ts-node` to run scripts. `vpx --watch <file>` reruns the file when a file it uses changes, in place of `tsx watch`. `vp node <file>` runs plain Node.js.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->
