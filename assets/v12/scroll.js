/* The only thing that moves the page.
   The page is one long film with stops (see STORY in motion.js). One gesture plays the film to the next stop,
   and always finishes. The scroll position is still the truth: every scene draws itself from where the film is. */

import { React, motionValue } from "./vendor.js";
import { GESTURE, STOPS, STORY, TIME, TOUCH, clamp, easeOut, mix, pace, part, smooth, stopOf } from "./motion.js";

/* The page rests on whole steps of 4px, as the section heights in site.css do: whole pixels at every Windows scaling. */
const wholeStep = y => Math.ceil(y / 4) * 4;

/* ---------- the circle that opens each section ---------- */

/* First a small dot appears, then it opens. Where the page already shows that dot (Glide), it opens at once. */
const WIPE_DOT = 0.16;
const DOT_SIZE = 11;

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

function coverRadius(e, t, n, r, i) {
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

const opensFrom = wipe => wipe.dot ? 0 : WIPE_DOT;

/* The radius of the circle, in px, when a section has opened this far. */
export function wipeRadius(wipe, enter, width, height) {
  const dot = wipe.dot ? 0 : DOT_SIZE * easeOut(part(enter, 0, 0.12));
  return dot + coverRadius(wipe.x * 0.01 * width, wipe.y * 0.01 * height, width, height, smooth(part(enter, opensFrom(wipe), 1)));
}

/* The other way round: how far a section has opened when its circle covers this much of the screen. */
function wipeWhenCovered(wipe, cover) {
  return mix(opensFrom(wipe), 1, 0.5 - Math.sin(Math.asin(1 - 2 * clamp(cover)) / 3));
}
const FADED_IN = { half: 0.7, left: 0.7, right: 0.7, bottom: 0.7 }; // the same moments with reduced motion

export const LENGTH_SCALE = 0.75;
export const WIPE_SCREENS = 1.75;

/* ---------- reading gestures ---------- */

/* Turns the stream of wheel events into gestures. One push on a trackpad, or one roll of a mouse wheel,
   is one gesture, however long it coasts afterwards. Returns 1, -1 or 0 for each event. */
export class WheelReader {
  last = -Infinity;
  dir = 0;
  sum = 0;
  back = 0;
  fired = -Infinity;
  peak = 0;
  low = 0;
  recent = [];
  delay = 0;
  steady = 0;
  begin(dir) {
    this.dir = dir;
    this.sum = 0;
    this.back = 0;
    this.fired = -Infinity;
    this.recent = [];
  }
  /* px per 100 ms, over the time the events really cover. After a stall, many come as one, or in a burst. */
  speed(size, time, gap) {
    const list = this.recent;
    const newest = list[list.length - 1];
    if (newest && gap < 4) {
      newest.size += size;
      newest.time = time;
    } else {
      list.push({ from: newest ? newest.time : time - 100, time, size });
    }
    while (time - list[0].time > 100) {
      list.shift();
    }
    return list.reduce((sum, e) => sum + e.size, 0) / Math.max(time - list[0].from, 100) * 100;
  }
  fire(time, speed) {
    this.fired = time;
    this.peak = this.low = speed;
    this.back = 0;
    return this.dir;
  }
  /* delay: how long the page or its events were held up, in ms. */
  read(delta, time, delay = 0) {
    const dir = Math.sign(delta);
    const size = Math.abs(delta);
    if (!dir) {
      return 0;
    }
    const gap = time - this.last;
    // A gap no longer than the hold-up is the computer's, not the hand's.
    const stalled = gap < Math.max(delay, this.delay) + 30;
    this.last = time;
    this.delay = delay;
    if (gap > GESTURE.quiet && time - this.fired > GESTURE.again && !stalled) {
      this.begin(dir);
    }
    if (dir !== this.dir) {
      // A tiny twitch the other way is noise. A real turn is a new gesture.
      this.back += size;
      if (this.back < GESTURE.wheel) {
        return 0;
      }
      const back = this.back;
      this.begin(dir);
      this.sum = back - size;
    }
    this.back = 0;
    const speed = this.speed(size, time, gap);
    if (this.fired === -Infinity) {
      this.sum += size;
      return this.sum < GESTURE.wheel ? 0 : this.fire(time, speed);
    }
    if (speed >= this.peak) {
      this.peak = this.low = speed;
    }
    if (stalled && gap > 50) {
      this.steady = time + 20; // the rest of a burst is still coming in
    }
    if (time > this.steady) {
      this.low = Math.min(this.low, speed);
    }
    const since = time - this.fired;
    const pushedAgain = since > GESTURE.again && this.low < this.peak * 0.5 && speed > this.low * 1.7 + 60;
    const neverStops = since > GESTURE.endless && speed > this.peak * 0.7;
    return pushedAgain || neverStops ? this.fire(time, speed) : 0;
  }
}

const zoomedIn = () => (window.visualViewport?.scale ?? 1) > 1.01;
const FREE_AREAS = "[data-free], .dial-knob, .smoke";
const TYPING_AREAS = "input, textarea, select, [contenteditable='true'], [contenteditable=''], [role='radiogroup'], [role='slider'], [role='tablist'], [role='listbox'], [role='menu']";

/* ---------- the film ---------- */

export const scroll = new class {
  vw = 1440; // the size of the screen, read once per resize: asking the browser on every frame is slow
  vh = 900;
  list = [];
  knots = []; // where the film is (px) at each moment (ms)
  stopTimes = [];
  opensAt = {}; // the moment each section has just opened
  time = 0;
  y = 0;
  index = 0; // the stop we are on, or left last
  move = null; // the move that is playing now
  next = 0; // one remembered gesture
  still = false; // reduced motion: fade between stops
  held = false; // a menu or a case study is open
  at = motionValue(0); // how far the story has come: 0 is the first stop, 1 the last
  grab = null; // the scroll bar is in the visitor's hand
  bar = { x: 0, top: 0, bottom: 0 }; // where the middle of its thumb can be
  busy = false; // the curtain is travelling
  opening = null; // the opening animation, while it plays
  veil = motionValue(0);
  veilColour = motionValue("#000");
  onLand = () => {};
  onFar = () => {};
  frame = 0;
  tickAt = 0;
  settleTimer = 0;
  nudges = 0; // times the page was moved by something else since it last rested
  wheel = new WheelReader();
  touch = null;
  subs = new Set();
  now = { id: "start", i: 0, n: STORY.start.stops.length, left: "dark", right: "dark", bottom: "dark", bar: "dark" };

  get goal() {
    return this.move ? this.move.to : this.index;
  }

  /* The time of the last stop, so the length of the whole film. */
  get length() {
    return this.stopTimes[STOPS.length - 1];
  }

  /* ----- layout ----- */

  add(scene) {
    this.list.push(scene);
    this.list.sort((a, b) => a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    this.measure();
    return () => {
      this.list = this.list.filter(e => e !== scene);
    };
  }

  /* Called on load and on every size change. Moments stay the same, only pixels change,
     so the visitor keeps their place when a window is resized or a phone is turned. */
  measure = () => {
    if (this.list.length < Object.keys(STORY).length) {
      return;
    }
    this.vh = document.getElementById("vh-probe")?.offsetHeight || window.innerHeight;
    const from = window.scrollY;
    const width = this.vw = window.innerWidth;
    const line = document.querySelector(".bar-line")?.getBoundingClientRect();
    if (line) {
      const half = document.querySelector(".bar-thumb").offsetHeight / 2;
      this.bar = { x: line.left + line.width / 2, top: line.top + half, bottom: line.bottom - half };
    }
    this.knots = [];
    this.stopTimes = [];
    let time = 0;
    for (const scene of this.list) {
      scene.top = scene.el.getBoundingClientRect().top + from;
      scene.open = scene.wipe && {
        half: wipeWhenCovered(scene.wipe, 0.5),
        left: this.reaches(scene.wipe, 60, 44, width),
        right: this.reaches(scene.wipe, width - 60, 44, width),
        bottom: this.reaches(scene.wipe, width / 2, this.vh - 24, width)
      };
      const at = p => scene.top + (scene.pre + scene.len * p) * this.vh;
      const plan = STORY[scene.id];
      time += scene.pre ? TIME.page : 0;
      this.opensAt[scene.id] = time;
      this.knots.push({ y: at(0), time });
      for (const stop of plan.stops) {
        for (const [p, ms] of stop.via ?? []) {
          this.knots.push({ y: at(p), time: time += ms });
        }
        time += stop.ms;
        const rest = wholeStep(at(stop.at[0]));
        this.knots.push({ y: rest, time }, { y: Math.max(rest, at(stop.at[1])), time });
        this.stopTimes.push(time);
      }
      this.knots.push({ y: at(1), time: time += plan.out ?? 0 });
    }
    if (!this.move) {
      this.time = this.stopTimes[this.index];
    }
    this.put();
    this.update();
  };

  /* How far a section must open before its circle reaches a point on the screen. */
  reaches(wipe, px, py, width) {
    const cx = wipe.x * 0.01 * width;
    const cy = wipe.y * 0.01 * this.vh;
    return wipeWhenCovered(wipe, circleCover(cx, cy, width, this.vh, Math.hypot(cx - px, cy - py)));
  }

  yAt(time) {
    const k = this.knots.findIndex(e => e.time >= time);
    if (k <= 0) {
      return this.knots[k < 0 ? this.knots.length - 1 : 0]?.y ?? 0;
    }
    const a = this.knots[k - 1];
    const b = this.knots[k];
    return mix(a.y, b.y, (time - a.time) / (b.time - a.time));
  }

  timeAt(y) {
    const k = this.knots.findIndex(e => e.y >= y);
    if (k <= 0) {
      return this.knots[k < 0 ? this.knots.length - 1 : 0]?.time ?? 0;
    }
    const a = this.knots[k - 1];
    const b = this.knots[k];
    return mix(a.time, b.time, (y - a.y) / (b.y - a.y || 1));
  }

  nearest(time) {
    let best = 0;
    this.stopTimes.forEach((e, i) => {
      if (Math.abs(e - time) < Math.abs(this.stopTimes[best] - time)) {
        best = i;
      }
    });
    return best;
  }

  /* ----- moving ----- */

  /* One gesture. */
  step(dir) {
    if (this.held || this.busy || this.grab) {
      return;
    }
    if (this.opening) {
      this.opening.hurry = true;
      return;
    }
    const move = this.move;
    if (move) {
      if (move.fade) {
        this.next = dir;
      } else if (dir !== move.dir) {
        this.next = 0;
        this.play(move.dir > 0 ? move.to - 1 : move.to + 1);
      } else {
        this.next = dir;
        move.hurry = true;
      }
      return;
    }
    const to = this.index + dir;
    if (to >= 0 && to < STOPS.length) {
      this.play(to);
    }
  }

  play(to, { ms, onSwap } = {}) {
    if (this.still) {
      this.move = { to, dir: Math.sign(to - this.index) || 1, fade: true, spent: 0, rate: 1, onSwap };
      this.veilColour.set(this.list.find(e => e.id === STOPS[to].id)?.background ?? "#000");
    } else {
      const start = this.time;
      const end = this.stopTimes[to];
      this.move = { to, dir: Math.sign(end - start) || 1, start, end, total: Math.max(TIME.shortest, ms ?? Math.abs(end - start)), spent: 0, rate: 1 };
    }
    clearTimeout(this.settleTimer);
    this.wake();
    this.aim();
  }

  /* A control inside a scene was used: go to the stop it stands for. */
  pick(to) {
    if (this.still) {
      this.place(to);
      this.onLand(to);
    } else {
      this.next = 0;
      this.play(to, { ms: TIME.pick });
    }
  }

  /* Go somewhere at once. The curtain hides this. */
  place(to, fromOpening = false) {
    clearTimeout(this.settleTimer);
    if (to) {
      this.opening?.end();
    }
    this.move = null;
    this.next = 0;
    this.index = to;
    this.time = this.stopTimes[to] ?? 0;
    const opens = this.opensAt[STOPS[to].id];
    if (fromOpening && !this.still && STOPS[to].i === 0 && opens < this.time) {
      this.time = opens;
      this.play(to);
    }
    this.put();
    this.update();
    this.aim();
  }

  land() {
    const { to } = this.move;
    this.move = null;
    this.index = to;
    this.time = this.stopTimes[to];
    const next = this.next;
    this.next = 0;
    if (next) {
      this.step(next);
    }
    if (!this.move) {
      this.onLand(to);
    }
  }

  put() {
    this.y = this.yAt(this.time);
    window.scrollTo({ top: this.y, behavior: "instant" });
  }

  wake = () => {
    if (!this.frame) {
      this.tickAt = 0;
      this.frame = requestAnimationFrame(this.tick);
    }
  };

  tick = now => {
    this.frame = 0;
    // A slow frame makes the move a little longer, never a visible leap.
    const dt = this.tickAt ? Math.min(now - this.tickAt, 50) : 16;
    this.tickAt = now;
    const move = this.move;
    if (move) {
      if (move.hurry) {
        move.rate = Math.min(TIME.hurry, move.rate + (TIME.hurry - 1) * dt / TIME.hurryIn);
      }
      move.spent += dt * move.rate;
      if (move.fade) {
        this.fade(move);
      } else {
        const u = clamp(move.spent / move.total);
        this.time = mix(move.start, move.end, pace(u));
        if (u >= 1) {
          this.land();
        }
        this.put();
      }
    } else if (this.grab) {
      if (this.grab.behind) {
        this.follow(dt);
      }
    } else if (Math.abs(window.scrollY - this.y) > 2) {
      this.movedByOthers();
    }
    this.update();
    if ((this.move || this.grab?.behind) && !this.frame) {
      this.frame = requestAnimationFrame(this.tick);
    }
  };

  fade(move) {
    if (move.spent < TIME.fadeOut) {
      this.veil.set(move.spent / TIME.fadeOut);
      return;
    }
    if (!move.swapped) {
      move.swapped = true;
      move.spent = TIME.fadeOut;
      move.onSwap?.();
      this.veil.set(1);
      this.index = move.to;
      this.time = this.stopTimes[move.to];
      this.put();
      return;
    }
    const u = clamp((move.spent - TIME.fadeOut - TIME.fadeHold) / TIME.fadeIn);
    this.veil.set(1 - u);
    if (u >= 1) {
      this.land();
    }
  }

  /* ----- the scroll bar: at is a height on it, 0 at the top and 1 at the bottom ----- */

  stopAt(at) {
    return this.nearest(at * this.length);
  }

  /* It is taken. Whatever was playing stops where it is. */
  take(at) {
    clearTimeout(this.settleTimer);
    this.opening?.end();
    this.grab = { from: this.goal, time: this.time, seen: this.time, behind: false, timer: 0 };
    this.move = null;
    this.next = 0;
    this.veil.set(0);
    this.at.set(at);
  }

  /* It is dragged, and the page follows. */
  drag(at) {
    const { grab } = this;
    if (!grab) {
      return;
    }
    this.at.set(at);
    grab.time = at * this.length;
    if (this.still || TOUCH) {
      grab.timer ||= setTimeout(this.catchUp, TIME.catchUp);
    } else {
      grab.behind = true;
      this.wake();
    }
  }

  /* On phones and with reduced motion only whole stops are shown, and none while the hand is rushing past them:
     the name beside the thumb says where it is. */
  catchUp = () => {
    const { grab } = this;
    if (!grab) {
      return;
    }
    const rushing = Math.abs(grab.time - grab.seen) > TIME.skip;
    const near = this.nearest(grab.time);
    grab.seen = grab.time;
    grab.timer = rushing ? setTimeout(this.catchUp, TIME.catchUp) : 0;
    if (!rushing && near !== this.index) {
      this.place(near);
    }
  };

  /* Everywhere else the film runs under the hand, a moment behind it, so a slow drag looks smooth. */
  follow(dt) {
    const gap = this.grab.time - this.time;
    this.grab.behind = Math.abs(gap) > 1 && Math.abs(gap) < TIME.skip;
    this.time = this.grab.behind ? this.time + gap * (1 - Math.exp(-dt / TIME.follow)) : this.grab.time;
    this.put();
    const near = this.nearest(this.time);
    if (near !== this.index) {
      this.index = near;
      this.aim();
    }
  }

  /* It is let go. The page rests on the nearest stop. A short pull goes on to the next one, as one gesture does. */
  drop() {
    const { from, time, timer } = this.grab;
    const near = this.nearest(time);
    const next = from + Math.sign(time - this.stopTimes[from]);
    const to = near === from && part(time, this.stopTimes[from], this.stopTimes[next]) > 0.15 ? next : near;
    this.grab = null;
    clearTimeout(timer);
    if (!this.still && !TOUCH) {
      this.time = time;
      this.play(to);
    } else if (!this.still && Math.abs(to - this.index) < 2) {
      this.play(to);
    } else {
      this.place(to);
      this.onLand(to);
    }
  }

  /* The bar was pressed beside the thumb, and let go again: go there. Close by, that is the next stop in that direction. */
  jump(at, point) {
    const { from } = this.grab;
    const to = this.stopAt(at);
    this.grab = null;
    if (Math.abs(to - from) < 2) {
      this.play(clamp(from + Math.sign(at * this.length - this.time), 0, STOPS.length - 1));
    } else {
      this.onFar(to, { from: point, color: this.list.find(e => e.id === STOPS[to].id).background });
    }
  }

  /* Find in page, a middle click or a screen reader can move the page too. Follow, then rest on a stop. */
  movedByOthers() {
    if (zoomedIn()) {
      // Someone is looking closer. Stay on this stop while they move around in it.
      this.put();
      return;
    }
    this.y = window.scrollY;
    this.time = this.timeAt(this.y);
    this.nudges++;
    clearTimeout(this.settleTimer);
    this.settleTimer = window.setTimeout(this.settle, GESTURE.settle);
  }

  settle = () => {
    const jumped = this.nudges === 1;
    this.nudges = 0;
    if (this.move || this.busy) {
      return;
    }
    const from = this.index;
    const moved = this.y - this.yAt(this.stopTimes[from]);
    const near = this.nearest(this.time);
    // One long jump to the top of a section: something inside it was found, so open that section.
    const found = jumped && Math.abs(moved) > this.vh && this.list.find(e => Math.abs(this.y - e.top) < this.vh * 0.6);
    if (zoomedIn()) {
      this.play(from);
    } else if (found) {
      this.play(stopOf(found.id));
    } else if (near === from && Math.abs(moved) > 24) {
      this.play(clamp(from + Math.sign(moved), 0, STOPS.length - 1));
    } else {
      this.play(near);
    }
  };

  /* A keyboard visitor reached a button that belongs to another moment: show that moment. */
  show(id, from, to) {
    const now = STOPS[this.goal];
    const fits = ({ at }) => at[1] >= from && at[0] <= to;
    if (now.id === id && fits(now)) {
      this.put(); // already here, or on the way
      return;
    }
    const all = STOPS.map((stop, k) => ({ ...stop, k })).filter(e => e.id === id);
    const best = all.find(fits) ?? all.reduce((a, b) => Math.abs(b.at[0] - from) < Math.abs(a.at[0] - from) ? b : a);
    this.place(best.k);
    this.onLand(best.k);
    // Some browsers bring the button into view themselves, just after this.
    requestAnimationFrame(() => this.move || this.put());
  }

  hold(held) {
    this.held = held;
    this.next = 0;
    document.documentElement.classList.toggle("is-held", held);
  }

  /* ----- telling everyone where we are ----- */

  update() {
    if (!this.list.length) {
      return;
    }
    if (!this.grab) {
      this.at.set(clamp(this.time / this.length));
    }
    let { id, left, right, bottom, bar } = this.now;
    const thumb = mix(this.bar.top, this.bar.bottom, this.at.get());
    this.list.forEach((scene, k) => {
      const screens = (this.y - scene.top) / this.vh;
      const enter = scene.pre ? clamp(screens / scene.pre) : 1;
      scene.enter.set(enter);
      scene.p.set(clamp((screens - scene.pre) / scene.len));
      scene.exit.set(clamp((screens - scene.pre - scene.len) / (scene.post || 1)));
      const open = this.still ? FADED_IN : scene.open;
      if (!k || enter >= open.half) {
        id = scene.id;
      }
      if (!k || enter >= open.left) {
        left = scene.tone;
      }
      if (!k || enter >= open.right) {
        right = scene.tone;
      }
      if (!k || enter >= open.bottom) {
        bottom = scene.tone;
      }
      if (!k || enter >= 1 || enter > 0 && enter >= (this.still ? open.right : this.reaches(scene.wipe, this.bar.x, thumb, this.vw))) {
        bar = scene.tone;
      }
    });
    // One answer to "which section and which stop is this", for the dots, the logo, the menu and the address.
    const near = STOPS[this.nearest(this.time)];
    const n = STORY[id].stops.length;
    const i = near.id === id ? near.i : near.i === 0 ? n - 1 : 0;
    const now = this.now;
    if (id !== now.id || i !== now.i || left !== now.left || right !== now.right || bottom !== now.bottom || bar !== now.bar) {
      this.now = { id, i, n, left, right, bottom, bar };
      this.subs.forEach(e => e());
    }
  }

  /* The stop we are heading for. Things that play by themselves (Glide's dial and phone) start with the step. */
  aim() {
    this.subs.forEach(e => e());
  }

  subscribe = e => {
    this.subs.add(e);
    return () => {
      this.subs.delete(e);
    };
  };
  snapshot = () => this.now;
  target = () => this.goal;

  /* ----- input ----- */

  start(still) {
    this.still = still;
    const on = (target, type, fn, options) => {
      target.addEventListener(type, fn, options);
      return () => target.removeEventListener(type, fn, options);
    };
    const early = { capture: true, passive: false };
    const off = [
      on(window, "wheel", this.onWheel, early),
      on(window, "touchstart", this.onTouchStart, { capture: true, passive: true }),
      on(window, "touchmove", this.onTouchMove, early),
      on(window, "touchend", this.onTouchEnd, { capture: true }),
      on(window, "touchcancel", this.onTouchEnd, { capture: true }),
      on(window, "keydown", this.onKey),
      on(window, "scroll", this.wake, { passive: true })
    ];
    this.update();
    return () => {
      off.forEach(e => e());
      cancelAnimationFrame(this.frame);
      clearTimeout(this.settleTimer);
      this.frame = 0;
      this.veil.set(0);
      if (this.move) {
        this.place(this.move.to);
      }
    };
  }

  onWheel = e => {
    // Leave zooming, sideways scrolling and open menus to the browser.
    if (this.held || e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) {
      return;
    }
    e.preventDefault();
    const px = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? this.vh : 1);
    const now = performance.now();
    const dir = this.wheel.read(px, e.timeStamp, Math.max(now - e.timeStamp, this.beat ? now - this.beat : 0));
    if (!this.beat) {
      this.beat = now;
      requestAnimationFrame(this.onBeat);
    }
    if (dir) {
      this.step(dir);
    }
  };

  /* Runs while wheel events come in, so that a page that was held up can tell. */
  onBeat = now => {
    this.beat = now - this.wheel.last < GESTURE.again ? now : 0;
    if (this.beat) {
      requestAnimationFrame(this.onBeat);
    }
  };

  onTouchStart = e => {
    if (this.held || zoomedIn() || e.touches.length !== 1) {
      this.touch = null;
      return;
    }
    const { clientX: x, clientY: y } = e.touches[0];
    this.touch = { x, y, at: e.timeStamp, free: !!e.target?.closest?.(FREE_AREAS), knob: !!e.target?.closest?.(".dial-knob"), done: false };
  };

  onTouchMove = e => {
    const touch = this.touch;
    if (!touch || e.touches.length !== 1) {
      this.touch = null;
      return;
    }
    const up = touch.y - e.touches[0].clientY;
    const across = touch.x - e.touches[0].clientX;
    // At the very top, a pull down belongs to the browser (reload).
    if (up < 0 && this.index === 0 && !this.move && !touch.free) {
      return;
    }
    if (e.cancelable) {
      e.preventDefault();
    }
    if (!touch.done && !touch.free && Math.abs(up) > GESTURE.swipe && Math.abs(up) > Math.abs(across) * 1.2) {
      touch.done = true;
      this.step(up > 0 ? 1 : -1);
    }
  };

  onTouchEnd = e => {
    const touch = this.touch;
    this.touch = null;
    if (!touch || touch.done || touch.knob || e.type !== "touchend") {
      return;
    }
    const up = touch.y - e.changedTouches[0].clientY;
    const across = touch.x - e.changedTouches[0].clientX;
    const quick = Math.abs(up) / Math.max(1, e.timeStamp - touch.at) > 0.3;
    const far = Math.abs(up) > (touch.free ? 60 : 16);
    // A short flick counts. On the smoke only a quick upright swipe does, so it can still be played with.
    if (quick && far && Math.abs(up) > Math.abs(across) * (touch.free ? 2 : 1.2)) {
      this.step(up > 0 ? 1 : -1);
    }
  };

  onKey = e => {
    if (this.held || this.grab || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.target?.closest?.(TYPING_AREAS)) {
      return;
    }
    const space = e.key === " " || e.key === "Spacebar";
    if (space && e.target?.closest?.("button, [role='button'], summary")) {
      return;
    }
    const dir = e.key === "ArrowDown" || e.key === "PageDown" || space && !e.shiftKey ? 1 : e.key === "ArrowUp" || e.key === "PageUp" || space ? -1 : 0;
    const edge = e.key === "Home" ? 0 : e.key === "End" ? STOPS.length - 1 : -1;
    if (!dir && edge < 0) {
      return;
    }
    e.preventDefault();
    if (e.repeat) {
      return;
    }
    if (dir) {
      this.step(dir);
    } else {
      this.onFar(edge);
    }
  };
}();

export const useGoal = () => React.useSyncExternalStore(scroll.subscribe, scroll.target);
export const useNow = () => React.useSyncExternalStore(scroll.subscribe, scroll.snapshot);
