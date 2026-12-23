import { React, jsxRuntime } from "./vendor.js";
import { seeded } from "./motion.js";

const { jsx } = jsxRuntime;

const DOT_COUNT = typeof window < "u" && window.innerWidth < 760 ? 5200 : 11000;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

export function rgb(e) {
  let t = parseInt(e.slice(1), 16);
  return [t >> 16 & 255, t >> 8 & 255, t & 255];
}

function blankDots() {
  return {
    pos: new Float32Array(DOT_COUNT * 2),
    size: new Float32Array(DOT_COUNT),
    col: new Uint8Array(DOT_COUNT * 4)
  };
}

function setDot(e, t, n, r, i, a, o = 1) {
  e.pos[t * 2] = n;
  e.pos[t * 2 + 1] = r;
  e.size[t] = i;
  e.col[t * 4] = a[0];
  e.col[t * 4 + 1] = a[1];
  e.col[t * 4 + 2] = a[2];
  e.col[t * 4 + 3] = Math.round(o * 255);
}

function shuffled(e) {
  let t = Array.from({
    length: e
  }, (e, t) => t);
  for (let n = e - 1; n > 0; n--) {
    let e = Math.floor(Math.random() * (n + 1));
    [t[n], t[e]] = [t[e], t[n]];
  }
  return t;
}

export function dotDisc(e, t, n = 0, r = 0) {
  let i = blankDots();
  for (let a = 0; a < DOT_COUNT; a++) {
    let o = Math.sqrt(a / DOT_COUNT) * e;
    setDot(i, a, n + Math.cos(a * GOLDEN_ANGLE) * o, r + Math.sin(a * GOLDEN_ANGLE) * o, 1.4, t);
  }
  return i;
}

export function dotSky(e, t, n, r = 0.9) {
  let i = blankDots();
  let a = Math.hypot(e, t) * 0.5;
  for (let e = 0; e < DOT_COUNT; e++) {
    let t = Math.random() * Math.PI * 2;
    let o = Math.random() ** 0.6 * a * 1.05;
    setDot(i, e, Math.cos(t) * o, Math.sin(t) * o, 0.6 + Math.random() * 1.8, n, r * (0.25 + Math.random() * 0.75));
  }
  return i;
}

export function dotDust(e, t, n, r = 0.05) {
  let i = blankDots();
  for (let a = 0; a < DOT_COUNT; a++) {
    let o = Math.random() < r;
    setDot(i, a, (Math.random() - 0.5) * e * 1.1, (Math.random() - 0.5) * t * 1.1, o ? 0.8 + Math.random() * 1.6 : 0, n, o ? 0.25 + Math.random() * 0.5 : 0);
  }
  return i;
}

export function dotsInCircles(e) {
  let t = blankDots();
  let n = shuffled(DOT_COUNT);
  let r = e.reduce((e, t) => e + t.r * t.r, 0);
  let i = 0;
  e.forEach((a, o) => {
    let s = o === e.length - 1 ? DOT_COUNT - i : Math.round(DOT_COUNT * a.r * a.r / r);
    let c = a.r * Math.sqrt(Math.PI / Math.max(s, 1));
    for (let e = 0; e < s && i < DOT_COUNT; e++, i++) {
      let r = a.r * Math.sqrt((e + 0.5) / s);
      setDot(t, n[i], a.x + Math.cos(e * GOLDEN_ANGLE) * r, a.y + Math.sin(e * GOLDEN_ANGLE) * r, c * 1.02, a.c);
    }
  });
  return t;
}

function dotsFromDrawing(e, t, n, r, i = 0.86) {
  let a = document.createElement("canvas");
  let o = Math.min(1, 1600 / e);
  a.width = Math.max(1, Math.round(e * o));
  a.height = Math.max(1, Math.round(t * o));
  let s = a.getContext("2d", {
    willReadFrequently: true
  });
  s.scale(o, o);
  s.translate(e / 2, t / 2);
  n(s);
  let c = s.getImageData(0, 0, a.width, a.height).data;
  let l = 0;
  for (let e = 3; e < c.length; e += 4) {
    if (c[e] > 110) {
      l++;
    }
  }
  let u = blankDots();
  if (!l) {
    return u;
  }
  let d = Math.sqrt(l / (DOT_COUNT * 0.98));
  let f = [];
  let p = 0;
  for (let e = d / 2; e < a.height; e += d * 0.93, p++) {
    for (let t = (p % 2 ? d : d / 2) + 0; t < a.width; t += d * 1.075) {
      let n = (Math.floor(e) * a.width + Math.floor(t)) * 4;
      if (c[n + 3] > 110) {
        f.push(t, e, c[n], c[n + 1], c[n + 2]);
      }
    }
  }
  let m = f.length / 5;
  let h = shuffled(DOT_COUNT);
  for (let n = 0; n < DOT_COUNT; n++) {
    let a = n < m ? n : Math.floor(Math.random() * m);
    let s = r ?? [f[a * 5 + 2], f[a * 5 + 3], f[a * 5 + 4]];
    setDot(u, h[n], f[a * 5] / o - e / 2, f[a * 5 + 1] / o - t / 2, d / o * i * 1.1, s, +(n < m));
  }
  return u;
}

