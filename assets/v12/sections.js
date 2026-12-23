import { AnimatePresence, React, animate, cn, motion, useAnimationFrame, useMotionTemplate, useMotionValue, useMotionValueEvent, useSpring, useTransform, jsxRuntime } from "./vendor.js";
import { EASE, OPENING, SPRING, STAGGER, TIME, clamp, easeInOut, easeOut, isPhone, mix, part, seeded, smooth, stopOf, weight } from "./motion.js";
import { useSettings } from "./settings.js";
import { aboutWords, endWords, giottusWords, glideWords, helloWords, links, metroWords, moreWords, person, projectById, projects, sancharWords, skills, tokenWords } from "./words.js";
import { dots, dotDisc, dotDust, dotSky, dotsFromPhoto, dotsFromPoints, dotsFromWords, dotsInCircles, platePoints, rgb, useDotShapes, useDots } from "./dots.js";
import { scroll, useGoal } from "./scroll.js";
import { travelTo } from "./go.js";
import { Beat, DotButton, Narration, Phone, Scene, VisionSwitch, WeightText, nJoined, nPoints, useFontsReady, useScene, useViewport } from "./parts.js";
import { Smoke } from "./smoke.js";

const { Fragment, jsx, jsxs } = jsxRuntime;

const HeroLight = React.lazy(() => import("./shader-animation.js"));
const WHITE = [255, 255, 255];

export function Hello() {
  return jsx(Scene, {
    id: "start",
    label: "Hello",
    tone: "dark",
    len: 2.7,
    covered: true,
    background: "#000",
    children: jsx(HelloScene, {})
  });
}

function endOpening(opening) {
  opening.done = true;
  scroll.opening = null;
  hideFirstDot();
}

// The dot in index.html stands in until the page can draw its own.
const hideFirstDot = () => document.documentElement.classList.add("is-ready");

function HelloScene() {
  let {
    still: e
  } = useSettings();
  let {
    p: t,
    exit: n
  } = useScene();
  let r = useFontsReady();
  let i = useViewport();
  let a = React.useRef(null);
  let o = React.useRef(null);
  let s = React.useRef(null);
  let c = useMotionValue(0);
  let l = useMotionValue(0);
  let u = useMotionValue(0);
  let d = useMotionValue(0);
  let f = useMotionValue(0);
  let p = useMotionValue(1);
  let m = useTransform(t, [0, 0.05], [1, 0]);
  let h = useTransform([d, t], ([e, t]) => e * (1 - part(t, 0.08, 0.17)));
  let g = useTransform([d, m], ([e, t]) => e * t);
  let _ = useDotShapes(() => {
    let e = a.current?.closest(".scene-view");
    if (!r || !e) {
      return null;
    }
    let t = e.offsetWidth;
    let n = e.offsetHeight;
    return {
      dot: dotDisc(11, WHITE, 0, (a.current.closest(".scene-safe").offsetHeight - n) / 2),
      sky: dotSky(t, n, WHITE),
      name: dotsFromWords([a.current], WHITE),
      hard: dotsFromWords([o.current], WHITE),
      easy: dotsFromWords([s.current], WHITE)
    };
  }, [r, i]);
  let v = React.useRef(null);
  let y = React.useRef(null);
  React.useLayoutEffect(() => {
    // The opening plays once, only on a fresh visit to the first screen. scroll.js holds the first gesture until it ends.
    let play = () => {
      v.current = {
        t: 0,
        last: 0,
        hurry: false,
        done: false
      };
      scroll.opening = v.current;
    };
    if (!v.current) {
      play();
      if (e || scroll.index || window.location.hash.length > 1) {
        endOpening(v.current);
      }
    } else if (e) {
      endOpening(v.current);
    }
    let t = () => {
      if (!e) {
        play();
      }
    };
    window.addEventListener("nisha:replay", t);
    return () => window.removeEventListener("nisha:replay", t);
  }, [e]);
  useAnimationFrame(e => {
    let i = _.current;
    let a = v.current;
    let o = t.get();
    if (n.get() >= 1) {
      y.current = null;
      return;
    }
    if (!i) {
      y.current = null;
      if (!r || !dots.off) {
        return;
      }
      // No dots in this browser: plain words that fade.
      endOpening(a);
      c.set(1 - smooth(part(o, 0.14, 0.24)));
      l.set(smooth(part(o, 0.28, 0.36)) * (1 - smooth(part(o, 0.54, 0.62))));
      u.set(smooth(part(o, 0.64, 0.74)) * (1 - smooth(part(n.get(), 0.02, 0.25))));
      d.set(1);
      f.set(1);
      return;
    }
    if (!a.done) {
      let t = a.last ? Math.min((e - a.last) / 1000, 0.05) : 0;
      a.last = e;
      a.t += t * (a.hurry ? TIME.introHurry : 1);
      hideFirstDot();
      let n = a.t;
      let r = part(n, ...OPENING.burst);
      let s = part(n, ...OPENING.gather);
      let l = part(n, ...OPENING.name);
      f.set(easeOut(part(n, ...OPENING.light)));
      c.set(l);
      d.set(easeOut(l));
      if (s > 0) {
        y.current = {
          from: i.sky,
          to: i.name,
          mix: easeInOut(s),
          alpha: 1 - l,
          swirl: 0.5,
          stagger: STAGGER.name,
          breath: 1.2
        };
      } else {
        y.current = {
          from: i.dot,
          to: i.sky,
          mix: easeOut(r),
          alpha: 1,
          swirl: 0.25,
          stagger: STAGGER.burst,
          breath: 0
        };
      }
      if (l === 1) {
        endOpening(a);
      }
      return;
    }
    f.set(1);
    d.set(1);
    let s = smooth(part(o, 0.1, 0.14));
    // The dots drift at an even pace. Each one has its own soft start and landing (in dots.js), so nothing is eased here.
    let m = part(o, 0.13, 0.35);
    let h = smooth(part(o, 0.35, 0.385));
    let g = smooth(part(o, 0.52, 0.55));
    let b = part(o, 0.545, 0.78);
    let x = smooth(part(o, 0.78, 0.82));
    let S = n.get();
    c.set(1 - s);
    l.set(h * (1 - g));
    u.set(x * (1 - smooth(part(S, 0.02, 0.25))));
    if (o > 0.1 && o < 0.386) {
      y.current = {
        from: i.name,
        to: i.hard,
        mix: m,
        alpha: s * (1 - h),
        swirl: 0.7,
        stagger: STAGGER.messy,
        breath: 0.6
      };
    } else if (o >= 0.52 && o < 0.822) {
      y.current = {
        from: i.hard,
        to: i.easy,
        mix: b,
        alpha: g * (1 - x),
        swirl: 0.55,
        stagger: STAGGER.clear,
        breath: 0.5
      };
    } else {
      y.current = null;
    }
    p.set((1 - 0.72 * smooth(part(o, 0.1, 0.34))) * (1 - smooth(part(S, 0, 0.5))));
  });
  useDots(() => y.current);
  return jsxs(Fragment, {
    children: [jsx(React.Suspense, {
      fallback: null,
      children: jsx(HeroLight, {
        open: f,
        gain: p,
        still: e
      })
    }), jsxs("div", {
      className: "hello",
      children: [jsx(motion.h1, {
        ref: a,
        className: "t-giant hello-name",
        style: {
          opacity: c
        },
        children: helloWords.start.hello
      }), jsx(motion.p, {
        className: "hello-line",
        style: {
          opacity: h
        },
        children: helloWords.start.line
      })]
    }), jsx(motion.p, {
      ref: o,
      className: "hello-word",
      "data-w": "hard",
      style: {
        opacity: l
      },
      children: "messy"
    }), jsx(motion.p, {
      ref: s,
      className: "hello-word",
      "data-w": "easy",
      style: {
        opacity: u
      },
      children: "clear"
    }), jsxs(motion.button, {
      type: "button",
      className: "scrollcue",
      "data-at": "0 0.05",
      style: {
        opacity: g
      },
      onClick: () => scroll.step(1),
      "aria-label": "Scroll to start the story",
      children: [jsx("span", {
        children: "Scroll"
      }), jsx("i", {
        "aria-hidden": "true"
      })]
    }), jsx(Narration, {
      lines: [{
        at: [0.3, 0.53],
        say: helloWords.start.hard
      }, {
        at: [0.7, 1],
        say: helloWords.start.easy
      }]
    })]
  });
}

if (typeof window < "u") {
  let e = () => document.querySelectorAll("img[src*=\"media/cards/\"]").forEach(e => e.decode().catch(() => {}));
  window.addEventListener("load", () => "requestIdleCallback" in window ? requestIdleCallback(e, {
    timeout: 2500
  }) : setTimeout(e, 1200), {
    once: true
  });
}

const card = (e, t, n) => ({
  id: e,
  src: `media/cards/${t}.webp`,
  keep: n
});

const cards = [card("sanchar", "sanchar-1"), card("glide", "glide-a2", 0), card("metro", "metro-1"), card("giottus", "giottus-before"), card("tokendrift", "tokendrift-1"), card("glide", "glide-b2"), card("giottus", "giottus-cvd", 1), card("metro", "metro-2"), card("glide", "glide-e5"), card("sanchar", "sanchar-2"), card("tokendrift", "tokendrift-2", 2), card("giottus", "giottus-grey"), card("glide", "glide-s2"), card("metro", "metro-3", 3), card("tokendrift", "tokendrift-3"), card("glide", "glide-o5"), card("sanchar", "sanchar-3", 4), card("giottus", "giottus-default"), card("glide", "glide-a3"), card("metro", "metro-4")];
const CARD_COUNT = cards.length;

const fiveSpots = e => {
  let t = isPhone(e, typeof window > "u" ? 800 : window.innerHeight) ? 18 : 13.5;
  return [0, 1, 2, 3, 4].map(e => 50 + (e - 2) * t);
};

function messLayout(e, t) {
  let n = isPhone(e, t);
  let r = clamp(e * 0.064, 62, 108);
  let i = r * 1.48;
  let a = seeded(23);
  let o = clamp(e * 0.04, 20, 72);
  let s = fiveSpots(e);
  let c = cards.map((r, i) => {
    let o = i / CARD_COUNT * Math.PI * 2 + a() * 0.5;
    let s = i % 2 ? 0.98 : 0.68;
    let c = Math.cos(o) * e * (n ? 0.42 : 0.44) * (s + a() * 0.1);
    let l = n ? 0.42 : 0.41;
    let u = Math.sin(o) * t * l * (s + a() * 0.12);
    return {
      x: c,
      y: (n ? Math.abs(u) < t * 0.2 : Math.abs(u) < t * 0.17 && Math.abs(c) < e * 0.3) ? Math.sign(u || 1) * t * (0.24 + a() * 0.1) : u,
      r: (a() - 0.5) * 84,
      s: 0.85 + a() * (n ? 0.5 : 0.95),
      o: 1
    };
  });
  let l = Math.min(1, (e - 2 * o) / (CARD_COUNT * r * 1.05));
  let u = (e - 2 * o - r * Math.max(l, n ? 0.8 : 0)) / (CARD_COUNT - 1);
  let d = cards.map((e, r) => ({
    x: (r - (CARD_COUNT - 1) / 2) * u,
    y: t * 0.06,
    r: 0,
    s: Math.max(l, n ? 0.8 : 0),
    o: 1
  }));
  let f = Math.min(e * 0.4, t * 0.335);
  return {
    w: e,
    h: t,
    cw: r,
    ch: i,
    scatter: c,
    line: d,
    R: f,
    ringS: 2 * Math.PI * f / CARD_COUNT / (r * 1.12),
    arcR: n ? t * 0.7 : e * 0.72,
    arcTop: t * (n ? 0.06 : 0.08),
    spread: n ? 96 : 118,
    arcS: n ? 1.35 : 1.42,
    five: s,
    fiveS: n ? 1.02 : 1.72,
    dot: n ? 11 : 15,
    phone: n
  };
}

