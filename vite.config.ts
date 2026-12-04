import { resolve } from "node:path";
import { defineConfig } from "vite-plus";
import pkg from "./package.json" with { type: "JSON" };

const NAME = "Color";

const year = new Date().getFullYear();
const publishYear = 2022;
const years = year > publishYear ? publishYear + "-" + year : year;
const banner = `/*!
* Color $package v${pkg.version} (${pkg.homepage})
* Copyright ${years} © ${pkg.author}
* Licensed under MIT (https://github.com/thednp/color/blob/main/LICENSE)
*/`;
const miniBanner = `/*! Color $package v${pkg.version} | ${pkg.author} © ${year} | ${pkg.license}-License */`;

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    ignorePatterns: ["bench/fixtures/**", "dist/**"],
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    ignorePatterns: ["bench/fixtures/**", "dist/**"],
    options: { typeAware: true, typeCheck: true },
  },
  test: {
    // Vitest v4 compatibility: preserve mock call history.
    // Remove after tests no longer rely on calls from setup or earlier tests.
    // https://viteplus.dev/guide/vitest-v5#remove-unneeded-compatibility-settings
    // https://vitest.dev/guide/migration/#clearmocks-is-enabled-by-default
    clearMocks: false,
    coverage: {
      provider: "istanbul",
      reporter: ["html", "text", "lcov"],
      enabled: true,
      include: ["src/**/*"],
    },
  },
  base: "./",
  resolve: {
    alias: {
      "~": resolve(__dirname, "src"),
    },
  },
  pack: [
    {
      // IIFE
      format: "iife",
      banner: miniBanner.replace("$package", "IIFE"),
      entry: resolve(__dirname, "src/index.ts"),
      outputOptions: {
        codeSplitting: false,
        entryFileNames: "index.js",
        comments: false,
        globals: {
          "@thednp/color": NAME,
        },
      },
      platform: "browser",
      target: "esnext",
      sourcemap: true,
      minify: true,
      globalName: NAME,
    },
    // ESM
    {
      format: "esm",
      platform: "neutral",
      banner: banner.replace("$package", "ESM"),
      entry: resolve(__dirname, "src/index.ts"),
      target: "esnext",
      sourcemap: true,
      dts: {
        sourcemap: true,
        sideEffects: false,
      },
      outExtensions: () => ({ js: ".mjs", dts: ".d.mts" }),
      outputOptions: {
        codeSplitting: false,
        comments: { legal: true, annotation: true, jsdoc: true },
        globals: {
          "@thednp/color": NAME,
        },
      },
    },
    // CJS
    {
      format: "cjs",
      platform: "node",
      banner: banner.replace("$package", "CJS"),
      entry: resolve(__dirname, "src/index.ts"),
      target: "esnext",
      sourcemap: true,
      dts: {
        sourcemap: true,
        sideEffects: false,
      },
      outExtensions: () => ({ js: ".cjs", dts: ".d.cts" }),
      outputOptions: {
        codeSplitting: false,
        comments: { legal: true, annotation: true, jsdoc: true },
        globals: {
          "@thednp/color": NAME,
        },
      },
    },
  ],
});
