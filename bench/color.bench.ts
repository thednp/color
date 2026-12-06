import { expect, test } from "vite-plus/test";
import ColorModule from "../dist/index.mjs";

// The fixture is the published ESM bundle from @thednp/color@1.0.14. Import it
// dynamically so the benchmark can use it without keeping a vulnerable or
// stale baseline dependency in package.json.
const { default: BaselineColor } = (await import("./fixtures/index.mjs")) as {
  default: typeof Color;
};

// Store the default exports locally so benchmark callbacks do not repeatedly
// cross Vitest module-runner export getters.
const Color = ColorModule;

// Keep benchmark results observable so dead-code elimination cannot remove work.
let consumed: unknown;

test("compare parsing performance", { retry: 3 }, async ({ bench }) => {
  const result = await bench.compare(
    bench("current: named color", () => {
      consumed = new Color("rebeccapurple");
    }),
    bench("baseline: named color", () => {
      consumed = new BaselineColor("rebeccapurple");
    }),
    bench("current: hex", () => {
      consumed = new Color("#ff000080");
    }),
    bench("baseline: hex", () => {
      consumed = new BaselineColor("#ff000080");
    }),
    bench("current: CSS4 RGB", () => {
      consumed = new Color("rgb(255 0 0 / 50%)");
    }),
    bench("baseline: CSS4 RGB", () => {
      consumed = new BaselineColor("rgb(255 0 0 / 50%)");
    }),
    bench("current: HSL", () => {
      consumed = new Color("hsl(120deg 100% 50% / 25%)");
    }),
    bench("baseline: HSL", () => {
      consumed = new BaselineColor("hsl(120deg 100% 50% / 25%)");
    }),
    bench("current: HWB", () => {
      consumed = new Color("hwb(120deg 0% 50% / 40%)");
    }),
    bench("baseline: HWB", () => {
      consumed = new BaselineColor("hwb(120deg 0% 50% / 40%)");
    }),
    { iterations: 1000, time: 250 },
  );

  expect(consumed).toBeDefined();
  expect(result.get("current: named color")).toBeFasterThan(result.get("baseline: named color"), {
    delta: 0.5,
  });
});

test("compare object initialization performance", { retry: 3 }, async ({ bench }) => {
  const result = await bench.compare(
    bench("current: RGB object", () => {
      consumed = new Color({ r: 255, g: 0, b: 0 });
    }),
    bench("baseline: RGB object", () => {
      consumed = new BaselineColor({ r: 255, g: 0, b: 0 });
    }),
    bench("current: HSL object", () => {
      consumed = new Color({ h: 120, s: 100, l: 50 });
    }),
    bench("baseline: HSL object", () => {
      consumed = new BaselineColor({ h: 120, s: 100, l: 50 });
    }),
    bench("current: HSV object", () => {
      consumed = new Color({ h: 120, s: 100, v: 100 });
    }),
    bench("baseline: HSV object", () => {
      consumed = new BaselineColor({ h: 120, s: 100, v: 100 });
    }),
    bench("current: HWB object", () => {
      consumed = new Color({ h: 120, w: 0, b: 50 });
    }),
    bench("baseline: HWB object", () => {
      consumed = new BaselineColor({ h: 120, w: 0, b: 50 });
    }),
    { iterations: 1000, time: 250 },
  );

  expect(consumed).toBeDefined();
  expect(result.get("current: RGB object")).toBeFasterThan(result.get("baseline: RGB object"), {
    delta: 0.05,
  });
});

test("compare conversion performance", { retry: 3 }, async ({ bench }) => {
  const current = new Color("rgb(39 82 201 / 80%)");
  const baseline = new BaselineColor("rgb(39 82 201 / 80%)");
  const result = await bench.compare(
    bench("current: toRgb", () => {
      consumed = current.toRgb();
    }),
    bench("baseline: toRgb", () => {
      consumed = baseline.toRgb();
    }),
    bench("current: toHsl", () => {
      consumed = current.toHsl();
    }),
    bench("baseline: toHsl", () => {
      consumed = baseline.toHsl();
    }),
    bench("current: toHsv", () => {
      consumed = current.toHsv();
    }),
    bench("baseline: toHsv", () => {
      consumed = baseline.toHsv();
    }),
    bench("current: toHwb", () => {
      consumed = current.toHwb();
    }),
    bench("baseline: toHwb", () => {
      consumed = baseline.toHwb();
    }),
    { iterations: 1000, time: 250 },
  );

  expect(consumed).toBeDefined();
  expect(result.get("current: toRgb")).toBeFasterThan(result.get("baseline: toRgb"), {
    delta: 0.05,
  });
});

test("compare formatting performance", { retry: 3 }, async ({ bench }) => {
  const current = new Color("rgb(39 82 201 / 80%)");
  const baseline = new BaselineColor("rgb(39 82 201 / 80%)");
  const result = await bench.compare(
    bench("current: toString", () => {
      consumed = current.toString();
    }),
    bench("baseline: toString", () => {
      consumed = baseline.toString();
    }),
    bench("current: toRgbString", () => {
      consumed = current.toRgbString();
    }),
    bench("baseline: toRgbString", () => {
      consumed = baseline.toRgbString();
    }),
    bench("current: toHslString", () => {
      consumed = current.toHslString();
    }),
    bench("baseline: toHslString", () => {
      consumed = baseline.toHslString();
    }),
    bench("current: toHex8String", () => {
      consumed = current.toHex8String();
    }),
    bench("baseline: toHex8String", () => {
      consumed = baseline.toHex8String();
    }),
    { iterations: 1000, time: 250 },
  );

  expect(consumed).toBeDefined();
  expect(result.get("current: toString")).toBeFasterThan(result.get("baseline: toString"), {
    delta: 0.05,
  });
});

test("compare manipulation performance", { retry: 3 }, async ({ bench }) => {
  const result = await bench.compare(
    bench("current: manipulation chain", () => {
      consumed = new Color("rgb(39 82 201)")
        .clone()
        .spin(30)
        .lighten(10)
        .saturate(10)
        .setAlpha(0.8);
    }),
    bench("baseline: manipulation chain", () => {
      consumed = new BaselineColor("rgb(39 82 201)")
        .clone()
        .spin(30)
        .lighten(10)
        .saturate(10)
        .setAlpha(0.8);
    }),
    { iterations: 1000, time: 250 },
  );

  expect(consumed).toBeDefined();
  expect(result.get("current: manipulation chain")).toBeFasterThan(
    result.get("baseline: manipulation chain"),
    { delta: 0.05 },
  );
});