/* The five projects are named one after the other, from left to right. 0: not yet, 1: named. */
const NAMED = [0.956, 0.985];
const named = (at, i) => {
  let all = NAMED[1] - NAMED[0];
  let from = NAMED[0] + all * STAGGER.named * i / (projects.length - 1);
  return part(at, from, from + all * (1 - STAGGER.named));
};

const mixCard = (e, t, n) => ({
  x: mix(e.x, t.x, n),
  y: mix(e.y, t.y, n),
  r: mix(e.r, t.r, n),
  s: mix(e.s, t.s, n),
  o: mix(e.o, t.o, n)
});

function cardAt(e, t, n, r, i) {
  let a = e / (CARD_COUNT - 1);
  let o = (e, t, r = 0.35) => easeInOut(part(n, e + (t - e) * r * a, t - (t - e) * r * (1 - a)));
  let s = i.scatter[e];
  let c = easeOut(part(r, 0.14, 0.96));
  s = c < 1 ? {
    ...s,
    x: s.x * c,
    y: s.y * c,
    s: s.s * (0.15 + 0.85 * c),
    r: s.r * (2.6 - 1.6 * c),
    o: part(r, 0.1, 0.24)
  } : {
    ...s,
    x: s.x,
    y: s.y - n * i.h * 0.16 * (s.s - 0.6),
    r: s.r + n * 60 * (a - 0.5)
  };
  let l = o(0.13, 0.29);
  if (l > 0) {
    s = mixCard(s, i.line[e], l);
  }
  let u = o(0.36, 0.52);
  if (u > 0) {
    let e = a * 360 * ((CARD_COUNT - 1) / CARD_COUNT) - 90 + part(n, 0.36, 0.72) * 80;
    let t = e * Math.PI / 180;
    s = mixCard(s, {
      x: Math.cos(t) * i.R,
      y: Math.sin(t) * i.R,
      r: e + 90,
      s: i.ringS,
      o: 1
    }, u);
  }
  let d = o(0.62, 0.74, 0.25);
  if (d > 0) {
    let e = -90 - i.spread / 2 + a * i.spread + (0.5 - part(n, 0.62, 0.86)) * 14;
    let t = e * Math.PI / 180;
    let r = s.r;
    for (; r - (e + 90) > 180;) {
      r -= 360;
    }
    for (; r - (e + 90) < -180;) {
      r += 360;
    }
    s = mixCard({
      ...s,
      r
    }, {
      x: Math.cos(t) * i.arcR,
      y: i.arcTop + i.arcR + Math.sin(t) * i.arcR,
      r: e + 90,
      s: i.arcS,
      o: 1
    }, d);
  }
  if (t.keep === undefined) {
    let t = part(n, 0.755 + e * 7 % 20 * 0.0032, 0.84 + e * 7 % 20 * 0.0032);
    if (t > 0) {
      s = {
        ...s,
        y: s.y + t * t * i.h * 0.95,
        r: s.r + t * (e % 2 ? 55 : -55),
        o: 1 - part(t, 0.75, 1)
      };
    }
  } else {
    let e = easeInOut(part(n, 0.79, 0.88));
    if (e > 0) {
      s = mixCard(s, {
        x: (i.five[t.keep] - 50) * 0.01 * i.w,
        y: 0,
        r: 0,
        s: i.fiveS,
        o: 1
      }, e);
    }
  }
  return s;
}

/* Twenty cards move at once, so they are drawn by one function that writes only what has changed. */
function useMovingCards(layout, still) {
  let {
    p,
    enter
  } = useScene();
  let els = React.useRef([]);
  React.useLayoutEffect(() => {
    let written = cards.map(() => ({}));
    let write = (el, was, now) => {
      for (let key in now) {
        if (was[key] !== now[key]) {
          el.style[key] = was[key] = now[key];
        }
      }
    };
    let draw = () => cards.forEach((card, i) => {
      let el = els.current[i];
      let at = p.get();
      let c = !still ? cardAt(i, card, at, enter.get(), layout) : at < 0.8 ? layout.line[i] : cardAt(i, card, 0.9, 1, layout);
      write(el, written[i], {
        transform: `translate3d(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px, 0) rotate(${c.r.toFixed(2)}deg) scale(${c.s.toFixed(4)})`,
        opacity: c.o,
        pointerEvents: c.o > 0.6 ? "auto" : "none"
      });
      if (card.keep === undefined) {
        write(el, written[i], {
          visibility: c.o > 0 ? "" : "hidden"
        });
        return;
      }
      // The five that stay close into dots of their project's colour. Each one beats once when it is named.
      let dot = smooth(part(at, 0.915, 0.95));
      let beat = still ? 1 : 1 + 0.3 * Math.sin(Math.PI * named(at, card.keep));
      write(el, written[i], {
        clipPath: dot ? `circle(${mix(Math.hypot(layout.cw, layout.ch) / 2, layout.dot / layout.fiveS, dot) * beat}px at 50% 50%)` : "none"
      });
      let colour = smooth(part(dot, 0.25, 0.75));
      el.lastElementChild.style.opacity = colour;
      el.firstElementChild.style.visibility = colour < 1 ? "" : "hidden"; // the dot covers the picture: no need to draw it
      let label = dot > 0.9 ? "Go" : "";
      if (written[i].label !== label) {
        el.dataset.cursor = written[i].label = label;
      }
    });
    draw();
    let stop = [p, enter].map(e => e.on("change", draw));
    return () => stop.forEach(e => e());
  }, [layout, still, p, enter]);
  return els;
}

export function HowIWork() {
  return jsx(Scene, {
    id: "mess",
    label: "How I work",
    tone: "dark",
    len: 5,
    wipe: {
      x: 50,
      y: 50
    },
    covered: true,
    background: "#000",
    children: jsx(HowIWorkScene, {})
  });
}

function HowIWorkScene() {
  let {
    enter: t,
    view: n
  } = useScene();
  let {
    still: r
  } = useSettings();
  let i = useViewport();
  let a = React.useMemo(() => {
    let [e, t] = i.split("x").map(Number);
    return messLayout(e, Math.min(t, n.current?.querySelector(".scene-safe")?.offsetHeight ?? t));
  }, [i, n]);
  let c = useTransform(t, [0, 0.1, 0.3, 0.42], [0, 1, 1, 0]);
  let els = useMovingCards(a, r);
  return jsxs(Fragment, {
    children: [jsx(motion.i, {
      className: "mess-seed",
      style: {
        opacity: c
      },
      "aria-hidden": "true"
    }), jsx("div", {
      className: "mess-field",
      children: cards.map((e, n) => jsx(MessCard, {
        ref: e => {
          els.current[n] = e;
        },
        card: e,
        layout: a
      }, e.src))
    }), jsx(Beat, {
      at: [0, 0.17],
      words: true,
      className: "mess-say is-mid",
      children: jsx("h2", {
        className: "t-title",
        style: {
          fontWeight: 1000
        },
        children: helloWords.mess.scatter
      })
    }), jsx(Beat, {
      at: [0.2, 0.38],
      words: true,
      className: "mess-say is-high",
      children: jsx("p", {
        className: "t-title",
        style: {
          fontWeight: 720
        },
        children: helloWords.mess.line
      })
    }), jsx(Beat, {
      at: [0.43, 0.64],
      words: true,
      className: "mess-say is-mid is-ring",
      children: jsx("p", {
        className: "t-sub",
        style: {
          fontWeight: 500
        },
        children: helloWords.mess.circle
      })
    }), jsx(Beat, {
      at: [0.66, 0.8],
      words: true,
      className: "mess-say is-high",
      children: jsx("p", {
        className: "t-title",
        style: {
          fontWeight: 340
        },
        children: helloWords.mess.arc
      })
    }), jsx(Beat, {
      at: [0.84, 0.935],
      leave: 0.02,
      words: true,
      className: "mess-say is-high",
      children: jsx("p", {
        className: "t-title",
        style: {
          fontWeight: 190
        },
        children: helloWords.mess.five
      })
    }), jsx(Beat, {
      at: [0.945, 1],
      fade: 0.012,
      words: true,
      className: "mess-say is-high",
      children: jsxs("p", {
        className: "t-title w-easy",
        children: [jsx("b", {
          className: "w-hard",
          children: helloWords.mess.count
        }), " ", helloWords.mess.show]
      })
    }), projects.map((e, t) => jsx(ProjectWord, {
      project: e,
      i: t,
      at: a.five[t]
    }, e.id))]
  });
}

/* What each project is about, in one plain word under its dot. It can be pressed like the dot itself. */
function ProjectWord({
  project: e,
  i: t,
  at: n
}) {
  let {
    p: r
  } = useScene();
  let {
    still: i
  } = useSettings();
  let a = useTransform(r, e => smooth(named(e, t)));
  let o = useTransform(a, e => i ? 0 : (1 - e) * 16);
  let s = useTransform(a, e => e > 0.6 ? "auto" : "none");
  return jsx(motion.p, {
    className: "mess-word",
    "data-cursor": "Go",
    style: {
      left: `${n}%`,
      opacity: a,
      y: o,
      pointerEvents: s
    },
    onClick: t => travelTo(e.id, {
      color: `var(--c-${e.id})`,
      from: {
        x: t.clientX,
        y: t.clientY
      }
    }),
    children: e.word
  });
}

function MessCard({
  ref: n,
  card: e,
  layout: i
}) {
  let [o, s] = React.useState(false);
  let c = projectById[e.id];
  return jsxs("button", {
    ref: n,
    type: "button",
    tabIndex: e.keep === undefined ? -1 : 0,
    "data-at": e.keep === undefined ? undefined : "0.88 0.905",
    "aria-label": e.keep === undefined ? undefined : `${c.name}. Go there.`,
    "aria-hidden": e.keep === undefined || undefined,
    className: "flip",
    style: {
      width: i.cw,
      height: i.ch,
      marginLeft: -i.cw / 2,
      marginTop: -i.ch / 2
    },
    onClick: t => travelTo(e.id, {
      color: `var(--c-${e.id})`,
      from: {
        x: t.clientX || window.innerWidth / 2,
        y: t.clientY || window.innerHeight / 2
      }
    }),
    children: [jsxs("span", {
      className: "flip-in",
      "data-ready": o ? "1" : "",
      children: [jsx("span", {
        className: "flip-face",
        children: jsx("img", {
          src: e.src,
          alt: "",
          width: 400,
          height: 592,
          decoding: "async",
          onLoad: () => s(true),
          draggable: false
        })
      }), jsxs("span", {
        className: "flip-face is-back",
        style: {
          background: `var(--c-${e.id})`
        },
        children: [jsx("b", {
          children: c.name
        }), " ", jsx("span", {
          children: "Go there"
        })]
      })]
    }), jsx("i", {
      className: "flip-flood",
      style: {
        background: `var(--c-${e.id})`
      },
      "aria-hidden": "true"
    })]
  });
}

