/* All timing lives in this file: how long each move takes, how it eases, and where the story stops.
   Times are in milliseconds. To make the site calmer or quicker, change it here and nowhere else. */

export const TIME = {
  page: 1200, // the next section opening over the last one
  shortest: 260, // no move is quicker than this
  hurry: 2.2, // a move runs this much faster once the visitor has asked for the next one...
  hurryIn: 250, // ...and takes this long to get up to that speed, so nothing jerks
  curtainIn: 420, // menu, dots and cards: the circle covers the page...
  curtainOut: 620, // ...and opens on the new place
  sheet: 700, // the menu or a full story opening, and closing
  fadeOut: 150, // reduced motion: the old words fade...
  fadeHold: 50, // fully covered, while the next stop is put in place
  fadeIn: 210, // ...and the new ones come in
  recolour: 480, // the colour picture changing when the switch is used
  pick: 420, // to the stop that belongs to a control, such as a position of Glide's dial
  follow: 80, // the scroll bar is dragged: the page glides after it, this far behind
  catchUp: 90, // ...or, on phones and with reduced motion, looks this often whether the hand has slowed down
  skip: 2500, // a longer stretch of the story than this is skipped, not played
  introHurry: 5, // a scroll during the opening finishes it this much faster
  read: 3400, // TokenDrift: time to read the first sentence under the lens, before the second takes its place
  question: 350, // one question on the Sanchar card giving way to the next
  listen: 2100, // the Sanchar card listening before it answers
  listenStill: 900, // the same with reduced motion
  ring: 46000, // one full turn of the skills ring
  copied: 2400 // "Copied" stays this long
};

/* The opening, in seconds from the moment the fonts are ready. */
export const OPENING = {
  burst: [0.55, 1.5], // one dot becomes many
  light: [0.55, 3.2], // the light behind the words opens
  gather: [1.38, 3.15], // the dots gather into the name
  name: [3.15, 3.6] // the real letters take over, and the opening is done
};

/* What counts as one gesture. */
export const GESTURE = {
  wheel: 24, // px a wheel or trackpad must move
  swipe: 28, // px a finger must move
  quiet: 150, // ms without wheel events: the next one is a new gesture
  again: 400, // ms before a second push during a move counts
  endless: 4000, // ms of steady rolling with no pause at all: take another step, so nobody gets stuck
  settle: 140, // ms after the page was moved some other way (find in page, a screen reader)
  drag: 3, // px the scroll bar must be moved
  hold: 180 // ms a finger must rest on the scroll bar to take it: a quick swipe there is still a swipe
};

export const EASE = {
  swift: [0.2, 0.8, 0.2, 1],
  curtainIn: [0.6, 0, 0.3, 1],
  curtainOut: [0.7, 0, 0.2, 1],
  bounce: [0.3, 1.35, 0.4, 1]
};

/* How far apart the dots set off when one picture turns into another: 0 is all together, near 1 is one by one. */
export const STAGGER = {
  burst: 0.12, name: 0.55, messy: 0.6, clear: 0.7, // Hello
  plate: 0.7, greyOut: 0.9, switchOn: 0.35, recolour: 0.9, // Giottus Futures
  named: 0.7, // How I work: the five projects are named one after the other
  crowd: 0.8, // Chennai Metro
  portrait: 0.6, // About
  five: 0.6 // One more thing
};

/* Springs, for the things a visitor moves by hand. */
export const SPRING = {
  dial: { type: "spring", stiffness: 170, damping: 19, mass: 0.9 },
  lens: { stiffness: 260, damping: 30, mass: 0.6 }
};

/* Letters that grow bolder. Every weight in between is a new cut of the font, which a phone needs about 10 ms to
   make. So letters use a fixed set of weights, and on touch screens the small labels change at once. */
export const TOUCH = globalThis.matchMedia?.("(pointer: coarse)").matches ?? false;
const WEIGHT_STEP = TOUCH ? 40 : 5;
export const weight = (from, to, u) => `"wght" ${to - Math.round((to - from) * (1 - u) / WEIGHT_STEP) * WEIGHT_STEP}`;

/* The small transitions in site.css use these by name. */
const curve = e => `cubic-bezier(${e})`;
export const CSS_TIME = {
  "--quick": "240ms", // a colour, or a fade
  "--base": "450ms", // a button, a knob or a label that moves
  "--slow": "700ms", // a picture or a card that slides or turns
  "--letters": TOUCH ? "0ms" : "450ms", // a label growing bolder
  "--line": "1400ms", // the lines of the N being drawn
  "--stagger": "70ms", // from one dot of the N to the next
  "--fall": "2000ms", // loops: the dot in the scroll cue...
  "--wave": "1500ms", // ...and the waves around the microphone
  "--swift": curve(EASE.swift),
  "--swing": curve(EASE.curtainIn),
  "--bounce": curve(EASE.bounce)
};

