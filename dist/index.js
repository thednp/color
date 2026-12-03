/*! Color IIFE v2.0.0 | thednp © 2026 | MIT-License */
"use strict";
var Color = (function () {
  let e = [`transparent`, `currentColor`, `inherit`, `revert`, `initial`],
    t = (e) => {
      let t = Math.floor(e);
      return e - t < 0.5 ? t : Math.round(e);
    },
    n = [
      [`aliceblue`, { r: 240, g: 248, b: 255 }],
      [`antiquewhite`, { r: 250, g: 235, b: 215 }],
      [`aqua`, { r: 0, g: 255, b: 255 }],
      [`aquamarine`, { r: 127, g: 255, b: 212 }],
      [`azure`, { r: 240, g: 255, b: 255 }],
      [`beige`, { r: 245, g: 245, b: 220 }],
      [`bisque`, { r: 255, g: 228, b: 196 }],
      [`black`, { r: 0, g: 0, b: 0 }],
      [`blanchedalmond`, { r: 255, g: 235, b: 205 }],
      [`blue`, { r: 0, g: 0, b: 255 }],
      [`blueviolet`, { r: 138, g: 43, b: 226 }],
      [`brown`, { r: 165, g: 42, b: 42 }],
      [`burlywood`, { r: 222, g: 184, b: 135 }],
      [`cadetblue`, { r: 95, g: 158, b: 160 }],
      [`chartreuse`, { r: 127, g: 255, b: 0 }],
      [`chocolate`, { r: 210, g: 105, b: 30 }],
      [`coral`, { r: 255, g: 127, b: 80 }],
      [`cornflowerblue`, { r: 100, g: 149, b: 237 }],
      [`cornsilk`, { r: 255, g: 248, b: 220 }],
      [`crimson`, { r: 220, g: 20, b: 60 }],
      [`cyan`, { r: 0, g: 255, b: 255 }],
      [`darkblue`, { r: 0, g: 0, b: 139 }],
      [`darkcyan`, { r: 0, g: 139, b: 139 }],
      [`darkgoldenrod`, { r: 184, g: 134, b: 11 }],
      [`darkgray`, { r: 169, g: 169, b: 169 }],
      [`darkgreen`, { r: 0, g: 100, b: 0 }],
      [`darkgrey`, { r: 169, g: 169, b: 169 }],
      [`darkkhaki`, { r: 189, g: 183, b: 107 }],
      [`darkmagenta`, { r: 139, g: 0, b: 139 }],
      [`darkolivegreen`, { r: 85, g: 107, b: 47 }],
      [`darkorange`, { r: 255, g: 140, b: 0 }],
      [`darkorchid`, { r: 153, g: 50, b: 204 }],
      [`darkred`, { r: 139, g: 0, b: 0 }],
      [`darksalmon`, { r: 233, g: 150, b: 122 }],
      [`darkseagreen`, { r: 143, g: 188, b: 143 }],
      [`darkslateblue`, { r: 72, g: 61, b: 139 }],
      [`darkslategray`, { r: 47, g: 79, b: 79 }],
      [`darkslategrey`, { r: 47, g: 79, b: 79 }],
      [`darkturquoise`, { r: 0, g: 206, b: 209 }],
      [`darkviolet`, { r: 148, g: 0, b: 211 }],
      [`deeppink`, { r: 255, g: 20, b: 147 }],
      [`deepskyblue`, { r: 0, g: 191, b: 255 }],
      [`dimgray`, { r: 105, g: 105, b: 105 }],
      [`dimgrey`, { r: 105, g: 105, b: 105 }],
      [`dodgerblue`, { r: 30, g: 144, b: 255 }],
      [`firebrick`, { r: 178, g: 34, b: 34 }],
      [`floralwhite`, { r: 255, g: 250, b: 240 }],
      [`forestgreen`, { r: 34, g: 139, b: 34 }],
      [`fuchsia`, { r: 255, g: 0, b: 255 }],
      [`gainsboro`, { r: 220, g: 220, b: 220 }],
      [`ghostwhite`, { r: 248, g: 248, b: 255 }],
      [`goldenrod`, { r: 218, g: 165, b: 32 }],
      [`gold`, { r: 255, g: 215, b: 0 }],
      [`gray`, { r: 128, g: 128, b: 128 }],
      [`green`, { r: 0, g: 128, b: 0 }],
      [`greenyellow`, { r: 173, g: 255, b: 47 }],
      [`grey`, { r: 128, g: 128, b: 128 }],
      [`honeydew`, { r: 240, g: 255, b: 240 }],
      [`hotpink`, { r: 255, g: 105, b: 180 }],
      [`indianred`, { r: 205, g: 92, b: 92 }],
      [`indigo`, { r: 75, g: 0, b: 130 }],
      [`ivory`, { r: 255, g: 255, b: 240 }],
      [`khaki`, { r: 240, g: 230, b: 140 }],
      [`lavenderblush`, { r: 255, g: 240, b: 245 }],
      [`lavender`, { r: 230, g: 230, b: 250 }],
      [`lawngreen`, { r: 124, g: 252, b: 0 }],
      [`lemonchiffon`, { r: 255, g: 250, b: 205 }],
      [`lightblue`, { r: 173, g: 216, b: 230 }],
      [`lightcoral`, { r: 240, g: 128, b: 128 }],
      [`lightcyan`, { r: 224, g: 255, b: 255 }],
      [`lightgoldenrodyellow`, { r: 250, g: 250, b: 210 }],
      [`lightgray`, { r: 211, g: 211, b: 211 }],
      [`lightgreen`, { r: 144, g: 238, b: 144 }],
      [`lightgrey`, { r: 211, g: 211, b: 211 }],
      [`lightpink`, { r: 255, g: 182, b: 193 }],
      [`lightsalmon`, { r: 255, g: 160, b: 122 }],
      [`lightseagreen`, { r: 32, g: 178, b: 170 }],
      [`lightskyblue`, { r: 135, g: 206, b: 250 }],
      [`lightslategray`, { r: 119, g: 136, b: 153 }],
      [`lightslategrey`, { r: 119, g: 136, b: 153 }],
      [`lightsteelblue`, { r: 176, g: 196, b: 222 }],
      [`lightyellow`, { r: 255, g: 255, b: 224 }],
      [`lime`, { r: 0, g: 255, b: 0 }],
      [`limegreen`, { r: 50, g: 205, b: 50 }],
      [`linen`, { r: 250, g: 240, b: 230 }],
      [`magenta`, { r: 255, g: 0, b: 255 }],
      [`maroon`, { r: 128, g: 0, b: 0 }],
      [`mediumaquamarine`, { r: 102, g: 205, b: 170 }],
      [`mediumblue`, { r: 0, g: 0, b: 205 }],
      [`mediumorchid`, { r: 186, g: 85, b: 211 }],
      [`mediumpurple`, { r: 147, g: 112, b: 219 }],
      [`mediumseagreen`, { r: 60, g: 179, b: 113 }],
      [`mediumslateblue`, { r: 123, g: 104, b: 238 }],
      [`mediumspringgreen`, { r: 0, g: 250, b: 154 }],
      [`mediumturquoise`, { r: 72, g: 209, b: 204 }],
      [`mediumvioletred`, { r: 199, g: 21, b: 133 }],
      [`midnightblue`, { r: 25, g: 25, b: 112 }],
      [`mintcream`, { r: 245, g: 255, b: 250 }],
      [`mistyrose`, { r: 255, g: 228, b: 225 }],
      [`moccasin`, { r: 255, g: 228, b: 181 }],
      [`navajowhite`, { r: 255, g: 222, b: 173 }],
      [`navy`, { r: 0, g: 0, b: 128 }],
      [`oldlace`, { r: 253, g: 245, b: 230 }],
      [`olive`, { r: 128, g: 128, b: 0 }],
      [`olivedrab`, { r: 107, g: 142, b: 35 }],
      [`orange`, { r: 255, g: 165, b: 0 }],
      [`orangered`, { r: 255, g: 69, b: 0 }],
      [`orchid`, { r: 218, g: 112, b: 214 }],
      [`palegoldenrod`, { r: 238, g: 232, b: 170 }],
      [`palegreen`, { r: 152, g: 251, b: 152 }],
      [`paleturquoise`, { r: 175, g: 238, b: 238 }],
      [`palevioletred`, { r: 219, g: 112, b: 147 }],
      [`papayawhip`, { r: 255, g: 239, b: 213 }],
      [`peachpuff`, { r: 255, g: 218, b: 185 }],
      [`peru`, { r: 205, g: 133, b: 63 }],
      [`pink`, { r: 255, g: 192, b: 203 }],
      [`plum`, { r: 221, g: 160, b: 221 }],
      [`powderblue`, { r: 176, g: 224, b: 230 }],
      [`purple`, { r: 128, g: 0, b: 128 }],
      [`rebeccapurple`, { r: 102, g: 51, b: 153 }],
      [`red`, { r: 255, g: 0, b: 0 }],
      [`rosybrown`, { r: 188, g: 143, b: 143 }],
      [`royalblue`, { r: 65, g: 105, b: 225 }],
      [`saddlebrown`, { r: 139, g: 69, b: 19 }],
      [`salmon`, { r: 250, g: 128, b: 114 }],
      [`sandybrown`, { r: 244, g: 164, b: 96 }],
      [`seagreen`, { r: 46, g: 139, b: 87 }],
      [`seashell`, { r: 255, g: 245, b: 238 }],
      [`sienna`, { r: 160, g: 82, b: 45 }],
      [`silver`, { r: 192, g: 192, b: 192 }],
      [`skyblue`, { r: 135, g: 206, b: 235 }],
      [`slateblue`, { r: 106, g: 90, b: 205 }],
      [`slategray`, { r: 112, g: 128, b: 144 }],
      [`slategrey`, { r: 112, g: 128, b: 144 }],
      [`snow`, { r: 255, g: 250, b: 250 }],
      [`springgreen`, { r: 0, g: 255, b: 127 }],
      [`steelblue`, { r: 70, g: 130, b: 180 }],
      [`tan`, { r: 210, g: 180, b: 140 }],
      [`teal`, { r: 0, g: 128, b: 128 }],
      [`thistle`, { r: 216, g: 191, b: 216 }],
      [`tomato`, { r: 255, g: 99, b: 71 }],
      [`turquoise`, { r: 64, g: 224, b: 208 }],
      [`violet`, { r: 238, g: 130, b: 238 }],
      [`wheat`, { r: 245, g: 222, b: 179 }],
      [`white`, { r: 255, g: 255, b: 255 }],
      [`whitesmoke`, { r: 245, g: 245, b: 245 }],
      [`yellow`, { r: 255, g: 255, b: 0 }],
      [`yellowgreen`, { r: 154, g: 205, b: 50 }],
    ],
    r = `deg|rad|grad|turn`,
    i = `[-\\+]?\\d+%?`,
    a = `[-\\+]?\\d*\\.\\d+%?`,
    o = `[-\\+]?\\d*\\.?\\d+(?:${r})?`,
    s = `(?:${a})|(?:${i})`,
    c = `(?:${s})|(?:${o}?)`,
    l = `(?:[,|\\s]+)`,
    u = `(?:[\\s|\\(\\s|\\s\\(\\s]+)?(${c})${l}(${s})${l}(${s})(?:[,|\\/\\s]*)?(${s})?(?:[\\s|\\)\\s]+)?`,
    d = `[-+]?(?:\\d+\\.?\\d*|\\.\\d+)%?`,
    f = `[-+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:${r})?`,
    p = `\\s*(${d})\\s+(${d})\\s+(${d})(?:\\s*\\/\\s*(${d}))?\\s*`,
    m = `\\s*(${d})\\s+(${d})\\s+(${f})(?:\\s*\\/\\s*(${d}))?\\s*`,
    ee = p,
    te = m,
    h = {
      CSS_UNIT: new RegExp(c),
      ANGLES: r,
      CSS_ANGLE: o,
      CSS_INTEGER: i,
      CSS_NUMBER: a,
      CSS_UNIT2: c,
      PERMISSIVE_MATCH: u,
      hwb: RegExp(`hwb${u}`),
      rgb: RegExp(`rgb(?:a)?${u}`),
      hsl: RegExp(`hsl(?:a)?${u}`),
      hsv: RegExp(`hsv(?:a)?${u}`),
      hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
      hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
      hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
      hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
      lab: RegExp(`^lab\\(${ee}\\)`),
      lch: RegExp(`^lch\\(${te}\\)`),
      oklab: RegExp(`oklab\\(${p}\\)`),
      oklch: RegExp(`oklch\\(${m}\\)`),
    },
    ne = (t) => e.includes(t),
    g = (e, t) => typeof e == `object` && !!e && Object.keys(t).every((t) => t in e),
    _ = (e) => `${e}`.includes(`.`) && parseFloat(e) === 1,
    v = (e) => typeof e == `string` && e.includes(`%`),
    y = (e) => !!h.CSS_UNIT.exec(`${e}`),
    b = [`rgb`, `hex`, `hsl`, `hsv`, `hwb`, `lab`, `lch`, `oklab`, `oklch`],
    x = (t) =>
      e.includes(t) || [`#`, ...b].some((e) => t.includes(e)) ? !1 : n.some(([e]) => t === e),
    S = 1e-6,
    re = (e, t) => (Math.abs(e * t - t) < S ? 1 : e < S ? 0 : e),
    C = (e, t) => {
      let n = e;
      return (
        _(e) && (n = `100%`),
        v(n)
          ? Number.parseFloat(n) / 100
          : ((n = typeof n == `number` ? n : Number.parseFloat(n)),
            t === 360
              ? (n = (n < 0 ? (n % t) + t : n > 360 ? n % t : n) / t)
              : ((n = Math.min(t, Math.max(0, n))), (n /= t)),
            re(n, t))
      );
    },
    w = (e) => {
      let t = parseFloat(e);
      return ((Number.isNaN(t) || t < 0 || t > 1) && (t = 1), t);
    },
    T = (e) => Math.min(1, Math.max(0, e)),
    E = (e) => (e.length === 1 ? `0${e}` : String(e)),
    ie = new Map(n.map(([e, t]) => [e, t])),
    ae = (e) => {
      let t = ie.get(e.toLowerCase());
      if (!t) throw Error(`Unknown web colour: ${e}`);
      return { r: t.r, g: t.g, b: t.b };
    },
    D = (e) => parseInt(e, 16),
    O = (e) => D(e) / 255,
    k = (e) => t(e * 255).toString(16),
    A = (e, t, n) => {
      let r = Math.max(e, t, n),
        i = Math.min(e, t, n),
        a = 0,
        o = 0,
        s = (r + i) / 2;
      if (r === i) ((o = 0), (a = 0));
      else {
        let c = r - i;
        ((o = s > 0.5 ? c / (2 - r - i) : c / (r + i)),
          r === e && (a = (t - n) / c + (t < n ? 6 : 0)),
          r === t && (a = (n - e) / c + 2),
          r === n && (a = (e - t) / c + 4),
          (a /= 6));
      }
      return { h: a, s: o, l: s };
    },
    j = (e, t, n) => {
      let r = n;
      return (
        r < 0 && (r += 1),
        r > 1 && --r,
        r < 1 / 6
          ? e + (t - e) * (6 * r)
          : r < 0.5
            ? t
            : r < 2 / 3
              ? e + (t - e) * (2 / 3 - r) * 6
              : e
      );
    },
    M = (e, t, n) => {
      let r = 0,
        i = 0,
        a = 0;
      if (t === 0) ((i = n), (a = n), (r = n));
      else {
        let o = n < 0.5 ? n * (1 + t) : n + t - n * t,
          s = 2 * n - o;
        ((r = j(s, o, e + 1 / 3)), (i = j(s, o, e)), (a = j(s, o, e - 1 / 3)));
      }
      return { r, g: i, b: a };
    },
    N = (e, t, n) => {
      let r = 0,
        i = 0,
        a = Math.min(e, t, n),
        o = Math.max(e, t, n),
        s = 1 - o;
      if (o === a) return { h: 0, w: a, b: s };
      e === a ? ((r = t - n), (i = 3)) : ((r = t === a ? n - e : e - t), (i = t === a ? 5 : 1));
      let c = (i - r / (o - a)) / 6;
      return { h: c === 1 ? 0 : c, w: a, b: s };
    },
    P = (e, t, n) => {
      if (t + n >= 1) {
        let e = t / (t + n);
        return { r: e, g: e, b: e };
      }
      let { r, g: i, b: a } = M(e, 1, 0.5),
        o = 1 - t - n;
      return { r: r * o + t, g: i * o + t, b: a * o + t };
    },
    F = (e, t, n) => {
      let r = Math.max(e, t, n),
        i = Math.min(e, t, n),
        a = 0,
        o = r,
        s = r - i,
        c = r === 0 ? 0 : s / r;
      return (
        r === i
          ? (a = 0)
          : (e === r && (a = (t - n) / s + (t < n ? 6 : 0)),
            t === r && (a = (n - e) / s + 2),
            n === r && (a = (e - t) / s + 4),
            (a /= 6)),
        { h: a, s: c, v: o }
      );
    },
    I = (e, t, n) => {
      let r = e * 6,
        i = t,
        a = n,
        o = Math.floor(r),
        s = r - o,
        c = a * (1 - i),
        l = a * (1 - s * i),
        u = a * (1 - (1 - s) * i),
        d = o % 6,
        f,
        p,
        m;
      switch (d) {
        case 0:
          ((f = a), (p = u), (m = c));
          break;
        case 1:
          ((f = l), (p = a), (m = c));
          break;
        case 2:
          ((f = c), (p = a), (m = u));
          break;
        case 3:
          ((f = c), (p = l), (m = a));
          break;
        case 4:
          ((f = u), (p = c), (m = a));
          break;
        default:
          ((f = a), (p = c), (m = l));
      }
      return { r: f, g: p, b: m };
    },
    L = (e, n, r, i) => {
      let a = [E(t(e).toString(16)), E(t(n).toString(16)), E(t(r).toString(16))];
      return i &&
        a[0].charAt(0) === a[0].charAt(1) &&
        a[1].charAt(0) === a[1].charAt(1) &&
        a[2].charAt(0) === a[2].charAt(1)
        ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0)
        : a.join(``);
    },
    R = (e, n, r, i, a) => {
      let o = [E(t(e).toString(16)), E(t(n).toString(16)), E(t(r).toString(16)), E(k(i))];
      return a &&
        o[0].charAt(0) === o[0].charAt(1) &&
        o[1].charAt(0) === o[1].charAt(1) &&
        o[2].charAt(0) === o[2].charAt(1) &&
        o[3].charAt(0) === o[3].charAt(1)
        ? o[0].charAt(0) + o[1].charAt(0) + o[2].charAt(0) + o[3].charAt(0)
        : o.join(``);
    },
    z = (e) => (e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4),
    B = (e, t, n) => {
      let r = z(e),
        i = z(t),
        a = z(n),
        o = 0.4122214708 * r + 0.5363325363 * i + 0.0514459929 * a,
        s = 0.2119034982 * r + 0.6806995451 * i + 0.1073969566 * a,
        c = 0.0883024619 * r + 0.2817188376 * i + 0.6299787005 * a,
        l = Math.cbrt(o),
        u = Math.cbrt(s),
        d = Math.cbrt(c);
      return {
        l: 0.2104542553 * l + 0.793617785 * u - 0.0040720468 * d,
        a: 1.9779984951 * l - 2.428592205 * u + 0.4505937099 * d,
        b: 0.0259040371 * l + 0.7827717662 * u - 0.808675766 * d,
      };
    },
    oe = ({ l: e, a: t, b: n }) => {
      let r = Math.sqrt(t * t + n * n),
        i = (Math.atan2(n, t) * 180) / Math.PI;
      return (i < 0 && (i += 360), r <= 4e-6 && (i = 0), { l: e, c: r, h: i });
    },
    se = [0.3457 / 0.3585, 1, 0.2958 / 0.3585],
    ce = [
      [1.0479297925449969, 0.022946870601609652, -0.05019226628920524],
      [0.02962780877005599, 0.9904344267538799, -0.017073799063418826],
      [-0.009243040646204504, 0.015055191490298152, 0.7518742814281371],
    ],
    le = [
      [0.41239079926595934, 0.357584339383878, 0.1804807884018343],
      [0.21263900587151027, 0.715168678767756, 0.07219231536073371],
      [0.01933081871559182, 0.11919477979462598, 0.9505321522496607],
    ],
    V = (e, t) => e.map((e) => e.reduce((e, n, r) => e + n * t[r], 0)),
    H = (e, t, n) => {
      let r = V(le, [z(e), z(t), z(n)]),
        i = V(ce, r)
          .map((e, t) => e / se[t])
          .map((e) =>
            e > 0.008856451679035631 ? Math.cbrt(e) : (903.2962962962963 * e + 16) / 116,
          );
      return { l: 116 * i[1] - 16, a: 500 * (i[0] - i[1]), b: 200 * (i[1] - i[2]) };
    },
    ue = ({ l: e, a: t, b: n }) => {
      let r = Math.sqrt(t * t + n * n),
        i = (Math.atan2(n, t) * 180) / Math.PI;
      return (i < 0 && (i += 360), r <= 0.0015 ? { l: e, c: 0, h: 0 } : { l: e, c: r, h: i });
    },
    U = (e) => {
      let t = String(e).trim().toLowerCase();
      if (x(t)) return Object.assign(ae(t), { a: 1, format: `rgb`, ok: !0 });
      if (ne(t)) return { r: 0, g: 0, b: 0, a: t === `transparent` ? 0 : 1, format: `rgb`, ok: !0 };
      let n = h.lab.exec(t);
      if (n) {
        let [, e, t, r, i] = n;
        return { l: e, a: t, b: r, alpha: i ?? 1, format: `lab`, ok: !0 };
      }
      let r = h.lch.exec(t);
      if (r) {
        let [, e, t, n, i] = r;
        return { l: e, c: t, h: n, alpha: i ?? 1, format: `lch`, ok: !0 };
      }
      let i = h.oklab.exec(t);
      if (i) {
        let [, e, t, n, r] = i;
        return { l: e, a: t, b: n, alpha: r ?? 1, format: `oklab`, ok: !0 };
      }
      let a = h.oklch.exec(t);
      if (a) {
        let [, e, t, n, r] = a;
        return { l: e, c: t, h: n, alpha: r ?? 1, format: `oklch`, ok: !0 };
      }
      let [, o, s, c, l] = h.rgb.exec(t) || [];
      return o && s && c
        ? { r: o, g: s, b: c, a: l === void 0 ? 1 : l, format: `rgb`, ok: !0 }
        : (([, o, s, c, l] = h.hsl.exec(t) || []),
          o && s && c
            ? { h: o, s, l: c, a: l === void 0 ? 1 : l, format: `hsl`, ok: !0 }
            : (([, o, s, c, l] = h.hsv.exec(t) || []),
              o && s && c
                ? { h: o, s, v: c, a: l === void 0 ? 1 : l, format: `hsv`, ok: !0 }
                : (([, o, s, c, l] = h.hwb.exec(t) || []),
                  o && s && c
                    ? { h: o, w: s, b: c, a: l === void 0 ? 1 : l, format: `hwb`, ok: !0 }
                    : (([, o, s, c, l] = h.hex8.exec(t) || []),
                      o && s && c && l
                        ? { r: D(o), g: D(s), b: D(c), a: O(l), format: `hex`, ok: !0 }
                        : (([, o, s, c] = h.hex6.exec(t) || []),
                          o && s && c
                            ? { r: D(o), g: D(s), b: D(c), a: 1, format: `hex`, ok: !0 }
                            : (([, o, s, c, l] = h.hex4.exec(t) || []),
                              o && s && c && l
                                ? {
                                    r: D(o + o),
                                    g: D(s + s),
                                    b: D(c + c),
                                    a: O(l + l),
                                    format: `hex`,
                                    ok: !0,
                                  }
                                : (([, o, s, c] = h.hex3.exec(t) || []),
                                  o && s && c
                                    ? {
                                        r: D(o + o),
                                        g: D(s + s),
                                        b: D(c + c),
                                        a: 1,
                                        format: `hex`,
                                        ok: !0,
                                      }
                                    : { r: 0, g: 0, b: 0, a: 1, format: `rgb`, ok: !e })))))));
    },
    de = (e, t, n) => ({ r: C(e, 255), g: C(t, 255), b: C(n, 255) }),
    W = (e) => (e <= 0.0031308 ? e * 12.92 : 1.055 * e ** (1 / 2.4) - 0.055),
    G = ({ l: e, a: t, b: n }) => {
      let r = e + 0.3963377774 * t + 0.2158037573 * n,
        i = e - 0.1055613458 * t - 0.0638541728 * n,
        a = e - 0.0894841775 * t - 1.291485548 * n,
        o = r ** 3,
        s = i ** 3,
        c = a ** 3;
      return {
        r: T(W(4.0767416621 * o - 3.3077115913 * s + 0.2309699292 * c)),
        g: T(W(-1.2684380046 * o + 2.6097574011 * s - 0.3413193965 * c)),
        b: T(W(-0.0041960863 * o - 0.7034186147 * s + 1.707614701 * c)),
      };
    },
    fe = ({ l: e, c: t, h: n }) => {
      let r = (n * Math.PI) / 180;
      return { l: e, a: t * Math.cos(r), b: t * Math.sin(r) };
    },
    pe = [0.3457 / 0.3585, 1, 0.2958 / 0.3585],
    me = [
      [0.955473421488075, -0.02309845494876471, 0.06325924320057072],
      [-0.0283697093338637, 1.0099953980813041, 0.021041441191917323],
      [0.012314014864481998, -0.020507649298898964, 1.330365926242124],
    ],
    he = [
      [3.2409699419045226, -1.537383177570094, -0.4986107602930034],
      [-0.9692436362808796, 1.8759675015077202, 0.04155505740717559],
      [0.05563007969699366, -0.20397695888897652, 1.0569715142428786],
    ],
    K = 216 / 24389,
    q = 24389 / 27,
    J = (e, t) => e.map((e) => e.reduce((e, n, r) => e + n * t[r], 0)),
    Y = ({ l: e, a: t, b: n }) => {
      let r = e / 116,
        i = t / 500,
        a = n / 200,
        o = r + 16 / 116,
        s = o + i,
        c = o - a,
        l = [
          s ** 3 > K ? s ** 3 : (r + i) * (116 / q),
          e > q * K ? ((e + 16) / 116) ** 3 : e / q,
          c ** 3 > K ? c ** 3 : (r - a) * (116 / q),
        ].map((e, t) => e * pe[t]),
        u = J(me, l),
        d = J(he, u);
      return { r: T(W(d[0])), g: T(W(d[1])), b: T(W(d[2])) };
    },
    ge = ({ l: e, c: t, h: n }) => {
      let r = (n * Math.PI) / 180;
      return { l: e, a: t * Math.cos(r), b: t * Math.sin(r) };
    },
    X = (e, t = 1) => {
      let n = `${e}`;
      return n.endsWith(`%`) ? (Number.parseFloat(n) / 100) * t : Number.parseFloat(n);
    },
    Z = (e) => {
      let t = `${e}`.trim().toLowerCase(),
        n = Number.parseFloat(t),
        r = n;
      return (
        t.endsWith(`turn`)
          ? (r = n * 360)
          : t.endsWith(`grad`)
            ? (r = n * 0.9)
            : t.endsWith(`rad`) && (r = (n * 180) / Math.PI),
        ((r % 360) + 360) % 360
      );
    },
    _e = (e) => {
      if (typeof e != `object` || !e) return 1;
      let t = e,
        n = `alpha` in t ? t.alpha : t.a;
      if (!y(n)) return 1;
      let r = n;
      return ((v(r) || parseFloat(`${r}`) > 1) && (r = C(r, 100)), w(r));
    },
    Q = (e, t, n, r) => ({ ...e, a: _e(r), format: t, ok: n }),
    ve = (e) => {
      let t = e,
        n = !1;
      if (
        ((t && typeof t != `string`) || ((t = U(t)), (n = t.ok || n)),
        g(t, { r: 0, g: 0, b: 0 }) && y(t.r) && y(t.g) && y(t.b))
      ) {
        if ([`format`, `ok`, `originalInput`].every((e) => e in t)) return { ...t };
        let { r: e, g: r, b: i } = t,
          a = `format` in t ? t.format : `rgb`;
        return Q(de(e, r, i), a, n, t);
      }
      if (g(t, { h: 0, s: 0, v: 0 }) && y(t.h) && y(t.s) && y(t.v)) {
        let { h: e, s: r, v: i } = t;
        return Q(I(C(e, 360), C(r, 100), C(i, 100)), `hsv`, n, t);
      }
      if (g(t, { h: 0, s: 0, l: 0 }) && y(t.h) && y(t.s) && y(t.l)) {
        let { h: e, s: r, l: i } = t;
        return Q(M(C(e, 360), C(r, 100), C(i, 100)), `hsl`, n, t);
      }
      if (g(t, { h: 0, w: 0, b: 0 }) && y(t.h) && y(t.w) && y(t.b)) {
        let { h: e, w: r, b: i } = t;
        return Q(P(C(e, 360), C(r, 100), C(i, 100)), `hwb`, n, t);
      }
      if (
        g(t, { l: 0, a: 0, b: 0 }) &&
        `format` in t &&
        t.format === `lab` &&
        y(t.l) &&
        y(t.a) &&
        y(t.b)
      ) {
        let { l: e, a: r, b: i } = t;
        return Q(
          Y({ l: Math.min(100, Math.max(0, X(e, 100))), a: X(r, 125), b: X(i, 125) }),
          `lab`,
          n,
          t,
        );
      }
      if (
        g(t, { l: 0, c: 0, h: 0 }) &&
        `format` in t &&
        t.format === `lch` &&
        y(t.l) &&
        y(t.c) &&
        y(t.h)
      ) {
        let { l: e, c: r, h: i } = t;
        return Q(
          Y(ge({ l: Math.min(100, Math.max(0, X(e, 100))), c: Math.max(0, X(r, 150)), h: Z(i) })),
          `lch`,
          n,
          t,
        );
      }
      if (g(t, { l: 0, a: 0, b: 0 }) && y(t.l) && y(t.a) && y(t.b)) {
        let { l: e, a: r, b: i } = t;
        return Q(G({ l: T(X(e)), a: X(r, 0.4), b: X(i, 0.4) }), `oklab`, n, t);
      }
      if (g(t, { l: 0, c: 0, h: 0 }) && y(t.l) && y(t.c) && y(t.h)) {
        let { l: e, c: r, h: i } = t;
        return Q(G(fe({ l: T(X(e)), c: Math.max(0, X(r, 0.4)), h: Z(i) })), `oklch`, n, t);
      }
      return Q({ r: 0, g: 0, b: 0 }, `rgb`, n, t);
    },
    $ = (e, t = 5) => {
      let n = 10 ** t;
      return Math.round((e + 2 ** -52) * n) / n;
    };
  var ye = `2.0.0`;
  return class r {
    static matchers = h;
    static isOnePointZero = _;
    static isPercentage = v;
    static isValidCSSUnit = y;
    static isNonColor = ne;
    static isColorName = x;
    static isColorType = g;
    static pad2 = E;
    static clamp01 = T;
    static bound01 = C;
    static boundAlpha = w;
    static getRGBFromName = ae;
    static convertHexToDecimal = O;
    static convertDecimalToHex = k;
    static rgbToHsl = A;
    static rgbToHex = L;
    static rgbToHsv = F;
    static rgbToHwb = N;
    static rgbaToHex = R;
    static hslToRgb = I;
    static hsvToRgb = I;
    static hueToRgb = j;
    static hwbToRgb = P;
    static parseIntFromHex = D;
    static stringInputToObject = U;
    static inputToRGB = ve;
    static roundPart = t;
    static webColors = n;
    static nonColors = e;
    static version = ye;
    r;
    g;
    b;
    a;
    format;
    ok;
    originalInput;
    constructor(e, t) {
      let n = t && b.includes(t) ? t : ``,
        { r, g: i, b: a, a: o, ok: s, format: c } = ve(e);
      ((this.originalInput = e),
        (this.r = r),
        (this.g = i),
        (this.b = a),
        (this.a = o),
        (this.ok = s),
        (this.format = n || c));
    }
    get isValid() {
      return this.ok;
    }
    get isDark() {
      return this.brightness < 120;
    }
    get luminance() {
      let { r: e, g: t, b: n } = this,
        r = 0,
        i = 0,
        a = 0;
      return (
        (r = e <= 0.03928 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4),
        (i = t <= 0.03928 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4),
        (a = n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4),
        0.2126 * r + 0.7152 * i + 0.0722 * a
      );
    }
    get brightness() {
      let { r: e, g: t, b: n } = this.toRgb();
      return (e * 299 + t * 587 + n * 114) / 1e3;
    }
    get name() {
      let { r: e, g: t, b: r } = this.toRgb(),
        i = n[0][0],
        a = 1 / 0;
      for (let [o, s] of n) {
        let n = ((s.r - e) * 0.3) ** 2 + ((s.g - t) * 0.6) ** 2 + ((s.b - r) * 0.1) ** 2;
        n < a && ((a = n), (i = o));
      }
      return i;
    }
    toRgb() {
      let { r: e, g: n, b: r, a: i } = this;
      return {
        r: t(e * 255 * 100) / 100,
        g: t(n * 255 * 100) / 100,
        b: t(r * 255 * 100) / 100,
        a: t(i * 100) / 100,
      };
    }
    toRgbString() {
      let { r: e, g: n, b: r, a: i } = this.toRgb(),
        a = t(e),
        o = t(n),
        s = t(r);
      return i === 1 ? `rgb(${a}, ${o}, ${s})` : `rgba(${a}, ${o}, ${s}, ${i})`;
    }
    toRgbCSS4String() {
      let { r: e, g: n, b: r, a: i } = this.toRgb();
      return `rgb(${t(e)} ${t(n)} ${t(r)}${i === 1 ? `` : ` / ${t(i * 100)}%`})`;
    }
    toHex(e) {
      let { r: n, g: r, b: i, a } = this,
        o = t(n * 255),
        s = t(r * 255),
        c = t(i * 255),
        l = t(a * 100) / 100;
      return l === 1 ? L(o, s, c, e) : R(o, s, c, l, e);
    }
    toHexString(e) {
      return `#${this.toHex(e)}`;
    }
    toHex8(e) {
      let { r: n, g: r, b: i, a } = this,
        o = t(n * 255),
        s = t(r * 255),
        c = t(i * 255),
        l = t(a * 100) / 100;
      return l === 1 ? L(o, s, c, e) : R(o, s, c, l, e);
    }
    toHex8String(e) {
      return `#${this.toHex8(e)}`;
    }
    toHsv() {
      let { r: e, g: t, b: n, a: r } = this,
        { h: i, s: a, v: o } = F(e, t, n);
      return { h: i, s: a, v: o, a: r };
    }
    toHsl() {
      let { r: e, g: t, b: n, a: r } = this,
        { h: i, s: a, l: o } = A(e, t, n);
      return { h: i, s: a, l: o, a: r };
    }
    toHslString() {
      let { h: e, s: n, l: r, a: i } = this.toHsl();
      return (
        (e = t(e * 360)),
        (n = t(n * 100)),
        (r = t(r * 100)),
        (i = t(i * 100) / 100),
        i === 1 ? `hsl(${e}, ${n}%, ${r}%)` : `hsla(${e}, ${n}%, ${r}%, ${i})`
      );
    }
    toHslCSS4String() {
      let { h: e, s: n, l: r, a: i } = this.toHsl();
      ((e = t(e * 360)), (n = t(n * 100)), (r = t(r * 100)), (i = t(i * 100)));
      let a = i < 100 ? ` / ${t(i)}%` : ``;
      return `hsl(${e}deg ${n}% ${r}%${a})`;
    }
    toHwb() {
      let { r: e, g: t, b: n, a: r } = this,
        { h: i, w: a, b: o } = N(e, t, n);
      return { h: i, w: a, b: o, a: r };
    }
    toHwbString() {
      let { h: e, w: n, b: r, a: i } = this.toHwb();
      ((e = t(e * 360)), (n = t(n * 100)), (r = t(r * 100)), (i = t(i * 100)));
      let a = i < 100 ? ` / ${t(i)}%` : ``;
      return `hwb(${e}deg ${n}% ${r}%${a})`;
    }
    toOklab() {
      let { r: e, g: t, b: n, a: r } = this,
        i = B(e, t, n);
      return { l: i.l, a: i.a, b: i.b, alpha: r };
    }
    toOklch() {
      let { a: e } = this,
        t = oe(B(this.r, this.g, this.b));
      return { l: t.l, c: t.c, h: t.h, alpha: e };
    }
    toOklabString() {
      let { l: e, a: n, b: r } = this.toOklab(),
        i = this.a,
        a = i === 1 ? `` : ` / ${t(i * 100)}%`;
      return `oklab(${$(e)} ${$(n)} ${$(r)}${a})`;
    }
    toOklchString() {
      let { l: e, c: n, h: r } = this.toOklch(),
        i = this.a,
        a = i === 1 ? `` : ` / ${t(i * 100)}%`;
      return `oklch(${$(e)} ${$(n)} ${$(r)}deg${a})`;
    }
    toLab() {
      let { r: e, g: t, b: n, a: r } = this,
        i = H(e, t, n);
      return { l: i.l, a: i.a, b: i.b, alpha: r };
    }
    toLch() {
      let { a: e } = this,
        t = ue(H(this.r, this.g, this.b));
      return { l: t.l, c: t.c, h: t.h, alpha: e };
    }
    toLabString() {
      let { l: e, a: t, b: n } = this.toLab(),
        r = $(this.a, 5),
        i = r === 1 ? `` : ` / ${r}`;
      return `lab(${$(e)} ${$(t)} ${$(n)}${i})`;
    }
    toLchString() {
      let { l: e, c: t, h: n } = this.toLch(),
        r = $(this.a, 5),
        i = r === 1 ? `` : ` / ${r}`;
      return `lch(${$(e)} ${$(t)} ${$(n)}deg${i})`;
    }
    setAlpha(e) {
      return (typeof e == `number` && (this.a = w(e)), this);
    }
    saturate(e) {
      if (typeof e != `number`) return this;
      let { h: t, s: n, l: r } = this.toHsl(),
        { r: i, g: a, b: o } = M(t, T(n + e / 100), r);
      return ((this.r = i), (this.g = a), (this.b = o), this);
    }
    desaturate(e) {
      return typeof e == `number` ? this.saturate(-e) : this;
    }
    greyscale() {
      return this.saturate(-100);
    }
    lighten(e) {
      if (typeof e != `number`) return this;
      let { h: t, s: n, l: r } = this.toHsl(),
        { r: i, g: a, b: o } = M(t, n, T(r + e / 100));
      return ((this.r = i), (this.g = a), (this.b = o), this);
    }
    darken(e) {
      return typeof e == `number` ? this.lighten(-e) : this;
    }
    spin(e) {
      if (typeof e != `number`) return this;
      let { h: t, s: n, l: r } = this.toHsl(),
        { r: i, g: a, b: o } = M(T(((t * 360 + e) % 360) / 360), n, r);
      return ((this.r = i), (this.g = a), (this.b = o), this);
    }
    clone() {
      return new r(this);
    }
    toString(e) {
      let { format: t } = this;
      return t === `hex`
        ? this.toHexString(e)
        : t === `hsl`
          ? this.toHslCSS4String()
          : t === `hwb`
            ? this.toHwbString()
            : t === `oklab`
              ? this.toOklabString()
              : t === `oklch`
                ? this.toOklchString()
                : t === `lab`
                  ? this.toLabString()
                  : t === `lch`
                    ? this.toLchString()
                    : this.toRgbCSS4String();
    }
  };
})();
//# sourceMappingURL=index.js.map