function dotsFromLines(e, t, n, r) {
  return dotsFromDrawing(e, t, e => {
    e.fillStyle = "#fff";
    for (let t of n) {
      e.font = `${t.weight} ${t.size}px "Ysabeau Variable", sans-serif`;
      if ("letterSpacing" in e) {
        e.letterSpacing = `${(t.tracking ?? 0) * t.size}px`;
      }
      e.textAlign = t.align ?? "center";
      e.textBaseline = "alphabetic";
      e.fillText(t.text, t.x, t.y);
    }
  }, r);
}

export function dotsFromWords(e, t, n) {
  let r = e.find(Boolean);
  let i = r?.closest(".scene-view");
  let a = r?.closest(".scene-safe");
  if (!r || !i || !a) {
    return blankDots();
  }
  let o = a.getBoundingClientRect();
  let s = o.width / a.offsetWidth || 1;
  let c = i.offsetWidth;
  let l = i.offsetHeight;
  let u = [];
  let d = document.createElement("canvas").getContext("2d");
  for (let t of e) {
    if (!t) {
      continue;
    }
    let e = getComputedStyle(t);
    let r = parseFloat(e.fontSize);
    let i = n ?? (Number(e.fontWeight) || 400);
    d.font = `${i} ${r}px "Ysabeau Variable", sans-serif`;
    let a = d.measureText("H").fontBoundingBoxAscent;
    let f = document.createTreeWalker(t, NodeFilter.SHOW_TEXT);
    let p = document.createRange();
    for (let e = f.nextNode(); e; e = f.nextNode()) {
      let t = e.nodeValue ?? "";
      for (let n = 0; n < t.length; n++) {
        if (!t[n].trim()) {
          continue;
        }
        p.setStart(e, n);
        p.setEnd(e, n + 1);
        let d = p.getBoundingClientRect();
        u.push({
          text: t[n],
          x: (d.left - o.left) / s - c / 2,
          y: (d.top - o.top) / s + a - l / 2,
          size: r,
          weight: i,
          align: "left",
          tracking: 0
        });
      }
    }
  }
  return dotsFromLines(c, l, u, t);
}

export function dotsFromPhoto(e, t, n, r = 0.03) {
  let i = blankDots();
  let a = document.createElement("canvas");
  a.width = 240;
  a.height = 240;
  let o = a.getContext("2d", {
    willReadFrequently: true
  });
  o.fillStyle = "#fff";
  o.fillRect(0, 0, 240, 240);
  let s = e.naturalWidth;
  o.drawImage(e, 0, e.naturalHeight * r, s, s, 0, 0, 240, 240);
  let c = o.getImageData(0, 0, 240, 240).data;
  let l = (e, t) => {
    let n = (Math.min(239, Math.max(0, Math.floor(t * 240))) * 240 + Math.min(239, Math.max(0, Math.floor(e * 240)))) * 4;
    return (1 - (c[n] * 0.3 + c[n + 1] * 0.59 + c[n + 2] * 0.11) / 255) ** 0.62;
  };
  let u = 0;
  let d = 0;
  for (let e = 0; e < 240; e++) {
    for (let t = 0; t < 240; t++) {
      if (!(Math.hypot(t + 0.5 - 120, e + 0.5 - 120) > 118.2)) {
        d++;
        if (l((t + 0.5) / 240, (e + 0.5) / 240) > 0.1) {
          u++;
        }
      }
    }
  }
  let f = Math.max(u / Math.max(d, 1), 0.05);
  let p = t.d * Math.sqrt(Math.PI / 4 * f / (DOT_COUNT * 0.936 * 0.94));
  let m = shuffled(DOT_COUNT);
  let h = 0;
  for (let e = 0, r = -t.d / 2 + p / 2; r < t.d / 2 && h < DOT_COUNT; r += p * 0.9, e++) {
    for (let a = -t.d / 2 + (e % 2 ? p : p / 2); a < t.d / 2 && h < DOT_COUNT; a += p * 1.04) {
      if (Math.hypot(a, r) > t.d / 2 * 0.985) {
        continue;
      }
      let e = l(a / t.d + 0.5, r / t.d + 0.5);
      if (!(e <= 0.1)) {
        setDot(i, m[h++], t.x + a, t.y + r, e * p * 1.4, n, 1);
      }
    }
  }
  for (; h < DOT_COUNT; h++) {
    setDot(i, m[h], t.x, t.y, 0, n, 0);
  }
  return i;
}

