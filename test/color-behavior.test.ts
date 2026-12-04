import { expect, test } from "vite-plus/test";
import Color from "~/index";
import getRGBFromName from "~/util/getRGBFromName";
import rgbToHsl, { rgbToHsla } from "~/convert/rgbToHsl";
import rgbToHsv, { rgbToHsva } from "~/convert/rgbToHsv";
import rgbToHwb, { rgbToHwba } from "~/convert/rgbToHwb";

test("Behavior - benchmarked string parsing remains unchanged", () => {
  const named = new Color("rebeccapurple");
  expect(named.ok).toBe(true);
  expect(named.format).toBe("rgb");
  expect(named.toRgb()).toEqual({ r: 102, g: 51, b: 153, a: 1 });

  const hex = new Color("#ff000080");
  expect(hex.ok).toBe(true);
  expect(hex.format).toBe("hex");
  expect(hex.toRgb()).toEqual({ r: 255, g: 0, b: 0, a: 0.5 });

  const rgb = new Color("rgb(255 0 0 / 50%)");
  expect(rgb.ok).toBe(true);
  expect(rgb.format).toBe("rgb");
  expect(rgb.toRgb()).toEqual({ r: 255, g: 0, b: 0, a: 0.5 });

  const hsl = new Color("hsl(120deg 100% 50% / 25%)");
  expect(hsl.ok).toBe(true);
  expect(hsl.format).toBe("hsl");
  expect(hsl.toRgb()).toEqual({ r: 0, g: 255, b: 0, a: 0.25 });

  const hwb = new Color("hwb(120deg 0% 50% / 40%)");
  expect(hwb.ok).toBe(true);
  expect(hwb.format).toBe("hwb");
  expect(hwb.toRgb()).toEqual({ r: 0, g: 127.5, b: 0, a: 0.4 });
});

test("Behavior - benchmarked object initialization remains unchanged", () => {
  expect(new Color({ r: 255, g: 0, b: 0 }).toRgb()).toEqual({ r: 255, g: 0, b: 0, a: 1 });
  expect(new Color({ h: 120, s: 100, l: 50 }).toRgb()).toEqual({ r: 0, g: 255, b: 0, a: 1 });
  expect(new Color({ h: 60, s: 100, v: 100 }).toRgb()).toEqual({ r: 255, g: 255, b: 0, a: 1 });
  expect(new Color({ h: 120, s: 100, v: 100 }).toRgb()).toEqual({ r: 0, g: 255, b: 0, a: 1 });
  expect(new Color({ h: 180, s: 100, v: 100 }).toRgb()).toEqual({ r: 0, g: 255, b: 255, a: 1 });
  expect(new Color({ h: 120, w: 0, b: 50 }).toRgb()).toEqual({ r: 0, g: 127.5, b: 0, a: 1 });
});

test("Behavior - conversion objects remain unchanged", () => {
  const color = new Color("rgb(39 82 201 / 80%)");

  expect(color.toRgb()).toEqual({ r: 39, g: 82, b: 201, a: 0.8 });
  expect(color.toHsl()).toEqual({
    h: 0.6224279835390947,
    s: 0.6749999999999999,
    l: 0.47058823529411764,
    a: 0.8,
  });
  expect(color.toHsv()).toEqual({
    h: 0.6224279835390947,
    s: 0.8059701492537313,
    v: 0.788235294117647,
    a: 0.8,
  });
  expect(color.toHwb()).toEqual({
    h: 0.6224279835390947,
    w: 0.15294117647058825,
    b: 0.21176470588235297,
    a: 0.8,
  });
});

test("Behavior - formatting remains unchanged", () => {
  const color = new Color("rgb(39 82 201 / 80%)");

  expect(color.toString()).toBe("rgb(39 82 201 / 80%)");
  expect(color.toRgbString()).toBe("rgba(39, 82, 201, 0.8)");
  expect(color.toRgbCSS4String()).toBe("rgb(39 82 201 / 80%)");
  expect(color.toHslString()).toBe("hsla(224, 68%, 47%, 0.8)");
  expect(color.toHslCSS4String()).toBe("hsl(224deg 68% 47% / 80%)");
  expect(color.toHwbString()).toBe("hwb(224deg 15% 21% / 80%)");
  expect(color.toHex8String()).toBe("#2752c9cc");
});

test("Behavior - manipulation remains unchanged", () => {
  const color = new Color("rgb(39 82 201)").clone().spin(30).lighten(10).saturate(10).setAlpha(0.8);

  expect(color.toRgb()).toEqual({ r: 100.45, g: 60.64, b: 230.36, a: 0.8 });
  expect(color.format).toBe("rgb");
});

test("Behavior - invalid input remains unchanged", () => {
  const color = new Color("wombat");

  expect(color.ok).toBe(false);
  expect(color.toRgb()).toEqual({ r: 0, g: 0, b: 0, a: 1 });
});

test("Behavior - unrecognized object input returns invalid black", () => {
  const color = new Color({} as never);

  expect(color.ok).toBe(false);
  expect(color.format).toBe("rgb");
  expect(color.toRgb()).toEqual({ r: 0, g: 0, b: 0, a: 1 });
});

test("Behavior - unrecognized primitive input returns invalid black", () => {
  const color = new Color(42 as never);

  expect(color.ok).toBe(false);
  expect(color.format).toBe("rgb");
  expect(color.toRgb()).toEqual({ r: 0, g: 0, b: 0, a: 1 });
});

test("Behavior - web color lookup remains unchanged", () => {
  expect(new Color("rgb(255, 255, 255)").name).toBe("white");
  expect(new Color("rgb(0, 0, 0)").name).toBe("black");
  expect(new Color("rgb(39, 82, 201)").name).toBe("darkslategray");
  expect(new Color("rgb(99, 39, 201)").name).toBe("rebeccapurple");
  expect(getRGBFromName("rebeccapurple")).toEqual(getRGBFromName("REBECCAPURPLE"));
});

