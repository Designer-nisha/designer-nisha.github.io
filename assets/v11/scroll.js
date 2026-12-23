import { Lenis, React } from "./vendor.js";
import { clamp, easeInOut, part, smooth } from "./motion.js";

const WIPE_DOT = 0.16;

function circleCover(e, t, n, r, i) {
  let a = (e, t) => {
    if (i <= 0 || e <= 0 || t <= 0) {
      return 0;
    }
    if (i * i >= e * e + t * t) {
      return e * t;
    }
    let n = Math.sqrt(Math.max(0, i * i - t * t));
    let r = Math.min(e, i);
    let a = e => (e * Math.sqrt(Math.max(0, i * i - e * e)) + i * i * Math.asin(clamp(e / i, -1, 1))) / 2;
    return t * n + a(r) - a(n);
  };
  return (a(n - e, r - t) + a(e, r - t) + a(e, t) + a(n - e, t)) / (n * r);
}

export function coverRadius(e, t, n, r, i) {
  let a = Math.hypot(Math.max(e, n - e), Math.max(t, r - t));
  if (i <= 0) {
    return 0;
  }
  if (i >= 1) {
    return a + 2;
  }
  let o = 0;
  let s = a;
  for (let a = 0; a < 24; a++) {
    let a = (o + s) / 2;
    if (circleCover(e, t, n, r, a) < i) {
      o = a;
    } else {
      s = a;
    }
  }
  return (o + s) / 2;
}

export const wipeCover = e => smooth(part(e, WIPE_DOT, 1));
const wipeWhenCovered = e => WIPE_DOT + 0.84 * (0.5 - Math.sin(Math.asin(1 - 2 * clamp(e)) / 3));
export const LENGTH_SCALE = 0.75;
export const WIPE_SCREENS = 1.75;
const FREE_AREAS = "[data-free], .dial-knob, .smoke";
const TYPING_AREAS = "input, textarea, select, [contenteditable='true'], [contenteditable=''], [role='radiogroup'], [role='slider'], [role='tablist'], [role='listbox'], [role='menu']";

function autoStops(e, t) {
  let n = [];
  let r = [];
  for (let [t, i] of e) {
    let e = clamp(t);
    let a = clamp(i);
    if (a - e >= 0.004) {
      n.push([e, a]);
    } else if (i >= t - 0.001) {
      r.push((e + a) / 2);
    }
  }
  let i = [...new Set(n.flat())].sort((e, t) => e - t);
  let a = [];
  for (let e = 0; e + 1 < i.length; e++) {
    let t = i[e];
    let r = i[e + 1];
    let o = (t + r) / 2;
    let s = n.flatMap(([e, t], n) => e <= o && o <= t ? [n] : []);
    if (s.length) {
      a.push({
        a: t,
        b: r,
        on: s
      });
    }
  }
  let o = (e, t) => e.length < t.length && e.every(e => t.includes(e));
  let s = a.filter((e, n) => {
    let r = a[n - 1];
    let i = a[n + 1];
    return r && r.b === e.a && o(e.on, r.on) || i && i.a === e.b && o(e.on, i.on) ? false : !t.some(t => t >= e.a && t <= e.b);
  });
  let c = [...s.map(e => (e.a + e.b) / 2), ...t, ...r.filter(e => !s.some(t => e >= t.a && e <= t.b) && !t.some(t => Math.abs(t - e) < 0.02))];
  return [...new Set(c.map(e => Math.round(e * 1000) / 1000))].sort((e, t) => e - t);
}

