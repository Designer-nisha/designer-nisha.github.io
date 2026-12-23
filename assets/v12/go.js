/* Getting around: addresses, back and forward, the curtain, and opening and closing the pages on top.
   #glide is a place in the story. #/glide is Glide's full story, opened on top of it. */

import { React, animate, motion, motionValue, useMotionTemplate, useTransform, jsxRuntime } from "./vendor.js";
import { EASE, STOPS, TIME, stopOf } from "./motion.js";
import { scroll } from "./scroll.js";

const { Fragment, jsx, jsxs } = jsxRuntime;

const ADDRESS = {
  start: "",
  mess: "how-i-work",
  glide: "glide",
  giottus: "giottus",
  tokendrift: "tokendrift",
  metro: "metro",
  sanchar: "sanchar",
  about: "about",
  more: "one-more-thing",
  end: "contact"
};
const storyIds = ["glide", "giottus", "tokendrift", "metro", "sanchar"];

/* ---------- reading and writing the address ---------- */

function readSheet() {
  const name = window.location.hash.startsWith("#/") ? window.location.hash.slice(2) : "";
  if (name === "menu" || name === "quick" || name === "try") {
    return { sheet: name };
  }
  return storyIds.includes(name) ? { sheet: "story", id: name } : { sheet: "none" };
}

/* The stop this history entry belongs to. */
function readStop() {
  const saved = window.history.state?.stop;
  if (STOPS[saved]) {
    return saved;
  }
  const { sheet, id } = readSheet();
  if (sheet !== "none") {
    return id || sheet === "try" ? stopOf(id ?? "glide") : null;
  }
  const name = window.location.hash.slice(1);
  return stopOf(Object.keys(ADDRESS).find(e => ADDRESS[e] === name) ?? "start");
}

const addressOf = stop => {
  const name = ADDRESS[STOPS[stop].id];
  return window.location.pathname + window.location.search + (name && `#${name}`);
};

const write = (how, stop) => window.history[how]({ stop }, "", addressOf(stop));

/* ---------- pages on top: menu, short version, try it, full stories ---------- */

let route = readSheet();
let opened = 0;
const listeners = new Set();

export const opener = {
  at: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
  el: null
};

function setRoute(next) {
  if (next.sheet !== route.sheet || next.id !== route.id) {
    route = next;
    listeners.forEach(e => e());
  }
}

export const useRoute = () => React.useSyncExternalStore(e => {
  listeners.add(e);
  return () => {
    listeners.delete(e);
  };
}, () => route);

export function openSheet(name, button) {
  if (button) {
    const box = button.getBoundingClientRect();
    opener.at = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    if (route.sheet === "none") {
      opener.el = button;
    }
  }
  closing.atOnce = false;
  const state = { stop: scroll.goal, sheet: 1 };
  if (route.sheet === "none") {
    opened++;
    window.history.pushState(state, "", `#/${name}`);
  } else {
    window.history.replaceState({ ...window.history.state, ...state }, "", `#/${name}`);
  }
  setRoute(readSheet());
}

export function closeSheet() {
  if (route.sheet === "none") {
    return;
  }
  closing.atOnce = false;
  if (opened > 0) {
    opened--;
    window.history.back();
  } else {
    write("replaceState", scroll.goal);
    setRoute(readSheet());
  }
}

/* ---------- travelling ---------- */

const curtainSize = motionValue(0);
const curtainX = motionValue(50);
const curtainY = motionValue(50);
const curtainColour = motionValue("#fff");
const nextFrame = () => new Promise(e => requestAnimationFrame(() => requestAnimationFrame(e)));
let trip = 0;
export const closing = { atOnce: false }; // the page on top is already hidden by the curtain

/* Go to a stop. It can be called at any moment: the latest call wins. */
export async function travel(stop, { color = "#000", from, history = "push", swap } = {}) {
  const mine = ++trip;
  const arrive = () => {
    // From a page on top, its own history entry becomes the new place. Going back then returns to where it was opened.
    const onTop = route.sheet !== "none";
    if (history === "push") {
      write(onTop ? "replaceState" : "pushState", stop);
      opened = onTop ? Math.max(0, opened - 1) : opened;
    }
    closing.atOnce = true;
    setRoute(readSheet());
    swap?.();
  };
  scroll.busy = true;
  if (scroll.still) {
    scroll.busy = false;
    scroll.play(stop, { onSwap: arrive });
    return;
  }
  const closed = curtainSize.get() < 0.02;
  if (closed) {
    curtainX.set(from ? from.x / window.innerWidth * 100 : 50);
    curtainY.set(from ? from.y / window.innerHeight * 100 : 50);
  }
  curtainColour.set(color);
  await animate(curtainSize, 1, { duration: TIME.curtainIn / 1000 * (1 - curtainSize.get() * 0.6), ease: EASE.curtainIn });
  if (mine !== trip) {
    return;
  }
  arrive();
  scroll.place(stop, true);
  await nextFrame();
  if (mine !== trip) {
    return;
  }
  curtainX.set(50);
  curtainY.set(50);
  scroll.busy = false;
  await animate(curtainSize, 0, { duration: TIME.curtainOut / 1000, ease: EASE.curtainOut });
}

export const travelTo = (id, options) => travel(stopOf(id), options);

export function Curtain() {
  const radius = useTransform(curtainSize, e => e * 75);
  const clipPath = useMotionTemplate`circle(${radius}vmax at ${curtainX}% ${curtainY}%)`;
  const visibility = useTransform(curtainSize, e => e > 0 ? "visible" : "hidden");
  const veilShown = useTransform(scroll.veil, e => e > 0 ? "visible" : "hidden");
  return jsxs(Fragment, {
    children: [jsx(motion.div, {
      // Reduced motion: words fade out into the page's own colour, and the next ones fade in.
      "aria-hidden": "true",
      style: { position: "fixed", inset: 0, zIndex: 30, background: scroll.veilColour, opacity: scroll.veil, visibility: veilShown, pointerEvents: "none" }
    }), jsx(motion.div, {
      "aria-hidden": "true",
      style: { position: "fixed", inset: 0, zIndex: 80, background: curtainColour, clipPath, visibility, pointerEvents: "none" }
    })]
  });
}

/* ---------- the browser's own buttons ---------- */

window.history.scrollRestoration = "manual";
scroll.index = readStop() ?? 0;
if (!window.history.state) {
  window.history.replaceState({ stop: scroll.index }, "");
}

// Stepping through the story keeps this history entry up to date, so refresh and back find the exact place.
scroll.onLand = stop => {
  if (route.sheet === "none") {
    write("replaceState", stop);
  }
};
// Home, End and the scroll bar can go a long way at once.
scroll.onFar = (stop, options) => {
  if (stop !== scroll.goal) {
    travel(stop, options);
  }
};

window.addEventListener("popstate", () => {
  const next = readSheet();
  const stop = readStop();
  if (!window.history.state) {
    window.history.replaceState({ stop: stop ?? scroll.goal }, "");
  }
  setRoute(next);
  if (stop === null || stop === scroll.goal && !scroll.busy) {
    return;
  }
  if (next.sheet === "none") {
    travel(stop, { history: "keep" });
  } else {
    scroll.place(stop);
  }
});