test("Behavior - RGB conversion helpers preserve optional alpha shapes", () => {
  const callHsl = (rgb: readonly number[], alpha?: number) =>
    alpha === undefined
      ? rgbToHsl(rgb[0], rgb[1], rgb[2])
      : rgbToHsla(rgb[0], rgb[1], rgb[2], alpha);
  const callHsv = (rgb: readonly number[], alpha?: number) =>
    alpha === undefined
      ? rgbToHsv(rgb[0], rgb[1], rgb[2])
      : rgbToHsva(rgb[0], rgb[1], rgb[2], alpha);
  const callHwb = (rgb: readonly number[], alpha?: number) =>
    alpha === undefined
      ? rgbToHwb(rgb[0], rgb[1], rgb[2])
      : rgbToHwba(rgb[0], rgb[1], rgb[2], alpha);

  for (const alpha of [undefined, 1] as const) {
    expect(callHsl([0, 0, 0], alpha)).toEqual(
      alpha === undefined ? { h: 0, s: 0, l: 0 } : { h: 0, s: 0, l: 0, a: alpha },
    );
    expect(callHsl([1, 0, 0], alpha)).toEqual(
      alpha === undefined ? { h: 0, s: 1, l: 0.5 } : { h: 0, s: 1, l: 0.5, a: alpha },
    );
    expect(callHsl([0, 1, 0], alpha)).toEqual(
      alpha === undefined ? { h: 1 / 3, s: 1, l: 0.5 } : { h: 1 / 3, s: 1, l: 0.5, a: alpha },
    );
    expect(callHsl([0, 0, 1], alpha)).toEqual(
      alpha === undefined ? { h: 2 / 3, s: 1, l: 0.5 } : { h: 2 / 3, s: 1, l: 0.5, a: alpha },
    );

    expect(callHsv([0, 0, 0], alpha)).toEqual(
      alpha === undefined ? { h: 0, s: 0, v: 0 } : { h: 0, s: 0, v: 0, a: alpha },
    );
    expect(callHsv([1, 0, 0], alpha)).toEqual(
      alpha === undefined ? { h: 0, s: 1, v: 1 } : { h: 0, s: 1, v: 1, a: alpha },
    );
    expect(callHsv([0, 1, 0], alpha)).toEqual(
      alpha === undefined ? { h: 1 / 3, s: 1, v: 1 } : { h: 1 / 3, s: 1, v: 1, a: alpha },
    );
    expect(callHsv([0, 0, 1], alpha)).toEqual(
      alpha === undefined ? { h: 2 / 3, s: 1, v: 1 } : { h: 2 / 3, s: 1, v: 1, a: alpha },
    );

    expect(callHwb([0, 0, 0], alpha)).toEqual(
      alpha === undefined ? { h: 0, w: 0, b: 1 } : { h: 0, w: 0, b: 1, a: alpha },
    );
    expect(callHwb([1, 1, 1], alpha)).toEqual(
      alpha === undefined ? { h: 0, w: 1, b: 0 } : { h: 0, w: 1, b: 0, a: alpha },
    );
    expect(callHwb([1, 0, 0], alpha)).toEqual(
      alpha === undefined ? { h: 0, w: 0, b: 0 } : { h: 0, w: 0, b: 0, a: alpha },
    );
    expect(callHwb([0, 1, 0], alpha)).toEqual(
      alpha === undefined ? { h: 1 / 3, w: 0, b: 0 } : { h: 1 / 3, w: 0, b: 0, a: alpha },
    );
    expect(callHwb([0, 0, 1], alpha)).toEqual(
      alpha === undefined ? { h: 2 / 3, w: 0, b: 0 } : { h: 2 / 3, w: 0, b: 0, a: alpha },
    );
  }

  expect(rgbToHsl(1, 0.2, 0)).toEqual({ h: 1 / 30, s: 1, l: 0.5 });
  expect(rgbToHsla(1, 0.2, 0, 0.5)).toEqual({ h: 1 / 30, s: 1, l: 0.5, a: 0.5 });
  expect(rgbToHsl(1, 0, 1)).toEqual({ h: 5 / 6, s: 1, l: 0.5 });
  expect(rgbToHsla(1, 0, 1, 0.5)).toEqual({ h: 5 / 6, s: 1, l: 0.5, a: 0.5 });
  expect(rgbToHsl(1, 0.2, 0.4)).toEqual({ h: 23 / 24, s: 1, l: 0.6 });
  expect(rgbToHsla(1, 0.2, 0.4, 0.5)).toEqual({ h: 23 / 24, s: 1, l: 0.6, a: 0.5 });

  expect(rgbToHsv(1, 0, 1)).toEqual({ h: 5 / 6, s: 1, v: 1 });
  expect(rgbToHsva(1, 0, 1, 0.5)).toEqual({ h: 5 / 6, s: 1, v: 1, a: 0.5 });

  expect(rgbToHwb(1, 1, 0)).toEqual({ h: 1 / 6, w: 0, b: 0 });
  expect(rgbToHwba(1, 1, 0, 0.5)).toEqual({ h: 1 / 6, w: 0, b: 0, a: 0.5 });
});

test("Behavior - web color lookup does not mutate shared data", () => {
  const expected = { r: 102, g: 51, b: 153 };

  expect(getRGBFromName("rebeccapurple")).toEqual(expected);
  new Color("rebeccapurple");
  expect(getRGBFromName("rebeccapurple")).toEqual(expected);
  expect(() => getRGBFromName("notacolor")).toThrowError("Unknown web colour: notacolor");
});
