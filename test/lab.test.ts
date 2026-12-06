import { expect, test } from "vite-plus/test";
import Color from "~/index";

test("Lab - parses CSS Color 4 lab values", () => {
  const blue = new Color("lab(29.568302 68.287365 -112.02971)");

  expect(blue.ok).toBe(true);
  expect(blue.format).toBe("lab");
  expect(blue.toHexString()).toBe("#0000ff");

  const percentage = new Color("lab(50% 8% -8%)");
  const lab = percentage.toLab();

  expect(lab.l).toBeCloseTo(50, 5);
  expect(lab.a).toBeCloseTo(10, 5);
  expect(lab.b).toBeCloseTo(-10, 5);
});

test("Lab - parses alpha values", () => {
  const color = new Color("lab(50 10 -10 / 50%)");

  expect(color.ok).toBe(true);
  expect(color.toLab().alpha).toBe(0.5);
  expect(color.toLabString()).toBe("lab(50 10 -10 / 0.5)");
});

test("LCH - parses CSS Color 4 lch values", () => {
  const blue = new Color("lch(29.568302 131.201448 301.364268)");

  expect(blue.ok).toBe(true);
  expect(blue.format).toBe("lch");
  expect(blue.toHexString()).toBe("#0000ff");

  const percentage = new Color("lch(50% 13.333333% 40.857657)");
  const lch = percentage.toLch();

  expect(lch.l).toBeCloseTo(50, 5);
  expect(lch.c).toBeCloseTo(20, 5);
  expect(lch.h).toBeCloseTo(40.857657, 5);
});

test("LCH - parses hue units and alpha", () => {
  const degrees = new Color("lch(50 20 90deg / 0.25)");
  const radians = new Color("lch(50 20 1.5707963267948966rad / 25%)");
  const turns = new Color("lch(50 20 0.25turn)");
  const gradians = new Color("lch(50 20 100grad)");

  expect(degrees.toLch().alpha).toBe(0.25);
  expect(radians.toLch().alpha).toBe(0.25);
  expect(turns.toLch().alpha).toBe(1);
  expect(degrees.toLch().h).toBeCloseTo(90, 5);
  expect(radians.toLch().h).toBeCloseTo(90, 5);
  expect(turns.toLch().h).toBeCloseTo(90, 5);
  expect(gradians.toLch().h).toBeCloseTo(90, 5);
});

test("Lab and LCH - initialize from objects", () => {
  const lab = new Color({ l: 29.568302, a: 68.287365, b: -112.02971, format: "lab", alpha: 0.5 });
  const lch = new Color({ l: 29.568302, c: 131.201448, h: 301.364268, format: "lch", alpha: 0.5 });

  expect(lab.format).toBe("lab");
  expect(lab.toRgb()).toEqual({ r: 0, g: 0, b: 255, a: 0.5 });
  expect(lch.format).toBe("lch");
  expect(lch.toRgb()).toEqual({ r: 0, g: 0, b: 255, a: 0.5 });
});

test("Lab and LCH - convert reference colors", () => {
  expect(new Color("#0000ff").toLab()).toEqual({
    l: 29.56830197909668,
    a: 68.28736460254686,
    b: -112.0297095251052,
    alpha: 1,
  });
  expect(new Color("#0000ff").toLch().l).toBeCloseTo(29.56830197909668, 10);
  expect(new Color("#0000ff").toLch().c).toBeCloseTo(131.20144808896208, 10);
  expect(new Color("#0000ff").toLch().h).toBeCloseTo(301.3642677330783, 10);
  expect(new Color("#0000ff").toLch().alpha).toBe(1);
  expect(new Color("#ffff00").toLab().l).toBeCloseTo(97.60700786450093, 5);
  expect(new Color("#ffff00").toLch().h).toBeCloseTo(99.57225496716157, 5);
});

test("Lab and LCH - format modern strings", () => {
  const color = new Color("#0000ff");

  expect(color.toLabString()).toBe("lab(29.5683 68.28736 -112.02971)");
  expect(color.toLchString()).toBe("lch(29.5683 131.20145 301.36427deg)");
  expect(new Color("#0000ff80").toLabString()).toBe("lab(29.5683 68.28736 -112.02971 / 0.50196)");
  expect(new Color("#0000ff80").toLchString()).toBe(
    "lch(29.5683 131.20145 301.36427deg / 0.50196)",
  );
  expect(new Color("#0000ff", "lab").toString()).toBe("lab(29.5683 68.28736 -112.02971)");
  expect(new Color("#0000ff", "lch").toString()).toBe("lch(29.5683 131.20145 301.36427deg)");
});

test("Lab and LCH - normalize powerless hue", () => {
  const gray = new Color("lab(50 0 0)");
  const lch = gray.toLch();

  expect(lch.c).toBe(0);
  expect(lch.h).toBe(0);
  expect(gray.toLchString()).toBe("lch(50 0 0deg)");
});

test("Lab - handles CIE Lab near-black transfer branches", () => {
  const black = new Color("lab(0 0 0)");

  expect(black.toRgb()).toEqual({ r: 0, g: 0, b: 0, a: 1 });
  expect(black.toLab().l).toBeCloseTo(0, 5);
  expect(black.toLab().a).toBeCloseTo(0, 5);
  expect(black.toLab().b).toBeCloseTo(0, 5);
});

test("Lab and LCH - accept permissive syntax like other formats", () => {
  const comma = new Color("lab(50, 10, -10)");
  expect(comma.ok).toBe(true);
  expect(comma.format).toBe("lab");

  const spaced = new Color("lab 50 10 -10");
  expect(spaced.ok).toBe(true);
  expect(spaced.toRgb()).toEqual(comma.toRgb());

  const spaceAlpha = new Color("lab(50 10 -10 0.5)");
  expect(spaceAlpha.ok).toBe(true);
  expect(spaceAlpha.toRgb().a).toBe(0.5);

  const commaAlpha = new Color("lch(50, 20, 40, 0.25)");
  expect(commaAlpha.ok).toBe(true);
  expect(commaAlpha.format).toBe("lch");
  expect(commaAlpha.toRgb().a).toBe(0.25);
  expect(commaAlpha.toRgb()).toEqual(new Color("lch(50 20 40 / 25%)").toRgb());

  const angle = new Color("lch(50 20 0.5turn)");
  expect(angle.ok).toBe(true);
  expect(angle.toRgb()).toEqual(new Color("lch(50 20 180deg)").toRgb());
});

test("Lab and LCH - reject garbage-prefixed strings", () => {
  expect(new Color("xlab(50 10 -10)").ok).toBe(false);
  expect(new Color("xlch(50 20 40)").ok).toBe(false);
});