const DIAL_MASK = `url("data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='42.5 37 360 360'><path d='M50.09 146.93 A181.66 181.66 0 1 1 284.39 390.22 A30.29 30.29 0 0 1 257.36 336.00 A125.11 125.11 0 1 0 83.76 164.46 A18.98 18.98 0 0 1 50.09 146.93 Z'/></svg>")}")`;
const DIAL_X = 160.2 / 360 * 100;
const DIAL_Y = 189.4 / 360 * 100;
const DIAL_R = 153.4 / 360 * 100;
const KNOB = 14.5; // the knob's size; all of these are parts of the dial, in percent
const dialAngles = [222, 314, 406];

function Dial({
  options: e,
  value: t,
  onPick: n
}) {
  let {
    still: i
  } = useSettings();
  let a = React.useRef(null);
  let o = React.useRef([]);
  let [s, c] = React.useState(false);
  let l = useMotionValue(dialAngles[t]);
  React.useEffect(() => {
    if (s) {
      return;
    }
    if (i) {
      l.set(dialAngles[t]);
      return;
    }
    let e = animate(l, dialAngles[t], SPRING.dial);
    return () => e.stop();
  }, [t, s, i, l]);
  let u = useTransform(l, e => `${(DIAL_X + Math.cos(e * Math.PI / 180) * DIAL_R) / KNOB * 100}%`);
  let d = useTransform(l, e => `${(DIAL_Y + Math.sin(e * Math.PI / 180) * DIAL_R) / KNOB * 100}%`);
  let f = React.useCallback((e, t) => {
    let n = a.current.getBoundingClientRect();
    let r = Math.atan2(t - (n.top + n.height * DIAL_Y / 100), e - (n.left + n.width * DIAL_X / 100)) * 180 / Math.PI;
    for (; r < 135;) {
      r += 360;
    }
    return Math.min(418, Math.max(212, r));
  }, []);
  let p = e => dialAngles.reduce((t, n, r) => Math.abs(n - e) < Math.abs(dialAngles[t] - e) ? r : t, 0);
  return jsxs("div", {
    className: "dial",
    "data-drag": s ? "1" : "",
    style: {
      "--mask": DIAL_MASK
    },
    children: [jsxs("div", {
      ref: a,
      className: "dial-logo",
      "aria-hidden": "true",
      children: [jsx("div", {
        className: "dial-arc"
      }), jsx("div", {
        className: "dial-you",
        children: e.map((e, n) => jsx("span", {
          "data-on": n === t ? "1" : "",
          children: e.who
        }, e.key))
      }), jsx(motion.div, {
        className: "dial-knob",
        "data-cursor": "Drag",
        style: {
          x: u,
          y: d
        },
        onPointerDown: e => {
          e.currentTarget.setPointerCapture(e.pointerId);
          c(true);
        },
        onPointerMove: e => {
          if (!s) {
            return;
          }
          let r = f(e.clientX, e.clientY);
          l.set(r);
          let i = p(r);
          if (i !== t) {
            n(i);
          }
        },
        onPointerUp: () => c(false),
        onPointerCancel: () => c(false)
      })]
    }), jsx("div", {
      className: "dial-stops",
      role: "radiogroup",
      "aria-label": "How much can Glide do on its own?",
      onKeyDown: i => {
        let a = i.key === "ArrowRight" || i.key === "ArrowDown" ? 1 : i.key === "ArrowLeft" || i.key === "ArrowUp" ? -1 : 0;
        if (!a) {
          return;
        }
        i.preventDefault();
        let s = (t + a + e.length) % e.length;
        n(s);
        o.current[s]?.focus();
      },
      children: e.map((e, i) => {
        let a = dialAngles[i] * Math.PI / 180;
        return jsx("button", {
          ref: e => {
            o.current[i] = e;
          },
          type: "button",
          role: "radio",
          "aria-checked": i === t,
          tabIndex: i === t ? 0 : -1,
          className: "dial-stop",
          "data-side": Math.cos(a) < 0 ? "left" : "right",
          style: {
            left: `${DIAL_X + Math.cos(a) * DIAL_R * 1.33}%`,
            top: `${DIAL_Y + Math.sin(a) * DIAL_R * 1.33}%`
          },
          onClick: () => n(i),
          children: e.name
        }, e.key);
      })
    })]
  });
}

const glideShots = [{
  key: "meet",
  src: "media/glide/b2.webp",
  alt: glideWords.shots.meet
}, {
  key: "suggest",
  src: "media/glide/e5.webp",
  alt: glideWords.shots.suggest
}, {
  key: "act",
  src: "media/glide/a2.webp",
  alt: glideWords.shots.act
}, {
  key: "ask",
  src: "media/glide/a3.webp",
  alt: glideWords.shots.ask
}];

export function Glide() {
  let e = useViewport();
  let t = fiveSpots(Number(e.split("x")[0]))[0];
  return jsx(Scene, {
    id: "glide",
    label: "Glide",
    tone: "flood",
    len: 5,
    wipe: {
      x: t,
      y: 50,
      dot: true
    },
    covered: true,
    background: "var(--c-glide)",
    className: "glide",
    children: jsx(GlideScene, {})
  });
}

const DIAL_FROM = 0.46;
const FIRST_MODE = 3; // "You pay" is Glide's fourth stop

function GlideScene() {
  let {
    p: e
  } = useScene();
  let {
    still: t
  } = useSettings();
  // The dial and the phone play by themselves, starting the moment a step to their stop begins.
  let goal = useGoal() - stopOf("glide", FIRST_MODE);
  let n = clamp(goal, 0, 2);
  let o = goal < 0 ? "meet" : glideWords.modes[n].key;
  // Turning the dial by hand is a step to that mode's stop, so the two can never disagree.
  let pick = t => scroll.pick(stopOf("glide", FIRST_MODE + t));
  let l = useTransform(e, e => `${(1 - easeOut(part(e, 0.2, 0.36))) * 112}svh`);
  let u = useTransform(e, e => t ? 1 : easeOut(part(e, 0.17, 0.36)));
  return jsxs(Fragment, {
    children: [jsx(Beat, {
      at: [0, 0.23],
      className: "glide-open",
      children: jsxs("h2", {
        className: "t-head",
        children: [jsx("span", {
          className: "w-easy",
          children: glideWords.easy
        }), " ", jsx("br", {}), jsx(WeightText, {
          p: e,
          over: [0, 0.1],
          from: 560,
          to: 1000,
          children: glideWords.hard
        })]
      })
    }), jsx(motion.div, {
      className: "glide-disc",
      style: {
        scale: u
      },
      "aria-hidden": "true"
    }), jsxs(Beat, {
      at: [0.25, 0.455],
      className: "glide-meet",
      children: [jsxs("p", {
        className: "t-title w-easy",
        children: ["This is ", jsx("b", {
          className: "w-hard",
          children: "Glide."
        })]
      }), jsx("p", {
        className: "t-lead",
        children: glideWords.meet
      })]
    }), jsx(Beat, {
      at: [DIAL_FROM, 1],
      className: "glide-dial",
      children: jsx(Dial, {
        options: glideWords.modes,
        value: n,
        onPick: pick
      })
    }), jsx(motion.div, {
      className: "glide-phone",
      style: {
        y: l
      },
      children: jsx(Phone, {
        shots: glideShots,
        now: o
      })
    }), jsxs(Beat, {
      at: [0.53, 1],
      className: "glide-dots",
      children: [jsxs(DotButton, {
        to: "try",
        children: ["Try it", " ", jsx("br", {}), "yourself"]
      }), jsxs(DotButton, {
        to: "glide",
        className: "is-line",
        children: ["The full", " ", jsx("br", {}), "story"]
      })]
    }), jsx(Narration, {
      lines: [{
        at: [0.05, 0.22],
        say: glideWords.ask
      }, {
        at: [0.48, 0.56],
        say: `${glideWords.dialTitle} ${glideWords.dialTitle2}`
      }, {
        at: [0.57, 1],
        say: jsx("span", {
          children: glideWords.modes[n].say
        }, n)
      }]
    })]
  });
}

const plateReds = ["#d64834", "#e8624a", "#c43c30", "#f18066", "#de563a"];
const plateGreens = ["#329b20", "#78a53e", "#3c8c20", "#69be5c", "#739b2c"];
const plateSeen = ["#94852f", "#a79746", "#85782b", "#b8a964", "#9d8e36"];

const plateSafe = {
  full: {
    word: plateGreens,
    field: plateReds
  },
  cvd: {
    word: ["#1578d0", "#0f66b8", "#2a86d8", "#0b5aa6", "#1c70c4"],
    field: ["#f5c518", "#ffd84d", "#e8b400", "#ffe27a", "#f2cc3a"]
  },
  grey: {
    word: ["#0a0a0a", "#1c1c1c", "#000000", "#262626", "#111111"],
    field: ["#bdbdbd", "#cfcfcf", "#b3b3b3", "#dadada", "#c6c6c6"]
  }
};

const plateGrey = ["#8b8b8b", "#9a9a9a", "#7e7e7e", "#a8a8a8", "#929292"];
const rgbs = e => e.map(rgb);

export function Giottus() {
  return jsx(Scene, {
    id: "giottus",
    label: "Giottus Futures",
    tone: "flood",
    len: 5.4,
    wipe: {
      x: 84,
      y: 40
    },
    covered: true,
    background: "var(--c-giottus)",
    className: "giottus has-corner",
    children: jsx(GiottusScene, {})
  });
}

const giottusShots = [{
  key: "full",
  src: "media/giottus/default.webp",
  alt: "The Giottus trading screen in full colour. Buy is green."
}, {
  key: "cvd",
  src: "media/giottus/cvd.webp",
  alt: "The same screen in colour-blind safe colours. Buy is blue, sell is yellow."
}, {
  key: "grey",
  src: "media/giottus/grey.webp",
  alt: "The same screen with no colour. Buy is a solid button with a white edge."
}];

