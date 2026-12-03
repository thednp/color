import { expect, test } from "vite-plus/test";
import Color from "~/index";

test("Modern strings - toString uses CSS Color 4 RGB output", () => {
  expect(new Color("rgb 255 0 0").toString()).toBe("rgb(255 0 0)");
  expect(new Color("rgba(255, 0, 0, 0.5)").toString()).toBe("rgb(255 0 0 / 50%)");
  expect(new Color("rgb 255 0 0 50").toString()).toBe("rgb(255 0 0 / 50%)");
});

test("Modern strings - toString uses CSS Color 4 HSL output", () => {
  expect(new Color("hsl 0 100 50").toString()).toBe("hsl(0deg 100% 50%)");
  expect(new Color("hsla(0, 100%, 50%, 0.5)").toString()).toBe("hsl(0deg 100% 50% / 50%)");
  expect(new Color("hsl 0 100 50 50").toString()).toBe("hsl(0deg 100% 50% / 50%)");
});

test("Modern strings - toString uses CSS Color 4 HWB output", () => {
  expect(new Color("hwb 0 0 0").toString()).toBe("hwb(0deg 0% 0%)");
  expect(new Color("hwb(0deg 0% 0% / 40%)").toString()).toBe("hwb(0deg 0% 0% / 40%)");
});

test("Modern strings - toString keeps hexadecimal output", () => {
  expect(new Color("#ff0000").toString()).toBe("#ff0000");
  expect(new Color("#ff000080").toString()).toBe("#ff000080");
  expect(new Color("#ff0000", "hex").toString(true)).toBe("#f00");
});

test("Modern strings - configured formats use modern defaults", () => {
  expect(new Color("red", "rgb").toString()).toBe("rgb(255 0 0)");
  expect(new Color("red", "hsl").toString()).toBe("hsl(0deg 100% 50%)");
  expect(new Color("red", "hwb").toString()).toBe("hwb(0deg 0% 0%)");
});

test("Modern strings - legacy methods remain available", () => {
  const color = new Color("rgba(255, 0, 0, 0.5)");

  expect(color.toRgbString()).toBe("rgba(255, 0, 0, 0.5)");
  expect(color.toRgbCSS4String()).toBe("rgb(255 0 0 / 50%)");
  expect(color.toHslString()).toBe("hsla(0, 100%, 50%, 0.5)");
  expect(color.toHslCSS4String()).toBe("hsl(0deg 100% 50% / 50%)");
  expect(color.toHwbString()).toBe("hwb(0deg 0% 0% / 50%)");
});
