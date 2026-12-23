import { React, cn, motion, motionValue, useTransform, jsxRuntime } from "./vendor.js";
import { part, smooth, weight } from "./motion.js";
import { useSettings, visionLabels } from "./settings.js";
import { links, person, projects } from "./words.js";
import { LENGTH_SCALE, WIPE_SCREENS, scroll, wipeRadius } from "./scroll.js";
import { openSheet } from "./go.js";

const { Fragment, jsx, jsxs } = jsxRuntime;

export function ScrollArea({
  children: e
}) {
  let {
    still: t
  } = useSettings();
  React.useEffect(() => scroll.start(t), [t]);
  React.useEffect(() => {
    scroll.measure();
    let e = new ResizeObserver(scroll.measure);
    e.observe(document.body);
    window.addEventListener("resize", scroll.measure);
    return () => {
      e.disconnect();
      window.removeEventListener("resize", scroll.measure);
    };
  }, []);
  return jsxs(Fragment, {
    children: [jsx("div", {
      id: "vh-probe",
      "aria-hidden": "true"
    }), e]
  });
}

const SceneContext = React.createContext(null);

export function useScene() {
  let e = React.useContext(SceneContext);
  if (!e) {
    throw Error("useScene needs Scene");
  }
  return e;
}

export function Scene({
  id: e,
  label: t,
  tone: n,
  len: r,
  wipe: i,
  covered: a,
  background: l,
  className: u,
  children: d
}) {
  let f = r * LENGTH_SCALE;
  let p = React.useRef(null);
  let m = React.useRef(null);
  let {
    still: h
  } = useSettings();
  let g = i ? i.x : null;
  let _ = i?.y ?? 50;
  let c = i?.dot ?? false;
  let v = i ? WIPE_SCREENS : 0;
  let y = a ? WIPE_SCREENS : 0;
  let w = React.useMemo(() => ({
    enter: motionValue(+!v),
    p: motionValue(0),
    exit: motionValue(0)
  }), [v]);
  React.useLayoutEffect(() => {
    if (p.current) {
      return scroll.add({
        id: e,
        name: t,
        el: p.current,
        tone: n,
        pre: v,
        len: f,
        post: y,
        top: 0,
        wipe: g === null ? undefined : {
          x: g,
          y: _,
          dot: c
        },
        background: l,
        ...w
      });
    }
  }, [e, t, n, v, f, y, w, g, _, c, l]);
  // A section opens as a circle, or fades in when motion is off. Both values are always set: one that is taken
  // away when the visitor changes the mode would stay on the page as it was, and hide the section.
  let T = useTransform(w.enter, e => {
    if (h || e >= 1) {
      return "none";
    }
    if (e <= 0) {
      return "circle(0px)";
    }
    let t = { x: g ?? 50, y: _, dot: c };
    // The middle is measured on the part of the screen that is always visible, as everything inside a section is.
    return `circle(${wipeRadius(t, e, scroll.vw, scroll.vh)}px at ${t.x}% ${_}svh)`;
  });
  let E = useTransform(w.enter, e => h ? part(e, 0.4, 1) : 1);
  let ee = useTransform(w.exit, e => h ? 1 : 1 - e * 0.09);
  let te = useTransform(w.enter, e => e < 0.5 ? "none" : "auto");
  let ne = React.useMemo(() => ({
    id: e,
    ...w,
    view: m
  }), [e, w]);
  return jsx("section", {
    ref: p,
    "aria-label": t,
    className: cn("scene", u),
    "data-tone": n,
    style: {
      "--screens": v + f + y + 1,
      "--overlap": i ? WIPE_SCREENS + 1 : 0
    },
    onFocusCapture: t => {
      let n = t.target.closest("[data-at]")?.dataset.at ?? "0 1";
      if (!t.target.matches(":focus-visible")) {
        return;
      }
      let [r, i] = n.split(" ").map(Number);
      scroll.show(e, r, i ?? r);
    },
    children: jsx(motion.div, {
      ref: m,
      className: "scene-view",
      style: {
        background: l,
        clipPath: i ? T : undefined,
        opacity: i ? E : undefined,
        pointerEvents: i ? te : undefined
      },
      children: jsx(SceneContext.Provider, {
        value: ne,
        children: jsx(motion.div, {
          className: "scene-safe",
          style: {
            scale: a ? ee : undefined
          },
          children: d
        })
      })
    })
  });
}