function GiottusScene() {
  let {
    p: e,
    enter: t,
    exit: n
  } = useScene();
  let {
    vision: r,
    still: i
  } = useSettings();
  let a = useFontsReady();
  let o = useViewport();
  let s = React.useRef(null);
  let c = React.useRef(null);
  let [l, u] = React.useState(giottusWords.before);
  let d = React.useRef(r);
  let f = React.useRef({
    from: r,
    to: r,
    t: 1,
    last: 0
  });
  React.useEffect(() => {
    if (d.current !== r) {
      f.current = {
        from: d.current,
        to: r,
        t: 0,
        last: 0
      };
      d.current = r;
    }
  }, [r]);
  let p = React.useRef({
    x: 0,
    y: 0,
    k: 1
  });
  let m = useDotShapes(() => {
    let e = s.current;
    let t = e?.closest(".scene-view");
    if (!a || !e || !t) {
      return null;
    }
    let n = e => ({
      R: e.offsetWidth / 2,
      x: e.offsetLeft + e.offsetWidth / 2 - t.offsetWidth / 2,
      y: e.offsetTop + e.offsetWidth / 2 - t.offsetHeight / 2
    });
    let r = n(e);
    let i = n(c.current);
    p.current = {
      x: i.x - r.x,
      y: i.y - r.y,
      k: i.R / r.R
    };
    let o = platePoints(1, giottusWords.word);
    let l = (e, t, n) => {
      let r = rgbs(t);
      let i = rgbs(n);
      let a = e.R * 0.965;
      return dotsFromPoints(o.map(t => ({
        x: e.x + t.x * a,
        y: e.y + t.y * a,
        r: t.r * a,
        c: (t.word ? r : i)[t.tone]
      })), e);
    };
    return {
      none: dotsFromPoints([], r),
      red: l(r, plateGreens, plateReds),
      seen: l(r, plateSeen, plateSeen),
      seenGrey: l(r, plateGrey, plateGrey),
      full: l(i, plateGreens, plateReds),
      cvd: l(i, plateSafe.cvd.word, plateSafe.cvd.field),
      grey: l(i, plateSafe.grey.word, plateSafe.grey.field)
    };
  }, [a, o]);
  useDots(now => {
    let r = m.current;
    if (!r) {
      return null;
    }
    let a = t.get();
    let o = n.get();
    let s = e.get();
    if (a < 0.35 || o > 0.6) {
      return null;
    }
    let c = f.current;
    if (c.t < 1) {
      c.t = i ? 1 : Math.min(1, c.t + (c.last ? Math.min(now - c.last, 50) : 16) / TIME.recolour);
      c.last = now;
    }
    let l = d.current === "grey";
    let u = l ? r.seenGrey : r.seen;
    let p = r[d.current];
    let h = {
      swirl: 0.35,
      breath: 0.35,
      push: i ? 0 : 26,
      alpha: (1 - smooth(part(o, 0.05, 0.5))) * (1 - smooth(part(s, 0.8, 0.85)))
    };
    return a < 1 ? {
      ...h,
      from: r.none,
      to: l ? u : r.red,
      mix: easeOut(part(a, 0.42, 0.98)),
      stagger: STAGGER.plate
    } : s < 0.42 ? {
      ...h,
      from: l ? u : r.red,
      to: u,
      mix: part(s, 0.2, 0.3),
      stagger: STAGGER.greyOut
    } : s < 0.57 && c.t >= 1 ? {
      ...h,
      from: u,
      to: p,
      mix: easeInOut(part(s, 0.44, 0.565)),
      stagger: STAGGER.switchOn,
      swirl: 0.6
    } : {
      ...h,
      from: c.t < 1 ? r[c.from] : p,
      to: p,
      mix: c.t < 1 ? easeInOut(c.t) : 1,
      stagger: STAGGER.recolour
    };
  });
  useMotionValueEvent(e, "change", e => {
    let t = easeInOut(part(e, 0.885, 0.965));
    let n = Math.round(mix(giottusWords.before, giottusWords.after, t));
    if (n !== l) {
      u(n);
    }
  });
  let h = useTransform(e, e => weight(1000, 190, easeInOut(part(e, 0.885, 0.965))));
  let g = isPhone(...o.split("x").map(Number));
  let _ = useTransform(e, e => {
    let t = easeInOut(part(e, 0.44, 0.565));
    let n = 1 - smooth(part(e, 0.79, 0.86));
    let {
      x: r,
      y: i,
      k: a
    } = p.current;
    return `translate(${r * t}px, ${i * t}px) scale(${mix(1, a, t) * n})`;
  });
  let v = useTransform(e, e => `${(1 - easeOut(part(e, 0.5, 0.64))) * 110}svh`);
  let y = useTransform(e, e => 1 - smooth(part(e, 0.8, 0.85)));
  return jsxs(Fragment, {
    children: [jsx(motion.div, {
      ref: s,
      className: "plate",
      style: {
        transform: _
      },
      role: "img",
      "aria-label": giottusWords.plate
    }), jsx("div", {
      ref: c,
      className: "plate is-small",
      "aria-hidden": "true"
    }), jsx(Beat, {
      at: [0, 0.22],
      className: "giottus-say",
      children: jsxs("h2", {
        className: "t-title w-hard",
        children: ["Green is buy.", " ", jsx("br", {}), "Red is sell."]
      })
    }), jsx(Beat, {
      at: [0.24, 0.43],
      className: "giottus-say",
      children: jsxs("p", {
        className: "t-title",
        style: {
          fontWeight: 720
        },
        children: ["Now find", " ", jsx("br", {}), "the word."]
      })
    }), jsxs(Beat, {
      at: [g ? 0.52 : 0.45, 0.83],
      className: "giottus-say is-switch",
      children: [jsxs("p", {
        className: "t-title w-easy",
        children: ["So I gave them", " ", jsx("br", {}), "a switch."]
      }), jsx(VisionSwitch, {})]
    }), jsx(motion.div, {
      className: "giottus-phone",
      style: {
        y: v,
        opacity: y
      },
      children: giottusShots.map(e => jsx("img", {
        src: e.src,
        alt: e.key === r ? e.alt : "",
        "aria-hidden": e.key !== r,
        "data-on": e.key === r ? "1" : "",
        width: 504,
        height: 1078,
        loading: "lazy",
        decoding: "async",
        draggable: false
      }, e.key))
    }), jsxs(Beat, {
      at: [0.83, 1],
      className: "giottus-count",
      children: [jsx("p", {
        className: "t-sub",
        children: l > 60 ? giottusWords.count : giottusWords.count2
      }), jsx(motion.p, {
        className: "giottus-n",
        style: {
          fontVariationSettings: h
        },
        "aria-hidden": "true",
        children: l
      }), jsx("p", {
        className: "t-sub",
        "aria-hidden": "true",
        children: giottusWords.unit
      }), jsxs("p", {
        className: "sr-only",
        children: [giottusWords.before, " seconds before. ", giottusWords.after, " seconds after."]
      })]
    }), jsx(Beat, {
      at: [0.58, 1],
      className: "corner",
      children: jsxs(DotButton, {
        to: "giottus",
        children: ["The full", " ", jsx("br", {}), "story"]
      })
    }), jsx(Narration, {
      lines: [{
        at: [0, 0.21],
        say: r === "grey" ? giottusWords.say1grey : giottusWords.say1
      }, {
        at: [0.25, 0.43],
        say: giottusWords.say2
      }, {
        at: [0.6, 0.82],
        say: giottusWords.say3
      }, {
        at: [0.9, 1],
        say: giottusWords.say4
      }]
    })]
  });
}

const codeLines = [{
  text: ".btn-primary {"
}, {
  text: "  color: ",
  vals: [0]
}, {
  text: "  padding: ",
  vals: [1, 2]
}, {
  text: "  border-radius: ",
  vals: [3]
}, {
  text: "  background: ",
  vals: [4]
}, {
  text: "}"
}];

const LETTER = 0.265; // width of the missing "l", in em
const fixAt = [0.56, 0.63, 0.7, 0.77, 0.84];
const lensAt = [0.3, 0.38];

/* The word under the lens at each moment: a look at the first two, then each one just before it is fixed. */
function wordAt(e) {
  let fixing = fixAt.filter(t => e >= t - 0.02).length;
  return fixing ? fixing - 1 : Math.max(0, lensAt.filter(t => e >= t).length - 1);
}

export function TokenDrift() {
  return jsx(Scene, {
    id: "tokendrift",
    label: "TokenDrift",
    tone: "flood",
    len: 4.8,
    wipe: {
      x: 50,
      y: 47
    },
    covered: true,
    background: "var(--c-tokendrift)",
    className: "token has-corner",
    children: jsx(TokenDriftScene, {})
  });
}

