import { React, animate, motion, motionValue, useMotionTemplate, useTransform, jsxRuntime } from "./vendor.js";
import { useSettings } from "./settings.js";
import { scroll } from "./scroll.js";

const { jsx } = jsxRuntime;

const storyIds = ["glide", "giottus", "tokendrift", "metro", "sanchar"];

function readRoute(e) {
  let t = e.replace(/^#\/?/, "");
  return t === "menu" || t === "quick" || t === "try" ? {
    sheet: t
  } : storyIds.includes(t) ? {
    sheet: "story",
    id: t
  } : {
    sheet: "none"
  };
}

let route = readRoute(window.location.hash);
let sheetsOpened = 0;

export const opener = {
  at: {
    x: window.innerWidth / 2,
    y: window.innerHeight / 2
  },
  el: null
};

const routeListeners = new Set();

const routeChanged = () => {
  let e = readRoute(window.location.hash);
  if (JSON.stringify(e) !== JSON.stringify(route)) {
    route = e;
    routeListeners.forEach(e => e());
  }
};

window.addEventListener("hashchange", routeChanged);
window.addEventListener("popstate", routeChanged);

export function openSheet(e, t) {
  if (t) {
    let e = t.getBoundingClientRect();
    opener.at = {
      x: e.left + e.width / 2,
      y: e.top + e.height / 2
    };
    if (route.sheet === "none") {
      opener.el = t;
    }
  }
  if (route.sheet === "none") {
    sheetsOpened++;
    window.history.pushState({
      sheet: 1
    }, "", `#/${e}`);
  } else {
    window.history.replaceState(window.history.state, "", `#/${e}`);
  }
  routeChanged();
}

export function closeSheet() {
  if (route.sheet !== "none") {
    if (sheetsOpened > 0 && window.history.state?.sheet) {
      sheetsOpened--;
      window.history.back();
    } else {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      routeChanged();
    }
  }
}

export const useRoute = () => React.useSyncExternalStore(e => {
  routeListeners.add(e);
  return () => {
    routeListeners.delete(e);
  };
}, () => route);

const curtainSize = motionValue(0);
const curtainX = motionValue(50);
const curtainY = motionValue(50);
const curtainColour = motionValue("#fff");
let curtainBusy = false;

export async function goTo(e, t = {}) {
  if (t.still) {
    t.swap?.();
    scroll.go(e, t.at, true);
  } else {
    curtainBusy ||= (curtainBusy = true, t.from && (curtainX.set(t.from.x / window.innerWidth * 100), curtainY.set(t.from.y / window.innerHeight * 100)), curtainColour.set(t.color ?? "#fff"), await animate(curtainSize, 1, {
      duration: 0.55,
      ease: [0.6, 0, 0.3, 1]
    }), t.swap?.(), scroll.go(e, t.at, true), await new Promise(e => setTimeout(e, 90)), curtainX.set(50), curtainY.set(50), await animate(curtainSize, 0, {
      duration: 0.75,
      ease: [0.7, 0, 0.2, 1]
    }), false);
  }
}

export function Curtain() {
  let e = useMotionTemplate`circle(${useTransform(curtainSize, e => e * 75)}vmax at ${curtainX}% ${curtainY}%)`;
  let t = useTransform(curtainSize, e => e > 0 ? "visible" : "hidden");
  return jsx(motion.div, {
    "aria-hidden": "true",
    style: {
      position: "fixed",
      inset: 0,
      zIndex: 80,
      background: curtainColour,
      clipPath: e,
      visibility: t,
      pointerEvents: "none"
    }
  });
}

export function useGoTo() {
  let {
    still: e
  } = useSettings();
  return (t, n = "#000", r) => {
    closeSheet();
    window.setTimeout(() => goTo(t, {
      at: r,
      still: e,
      color: n
    }), e ? 0 : 420);
  };
}