export const nPoints = [[0, 1], [0, 0], [0.5, 0.5], [1, 1], [1, 0]];
export const nJoined = motionValue(false);

export function NMark({
  lit: e = 5,
  joined: t = false,
  plain: n = false,
  className: r
}) {
  let i = 5.4;
  let a = ([e, t]) => [6.4 + e * (40 - 2 * i - 2), 6.4 + t * (48 - 2 * i - 2)];
  let o = nPoints.map((e, t) => `${t ? "L" : "M"}${a(e).join(" ")}`).join("");
  return jsxs("svg", {
    viewBox: "0 0 40 48",
    className: cn("nmark", t && "is-joined", n && "is-plain", r),
    "aria-hidden": "true",
    children: [jsx("path", {
      className: "nmark-track",
      d: o
    }), jsx("path", {
      className: "nmark-line",
      d: o,
      pathLength: 1
    }), nPoints.map((t, n) => {
      let [r, o] = a(t);
      return jsxs("g", {
        className: cn("nmark-point", n < e && "is-lit"),
        style: {
          "--dot": `var(--c-${projects[n].id})`,
          "--i": n
        },
        children: [jsx("circle", {
          cx: r,
          cy: o,
          r: i,
          className: "nmark-ring"
        }), jsx("circle", {
          cx: r,
          cy: o,
          r: i,
          className: cn("nmark-dot", n < e && "is-lit")
        })]
      }, n);
    })]
  });
}

export function DotButton({
  to: e,
  onClick: t,
  className: n,
  children: r,
  label: i
}) {
  return jsx("button", {
    type: "button",
    className: cn("dotbtn", n),
    "aria-label": i,
    onClick: n => {
      if (e) {
        openSheet(e, n.currentTarget);
      }
      t?.(n.currentTarget);
    },
    children: r
  });
}

export function Phone({
  shots: e,
  now: t,
  className: n,
  children: r
}) {
  let i = e?.findIndex(e => e.key === t) ?? 0;
  return jsx("div", {
    className: cn("phone", n),
    children: jsxs("div", {
      className: "phone-screen",
      children: [e?.map((e, t) => jsx("img", {
        src: e.src,
        alt: t === i ? e.alt : "",
        "aria-hidden": t !== i,
        "data-pos": t === i ? "on" : t < i ? "past" : "next",
        width: 780,
        height: 1688,
        loading: "lazy",
        decoding: "async",
        draggable: false
      }, e.key)), r]
    })
  });
}

const visions = ["full", "cvd", "grey"];

export function VisionSwitch({
  className: e,
  onPick: t
}) {
  let {
    vision: n,
    setVision: r
  } = useSettings();
  let i = React.useRef([]);
  let a = visions.indexOf(n);
  let o = e => {
    t?.();
    r(visions[e]);
  };
  return jsxs("div", {
    className: cn("vswitch", e),
    role: "radiogroup",
    "aria-label": "How this website shows colour",
    "data-at": undefined,
    onKeyDown: e => {
      let t = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!t) {
        return;
      }
      e.preventDefault();
      let n = (a + t + 3) % 3;
      o(n);
      i.current[n]?.focus();
    },
    children: [jsx("i", {
      className: "vswitch-knob",
      style: {
        transform: `translateY(${a * 100}%)`
      },
      "aria-hidden": "true",
      children: jsx("b", {})
    }), visions.map((e, t) => jsx("button", {
      ref: e => {
        i.current[t] = e;
      },
      type: "button",
      role: "radio",
      "aria-checked": t === a,
      tabIndex: t === a ? 0 : -1,
      onClick: () => o(t),
      children: visionLabels[e]
    }, e))]
  });
}