export function platePoints(e, t, n = 7) {
  let r = seeded(n);
  let i = document.createElement("canvas");
  i.width = i.height = 600;
  let a = i.getContext("2d", {
    willReadFrequently: true
  });
  a.translate(300, 300);
  a.font = "1000 200px \"Ysabeau Variable\", sans-serif";
  a.font = `1000 ${96000 / a.measureText(t).width}px "Ysabeau Variable", sans-serif`;
  let o = a.measureText(t);
  a.textAlign = "center";
  a.fillText(t, 0, (o.actualBoundingBoxAscent - o.actualBoundingBoxDescent) / 2);
  let s = a.getImageData(0, 0, 600, 600).data;
  let c = (e, t) => s[(Math.round(t + 300) * 300 * 2 + Math.round(e + 300)) * 4 + 3] > 128;
  let l = [];
  let u = new Map();
  let d = (e, t) => Math.floor((e + 400) / 24) * 1000 + Math.floor((t + 400) / 24);
  let f = [11.2, 9.4, 7.8, 6.3, 5, 3.9];
  let p = [900, 1500, 2600, 5200, 9000, 15000];
  f.forEach((e, t) => {
    for (let n = 0; n < p[t]; n++) {
      let t = r() * Math.PI * 2;
      let n = Math.sqrt(r()) * (300 - e - 2);
      let i = Math.cos(t) * n;
      let a = Math.sin(t) * n;
      let o = e * (0.9 + r() * 0.2);
      let s = c(i, a);
      let f = true;
      for (let e = 0; e < 8 && f; e++) {
        if (c(i + Math.cos(e * Math.PI / 4) * o * 0.72, a + Math.sin(e * Math.PI / 4) * o * 0.72) !== s) {
          f = false;
        }
      }
      if (!f) {
        continue;
      }
      let p = false;
      for (let e = -1; e <= 1 && !p; e++) {
        for (let t = -1; t <= 1 && !p; t++) {
          for (let n of u.get(d(i + e * 24, a + t * 24)) ?? []) {
            if (Math.hypot(n.x - i, n.y - a) < n.r + o + 0.9) {
              p = true;
              break;
            }
          }
        }
      }
      if (p) {
        continue;
      }
      let m = {
        x: i,
        y: a,
        r: o,
        word: s,
        tone: Math.floor(r() * 5)
      };
      l.push(m);
      let h = d(i, a);
      if (!u.has(h)) {
        u.set(h, []);
      }
      u.get(h).push(m);
    }
  });
  return l.map(t => ({
    ...t,
    x: t.x / 300 * e,
    y: t.y / 300 * e,
    r: t.r / 300 * e
  }));
}

export function dotsFromPoints(e, t) {
  let n = blankDots();
  for (let r = 0; r < DOT_COUNT; r++) {
    let i = e[r];
    if (i) {
      setDot(n, r, i.x, i.y, i.r * 2, i.c, i.a ?? 1);
    } else {
      setDot(n, r, t.x, t.y, 0, [0, 0, 0], 0);
    }
  }
  return n;
}

