import { expect, test } from "vite-plus/test";
import Color from "~/index";

test("OKLab - parses CSS Color 4 oklab values", () => {
  const red = new Color("oklab(0.627955 0.224863 0.125846)");

  expect(red.ok).toBe(true);
  expect(red.format).toBe("oklab");
  expect(red.toHexString()).toBe("#ff0000");

  const percentage = new Color("oklab(50% 25% -25%)");
  const oklab = percentage.toOklab();

  expect(oklab.l).toBeCloseTo(0.5, 5);
  expect(oklab.a).toBeCloseTo(0.1, 5);
  expect(oklab.b).toBeCloseTo(-0.1, 5);
});

test("OKLab - parses alpha values", () => {
  const color = new Color("oklab(0.5 0.1 -0.1 / 50%)");

  expect(color.ok).toBe(true);
  expect(color.toOklab().l).toBeCloseTo(0.5, 5);
  expect(color.toOklab().a).toBeCloseTo(0.1, 5);
  expect(color.toOklab().b).toBeCloseTo(-0.1, 5);
  expect(color.toOklab().alpha).toBe(0.5);
  expect(color.toOklabString()).toBe("oklab(0.5 0.1 -0.1 / 50%)");
});

test("OKLCH - parses CSS Color 4 oklch values", () => {
  const red = new Color("oklch(0.627955 0.257683 29.233885)");

  expect(red.ok).toBe(true);
  expect(red.format).toBe("oklch");
  expect(red.toHexString()).toBe("#ff0000");

  const percentage = new Color("oklch(50% 25% 29.233885)");
  const oklch = percentage.toOklch();

  expect(oklch.l).toBeCloseTo(0.5, 5);
  expect(oklch.c).toBeCloseTo(0.1, 5);
  expect(oklch.h).toBeCloseTo(29.233885, 4);
});

test("OKLCH - parses hue units and alpha", () => {
  const degrees = new Color("oklch(0.5 0.1 90deg / 0.25)");
  const radians = new Color("oklch(0.5 0.1 1.5707963267948966rad / 25%)");
  const turns = new Color("oklch(0.5 0.1 0.25turn)");
  const gradians = new Color("oklch(0.5 0.1 100grad)");

  expect(degrees.toOklch().l).toBeCloseTo(0.5, 5);
  expect(degrees.toOklch().c).toBeCloseTo(0.1, 5);
  expect(degrees.toOklch().h).toBeCloseTo(90, 5);
  expect(degrees.toOklch().alpha).toBe(0.25);
  expect(radians.toOklch().l).toBeCloseTo(0.5, 5);
  expect(radians.toOklch().c).toBeCloseTo(0.1, 5);
  expect(radians.toOklch().h).toBeCloseTo(90, 5);
  expect(radians.toOklch().alpha).toBe(0.25);
  expect(turns.toOklch().l).toBeCloseTo(0.5, 5);
  expect(turns.toOklch().c).toBeCloseTo(0.1, 5);
  expect(turns.toOklch().h).toBeCloseTo(90, 5);
  expect(turns.toOklch().alpha).toBe(1);
  expect(gradians.toOklch().h).toBeCloseTo(90, 5);
});

test("OKLCH - normalizes powerless hue", () => {
  const gray = new Color("oklab(0.5 0 0)");
  const oklch = gray.toOklch();

  expect(oklch.c).toBeCloseTo(0, 6);
  expect(oklch.h).toBe(0);
  expect(gray.toOklchString()).not.toContain("NaN");
});

test("OKLab and OKLCH - initialize from objects", () => {
  const oklab = new Color({ l: 0.627955, a: 0.224863, b: 0.125846, alpha: 0.5 });
  const oklch = new Color({ l: 0.627955, c: 0.257683, h: 29.233885, alpha: 0.5 });

  expect(oklab.format).toBe("oklab");
  expect(oklab.toRgb()).toEqual({ r: 255, g: 0, b: 0, a: 0.5 });
  expect(oklch.format).toBe("oklch");
  expect(oklch.toRgb()).toEqual({ r: 255, g: 0, b: 0, a: 0.5 });
});

test("OKLab and OKLCH - convert reference colors", () => {
  expect(new Color("#ff0000").toOklab()).toEqual({
    l: 0.6279553606145516,
    a: 0.22486306106597398,
    b: 0.1258462985307351,
    alpha: 1,
  });
  expect(new Color("#ff0000").toOklch()).toEqual({
    l: 0.6279553606145516,
    c: 0.2576833077361567,
    h: 29.233885192342633,
    alpha: 1,
  });
  expect(new Color("#ffffff").toOklab().l).toBeCloseTo(1, 6);
  expect(new Color("#ffffff").toOklch().c).toBeCloseTo(0, 6);
  expect(new Color("#0000ff").toOklch()).toEqual({
    l: 0.4520137183853429,
    c: 0.31321437166460114,
    h: 264.052020638055,
    alpha: 1,
  });
});

test("OKLab and OKLCH - format modern strings", () => {
  const color = new Color("#ff0000");

  expect(color.toOklabString()).toBe("oklab(0.62796 0.22486 0.12585)");
  expect(color.toOklchString()).toBe("oklch(0.62796 0.25768 29.23389deg)");
  expect(new Color("#ff000080").toOklabString()).toBe("oklab(0.62796 0.22486 0.12585 / 50%)");
  expect(new Color("#ff000080").toOklchString()).toBe("oklch(0.62796 0.25768 29.23389deg / 50%)");
  expect(new Color("#ff0000", "oklab").toString()).toBe("oklab(0.62796 0.22486 0.12585)");
  expect(new Color("#ff0000", "oklch").toString()).toBe("oklch(0.62796 0.25768 29.23389deg)");
});

test("OKLab and OKLCH - accept permissive syntax like other formats", () => {
  const comma = new Color("oklab(0.5, 0.1, -0.1)");
  expect(comma.ok).toBe(true);
  expect(comma.format).toBe("oklab");

  const spaced = new Color("oklab 0.5 0.1 -0.1");
  expect(spaced.ok).toBe(true);
  expect(spaced.toRgb()).toEqual(comma.toRgb());

  const spaceAlpha = new Color("oklch(0.5 0.2 30 0.5)");
  expect(spaceAlpha.ok).toBe(true);
  expect(spaceAlpha.toRgb().a).toBe(0.5);
  expect(spaceAlpha.toRgb()).toEqual(new Color("oklch(0.5 0.2 30 / 50%)").toRgb());

  const angle = new Color("oklch(0.5 0.2 0.25turn)");
  expect(angle.ok).toBe(true);
  expect(angle.toRgb()).toEqual(new Color("oklch(0.5 0.2 90)").toRgb());
});

test("OKLab and OKLCH - reject garbage-prefixed strings", () => {
  expect(new Color("xoklab(0.5 0.1 -0.1)").ok).toBe(false);
  expect(new Color("notoklch(0.5 0.2 30)").ok).toBe(false);
});