function TokenDriftScene() {
  let {
    p: e,
    enter: t
  } = useScene();
  let {
    still: n
  } = useSettings();
  let [r, i] = React.useState(0);
  let [a, o] = React.useState([]);
  let [told, setTold] = React.useState(false);
  let s = React.useMemo(() => tokenWords.values.map((e, t) => t < r || a.includes(t)), [r, a]);
  let c = s.filter(e => !e).length;
  let l = React.useRef(null);
  let [u, d] = React.useState(false);
  let [f, p] = React.useState(0);
  let size = useViewport();
  let ready = useFontsReady();
  useMotionValueEvent(e, "change", e => {
    let t = fixAt.filter(t => e >= t).length;
    if (t !== r) {
      i(t);
    }
    if (t) {
      setTold(true);
    } else if (e < 0.2) {
      setTold(false);
      if (a.length) {
        o([]);
      }
    }
    if (!u) {
      p(wordAt(e));
    }
  });
  // The lens stop has two sentences. The second comes by itself after a while, or as soon as a word is fixed.
  let atLens = useGoal() === stopOf("tokendrift", 1);
  React.useEffect(() => {
    if (atLens) {
      let t = setTimeout(() => setTold(true), TIME.read);
      return () => clearTimeout(t);
    }
  }, [atLens]);
  let m = useMotionValue(50);
  let h = useMotionValue(50);
  let glideX = useSpring(m, SPRING.lens);
  let glideY = useSpring(h, SPRING.lens);
  let g = n ? m : glideX;
  let _ = n ? h : glideY;
  let v = useMotionTemplate`circle(${useTransform(useTransform(e, e => easeOut(part(e, 0.27, 0.36)) * (1 - smooth(part(e, 0.9, 0.97)))), e => `calc(var(--lens) * ${n ? Math.min(1, e * 4) : e})`)} at ${g}px ${_}px)`;
  let y = e => {
    let t = l.current?.querySelector(`[data-val="${e}"]`);
    let n = l.current?.closest(".token-stage");
    if (!t || !n) {
      return null;
    }
    let r = t.getBoundingClientRect();
    let i = n.getBoundingClientRect();
    let a = i.width / n.offsetWidth || 1;
    return {
      x: (r.left - i.left + r.width / 2) / a,
      y: (r.top - i.top + r.height / 2) / a
    };
  };
  // Move the lens to its word when the word changes, and when the text or the screen changes under it.
  let aim = e => {
    let t = y(e);
    if (t) {
      m.set(t.x);
      h.set(t.y);
    }
  };
  React.useLayoutEffect(() => {
    if (!u) {
      aim(f);
    }
  }, [u, f, s, size, ready]);
  let C = e => {
    if (e.pointerType === "touch") {
      return;
    }
    let t = e.currentTarget.getBoundingClientRect();
    if (!u) {
      d(true);
    }
    let n = e.clientX - t.left;
    let r = e.clientY - t.top;
    m.set(n);
    h.set(r);
    let i = f;
    let a = 1 / 0;
    tokenWords.values.forEach((e, t) => {
      let o = y(t);
      let s = o ? Math.hypot(o.x - n, (o.y - r) * 2) : 1 / 0;
      if (s < a) {
        a = s;
        i = t;
      }
    });
    if (i !== f) {
      p(i);
    }
  };
  let w = e => {
    o(t => t.includes(e) ? t : [...t, e]);
    setTold(true);
  };
  let T = useTransform([e, t], ([e, t]) => t < 1 ? 0 : easeInOut(part(e, 0.09, 0.14)));
  // The missing letter always has its space. The rest of the word sits over it, then slides aside.
  let rest = useTransform(T, e => `${(e - 1) * LETTER}em`);
  let ee = useTransform(e, e => part(e, 0.015, 0.05) * (1 - smooth(part(e, 0.12, 0.15))));
  let te = useTransform([e, T], ([e, t]) => `inset(-20% calc(${(1 - part(e, 0.015, 0.06)) * 100}% + ${(1 - t) * LETTER}em) -20% 0)`);
  return jsxs(Fragment, {
    children: [jsx(Beat, {
      at: [0, 0.23],
      className: "token-title",
      children: jsxs("h2", {
        className: "t-head",
        "aria-label": "Spellcheck. For design.",
        children: [jsxs("span", {
          className: "w-hard token-word",
          "aria-hidden": "true",
          children: [tokenWords.wrong[0], jsx(motion.span, {
            className: "token-l",
            style: {
              width: `${LETTER}em`,
              opacity: T
            },
            children: tokenWords.letter
          }), jsx(motion.span, {
            className: "token-l",
            style: {
              x: rest
            },
            children: tokenWords.wrong[1]
          }), jsx(motion.i, {
            className: "squig",
            style: {
              opacity: ee,
              clipPath: te
            }
          })]
        }), jsx("br", {}), jsx("span", {
          className: "w-easy",
          "aria-hidden": "true",
          children: tokenWords.title2
        })]
      })
    }), jsx(Beat, {
      at: [0.23, 1],
      className: "token-stage",
      children: jsxs("div", {
        className: "token-area",
        onPointerMove: C,
        onPointerLeave: () => {
          d(false);
          p(wordAt(e.get()));
        },
        children: [jsx("div", {
          ref: l,
          className: "code",
          children: codeLines.map((e, t) => jsxs("div", {
            className: "code-line",
            children: [jsx("span", {
              className: "code-no",
              "aria-hidden": "true",
              children: t + 1
            }), jsxs("span", {
              children: [e.text, e.vals?.map((e, t) => jsxs("span", {
                children: [t ? " " : "", jsx("button", {
                  type: "button",
                  "data-val": e,
                  "data-at": "0.36 0.55",
                  "data-cursor": s[e] ? undefined : "Fix",
                  className: "code-val",
                  "aria-label": s[e] ? `${tokenWords.values[e].fix}, fixed` : `Fix ${tokenWords.values[e].raw}. ${tokenWords.values[e].note}.`,
                  onClick: () => w(e),
                  onFocus: () => {
                    aim(e);
                    p(e);
                  },
                  children: s[e] ? tokenWords.values[e].fix : tokenWords.values[e].raw
                })]
              }, e)), e.vals ? ";" : ""]
            })]
          }, t))
        }), jsx(motion.div, {
          className: "lens",
          style: {
            clipPath: v
          },
          "aria-hidden": "true",
          children: jsx("div", {
            className: "code",
            children: codeLines.map((e, t) => jsxs("div", {
              className: "code-line",
              children: [jsx("span", {
                className: "code-no",
                children: t + 1
              }), jsxs("span", {
                children: [e.text, e.vals?.map((e, t) => jsxs("span", {
                  children: [t ? " " : "", jsxs("span", {
                    className: "code-val",
                    "data-state": s[e] ? "ok" : tokenWords.values[e].fresh ? "new" : "drift",
                    children: [s[e] ? tokenWords.values[e].fix : tokenWords.values[e].raw, !s[e] && jsx("i", {
                      className: "squig"
                    }), !s[e] && jsx("em", {
                      "data-on": e === f ? "1" : "",
                      children: tokenWords.values[e].note
                    })]
                  })]
                }, e)), e.vals ? ";" : ""]
              })]
            }, t))
          })
        })]
      })
    }), jsxs(Beat, {
      at: [0.34, 1],
      className: "token-score",
      children: [jsx(Score, {
        value: tokenWords.scores[c]
      }), jsxs("p", {
        children: [jsx("b", {
          children: tokenWords.score
        }), jsx("br", {}), c === 0 && r < 5 ? jsx("button", {
          type: "button",
          className: "link",
          onClick: () => o([]),
          children: tokenWords.again
        }) : tokenWords.left[c]]
      })]
    }), jsx(Beat, {
      at: [0.335, 1],
      className: "corner",
      children: jsxs(DotButton, {
        to: "tokendrift",
        children: ["The full", jsx("br", {}), "story"]
      })
    }), jsx(Narration, {
      lines: [{
        at: [0.02, 0.22],
        say: tokenWords.say1
      }, {
        at: [0.25, 1],
        on: !told,
        say: tokenWords.say2
      }, {
        at: [0.25, 1],
        on: told,
        say: jsx("span", {
          "aria-live": "polite",
          children: c === 0 ? tokenWords.done : tokenWords.press
        })
      }]
    })]
  });
}

function Score({
  value: e
}) {
  return jsx("span", {
    className: "score-n",
    style: {
      fontWeight: Math.round(mix(170, 1000, e / 42))
    },
    children: e
  });
}

const spreadOut = ["some", "some", "some", "some"];

export function Metro() {
  return jsx(Scene, {
    id: "metro",
    label: "Chennai Metro",
    tone: "flood",
    len: 5,
    wipe: {
      x: 12,
      y: 84
    },
    covered: true,
    background: "var(--c-metro)",
    className: "metro has-corner",
    children: jsx(MetroScene, {})
  });
}

function Pips({
  n: e
}) {
  return jsx("span", {
    className: "pips",
    "aria-hidden": "true",
    children: [0, 1, 2].map(t => jsx("i", {
      "data-on": t < e ? "1" : ""
    }, t))
  });
}

function insideCoach(e, t, n, r) {
  let i = e > 0;
  let a = t > 0;
  let [o, s] = n.corners[i ? a ? 2 : 1 : a ? 3 : 0];
  let c = Math.abs(e) - (n.w / 2 - o);
  let l = Math.abs(t) - (n.h / 2 - s);
  return c <= 0 || l <= 0 || Math.hypot(c / Math.max(o - r * 1.7, 1), l / Math.max(s - r * 1.7, 1)) < 1;
}

function crowd(e, t, n, r) {
  let i = [];
  let a = n * 2.5;
  let o = 0;
  for (; i.length < e;) {
    let e = (r() - 0.5) * (t.w - n * 3.4);
    let s = (r() - 0.5) * (t.h - n * 3.4);
    if (insideCoach(e, s, t, n)) {
      if (i.every(t => Math.hypot(t[0] - e, t[1] - s) > a)) {
        i.push([e, s]);
      } else if (++o > 60) {
        a *= 0.94;
        o = 0;
      }
    }
  }
  return i;
}

function MetroScene() {
  let {
    p: e,
    enter: t,
    exit: n
  } = useScene();
  let {
    still: r,
    palette: i
  } = useSettings();
  let [a, o] = React.useState("en");
  let [s, c] = React.useState(null);
  let [l, u] = React.useState(false);
  let d = useFontsReady();
  let f = useViewport();
  let p = isPhone(...f.split("x").map(Number));
  let m = React.useRef(null);
  let h = e => r ? 0 : (1 - part(e, 0.04, 0.24)) ** 3;
  let g = useTransform(e, e => p ? `translateX(${-h(e) * 104}vw)` : `translateX(${h(e) * 112}vw)`);
  let _ = useDotShapes(() => {
    let e = m.current;
    let t = e?.closest(".scene-view");
    if (!d || !e || !t) {
      return null;
    }
    let n = [...e.querySelectorAll(".coach-body")].map(e => {
      let n = e.offsetWidth / 2;
      let r = e.offsetHeight / 2;
      for (let i = e; i && i !== t; i = i.offsetParent) {
        n += i.offsetLeft;
        r += i.offsetTop;
      }
      let i = getComputedStyle(e);
      return {
        x: n - t.offsetWidth / 2,
        y: r - t.offsetHeight / 2,
        w: e.offsetWidth,
        h: e.offsetHeight,
        corners: [i.borderTopLeftRadius, i.borderTopRightRadius, i.borderBottomRightRadius, i.borderBottomLeftRadius].map(e => {
          let [t, n] = e.split(" ").map(parseFloat);
          return [t, n ?? t];
        })
      };
    });
    let r = Math.min(n[0].h * 0.052, n[0].w * 0.036, 11);
    let a = rgb(i.metro);
    let o = seeded(5);
    let s = e => e.flatMap((e, t) => crowd(e, n[t], r, o).map(([e, i]) => ({
      x: n[t].x + e,
      y: n[t].y + i,
      r,
      c: a
    })));
    let c = metroWords.people.reduce((e, t) => e + t, 0) / 4;
    let l = {
      x: 0,
      y: 0
    };
    return {
      uneven: dotsFromPoints(s(metroWords.people), l),
      even: dotsFromPoints(s([c, c, c, c]), l)
    };
  }, [d, f, i]);
  useDots(() => {
    let i = _.current;
    if (!i || t.get() < 0.98) {
      return null;
    }
    let a = e.get();
    let alpha = (1 - smooth(part(n.get(), 0.1, 0.5))) * (1 - smooth(part(a, 0.845, 0.875)));
    if (!alpha) {
      return null;
    }
    return {
      from: i.uneven,
      to: i.even,
      mix: easeInOut(part(a, 0.69, 0.82)),
      alpha,
      offsetX: h(a) * (p ? -1.04 : 1.12) * scroll.vw,
      swirl: 0.18,
      stagger: STAGGER.crowd,
      breath: r ? 0 : 0.7,
      push: r ? 0 : 14
    };
  });
  React.useEffect(() => e.on("change", e => u(e > 0.79)), [e]);
  let v = l ? spreadOut : metroWords.coaches;
  return jsxs(Fragment, {
    children: [jsxs(Beat, {
      at: [0, 0.87],
      fade: 0.03,
      className: "metro-title",
      children: [jsx("h2", {
        className: "t-title",
        lang: a,
        "data-lang": a,
        children: metroWords.title[a]
      }), jsx("div", {
        className: "langs",
        role: "group",
        "aria-label": "Language of the signs",
        children: metroWords.langs.map(e => jsx("button", {
          type: "button",
          lang: e.key,
          "aria-pressed": a === e.key,
          onClick: () => o(e.key),
          children: e.name
        }, e.key))
      })]
    }), jsxs(Beat, {
      at: [-1, 0.87],
      fade: 0.03,
      rise: 0,
      className: "metro-line",
      children: [jsx(motion.div, {
        ref: m,
        className: "train",
        style: {
          transform: g
        },
        children: v.map((t, n) => jsxs("button", {
          type: "button",
          className: "coach",
          "data-at": "0.3 0.6",
          "data-cursor": "Here",
          "aria-pressed": s === n,
          onClick: () => c(n),
          children: [jsxs("span", {
            className: "sr-only",
            children: ["Coach ", n + 1, ". "]
          }), jsx("span", {
            className: "coach-body",
            children: jsx("i", {
              className: "coach-doors"
            })
          }), jsx(CoachSign, {
            st: t,
            lang: a,
            p: e,
            i: n
          }), jsxs("span", {
            className: "you",
            "data-on": s === n ? "1" : "",
            children: [jsx("span", {
              className: "sr-only",
              children: ". "
            }), jsx("b", {
              children: "You"
            })]
          })]
        }, n))
      }), jsx("i", {
        className: "tactile",
        "aria-hidden": "true"
      })]
    }), jsxs(Beat, {
      at: [0.87, 1],
      fade: 0.04,
      className: "metro-proof",
      children: [jsx("div", {
        className: "eight",
        role: "img",
        "aria-label": metroWords.proofLabel,
        children: Array.from({
          length: 8
        }, (e, t) => jsx("i", {
          "data-on": t < 7 ? "1" : ""
        }, t))
      }), jsxs("p", {
        className: "t-title w-easy",
        "aria-hidden": "true",
        children: [jsx("b", {
          className: "w-hard",
          children: "7 of 8 people"
        }), " ", metroWords.proof]
      })]
    }), jsx(Beat, {
      at: [0.3, 1],
      className: "corner",
      children: jsxs(DotButton, {
        to: "metro",
        children: ["The full", " ", jsx("br", {}), "story"]
      })
    }), jsx(Narration, {
      lines: [{
        at: [0.03, 0.27],
        say: metroWords.say1
      }, {
        at: [0.3, 0.68],
        say: jsx("span", {
          "aria-live": "polite",
          children: s === null ? metroWords.say2 : metroWords.pick[metroWords.coaches[s]]
        })
      }, {
        at: [0.7, 0.86],
        say: metroWords.say3
      }, {
        at: [0.88, 1],
        say: metroWords.say4
      }]
    })]
  });
}