const DOT_VERTEX = `#version 300 es
precision highp float;
in vec2 aFrom, aTo;
in float aSizeA, aSizeB;
in vec4 aColA, aColB, aRand;
uniform vec2 uRes, uPointer;
uniform float uMix, uTime, uSwirl, uStagger, uBreath, uPush, uDpr, uAlpha;
uniform vec2 uOffset;
out vec4 vCol;
void main() {
  float m = clamp(uMix * (1.0 + uStagger) - aRand.x * uStagger, 0.0, 1.0);
  m = m * m * (3.0 - 2.0 * m);
  float s = sin(m * 3.14159265);
  vec2 d = aTo - aFrom;
  vec2 p = mix(aFrom, aTo, m) + vec2(-d.y, d.x) * (aRand.y - 0.5) * uSwirl * s;
  p += vec2(sin(uTime * 0.9 + aRand.z * 6.283), cos(uTime * 0.8 + aRand.w * 6.283)) * (uBreath + s * 7.0);
  p += uOffset;
  vec2 q = p - uPointer;
  float l2 = dot(q, q);
  p += q / (sqrt(l2) + 0.001) * uPush * exp(-l2 / 9000.0);
  gl_Position = vec4(p.x / (uRes.x * 0.5), -p.y / (uRes.y * 0.5), 0.0, 1.0);
  gl_PointSize = max(mix(aSizeA, aSizeB, m), 0.0) * uDpr + 1.0;
  vCol = mix(aColA, aColB, m);
  vCol.a *= uAlpha;
}`;

const DOT_FRAGMENT = `#version 300 es
precision mediump float;
in vec4 vCol;
out vec4 o;
void main() {
  float r = length(gl_PointCoord - 0.5) * 2.0;
  float a = (1.0 - smoothstep(0.72, 1.0, r)) * vCol.a;
  o = vec4(vCol.rgb * a, a);
}`;