/* The story, section by section. One gesture moves to the next stop.
   at: the part of the section where that stop rests. Nothing on screen changes between the two numbers.
   ms: how long it takes to get there from the stop before it (or from the moment the section has opened).
   via: points to pass on the way, each with its own time.
   out: time for the section's own ending, before the next section opens. */
export const STORY = {
  start: {
    stops: [
      { at: [0, 0], ms: 0 }, // Hi, I'm Nisha
      // The words turn into dots, the dots drift over slowly, the next word takes their place.
      { via: [[0.08, 80], [0.13, 260], [0.35, 2100]], at: [0.386, 0.5], ms: 300 }, // messy
      { via: [[0.545, 280], [0.78, 2100]], at: [0.822, 0.999], ms: 300 } // clear
    ]
  },
  mess: {
    stops: [
      { at: [0.11, 0.11], ms: 260 }, // every project starts as a mess
      { at: [0.291, 0.334], ms: 1000 }, // the line
      { at: [0.58, 0.58], ms: 1200 }, // the circle
      { at: [0.75, 0.75], ms: 1000 }, // then I cut
      { at: [0.902, 0.914], ms: 1200 }, // five left
      { via: [[0.95, 1200]], at: [0.985, 0.996], ms: 1900 } // they close into dots, and each gets one plain word
    ]
  },
  glide: {
    stops: [
      { at: [0.101, 0.169], ms: 420 }, // paying is easy
      { at: [0.361, 0.409], ms: 1100 }, // this is Glide
      { at: [0.511, 0.529], ms: 900 }, // a switch, a dial
      { at: [0.601, 0.618], ms: 700 }, // you pay
      { at: [0.622, 0.748], ms: 700 }, // it pays
      { at: [0.752, 0.999], ms: 700 } // it asks
    ]
  },
  giottus: {
    stops: [
      { at: [0.001, 0.174], ms: 0 }, // green is buy
      { at: [0.301, 0.384], ms: 1000 }, // find the word
      { at: [0.641, 0.784], ms: 1500 }, // the switch
      { at: [0.876, 0.884], ms: 800 }, // 102 seconds
      { at: [0.966, 0.999], ms: 1300 } // 34 seconds
    ]
  },
  tokendrift: {
    stops: [
      { via: [[0.06, 340], [0.09, 260]], at: [0.151, 0.184], ms: 480 }, // the missing letter
      { at: [0.386, 0.539], ms: 1200 }, // five errors, and an invitation to press one
      { at: [0.971, 0.999], ms: 2600 } // all five fixed
    ]
  },
  metro: {
    stops: [
      { at: [0.24, 0.24], ms: 900 }, // the train comes in
      { at: [0.346, 0.649], ms: 850 }, // the signs
      { at: [0.821, 0.829], ms: 1500 }, // the crowd spreads out
      { at: [0.911, 0.999], ms: 850 } // 7 of 8 people
    ]
  },
  sanchar: {
    stops: [
      { at: [0.081, 0.154], ms: 420 }, // you lost your phone
      { at: [0.374, 0.399], ms: 1500 }, // and you get this
      { at: [0.646, 0.819], ms: 1400 }, // what happened?
      { via: [[0.855, 140]], at: [0.931, 0.999], ms: 800 } // the results
    ]
  },
  about: {
    stops: [
      { at: [0.341, 0.454], ms: 1050 }, // the story
      { at: [0.646, 0.999], ms: 1000 } // open to work
    ]
  },
  more: {
    stops: [
      { at: [0.001, 0.099], ms: 0 }, // one more thing
      { at: [0.371, 0.389], ms: 1700 }, // five problems
      { at: [0.587, 0.589], ms: 1700 }, // the N
      { at: [0.686, 0.719], ms: 950 }, // one idea
      { at: [0.831, 0.919], ms: 1100 } // try to break it
    ],
    out: 780
  },
  end: {
    stops: [
      { at: [0.086, 0.999], ms: 280 } // say hello
    ]
  }
};

/* Every stop in one list, in order. A place on the site is simply a number in this list. */
export const STOPS = Object.entries(STORY).flatMap(([id, { stops }]) => stops.map((stop, i) => ({ id, i, n: stops.length, at: stop.at })));
export const stopOf = (id, i = 0) => STOPS.findIndex(stop => stop.id === id && stop.i === i);

export const clamp = (e, t = 0, n = 1) => Math.min(n, Math.max(t, e));
export const mix = (e, t, n) => e + (t - e) * n;
export const part = (e, t, n) => clamp((e - t) / (n - t));
export const smooth = e => e * e * (3 - 2 * e);
export const easeOut = e => 1 - (1 - e) ** 3;
export const easeInOut = e => e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2;

/* The pace of a whole move: it starts at once, keeps an even speed, and lands softly. */
export function pace(u, up = 0.14, down = 0.3) {
  const speed = 1 / (1 - up / 2 - down / 2);
  if (u < up) {
    return speed * u * u / (2 * up);
  }
  if (u > 1 - down) {
    return 1 - speed * (1 - u) ** 2 / (2 * down);
  }
  return speed * (u - up / 2);
}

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
