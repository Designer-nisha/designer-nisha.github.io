export const clamp = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e));
export const mix = (e, t, n) => e + (t - e) * n;
export const part = (e, t, n) => clamp((e - t) / (n - t));
export const smooth = e => e * e * (3 - 2 * e);
export const easeOut = e => 1 - (1 - e) ** 3;
export const easeInOut = e => e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2;

export function seeded(e) {
  let t = e >>> 0;
  return () => {
    t = t + 1831565813 >>> 0;
    let e = t;
    e = Math.imul(e ^ e >>> 15, e | 1);
    return (((e ^= e + Math.imul(e ^ e >>> 7, e | 61)) ^ e >>> 14) >>> 0) / 4294967296;
  };
}

export const isPhone = (e, t) => e <= 760 || e <= 1100 && t >= e;