export const scroll = new class {
  vh = 900;
  lenis = null;
  list = [];
  raf = 0;
  lastY = -1;
  dirty = true;
  subs = new Set();
  now = {
    id: "start",
    left: "dark",
    right: "dark",
    bottom: "dark",
    stop: {
      id: "start",
      i: -1,
      n: 0,
      knock: false
    }
  };
  fades = false;
  marks = new Map();
  markId = 0;
  cache = null;
  held = false;
  moving = false;
  queued = 0;
  stepAt = 0;
  moveTimer = 0;
  settleTimer = 0;
  wheel = {
    last: 0,
    abs: 0,
    armed: true,
    acc: 0
  };
  touch = null;
  bar = false;
  start(e) {
    this.stop();
    this.fades = !e;
    if (e) {
      this.lenis = new Lenis({
        lerp: 0.08,
        wheelMultiplier: 0.95,
        anchors: false
      });
    }
    this.moving = false;
    this.queued = 0;
    let t = e => {
      this.lenis?.raf(e);
      this.update();
      this.raf = requestAnimationFrame(t);
    };
    this.raf = requestAnimationFrame(t);
  }
  listen() {
    window.addEventListener("wheel", this.onWheel, {
      capture: true,
      passive: false
    });
    window.addEventListener("touchstart", this.onTouchStart, {
      capture: true,
      passive: true
    });
    window.addEventListener("touchmove", this.onTouchMove, {
      capture: true,
      passive: false
    });
    window.addEventListener("touchend", this.onTouchEnd, {
      capture: true
    });
    window.addEventListener("touchcancel", this.onTouchCancel, {
      capture: true
    });
    window.addEventListener("keydown", this.onKey);
    window.addEventListener("mousedown", this.onDown, {
      capture: true
    });
    window.addEventListener("mouseup", this.onUp, {
      capture: true
    });
  }
  stop() {
    cancelAnimationFrame(this.raf);
    clearTimeout(this.moveTimer);
    clearTimeout(this.settleTimer);
    this.lenis?.destroy();
    this.lenis = null;
    window.removeEventListener("wheel", this.onWheel, {
      capture: true
    });
    window.removeEventListener("touchstart", this.onTouchStart, {
      capture: true
    });
    window.removeEventListener("touchmove", this.onTouchMove, {
      capture: true
    });
    window.removeEventListener("touchend", this.onTouchEnd, {
      capture: true
    });
    window.removeEventListener("touchcancel", this.onTouchCancel, {
      capture: true
    });
    window.removeEventListener("keydown", this.onKey);
    window.removeEventListener("mousedown", this.onDown, {
      capture: true
    });
    window.removeEventListener("mouseup", this.onUp, {
      capture: true
    });
  }
  add(e) {
    this.list.push(e);
    this.list.sort((e, t) => e.el.compareDocumentPosition(t.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    this.changed();
    return () => {
      this.list = this.list.filter(t => t !== e);
      this.changed();
    };
  }
  mark(e, t, n) {
    let r = this.marks.get(e) ?? new Map();
    this.marks.set(e, r);
    let i = ++this.markId;
    r.set(i, [t, n]);
    this.changed();
    return () => {
      r.delete(i);
      this.changed();
    };
  }
  changed() {
    this.cache = null;
    this.dirty = true;
  }
  measure = () => {
    let e = document.getElementById("vh-probe");
    this.vh = e?.offsetHeight || window.innerHeight;
    let t = window.scrollY;
    for (let e of this.list) {
      e.top = e.el.getBoundingClientRect().top + t;
    }
    this.changed();
  };
  stops() {
    if (this.cache) {
      return this.cache;
    }
    let e = [{
      id: this.list[0]?.id ?? "start",
      kind: "top",
      y: 0,
      i: -1,
      n: 0,
      v: 0
    }];
    for (let t of this.list) {
      let n = t.rest ?? autoStops([...(this.marks.get(t.id)?.values() ?? [])], t.stops);
      n.forEach((r, i) => e.push({
        id: t.id,
        kind: "beat",
        y: t.top + (t.pre + t.len * r) * this.vh,
        i,
        n: n.length,
        v: r
      }));
    }
    let t = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    for (let n of e) {
      n.y = Math.round(Math.min(n.y, t));
    }
    e.sort((e, t) => e.y - t.y);
    this.cache = e.filter((t, n) => n === 0 || t.y - e[n - 1].y > 8);
    return this.cache;
  }
  nearest(e) {
    let t = null;
    for (let n of this.stops()) {
      if (!t || Math.abs(n.y - e) < Math.abs(t.y - e)) {
        t = n;
      }
    }
    return t;
  }
  first(e) {
    return this.stops().find(t => t.id === e && t.kind === "beat")?.v ?? 0.02;
  }
  toneBefore(e) {
    let t = this.list.findIndex(t => t.id === e);
    return this.list[t - 1]?.tone ?? "dark";
  }
  covers(e, t, n) {
    if (!e.wipe) {
      return -0.08;
    }
    if (this.fades) {
      return 0.7;
    }
    let r = window.innerWidth;
    let {
      x: i,
      y: a
    } = e.wipe;
    let o = i * 0.01 * r;
    let s = a * 0.01 * this.vh;
    return wipeWhenCovered(circleCover(o, s, r, this.vh, Math.hypot(o - t, s - n)));
  }
  update() {
    let e = window.scrollY;
    if (e === this.lastY && !this.dirty) {
      return;
    }
    this.lastY = e;
    this.dirty = false;
    let t = window.innerWidth;
    let {
      id: n,
      left: r,
      right: i,
      bottom: a
    } = this.now;
    let o = true;
    for (let s of this.list) {
      let c = (e - s.top) / this.vh;
      let l = s.pre ? c / s.pre : c;
      s.t.set(clamp(c, -1, s.pre + s.len + s.post + 1));
      s.enter.set(s.pre ? clamp(l) : 1);
      s.p.set(clamp((c - s.pre) / s.len));
      s.exit.set(clamp((c - s.pre - s.len) / (s.post || 1)));
      if (o || l >= 0.6) {
        n = s.id;
      }
      if (o || l >= this.covers(s, 60, 44)) {
        r = s.tone;
      }
      if (o || l >= this.covers(s, t - 60, 44)) {
        i = s.tone;
      }
      if (o || l >= this.covers(s, t / 2, this.vh - 24)) {
        a = s.tone;
      }
      o = false;
    }
    let s = this.nearest(e);
    let c = this.now.stop;
    let l = s && (s.id !== c.id || s.i !== c.i || s.n !== c.n || s.kind === "knock" !== c.knock) ? {
      id: s.id,
      i: s.i,
      n: s.n,
      knock: s.kind === "knock"
    } : c;
    if (n !== this.now.id || r !== this.now.left || i !== this.now.right || a !== this.now.bottom || l !== c) {
      this.now = {
        id: n,
        left: r,
        right: i,
        bottom: a,
        stop: l
      };
      this.subs.forEach(e => e());
    }
  }
  subscribe = e => {
    this.subs.add(e);
    return () => {
      this.subs.delete(e);
    };
  };
  snapshot = () => this.now;
  order() {
    return this.list.map(e => e.id);
  }
  at(e, t, n) {
    let r = this.list.find(t => t.id === e);
    if (!r) {
      return 0;
    }
    let i = t === "enter" ? n * r.pre : t === "exit" ? r.pre + r.len + n * (r.post || 1) : r.pre + r.len * n;
    return r.top + i * this.vh;
  }
  go(e, t, n = false) {
    let r = this.list.find(t => t.id === e);
    if (!r) {
      return;
    }
    let i = r.top + (r.pre + r.len * (t ?? this.first(e))) * this.vh;
    let a = Math.abs(i - window.scrollY) > this.vh * 6;
    this.queued = 0;
    if (n || !this.lenis) {
      this.lenis?.scrollTo(i, {
        immediate: true,
        force: true
      });
      window.scrollTo({
        top: i,
        behavior: "instant"
      });
    } else {
      this.lenis.scrollTo(i, {
        duration: a ? 2.4 : 1.4,
        easing: e => 1 - (1 - e) ** 4,
        force: true
      });
    }
  }
  step(e) {
    if (this.held) {
      return;
    }
    if (this.moving) {
      this.queued = e;
      return;
    }
    let t = window.scrollY;
    let n = this.stops();
    let r = e > 0 ? n.find(e => e.y > t + 4) : [...n].reverse().find(e => e.y < t - 4);
    if (r) {
      this.stepAt = performance.now();
      this.glide(r.y);
    }
  }
  chapter(e) {
    if (this.held || this.moving) {
      return;
    }
    let t = window.scrollY;
    let n = this.stops();
    let r = this.nearest(t)?.id;
    let i;
    if (e > 0) {
      i = n.find(e => e.y > t + 4 && e.id !== r);
    } else {
      let e = [...n].reverse().find(e => e.y < t - 4 && e.id !== r);
      i = e && n.find(t => t.id === e.id);
    }
    if (i) {
      this.stepAt = performance.now();
      this.glide(i.y);
    }
  }
  glide(e, t = false) {
    clearTimeout(this.moveTimer);
    if (!this.lenis) {
      window.scrollTo({
        top: e,
        behavior: "instant"
      });
      return;
    }
    let n = Math.abs(e - window.scrollY) / this.vh;
    let r = t ? 0.45 : clamp(0.45 + 0.28 * n, 0.5, 1.6);
    this.moving = true;
    let i = () => {
      clearTimeout(this.moveTimer);
      if (!this.moving) return;
      this.moving = false;
      let e = this.queued;
      this.queued = 0;
      if (e) {
        this.step(e);
      }
    };
    this.lenis.scrollTo(e, {
      duration: r,
      easing: easeInOut,
      force: true,
      onComplete: i
    });
    this.moveTimer = window.setTimeout(i, r * 1000 + 160);
  }
  settleSoon() {
    clearTimeout(this.settleTimer);
    this.settleTimer = window.setTimeout(() => {
      if (this.held || this.moving) {
        return;
      }
      let e = this.nearest(window.scrollY);
      if (e && Math.abs(e.y - window.scrollY) > 3) {
        this.glide(e.y, true);
      }
    }, 140);
  }
  onWheel = e => {
    if (this.held || e.ctrlKey) {
      return;
    }
    let t = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? this.vh : 1;
    let n = e.deltaY * t;
    if (Math.abs(n) < Math.abs(e.deltaX * t)) {
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    let r = this.wheel;
    let i = performance.now();
    let a = Math.abs(n);
    let o = i - this.stepAt;
    if (i - r.last > 180 || o > 300 && a > r.abs * 1.6 + 8 || !this.moving && a >= 80 && a >= r.abs && o > 250) {
      r.armed = true;
      r.acc = 0;
    }
    r.last = i;
    r.abs = a;
    if (r.armed && n) {
      if (Math.sign(n) !== Math.sign(r.acc)) {
        r.acc = 0;
      }
      r.acc += n;
      if (!(Math.abs(r.acc) < 24)) {
        r.armed = false;
        r.acc = 0;
        this.step(n > 0 ? 1 : -1);
      }
    }
  };
  onTouchStart = e => {
    if (this.held || e.touches.length !== 1) {
      this.touch = null;
      return;
    }
    let t = e.touches[0];
    let n = !!e.target?.closest?.(FREE_AREAS);
    this.touch = {
      x: t.clientX,
      y: t.clientY,
      t: performance.now(),
      free: n,
      done: false
    };
  };
  onTouchMove = e => {
    let t = this.touch;
    if (!t) {
      return;
    }
    if (e.touches.length !== 1) {
      this.touch = null;
      return;
    }
    if (t.free || (e.cancelable && e.preventDefault(), t.done)) {
      return;
    }
    let n = e.touches[0];
    let r = t.y - n.clientY;
    if (Math.abs(r) > 28 && Math.abs(r) > Math.abs(t.x - n.clientX) * 1.2) {
      t.done = true;
      let e = r > 0 ? 1 : -1;
      if (Math.abs(r) / Math.max(1, performance.now() - t.t) > 2.2) {
        this.chapter(e);
      } else {
        this.step(e);
      }
    }
  };
  onTouchEnd = e => {
    let t = this.touch;
    this.touch = null;
    if (!t || t.done) return;
    if (t.free) {
      return this.settleSoon();
    }
    let n = e.changedTouches[0];
    let r = t.y - n.clientY;
    let i = t.x - n.clientX;
    if (!(Math.abs(r) < Math.abs(i) * 1.2)) {
      if (Math.abs(r) / Math.max(1, performance.now() - t.t) > 0.35 && Math.abs(r) > 16) {
        this.step(r > 0 ? 1 : -1);
      }
    }
  };
  onTouchCancel = () => {
    this.touch = null;
  };
  onKey = e => {
    if (this.held || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) {
      return;
    }
    let t = e.target;
    if (t?.closest?.(TYPING_AREAS)) {
      return;
    }
    let n = 0;
    if (e.key === "ArrowDown" || e.key === "PageDown") {
      n = 1;
    } else if (e.key === "ArrowUp" || e.key === "PageUp") {
      n = -1;
    } else if (e.key === " " || e.key === "Spacebar") {
      if (t?.closest?.("button, [role='button'], summary")) {
        return;
      }
      n = e.shiftKey ? -1 : 1;
    }
    if (n) {
      e.preventDefault();
      this.step(n);
    }
  };
  onDown = e => {
    if (e.clientX >= document.documentElement.clientWidth) {
      this.bar = true;
    }
  };
  onUp = () => {
    if (this.bar) {
      this.bar = false;
      this.settleSoon();
    }
  };
  hold(e) {
    this.held = e;
    this.queued = 0;
    document.documentElement.classList.toggle("is-held", e);
    if (e) {
      this.lenis?.stop();
    } else {
      this.lenis?.start();
    }
  }
}();

export const useNow = () => React.useSyncExternalStore(scroll.subscribe, scroll.snapshot);