export const tint = e => `var(--c-${e})`;

export function ContactLinks({
  className: e
}) {
  return jsxs("p", {
    className: e,
    children: [jsx("a", {
      className: "link",
      href: links.email,
      children: person.email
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
    })]
  });
}

function beatOpacity(e, [t, n], r, o) {
  let i = t <= 0 ? 1 : smooth(part(e, t, t + r));
  let a = n >= 1 ? 1 : 1 - smooth(part(e, n - o, n));
  return Math.min(i, a);
}

/* Something that is on screen for part of a section. fade: how long it takes to come, and to leave unless leave says so.
   words: only text, so presses go through to what is behind it. */
export function Beat({
  at: e,
  fade: t = 0.045,
  leave: h = t,
  rise: n = 26,
  words = false,
  className: r,
  style: i,
  children: a,
  p: o
}) {
  let s = useScene();
  let {
    still: c
  } = useSettings();
  let l = o ?? s.p;
  let u = useTransform(l, n => beatOpacity(n, e, t, h));
  let d = useTransform(l, r => c ? 0 : r < (e[0] + e[1]) / 2 ? e[0] <= 0 ? 0 : (1 - smooth(part(r, e[0], e[0] + t))) * n : e[1] >= 1 ? 0 : -smooth(part(r, e[1] - h, e[1])) * n);
  let f = useTransform(u, e => e > 0.5 ? "auto" : "none");
  return jsx(motion.div, {
    className: cn("beat", r),
    "data-at": `${e[0] + t} ${e[1] - h}`,
    style: {
      ...i,
      opacity: u,
      y: d,
      pointerEvents: words ? "none" : f
    },
    children: a
  });
}

/* The sentences at the foot of the screen. Two that share a moment take turns by themselves: on says whose turn it is. */
export function Narration({
  lines: e,
  className: t
}) {
  let {
    exit: n
  } = useScene();
  let r = useTransform(n, [0.02, 0.2], [1, 0]);
  return jsx(motion.div, {
    className: cn("narration", t),
    style: {
      opacity: r
    },
    children: e.map((e, t) => jsx(Beat, {
      at: e.at,
      fade: 0.03,
      rise: 12,
      words: true,
      className: "narration-line",
      children: jsx("p", {
        "data-on": e.on,
        children: e.say
      })
    }, t))
  });
}

export function WeightText({
  p: e,
  over: t,
  from: n,
  to: r,
  className: i,
  children: a
}) {
  let o = useTransform(e, e => weight(n, r, smooth(part(e, t[0], t[1]))));
  return jsx(motion.span, {
    className: i,
    style: {
      fontVariationSettings: o
    },
    children: a
  });
}

export function useViewport() {
  let [e, t] = React.useState(() => `${window.innerWidth}x${window.innerHeight}`);
  React.useEffect(() => {
    let e = 0;
    let n = window.innerWidth;
    let r = window.innerHeight;
    let i = () => {
      clearTimeout(e);
      e = window.setTimeout(() => {
        let e = window.innerWidth;
        let i = window.innerHeight;
        if (!(e === n && Math.abs(i - r) < 120)) {
          n = e;
          r = i;
          t(`${n}x${r}`);
        }
      }, 180);
    };
    window.addEventListener("resize", i);
    return () => {
      clearTimeout(e);
      window.removeEventListener("resize", i);
    };
  }, []);
  return e;
}

let fontsLoading = null;

export function useFontsReady() {
  let [e, t] = React.useState(false);
  React.useEffect(() => {
    let e = true;
    (fontsLoading ??= Promise.race([Promise.all([document.fonts.load("200 80px \"Ysabeau Variable\"", "Nisha easy"), document.fonts.load("900 80px \"Ysabeau Variable\"", "Nisha messy")]), new Promise(e => setTimeout(e, 3500))])).then(() => e && t(true));
    return () => {
      e = false;
    };
  }, []);
  return e;
}