function CoachSign({
  st: e,
  lang: t,
  p: n,
  i: r
}) {
  let i = useTransform(n, e => smooth(part(e, 0.25 + r * 0.012, 0.29 + r * 0.012)));
  let a = metroWords.states[e];
  return jsxs(motion.span, {
    className: "sign",
    "data-state": e,
    lang: t,
    style: {
      opacity: i
    },
    children: [jsx(Pips, {
      n: a.dots
    }), jsx("span", {
      children: a[t]
    })]
  });
}

export function Sanchar() {
  return jsx(Scene, {
    id: "sanchar",
    label: "Sanchar Saathi",
    tone: "flood",
    len: 5,
    wipe: {
      x: 88,
      y: 30
    },
    covered: true,
    background: "var(--c-sanchar)",
    className: "sanchar has-corner",
    children: jsx(SancharScene, {})
  });
}

function SancharScene() {
  let {
    p: e
  } = useScene();
  let {
    still: t
  } = useSettings();
  let n = useTransform(e, e => easeOut(part(e, 0.5, 0.62)) * (1 - smooth(part(e, 0.86, 0.9))));
  let r = useTransform(n, e => e > 0.6 ? "auto" : "none");
  let i = useTransform(e, e => smooth(part(e, 0.4, 0.45)) * (1 - part(e, 0.56, 0.6)));
  return jsxs(Fragment, {
    children: [jsx(Beat, {
      at: [0, 0.2],
      className: "sanchar-title",
      children: jsx("h2", {
        className: "t-head",
        children: jsx(WeightText, {
          p: e,
          over: [0, 0.08],
          from: 500,
          to: 1000,
          children: sancharWords.title
        })
      })
    }), jsx(Clutter, {
      p: e
    }), jsx(Beat, {
      at: [0.215, 0.44],
      fade: 0.025,
      className: "sanchar-title is-second",
      children: jsx("p", {
        className: "t-head w-hard",
        children: jsx("span", {
          children: sancharWords.title2
        })
      })
    }), jsx(motion.i, {
      className: "sanchar-seed",
      style: {
        scale: i
      },
      "aria-hidden": "true"
    }), jsx(motion.div, {
      className: "ask",
      style: {
        scale: t ? 1 : n,
        opacity: t ? n : 1,
        pointerEvents: r
      },
      children: jsx(AskCard, {})
    }), jsx(Beat, {
      at: [0.89, 1],
      fade: 0.03,
      className: "sanchar-proof",
      children: sancharWords.proof.map(e => jsxs("div", {
        children: [jsx("b", {
          children: e.n
        }), jsx("span", {
          className: "t-sub",
          children: e.text
        })]
      }, e.n))
    }), jsx(Beat, {
      at: [0.6, 1],
      className: "corner",
      children: jsxs(DotButton, {
        to: "sanchar",
        children: ["The full", jsx("br", {}), "story"]
      })
    }), jsx(Narration, {
      lines: [{
        at: [0.02, 0.2],
        say: sancharWords.say1
      }, {
        at: [0.29, 0.43],
        say: sancharWords.say2
      }, {
        at: [0.45, 0.85],
        say: sancharWords.say3
      }, {
        at: [0.9, 1],
        say: sancharWords.say4
      }]
    })]
  });
}

function Clutter({
  p: e
}) {
  let t = useViewport();
  let n = React.useMemo(() => {
    let [e, n] = t.split("x").map(Number);
    let r = isPhone(e, n);
    let i = seeded(41);
    let a = r ? sancharWords.clutter.slice(0, 15) : [...sancharWords.clutter, ...sancharWords.clutter.slice(0, 6)];
    let o = r ? 3 : 6;
    let s = Math.ceil(a.length / o);
    return a.map((t, r) => {
      let a = r % o;
      let c = Math.floor(r / o);
      return {
        text: t,
        x: ((a + 0.5) / o - 0.5) * e * 0.94 + (i() - 0.5) * e * 0.09,
        y: ((c + 0.5) / s - 0.5) * n * 0.8 + (i() - 0.5) * n * 0.09,
        r: (i() - 0.5) * 22,
        s: 0.75 + i() * (t.length < 8 ? 1.15 : 0.35),
        from: i(),
        look: Math.floor(i() * 3)
      };
    });
  }, [t]);
  return jsx("div", {
    className: "clutter",
    "aria-hidden": "true",
    children: n.map((t, r) => jsx(Junk, {
      it: t,
      i: r,
      n: n.length,
      p: e
    }, r))
  });
}

function Junk({
  it: e,
  i: t,
  n,
  p: r
}) {
  let {
    still: i
  } = useSettings();
  let a = 0.225 + t / n * 0.13;
  let o = 0.5 + e.from * 0.03;
  let s = useTransform(r, t => {
    let n = i ? 1 : easeOut(part(t, a, a + 0.018));
    let r = i ? 0 : part(t, 0.425 + e.from * 0.03, o) ** 2;
    let s = r * (e.r > 0 ? 200 : -200);
    return `translate(-50%, -50%) translate(${e.x * (1 - r)}px, ${e.y * (1 - r)}px) rotate(${e.r + s}deg) scale(${e.s * (1.5 - 0.5 * n) * (1 - r * 0.96)})`;
  });
  let c = useTransform(r, e => part(e, a, a + 0.006) * (i ? 1 - part(e, 0.43, 0.48) : 1 - part(e, o - 0.008, o)));
  return jsx(motion.span, {
    className: "junk",
    "data-look": e.look,
    style: {
      transform: s,
      opacity: c
    },
    children: e.text
  });
}

function AskCard() {
  let [e, t] = React.useState(null);
  let [n, r] = React.useState(0);
  let [i, a] = React.useState(false);
  let o = React.useRef(null);
  let {
    still: s
  } = useSettings();
  let c = e ? sancharWords.steps[e][n] : null;
  let l = (e, n) => {
    t(e);
    r(n);
    a(false);
    // Move the keyboard to the new question, unless the visitor has gone on to another section.
    setTimeout(() => scroll.now.id === "sanchar" && o.current?.focus({
      preventScroll: true
    }), 60);
  };
  let u = () => {
    a(true);
    setTimeout(() => l("lost", 0), s ? TIME.listenStill : TIME.listen);
  };
  let d = s ? {} : {
    initial: {
      opacity: 0,
      y: 26
    },
    animate: {
      opacity: 1,
      y: 0
    },
    exit: {
      opacity: 0,
      y: -18
    },
    transition: {
      duration: TIME.question / 1000,
      ease: EASE.swift
    }
  };
  return jsxs("div", {
    className: "ask-in",
    "data-voice": i ? "1" : "",
    children: [jsx("span", {
      className: "ask-steps",
      role: "img",
      "aria-label": `Step ${e ? n + 2 : 1} of 3`,
      children: [0, 1, 2].map(t => jsx("i", {
        "data-on": t <= (e ? n + 1 : 0) ? "1" : ""
      }, t))
    }), jsx(AnimatePresence, {
      mode: "popLayout",
      initial: false,
      children: c ? jsxs(motion.div, {
        className: "ask-body",
        ...d,
        children: [jsx("h3", {
          ref: o,
          tabIndex: -1,
          className: "t-title w-easy",
          children: c.ask
        }), jsx("p", {
          className: "t-lead",
          children: c.help
        }), jsx("button", {
          type: "button",
          className: "ask-go",
          "data-at": "0.66 0.8",
          onClick: () => n === 0 ? l(e, 1) : l(null, 0),
          children: c.go
        })]
      }, `${e}${n}`) : jsxs(motion.div, {
        className: "ask-body",
        ...d,
        children: [jsx("h3", {
          ref: o,
          tabIndex: -1,
          className: "t-title w-easy",
          children: sancharWords.question
        }), i ? jsx("p", {
          className: "ask-heard t-sub",
          "aria-live": "polite",
          children: sancharWords.heard
        }) : jsx("div", {
          className: "ask-answers",
          children: sancharWords.answers.map(e => jsx("button", {
            type: "button",
            "data-at": "0.66 0.8",
            onClick: () => l(e.key, 0),
            children: e.label
          }, e.key))
        }), jsxs("button", {
          type: "button",
          className: "ask-voice",
          "data-at": "0.66 0.8",
          onClick: u,
          disabled: i,
          children: [jsxs("span", {
            className: "ask-mic",
            "aria-hidden": "true",
            children: [jsx("i", {}), jsx("i", {}), jsx("i", {})]
          }), jsx("span", {
            className: "ask-voice-label",
            children: sancharWords.voice
          })]
        })]
      }, "ask")
    })]
  });
}

const RAD = Math.PI / 180;
const STRIP_DEGREES = 3.4;