export const dots = new class {
  ok = false;
  off = false; // this browser cannot draw them
  canvas = null;
  gl = null;
  prog = null;
  loc = {};
  uni = {};
  rand = null;
  cues = new Set();
  bufs = new Map();
  raf = 0;
  drawn = false;
  px = 99999;
  py = 99999;
  w = 0;
  h = 0;
  dpr = 1;
  attach(e) {
    this.canvas = e;
    let t = e.getContext("webgl2", {
      alpha: true,
      antialias: false,
      depth: false,
      premultipliedAlpha: true
    });
    if (!t) {
      this.off = true;
      return;
    }
    let n = (e, n) => {
      let r = t.createShader(e);
      t.shaderSource(r, n);
      t.compileShader(r);
      return r;
    };
    let r = t.createProgram();
    t.attachShader(r, n(t.VERTEX_SHADER, DOT_VERTEX));
    t.attachShader(r, n(t.FRAGMENT_SHADER, DOT_FRAGMENT));
    t.linkProgram(r);
    if (!t.getProgramParameter(r, t.LINK_STATUS)) {
      this.off = true;
      console.warn("Dots are off:", t.getProgramInfoLog(r));
      return;
    }
    this.gl = t;
    this.prog = r;
    for (let e of ["aFrom", "aTo", "aSizeA", "aSizeB", "aColA", "aColB", "aRand"]) {
      this.loc[e] = t.getAttribLocation(r, e);
    }
    for (let e of ["uRes", "uPointer", "uMix", "uTime", "uSwirl", "uStagger", "uBreath", "uPush", "uDpr", "uOffset", "uAlpha"]) {
      this.uni[e] = t.getUniformLocation(r, e);
    }
    let i = new Float32Array(DOT_COUNT * 4);
    for (let e = 0; e < i.length; e++) {
      i[e] = Math.random();
    }
    this.rand = t.createBuffer();
    t.bindBuffer(t.ARRAY_BUFFER, this.rand);
    t.bufferData(t.ARRAY_BUFFER, i, t.STATIC_DRAW);
    t.enable(t.BLEND);
    t.blendFunc(t.ONE, t.ONE_MINUS_SRC_ALPHA);
    this.ok = true;
    this.resize();
    window.addEventListener("resize", this.resize);
    window.addEventListener("pointermove", this.move, {
      passive: true
    });
    document.addEventListener("pointerleave", this.leave);
    this.raf = requestAnimationFrame(this.tick);
  }
  detach() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener("resize", this.resize);
    window.removeEventListener("pointermove", this.move);
    document.removeEventListener("pointerleave", this.leave);
    for (let e of [...this.bufs.keys()]) {
      this.free(e);
    }
    this.gl = null;
    this.ok = false;
  }
  add(e) {
    this.cues.add(e);
    return () => {
      this.cues.delete(e);
    };
  }
  free(e) {
    let t = e && this.bufs.get(e);
    if (t && this.gl) {
      this.gl.deleteBuffer(t.pos);
      this.gl.deleteBuffer(t.size);
      this.gl.deleteBuffer(t.col);
      this.bufs.delete(e);
    }
  }
  resize = () => {
    if (!this.canvas || !this.gl) {
      return;
    }
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = this.canvas.clientWidth || window.innerWidth;
    this.h = this.canvas.clientHeight || window.innerHeight;
    let e = Math.round(this.w * this.dpr);
    let t = Math.round(this.h * this.dpr);
    if (this.canvas.width !== e || this.canvas.height !== t) {
      this.canvas.width = e;
      this.canvas.height = t;
    }
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  };
  move = e => {
    if (e.pointerType !== "touch") {
      this.px = e.clientX - this.w / 2;
      this.py = e.clientY - this.h / 2;
    }
  };
  leave = () => {
    this.px = this.py = 99999;
  };
  upload(e) {
    let t = this.bufs.get(e);
    if (t) {
      return t;
    }
    let n = this.gl;
    let r = e => {
      let t = n.createBuffer();
      n.bindBuffer(n.ARRAY_BUFFER, t);
      n.bufferData(n.ARRAY_BUFFER, e, n.STATIC_DRAW);
      return t;
    };
    let i = {
      pos: r(e.pos),
      size: r(e.size),
      col: r(e.col)
    };
    this.bufs.set(e, i);
    return i;
  }
  bind(e, t, n, r, i = false) {
    let a = this.gl;
    let o = this.loc[e];
    if (!(o < 0)) {
      a.bindBuffer(a.ARRAY_BUFFER, t);
      a.enableVertexAttribArray(o);
      a.vertexAttribPointer(o, n, r ?? a.FLOAT, i, 0, 0);
    }
  }
  tick = e => {
    this.raf = requestAnimationFrame(this.tick);
    let t = this.gl;
    if (!t) {
      return;
    }
    let n = [];
    for (let t of this.cues) {
      let r = t(e);
      if (r && r.alpha > 0.003) {
        n.push(r);
      }
    }
    if (!n.length) {
      this.drawn &&= (t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT), false);
      return;
    }
    this.drawn = true;
    t.clearColor(0, 0, 0, 0);
    t.clear(t.COLOR_BUFFER_BIT);
    t.useProgram(this.prog);
    let r = this.uni;
    t.uniform2f(r.uRes, this.w, this.h);
    t.uniform2f(r.uPointer, this.px, this.py);
    t.uniform1f(r.uTime, e / 1000);
    t.uniform1f(r.uDpr, this.dpr);
    this.bind("aRand", this.rand, 4);
    for (let e of n) {
      let n = this.upload(e.from);
      let i = this.upload(e.to);
      this.bind("aFrom", n.pos, 2);
      this.bind("aTo", i.pos, 2);
      this.bind("aSizeA", n.size, 1);
      this.bind("aSizeB", i.size, 1);
      this.bind("aColA", n.col, 4, t.UNSIGNED_BYTE, true);
      this.bind("aColB", i.col, 4, t.UNSIGNED_BYTE, true);
      t.uniform1f(r.uMix, e.mix);
      t.uniform1f(r.uAlpha, e.alpha);
      t.uniform1f(r.uSwirl, e.swirl ?? 0.6);
      t.uniform1f(r.uStagger, e.stagger ?? 0.5);
      t.uniform1f(r.uBreath, e.breath ?? 0.5);
      t.uniform1f(r.uPush, e.push ?? 0);
      t.uniform2f(r.uOffset, e.offsetX ?? 0, e.offsetY ?? 0);
      t.drawArrays(t.POINTS, 0, DOT_COUNT);
    }
  };
}();

export function DotCanvas() {
  let e = React.useRef(null);
  React.useEffect(() => {
    if (e.current) {
      dots.attach(e.current);
      return () => dots.detach();
    }
  }, []);
  return jsx("canvas", {
    ref: e,
    className: "dot-canvas",
    "aria-hidden": "true"
  });
}

export function useDotShapes(e, t) {
  let n = React.useRef(null);
  React.useEffect(() => {
    let t = 0;
    t = requestAnimationFrame(() => {
      let t = n.current;
      n.current = dots.ok ? e() : null;
      if (t) {
        for (let e of Object.values(t)) {
          dots.free(e);
        }
      }
    });
    return () => cancelAnimationFrame(t);
  }, t);
  React.useEffect(() => () => {
    if (n.current) {
      for (let e of Object.values(n.current)) {
        dots.free(e);
      }
    }
    n.current = null;
  }, []);
  return n;
}

export function useDots(e) {
  let t = React.useRef(e);
  t.current = e;
  let n = React.useMemo(() => e => t.current(e), []);
  React.useEffect(() => dots.add(n), [n]);
}