function Orbit({
  cards: e,
  radius: t,
  face: n,
  height: r,
  turn: a,
  open: o,
  covered,
  still: s,
  className: c,
  children: l
}) {
  let u = React.useRef(null);
  let d = React.useRef({
    on: false,
    x: 0,
    a: 0,
    v: 0
  });
  let f = 360 / e.length;
  let p = f * 0.78;
  let m = React.useMemo(() => {
    let e = Math.ceil(p / STRIP_DEGREES);
    let n = p / e;
    let r = t * p * RAD;
    return {
      n: e,
      d: n,
      W: r,
      slice: r / e,
      chord: 2 * t * Math.sin(n * RAD / 2) + 1.2,
      z: t * Math.cos(n * RAD / 2)
    };
  }, [t, p]);
  React.useEffect(() => {
    let e = u.current;
    if (!e) {
      return;
    }
    let t = e.closest(".orbit");
    let n = e.parentElement;
    let r = -1;
    let c = [...e.children].map((e, t) => ({
      el: e,
      strips: [...e.children],
      phi: t * f,
      back: null,
      shown: null
    }));
    // The panels arrive one after another, so only one of them is fading at any moment.
    let show = e => c.forEach((t, n) => {
      let r = clamp(e * (c.length + 1) - n);
      if (r !== t.shown) {
        t.shown = r;
        t.el.style.visibility = r ? "" : "hidden";
        t.strips.forEach(e => e.style.opacity = r);
      }
    });
    let l = t => {
      e.style.transform = `rotateY(${t.toFixed(2)}deg)`;
      for (let e of c) {
        let n = Math.cos((e.phi + t) * RAD) < 0.02;
        if (n !== e.back) {
          e.back = n;
          e.el.classList.toggle("is-back", n);
        }
      }
    };
    l(a?.get() ?? 0);
    show(o?.get() ?? 1);
    let p = 0;
    let m = 0;
    let h = 0;
    let g = true;
    let _ = new IntersectionObserver(([e]) => {
      g = e.isIntersecting;
    });
    _.observe(t);
    let asleep = false;
    let v = e => {
      p = requestAnimationFrame(v);
      // Once the next section lies over it, the ring rests and is not drawn.
      let sleep = covered?.get() === 1;
      if (sleep !== asleep) {
        asleep = sleep;
        n.style.contentVisibility = sleep ? "hidden" : "";
      }
      if (!g || sleep) {
        m = 0;
        return;
      }
      let c = m ? Math.min((e - m) / 1000, 0.05) : 0;
      m = e;
      let u = d.current;
      if (!u.on && !s) {
        h -= 360 * c / (TIME.ring / 1000);
      }
      u.a += u.on ? 0 : u.v * c * 60;
      u.v *= Math.exp(-c / 0.5);
      l(h + u.a + (a?.get() ?? 0));
      let f = o?.get() ?? 1;
      if (f !== r) {
        r = f;
        show(f);
        let e = 0.8 + 0.2 * f;
        n.style.transform = `rotateX(-11deg) rotateZ(-5deg) scale3d(${e}, ${e}, ${e})`;
      }
    };
    p = requestAnimationFrame(v);
    return () => {
      cancelAnimationFrame(p);
      _.disconnect();
    };
  }, [s, f, a, o, covered, e, t]);
  let h = e => {
    if (e.pointerType !== "touch") {
      e.currentTarget.setPointerCapture(e.pointerId);
      d.current = {
        ...d.current,
        on: true,
        x: e.clientX,
        v: 0
      };
    }
  };
  let g = e => {
    let n = d.current;
    if (!n.on) {
      return;
    }
    let r = (e.clientX - n.x) / t * 57.3;
    n.a += r;
    n.v = r * 0.8;
    n.x = e.clientX;
  };
  let _ = () => {
    d.current.on = false;
  };
  return jsx("div", {
    className: cn("orbit", c),
    "data-cursor": "Spin",
    style: {
      "--R": `${t}px`,
      "--face": `${n}px`,
      "--H": `${r}px`
    },
    onPointerDown: h,
    onPointerMove: g,
    onPointerUp: _,
    onPointerCancel: _,
    children: jsxs("div", {
      className: "orbit-world",
      children: [jsx("div", {
        className: "orbit-face",
        children: l
      }), jsx("div", {
        className: "orbit-tilt",
        "aria-hidden": "true",
        children: jsx("div", {
          ref: u,
          className: "orbit-spin",
          children: e.map((e, t) => jsx("div", {
            className: "orbit-panel",
            children: Array.from({
              length: m.n
            }, (n, i) => {
              let a = t * f - p / 2 + m.d * (i + 0.5);
              return jsx("div", {
                className: "orbit-strip",
                style: {
                  width: m.chord,
                  height: r,
                  left: -m.chord / 2,
                  top: -r / 2,
                  transform: `rotateY(${a.toFixed(3)}deg) translateZ(${m.z.toFixed(2)}px)`
                },
                children: jsxs("div", {
                  className: "orbit-card",
                  style: {
                    width: m.W,
                    height: r,
                    left: -(i * m.slice) - (m.chord - m.slice) / 2,
                    background: e.color
                  },
                  children: [jsx("b", {
                    children: e.title
                  }), jsx("span", {
                    children: e.note
                  })]
                })
              }, i);
            })
          }, e.title))
        })
      })]
    })
  });
}

const INK = [10, 10, 10];
const skillColours = ["glide", "giottus", "tokendrift", "sanchar", "metro", "giottus"];

export function About() {
  return jsx(Scene, {
    id: "about",
    label: "About Nisha",
    tone: "light",
    len: 3.8,
    wipe: {
      x: 50,
      y: 47
    },
    covered: true,
    background: "var(--paper)",
    className: "about",
    children: jsx(AboutScene, {})
  });
}

function AboutScene() {
  let {
    p: e,
    enter: t,
    exit: n
  } = useScene();
  let {
    still: r
  } = useSettings();
  let i = useViewport();
  let a = React.useRef(null);
  let [o, s] = React.useState(false);
  let c = React.useMemo(() => {
    let [e, t] = i.split("x").map(Number);
    let n = isPhone(e, t);
    let r = n ? Math.min(e * 0.7, t * (t < 700 ? 0.28 : 0.36)) : Math.min(t * 0.6, e * 0.36);
    return {
      face: r,
      R: n ? Math.max(r * 0.78, t < 700 ? 170 : 205) : r * 0.735,
      H: n ? 62 : clamp(r * 0.176, 74, 104)
    };
  }, [i]);
  let l = useDotShapes(() => {
    let e = a.current;
    let t = e?.closest(".scene-view");
    if (!o || !e || !t) {
      return null;
    }
    let n = t.offsetWidth;
    let r = t.offsetHeight;
    let i = 0;
    let s = 0;
    let l = e.closest(".orbit");
    for (let e = l; e && e !== t; e = e.offsetParent) {
      i += e.offsetLeft;
      s += e.offsetTop;
    }
    let u = {
      x: i + l.offsetWidth / 2 - n / 2,
      y: s + l.offsetHeight / 2 - r / 2,
      d: c.face
    };
    return {
      dust: dotDust(n, r, INK, 0.5),
      face: dotsFromPhoto(e, u, INK)
    };
  }, [o, i]);
  let u = useMotionValue(0);
  let d = React.useRef(null);
  let f = () => {
    let i = l.current;
    let a = t.get();
    let o = e.get();
    let s = n.get();
    let c = smooth(part(o, 0.13, 0.2));
    u.set(i ? c : 1);
    if (!i || a < 0.3 || s > 0.5) {
      d.current = null;
    } else {
      d.current = {
        from: i.dust,
        to: i.face,
        mix: easeInOut(part(a, 0.4, 1)),
        alpha: part(a, 0.32, 0.5) * (1 - c),
        swirl: 0.5,
        stagger: STAGGER.portrait,
        breath: r ? 0 : 0.35,
        push: r ? 0 : 22
      };
    }
  };
  useDots(() => {
    f();
    return d.current;
  });
  useMotionValueEvent(e, "change", f);
  let p = useTransform(e, e => r ? part(e, 0.16, 0.17) : easeOut(part(e, 0.16, 0.34)));
  let m = useTransform(e, e => r ? -Math.round(e * 190 / 60) * 60 : -190 * (part(e, 0, 0.34) * 0.34 + part(e, 0.455, 0.645) * 0.305));
  let h = React.useMemo(() => skills.map((e, t) => ({
    title: e.name,
    note: e.note,
    color: t === 5 ? "var(--soft)" : `var(--c-${skillColours[t]})`
  })), []);
  return jsxs(Fragment, {
    children: [jsx("div", {
      className: "about-orbit",
      children: jsx(Orbit, {
        cards: h,
        radius: c.R,
        face: c.face,
        height: c.H,
        turn: m,
        open: p,
        covered: n,
        still: r,
        className: "about-ring",
        children: jsx(motion.img, {
          ref: a,
          src: "media/nisha.webp",
          alt: aboutWords.portrait,
          width: 1000,
          height: 1500,
          className: "about-photo",
          style: {
            opacity: u
          },
          draggable: false,
          onLoad: e => {
            e.currentTarget.decode().then(() => s(true), () => s(true));
          }
        })
      })
    }), jsx("ul", {
      className: "sr-only",
      children: skills.map(e => jsxs("li", {
        children: [e.name, ": ", e.note]
      }, e.name))
    }), jsx(Beat, {
      at: [0, 0.5],
      className: "about-left",
      children: jsx("h2", {
        className: "t-title w-hard",
        children: aboutWords.left
      })
    }), jsx(Beat, {
      at: [0.06, 0.5],
      className: "about-right",
      children: jsx("p", {
        className: "t-title w-easy",
        children: aboutWords.right
      })
    }), jsxs(Beat, {
      at: [0.55, 1],
      className: "about-left is-facts",
      children: [jsxs("h3", {
        className: "t-sub",
        children: [jsx("b", {
          children: aboutWords.facts[0]
        }), " ", jsx("br", {}), aboutWords.facts[1]]
      }), jsx("p", {
        className: "t-body",
        children: aboutWords.school
      })]
    }), jsxs(Beat, {
      at: [0.6, 1],
      className: "about-right is-facts",
      children: [jsxs("p", {
        className: "t-sub",
        children: [jsx("b", {
          children: aboutWords.open
        }), " ", jsx("br", {}), aboutWords.openNote]
      }), jsxs("p", {
        className: "about-links",
        children: [jsx("a", {
          className: "link",
          href: links.resume,
          target: "_blank",
          rel: "noreferrer",
          children: "Résumé"
        }), jsx("a", {
          className: "link",
          href: links.linkedin,
          target: "_blank",
          rel: "noreferrer",
          children: "LinkedIn"
        }), jsx("a", {
          className: "link",
          href: links.behance,
          target: "_blank",
          rel: "noreferrer",
          children: "Behance"
        })]
      })]
    }), jsx(Narration, {
      lines: [{
        at: [0.12, 0.5],
        say: aboutWords.say1
      }, {
        at: [0.58, 1],
        say: aboutWords.say2
      }]
    })]
  });
}

const WHITE_DOTS = [255, 255, 255];
const N_DOT = 8.5;
const N_EDGE = 9.5;
const nSpots = nPoints.map(([e, t]) => [N_EDGE + e * (100 - 2 * N_EDGE), N_EDGE + t * (120 - 2 * N_EDGE)]);
const nPath = [...nSpots].reverse();
const nLine = nPath.map(([e, t], n) => `${n ? "L" : "M"}${e} ${t}`).join(" ");
const nLengths = nPath.slice(1).map(([e, t], n) => Math.hypot(e - nPath[n][0], t - nPath[n][1]));
const nLength = nLengths.reduce((e, t) => e + t, 0);

const nReached = nSpots.map((e, t) => {
  let n = nSpots.length - 1 - t;
  return nLengths.slice(0, n).reduce((e, t) => e + t, 0) / nLength;
});

const N_DRAW = [0.42, 0.555];
const nWordSides = ["bl", "tl", "mid", "br", "tr"];

export function More() {
  return jsx(Scene, {
    id: "more",
    label: "One more thing",
    tone: "dark",
    len: 5.5,
    wipe: {
      x: 50,
      y: 50
    },
    covered: true,
    background: "#000",
    className: "more",
    children: jsx(MoreScene, {})
  });
}

function MoreScene() {
  let {
    p: e,
    enter: t,
    exit: n
  } = useScene();
  let {
    still: r,
    palette: i,
    vision: a,
    setVision: o,
    setStill: s
  } = useSettings();
  let c = useFontsReady();
  let l = useViewport();
  let u = isPhone(...l.split("x").map(Number));
  let d = React.useRef(null);
  let f = React.useRef(null);
  let p = React.useRef(null);
  let [m, h] = React.useState(false);
  let [g, _] = React.useState(false);
  let v = React.useMemo(() => window.matchMedia("(hover: hover) and (pointer: fine)").matches, []);
  let y = useDotShapes(() => {
    let e = f.current;
    let t = e?.closest(".scene-view");
    if (!c || !e || !t) {
      return null;
    }
    let n = 0;
    let r = 0;
    for (let i = e; i && i !== t; i = i.offsetParent) {
      n += i.offsetLeft;
      r += i.offsetTop;
    }
    let a = e.offsetWidth / 100;
    let o = nSpots.map(([e, o], s) => ({
      x: n + e * a - t.offsetWidth / 2,
      y: r + o * a - t.offsetHeight / 2,
      r: N_DOT * a,
      c: rgb(i[projects[s].id])
    }));
    return {
      words: dotsFromWords([d.current], WHITE_DOTS),
      five: dotsInCircles(o)
    };
  }, [c, l, i]);
  let S = React.useRef(null);
  useDots(() => {
    let i = y.current;
    let a = e.get();
    return !i || t.get() < 1 || a < 0.1 || a > 0.34 || n.get() > 0 ? null : (S.current = {
      from: i.words,
      to: i.five,
      mix: easeInOut(part(a, 0.125, 0.3)),
      alpha: smooth(part(a, 0.1, 0.125)) * (1 - smooth(part(a, 0.3, 0.335))),
      swirl: 0.8,
      stagger: STAGGER.five,
      breath: r ? 0 : 0.6,
      push: r ? 0 : 16
    }, S.current);
  });
  let C = useTransform(e, e => 1 - smooth(part(e, 0.1, 0.125)));
  let w = useTransform(e, e => y.current ? smooth(part(e, 0.3, 0.335)) : smooth(part(e, 0.12, 0.2)));
  let T = useTransform(e, e => 1 - part(e, N_DRAW[0], N_DRAW[1]));
  useMotionValueEvent(e, "change", e => nJoined.set(e >= N_DRAW[1] && n.get() < 1));
  let E = () => !r && e.get() > 0.975 && n.get() < 0.88;
  useMotionValueEvent(e, "change", () => document.documentElement.classList.toggle("is-flood", E()));
  useMotionValueEvent(n, "change", () => document.documentElement.classList.toggle("is-flood", E()));
  React.useEffect(() => () => {
    nJoined.set(false);
    document.documentElement.classList.remove("is-flood");
  }, []);
  let ee = useTransform(e, e => {
    let t = r ? +(e > 0.64) : easeInOut(part(e, 0.6, 0.68));
    return u ? `translateY(${-t * 19}svh) scale(${1 - t * 0.36})` : `translateX(${-t * 23}vw) scale(${1 - t * 0.2})`;
  });
  let te = useTransform(e, e => r ? 0 : (1 - easeOut(part(e, 0.75, 0.8))) * -260);
  let ne = useTransform(e, e => part(e, 0.75, 0.765));
  let re = useTransform([te, useTransform(e, e => {
    if (r) {
      return 1;
    }
    let t = part(e, 0.955, 1) ** 1.6;
    let n = (p.current?.offsetWidth ?? 60) * (u ? 0.64 : 0.8);
    return 1 + t * (2.3 * Math.hypot(window.innerWidth, window.innerHeight) / n);
  })], ([e, t]) => `translateY(${e}%) scale(${t})`);
  React.useEffect(() => {
    let t = t => {
      if (t.key !== "Tab") {
        return;
      }
      let n = e.get();
      if (n > 0.76 && n < 0.97) {
        _(true);
        h(true);
      }
    };
    window.addEventListener("keydown", t);
    return () => window.removeEventListener("keydown", t);
  }, [e]);
  let ie = a === "grey";
  let ae = e => {
    let [t, n] = nSpots[e];
    return {
      "--cx": `${t}%`,
      "--cy": `${n / 120 * 100}%`
    };
  };
  return jsxs(Fragment, {
    children: [jsx(motion.div, {
      className: "more-title",
      style: {
        opacity: C
      },
      children: jsx("h2", {
        ref: d,
        className: "t-head",
        children: moreWords.one
      })
    }), jsxs(motion.div, {
      ref: f,
      className: "more-n",
      style: {
        transform: ee
      },
      children: [jsxs(motion.svg, {
        viewBox: "0 0 100 120",
        "aria-hidden": "true",
        style: {
          opacity: w
        },
        children: [jsx(motion.path, {
          className: "more-line",
          d: nLine,
          pathLength: 1,
          style: {
            strokeDashoffset: T
          }
        }), nSpots.map(([t, n], r) => jsx(NDot, {
          x: t,
          y: n,
          i: r,
          p: e
        }, r))]
      }), projects.map((t, n) => jsxs(NWord, {
        i: n,
        p: e,
        style: ae(n),
        pos: nWordSides[n],
        children: [jsx("b", {
          children: t.word
        }), jsx("span", {
          children: t.name
        })]
      }, t.id)), jsx(motion.div, {
        ref: p,
        className: "more-six",
        "aria-hidden": "true",
        style: {
          opacity: ne,
          transform: re
        }
      })]
    }), jsxs("p", {
      className: "sr-only",
      children: ["Five dots, one for each project: ", projects.map(e => e.word).join(", "), ". Joined in order, they make the letter N."]
    }), jsx(Beat, {
      at: [0.64, 0.765],
      className: "more-side",
      children: jsxs("p", {
        className: "t-title",
        children: [jsx("span", {
          className: "w-easy",
          children: "It was always "
        }), jsx("b", {
          className: "w-hard",
          children: "one idea."
        })]
      })
    }), jsxs(Beat, {
      at: [0.78, 0.955],
      fade: 0.02,
      className: "more-side is-six",
      children: [jsx("p", {
        className: "t-sub w-easy",
        children: moreWords.six
      }), jsx("h3", {
        className: "t-title w-hard",
        children: moreWords.try
      }), jsxs("div", {
        className: "more-try",
        children: [jsxs("button", {
          type: "button",
          "aria-pressed": ie,
          onClick: () => {
            o(ie ? "full" : "grey");
            h(true);
          },
          children: [jsx("i", {
            "aria-hidden": "true"
          }), ie ? moreWords.colourBack : moreWords.colour]
        }), jsxs("button", {
          type: "button",
          "aria-pressed": r,
          onClick: () => {
            s(!r);
            h(true);
          },
          children: [jsx("i", {
            "aria-hidden": "true"
          }), r ? moreWords.motionBack : moreWords.motion]
        }), jsxs("p", {
          "data-on": g ? "1" : "",
          children: [jsx("i", {
            "aria-hidden": "true"
          }), jsxs("span", {
            children: [v ? g ? moreWords.mouseDone : moreWords.mouse : moreWords.reader, jsx("small", {
              children: v ? moreWords.mouseHelp : moreWords.readerHelp
            })]
          })]
        })]
      })]
    }), jsx(Narration, {
      lines: [{
        at: [0.15, 0.42],
        say: moreWords.say1
      }, {
        at: [0.44, 0.62],
        say: moreWords.say2
      }, {
        at: [0.64, 0.765],
        say: moreWords.say3
      }, {
        at: [0.8, 0.95],
        say: jsx("span", {
          "aria-live": "polite",
          children: m ? moreWords.say4 : moreWords.go
        })
      }]
    })]
  });
}

function NDot({
  x: e,
  y: t,
  i: n,
  p: r
}) {
  let i = N_DRAW[0] + (N_DRAW[1] - N_DRAW[0]) * nReached[n];
  let a = useTransform(r, e => 1 + 0.32 * Math.sin(Math.PI * part(e, i - 0.004, i + 0.03)));
  return jsx(motion.circle, {
    cx: e,
    cy: t,
    r: N_DOT,
    className: "more-dot",
    style: {
      fill: `var(--c-${projects[n].id})`,
      scale: a
    }
  });
}

function NWord({
  i: e,
  p: t,
  style: n,
  pos: r,
  children: i
}) {
  let a = 0.2 + e * 0.035;
  let o = nWordSides[e] === "mid" ? N_DRAW[0] + 0.012 : N_DRAW[0] + (N_DRAW[1] - N_DRAW[0]) * nReached[e];
  let s = useTransform(t, e => smooth(part(e, a, a + 0.03)) * (1 - smooth(part(e, o - 0.01, o + 0.02))));
  return jsx(motion.div, {
    className: "more-word",
    "data-pos": r,
    style: {
      ...n,
      opacity: s
    },
    "aria-hidden": "true",
    children: i
  });
}

export function End() {
  return jsx(Scene, {
    id: "end",
    label: "Say hello",
    tone: "dark",
    len: 0.7,
    wipe: {
      x: 50,
      y: 50
    },
    background: "#000",
    className: "end",
    children: jsx(EndScene, {})
  });
}

function EndScene() {
  let {
    still: e
  } = useSettings();
  let [t, n] = React.useState(false);
  let r = React.useMemo(() => window.matchMedia("(hover: hover) and (pointer: fine)").matches, []);
  return jsxs(Fragment, {
    children: [jsx(Smoke, {
      word: "NISHA",
      label: endWords.smoke,
      still: e,
      className: "end-smoke"
    }), jsx("p", {
      className: "end-hint",
      "aria-hidden": "true",
      children: r ? endWords.say : endWords.sayTouch
    }), jsxs(Beat, {
      at: [0.04, 1],
      className: "end-contact",
      children: [jsx("h2", {
        className: "t-sub w-hard",
        children: endWords.ask
      }), jsx("a", {
        className: "end-mail link",
        href: links.email,
        children: person.email
      }), jsxs("div", {
        className: "end-row",
        children: [jsxs("button", {
          type: "button",
          className: "end-copy",
          onClick: async () => {
            try {
              await navigator.clipboard.writeText(person.email);
            } catch {
              let e = document.createRange();
              let t = document.querySelector(".end-mail");
              if (t) {
                e.selectNodeContents(t);
                window.getSelection()?.removeAllRanges();
                window.getSelection()?.addRange(e);
              }
            }
            n(true);
            window.setTimeout(() => n(false), TIME.copied);
          },
          children: [jsx("i", {
            "aria-hidden": "true"
          }), t ? endWords.copied : endWords.copy]
        }), jsx("a", {
          className: "link",
          href: links.linkedin,
          target: "_blank",
          rel: "noreferrer",
          children: "LinkedIn"
        }), jsx("a", {
          className: "link",
          href: links.behance,
          target: "_blank",
          rel: "noreferrer",
          children: "Behance"
        }), jsx("a", {
          className: "link",
          href: links.github,
          target: "_blank",
          rel: "noreferrer",
          children: "GitHub"
        }), jsx("a", {
          className: "link",
          href: links.resume,
          target: "_blank",
          rel: "noreferrer",
          children: "Résumé"
        }), jsxs("button", {
          type: "button",
          className: "end-again",
          onClick: t => {
            let n = t.currentTarget.getBoundingClientRect();
            travelTo("start", {
              color: "#000",
              from: {
                x: n.left + n.width / 2,
                y: n.top + n.height / 2
              },
              swap: () => window.dispatchEvent(new Event("nisha:replay"))
            });
          },
          children: [jsx("i", {
            "aria-hidden": "true"
          }), endWords.again]
        })]
      }), jsx("p", {
        className: "end-note t-note",
        children: endWords.note
      }), jsx("p", {
        className: "sr-only",
        role: "status",
        children: t ? "Email address copied." : ""
      })]
    })]
  });
}
