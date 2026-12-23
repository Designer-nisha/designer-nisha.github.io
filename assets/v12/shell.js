import { AnimatePresence, React, motion, useMotionValueEvent, useTransform, jsxRuntime } from "./vendor.js";
import { useSettings, visionLabels } from "./settings.js";
import { links, menuWords, projectById, projects, quickWords, skills, stories, storyWords, tools, tryWords } from "./words.js";
import { EASE, GESTURE, STOPS, TIME, clamp } from "./motion.js";
import { scroll, useNow } from "./scroll.js";
import { closeSheet, closing, openSheet, opener, travelTo, useRoute } from "./go.js";
import { ContactLinks, DotButton, NMark, Phone, VisionSwitch, nJoined, tint } from "./parts.js";

const { Fragment, jsx, jsxs } = jsxRuntime;

export function Cursor() {
  let {
    still: e
  } = useSettings();
  let t = React.useRef(null);
  let [n, r] = React.useState("");
  let [i, a] = React.useState(false);
  React.useEffect(() => {
    let n = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let i = window.matchMedia("(forced-colors: active)").matches;
    if (!n || e || i) {
      return;
    }
    let o = document.documentElement;
    let s = e => {
      let n = t.current;
      if (!n) {
        return;
      }
      o.classList.add("has-dot");
      n.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      n.dataset.seen = "1";
      let i = e.target?.closest?.("a, button, [data-cursor], label, input, iframe, .bar");
      let s = i?.matches("input, iframe, .bar");
      n.dataset.hide = s ? "1" : "";
      a(!!i && !s);
      r(i?.dataset?.cursor ?? "");
    };
    let c = () => t.current?.setAttribute("data-down", "1");
    let l = () => t.current?.removeAttribute("data-down");
    let u = () => t.current?.setAttribute("data-seen", "");
    window.addEventListener("pointermove", s, {
      passive: true
    });
    window.addEventListener("pointerdown", c);
    window.addEventListener("pointerup", l);
    document.addEventListener("pointerleave", u);
    return () => {
      o.classList.remove("has-dot");
      window.removeEventListener("pointermove", s);
      window.removeEventListener("pointerdown", c);
      window.removeEventListener("pointerup", l);
      document.removeEventListener("pointerleave", u);
    };
  }, [e]);
  return jsx("div", {
    ref: t,
    className: "cursor",
    "aria-hidden": "true",
    children: jsx("span", {
      className: "cursor-dot",
      "data-on": i ? "1" : "",
      "data-label": n ? "1" : "",
      children: n
    })
  });
}

const projectIds = projects.map(e => e.id);

export function Header({
  hidden: e
}) {
  let t = useNow();
  let {
    vision: n,
    setVision: r
  } = useSettings();
  let i = projectIds.indexOf(t.id);
  let s = i >= 0 ? i + 1 : ["about", "more", "end"].includes(t.id) ? 5 : 0;
  let [c, l] = React.useState(nJoined.get());
  useMotionValueEvent(nJoined, "change", l);
  let u = t.id === "end" || t.id === "more" && c;
  return jsxs("header", {
    className: "hud",
    inert: e,
    children: [jsx("div", {
      className: "hud-end",
      "data-tone": t.left,
      children: jsxs("button", {
        type: "button",
        className: "hud-mark",
        "data-cursor": "Menu",
        "aria-label": "Nisha, product designer. Open the menu",
        onClick: e => openSheet("menu", e.currentTarget),
        children: [jsx(NMark, {
          lit: s,
          joined: u,
          plain: t.left === "flood"
        }), jsxs("span", {
          className: "hud-name",
          children: [jsx("b", {
            children: "Nisha"
          }), " ", jsx("span", {
            children: "Product designer"
          })]
        })]
      })
    }), jsxs("div", {
      className: "hud-end is-right",
      "data-tone": t.right,
      children: [n !== "full" && jsxs("button", {
        type: "button",
        className: "hud-link hud-vision",
        onClick: () => r("full"),
        children: [jsxs("span", {
          className: "hud-long",
          children: [visionLabels[n], ". "]
        }), jsx("u", {
          children: "Go back"
        })]
      }), jsxs("button", {
        type: "button",
        className: "hud-link",
        onClick: e => openSheet("quick", e.currentTarget),
        children: [jsx("span", {
          className: "hud-ring",
          "aria-hidden": "true"
        }), jsxs("span", {
          children: [jsx("span", {
            className: "hud-long",
            children: "The "
          }), "30-second version"]
        })]
      })]
    })]
  });
}

const railSections = new Set(["mess", ...projects.map(e => e.id), "about"]);

export function ProjectRail({
  hidden: e
}) {
  let t = useNow();
  let r = t;
  let i = projects.findIndex(e => e.id === r.id);
  let a = !e && railSections.has(r.id);
  return jsxs("nav", {
    className: "rail",
    "aria-label": "Projects",
    "data-tone": t.bottom,
    "data-show": a ? "1" : "",
    inert: !a,
    children: [jsx("ol", {
      children: projects.map((e, t) => {
        let a = t === i;
        let o = a ? "here" : t < i || r.id === "about" ? "done" : "";
        let s = a ? (r.i + 1) / r.n : 0;
        return jsx("li", {
          style: {
            "--c": `var(--c-${e.id})`
          },
          children: jsxs("button", {
            type: "button",
            "data-state": o,
            "data-cursor": "Go",
            "aria-current": a ? "step" : undefined,
            onClick: t => {
              let r = t.currentTarget.getBoundingClientRect();
              travelTo(e.id, {
                color: `var(--c-${e.id})`,
                from: {
                  x: r.left + r.width / 2,
                  y: r.top + r.height / 2
                }
              });
            },
            children: [jsx("svg", {
              viewBox: "0 0 32 32",
              "aria-hidden": "true",
              children: jsx("circle", {
                cx: "16",
                cy: "16",
                r: "13",
                pathLength: 1,
                style: {
                  strokeDashoffset: 1 - s
                }
              })
            }), jsx("i", {
              "aria-hidden": "true"
            }), jsxs("span", {
              className: "rail-tip",
              children: [jsxs("span", {
                className: "sr-only",
                children: [String(t + 1).padStart(2, "0"), " "]
              }), e.name]
            })]
          })
        }, e.id);
      })
    }), jsx("p", {
      className: "rail-name",
      "aria-hidden": "true",
      children: i >= 0 ? projects[i].name : ""
    })]
  });
}

/* The scroll bar. Drag the thumb and the page follows; press anywhere else on the bar to go there.
   It is only for a mouse or a finger: on a keyboard the arrows, Home and End do the same. */
export function ScrollBar({ hidden }) {
  const { bar: tone } = useNow();
  const bar = React.useRef(null);
  const tip = React.useRef(null);
  const press = React.useRef(null); // the press that is going on
  const [held, setHeld] = React.useState(false);
  const [name, setName] = React.useState("");
  const moved = useTransform(scroll.at, at => `translateY(${at * 100}%)`);
  const box = name => bar.current.querySelector(name).getBoundingClientRect();

  /* The height on the bar that belongs to the pointer, and the name of the section there. */
  const read = (e, from = 0) => {
    const { top, height } = box(".bar-line");
    const half = box(".bar-thumb").height / 2;
    const y = clamp(e.clientY - from, top + half, top + height - half);
    tip.current.style.transform = `translateY(${y - bar.current.getBoundingClientRect().top}px)`;
    const at = (y - top - half) / (height - 2 * half);
    const { id } = STOPS[scroll.stopAt(at)];
    setName(scroll.list.find(e => e.id === id)?.name ?? "");
    return at;
  };

  const down = e => {
    if (press.current || e.button || scroll.held || scroll.busy) {
      return;
    }
    const { top, bottom } = box(".bar-thumb");
    const finger = e.pointerType === "touch";
    const onThumb = finger || e.clientY >= top && e.clientY <= bottom;
    const now = press.current = { x: e.clientX, y: e.clientY, onThumb, from: onThumb ? e.clientY - (top + bottom) / 2 : 0, waiting: finger };
    bar.current.setPointerCapture(e.pointerId);
    if (finger) {
      now.timer = setTimeout(() => {
        now.waiting = false;
        scroll.touch = null; // from here on it is no swipe
        setHeld(true);
        read({ clientY: now.y }, now.from);
      }, GESTURE.hold);
      return;
    }
    setHeld(true);
    now.at = read(e, now.from);
    if (!onThumb) {
      scroll.take(now.at);
    }
  };

  const move = e => {
    const now = press.current;
    if (!now) {
      if (e.pointerType === "mouse") {
        read(e);
      }
      return;
    }
    const far = Math.abs(e.clientY - now.y);
    if (now.waiting) {
      if (far > GESTURE.swipe / 3) {
        clearTimeout(now.timer);
        press.current = null;
      }
      return;
    }
    if (!now.dragging && far < GESTURE.drag) {
      return;
    }
    if (!now.dragging && now.onThumb) {
      scroll.take(scroll.at.get());
    }
    now.dragging = true;
    scroll.drag(read(e, now.from));
  };

  const up = e => {
    const now = press.current;
    if (!now || e.type === "lostpointercapture" && e.target !== bar.current) {
      return;
    }
    press.current = null;
    clearTimeout(now.timer);
    setHeld(false);
    if (now.dragging) {
      scroll.drop();
    } else if (!now.onThumb) {
      scroll.jump(now.at, now);
    }
  };

  return jsxs("div", {
    ref: bar,
    className: "bar",
    "aria-hidden": "true",
    "data-tone": tone,
    "data-show": hidden ? "" : "1",
    "data-held": held ? "1" : "",
    onPointerDown: down,
    onPointerMove: move,
    onPointerUp: up,
    onPointerCancel: up,
    onLostPointerCapture: up,
    onMouseDown: e => e.preventDefault(),
    children: [jsx("i", { className: "bar-line" }), jsx(motion.div, {
      className: "bar-run",
      style: { transform: moved },
      children: jsx("i", { className: "bar-thumb" })
    }), jsx("span", {
      ref: tip,
      className: "bar-tip",
      children: name
    })]
  });
}

function Menu() {
  let e = useNow();
  let {
    still: n,
    setStill: r
  } = useSettings();
  let i = [{
    id: "start",
    name: menuWords.start,
    tint: "#000",
    word: ""
  }, ...projects.map(e => ({
    id: e.id,
    name: e.name,
    tint: tint(e.id),
    word: e.word
  })), {
    id: "about",
    name: menuWords.about,
    tint: "#fff",
    word: ""
  }, {
    id: "more",
    name: menuWords.more,
    tint: "#000",
    word: ""
  }, {
    id: "end",
    name: menuWords.end,
    tint: "#000",
    word: ""
  }];
  return jsxs("div", {
    className: "menu",
    children: [jsx("h2", {
      id: "sheet-title",
      className: "sr-only",
      children: menuWords.title
    }), jsx("nav", {
      className: "menu-list",
      "aria-label": menuWords.chapters,
      children: jsx("ol", {
        children: i.map(n => jsx("li", {
          children: jsxs("button", {
            type: "button",
            "data-cursor": "Go",
            "aria-current": e.id === n.id ? "step" : undefined,
            onClick: e => {
              let t = e.currentTarget.getBoundingClientRect();
              travelTo(n.id, {
                color: n.tint,
                from: {
                  x: e.clientX || t.left + t.width / 2,
                  y: e.clientY || t.top + t.height / 2
                }
              });
            },
            children: [jsx("i", {
              "aria-hidden": "true",
              style: n.id in projectById ? {
                background: tint(n.id)
              } : undefined
            }), jsx("b", {
              children: n.name
            }), n.word && jsxs("span", {
              children: [" ", n.word]
            })]
          })
        }, n.id))
      })
    }), jsxs("div", {
      className: "menu-side",
      children: [jsxs("div", {
        className: "menu-dots",
        children: [jsxs(DotButton, {
          to: "quick",
          className: "is-paper",
          children: ["The 30-second", jsx("br", {}), "version"]
        }), jsx(DotButton, {
          to: "try",
          className: "is-glide",
          children: menuWords.try
        })]
      }), jsxs("section", {
        children: [jsx("h3", {
          className: "sheet-h",
          children: menuWords.colour
        }), jsx(VisionSwitch, {})]
      }), jsxs("section", {
        children: [jsx("h3", {
          id: "menu-motion",
          className: "sheet-h",
          children: menuWords.motion
        }), jsxs("button", {
          type: "button",
          className: "dotlink menu-motion",
          role: "switch",
          "aria-checked": !n,
          "aria-labelledby": "menu-motion",
          onClick: () => r(!n),
          children: [jsx("i", {
            "aria-hidden": "true"
          }), jsx("span", {
            "aria-hidden": "true",
            children: n ? menuWords.motionOff : menuWords.motionOn
          })]
        })]
      }), jsxs("section", {
        children: [jsx("h3", {
          className: "sheet-h",
          children: menuWords.reach
        }), jsx(ContactLinks, {
          className: "menu-links"
        })]
      })]
    })]
  });
}

function QuickVersion() {
  return jsxs("article", {
    className: "quick",
    children: [jsxs("header", {
      className: "quick-top",
      children: [jsx("p", {
        className: "kicker",
        children: quickWords.kicker
      }), jsx("h2", {
        id: "sheet-title",
        className: "t-head",
        children: quickWords.title
      }), jsx("p", {
        className: "t-sub quick-who",
        children: quickWords.who
      }), jsx("dl", {
        className: "facts",
        children: quickWords.facts.map(e => jsxs("div", {
          children: [jsx("dt", {
            children: e.k
          }), jsx("dd", {
            children: e.v
          })]
        }, e.k))
      }), jsxs("p", {
        className: "quick-cta",
        children: [jsxs("a", {
          className: "dotlink is-big",
          href: links.resume,
          target: "_blank",
          rel: "noreferrer",
          children: [jsx("i", {
            "aria-hidden": "true"
          }), quickWords.resume]
        }), jsxs("a", {
          className: "dotlink is-big",
          href: links.email,
          children: [jsx("i", {
            "aria-hidden": "true"
          }), quickWords.mail]
        })]
      }), jsx(ContactLinks, {
        className: "quick-links"
      })]
    }), jsxs("section", {
      className: "quick-work",
      "aria-labelledby": "quick-work",
      children: [jsx("h3", {
        id: "quick-work",
        className: "sheet-h",
        children: quickWords.work
      }), jsx("ol", {
        children: projects.map(e => jsxs("li", {
          style: {
            "--c": tint(e.id)
          },
          children: [jsx("i", {
            "aria-hidden": "true"
          }), jsxs("div", {
            className: "qw-name",
            children: [jsx("b", {
              children: e.name
            }), " ", jsx("span", {
              children: e.meta
            })]
          }), jsx("p", {
            className: "qw-line",
            children: e.line
          }), jsx("p", {
            className: "qw-proof",
            children: e.proof
          }), jsxs("button", {
            type: "button",
            className: "dotlink",
            onClick: t => openSheet(e.id, t.currentTarget),
            children: [jsx("i", {
              "aria-hidden": "true"
            }), quickWords.read, jsxs("span", {
              className: "sr-only",
              children: [": ", e.name]
            })]
          })]
        }, e.id))
      })]
    }), jsxs("section", {
      className: "quick-two",
      children: [jsxs("div", {
        children: [jsx("h3", {
          className: "sheet-h",
          children: quickWords.good
        }), jsx("ul", {
          className: "quick-skills",
          children: skills.map(e => jsxs("li", {
            children: [jsx("b", {
              children: e.name
            }), jsx("span", {
              children: e.note
            })]
          }, e.name))
        })]
      }), jsxs("div", {
        children: [jsx("h3", {
          className: "sheet-h",
          children: quickWords.tools
        }), jsx("p", {
          className: "t-lead quick-tools",
          children: tools.join(", ")
        })]
      })]
    })]
  });
}

function TryGlide() {
  let e = React.useRef(null);
  React.useEffect(() => {
    let t = e.current?.querySelector(".phone-screen");
    if (!t) {
      return;
    }
    let n = new ResizeObserver(() => t.style.setProperty("--k", String(t.clientWidth / 390)));
    n.observe(t);
    return () => n.disconnect();
  }, []);
  return jsxs("div", {
    className: "try",
    children: [jsxs("div", {
      className: "try-words",
      children: [jsx("p", {
        className: "kicker",
        children: tryWords.kicker
      }), jsx("h2", {
        id: "sheet-title",
        className: "t-title w-hard",
        children: tryWords.title
      }), jsx("p", {
        className: "t-lead",
        children: tryWords.lead
      }), jsx("p", {
        className: "t-body try-note",
        children: tryWords.note
      }), jsxs("p", {
        className: "try-links",
        children: [jsxs("a", {
          className: "dotlink",
          href: links.glidePrototype,
          target: "_blank",
          rel: "noreferrer",
          children: [jsx("i", {
            "aria-hidden": "true"
          }), tryWords.open]
        }), jsxs("button", {
          type: "button",
          className: "dotlink",
          onClick: e => openSheet("glide", e.currentTarget),
          children: [jsx("i", {
            "aria-hidden": "true"
          }), tryWords.story]
        })]
      })]
    }), jsx("div", {
      ref: e,
      className: "try-phone",
      children: jsx(Phone, {
        children: jsx("iframe", {
          src: links.glidePrototype,
          title: tryWords.frame
        })
      })
    })]
  });
}

function Story({
  id: e
}) {
  let t = stories[e];
  let n = projectById[e];
  let r = projects[(projects.findIndex(t => t.id === e) + 1) % projects.length];
  return jsxs("article", {
    className: "story",
    style: {
      "--c": tint(e)
    },
    children: [jsxs("header", {
      className: "story-top",
      children: [jsxs("p", {
        className: "kicker",
        children: [jsx("b", {
          children: n.name
        }), " ", jsx("span", {
          children: t.kicker
        })]
      }), jsx("h2", {
        id: "sheet-title",
        className: "story-title",
        children: t.title
      }), jsx("p", {
        className: "t-sub story-intro",
        children: t.intro
      }), jsx("dl", {
        className: "facts",
        children: t.facts.map(e => jsxs("div", {
          children: [jsx("dt", {
            children: e.k
          }), jsx("dd", {
            children: e.v
          })]
        }, e.k))
      }), jsxs("p", {
        className: "story-links",
        children: [t.links.map(e => e.to ? jsxs("button", {
          type: "button",
          className: "dotlink is-big",
          onClick: t => openSheet(e.to, t.currentTarget),
          children: [jsx("i", {
            "aria-hidden": "true"
          }), e.label]
        }, e.label) : jsxs("a", {
          className: "dotlink is-big",
          href: e.href,
          target: "_blank",
          rel: "noreferrer",
          children: [jsx("i", {
            "aria-hidden": "true"
          }), e.label]
        }, e.label)), jsxs("button", {
          type: "button",
          className: "dotlink is-big",
          onClick: t => travelTo(e, {
            color: tint(e),
            from: {
              x: t.clientX || window.innerWidth / 2,
              y: t.clientY || window.innerHeight / 2
            }
          }),
          children: [jsx("i", {
            "aria-hidden": "true"
          }), storyWords.film]
        })]
      })]
    }), t.parts.map((e, t) => jsx(StoryPart, {
      part: e
    }, t)), jsxs("footer", {
      className: "story-next",
      children: [jsx("p", {
        className: "kicker",
        children: storyWords.next
      }), jsxs("button", {
        type: "button",
        className: "story-next-go",
        style: {
          "--n": tint(r.id)
        },
        onClick: e => openSheet(r.id, e.currentTarget.querySelector("i")),
        "data-cursor": "Next",
        children: [jsx("i", {
          "aria-hidden": "true"
        }), jsx("b", {
          children: r.name
        }), " ", jsx("span", {
          children: r.line
        })]
      }), jsxs("button", {
        type: "button",
        className: "dotlink",
        onClick: closeSheet,
        children: [jsx("i", {
          "aria-hidden": "true"
        }), storyWords.back]
      })]
    })]
  });
}

function StoryPart({
  part: e
}) {
  return e.kind === "big" ? jsx("p", {
    className: "part-big",
    children: e.text
  }) : jsxs("section", {
    className: "part",
    "data-kind": e.kind,
    children: [jsx("h3", {
      className: "part-h",
      children: e.title
    }), jsxs("div", {
      className: "part-body",
      children: [e.kind === "text" && e.body.map((e, t) => jsx("p", {
        children: e
      }, t)), e.kind === "points" && jsxs(Fragment, {
        children: [e.intro && jsx("p", {
          children: e.intro
        }), jsx("ul", {
          className: "points",
          children: e.items.map(e => jsxs("li", {
            children: [jsx("b", {
              children: e.k
            }), jsx("span", {
              children: e.v
            })]
          }, e.k))
        })]
      }), e.kind === "numbers" && jsx("div", {
        className: "numbers",
        children: e.items.map(e => jsxs("div", {
          children: [jsx("b", {
            "data-long": e.n.length > 6 ? "" : undefined,
            children: e.n
          }), jsx("span", {
            children: e.text
          })]
        }, e.n))
      }), e.kind === "pictures" && jsx("ul", {
        className: "pics",
        "data-look": e.look,
        children: e.items.map(e => jsx("li", {
          children: jsxs("figure", {
            children: [jsx("img", {
              src: e.src,
              alt: e.alt,
              loading: "lazy",
              decoding: "async",
              draggable: false
            }), jsx("figcaption", {
              children: e.caption
            })]
          })
        }, e.src))
      }), "note" in e && e.note && jsx("p", {
        className: "part-note",
        children: e.note
      })]
    })]
  });
}

const sheetKey = e => e.sheet === "story" ? `story-${e.id}` : e.sheet;

export function Sheets() {
  let e = useRoute();
  let t = e.sheet !== "none";
  let n = React.useRef(t);
  React.useEffect(() => {
    scroll.hold(t);
    if (n.current && !t && !(closing.atOnce && opener.el?.closest("main"))) {
      opener.el?.focus({
        preventScroll: true
      });
    }
    n.current = t;
  }, [t]);
  return jsx(AnimatePresence, {
    custom: closing.atOnce,
    children: t && jsx(Sheet, {
      route: e
    }, sheetKey(e))
  });
}

function Sheet({
  route: e
}) {
  let {
    still: t
  } = useSettings();
  let n = React.useRef(null);
  let r = React.useRef(opener.at).current;
  let i = Math.hypot(window.innerWidth, window.innerHeight) * 1.05;
  let a = e.sheet === "story" ? e.id : e.sheet;
  React.useEffect(() => {
    n.current?.focus({
      preventScroll: true
    });
    let e = e => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeSheet();
      }
    };
    window.addEventListener("keydown", e);
    return () => window.removeEventListener("keydown", e);
  }, []);
  let o = `circle(0px at ${r.x}px ${r.y}px)`;
  let s = `circle(${i}px at ${r.x}px ${r.y}px)`;
  return jsxs(motion.div, {
    ref: n,
    className: "sheet",
    "data-sheet": a,
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "sheet-title",
    tabIndex: -1,
    initial: t ? {
      opacity: 0
    } : {
      clipPath: o
    },
    animate: t ? {
      opacity: 1
    } : {
      clipPath: s
    },
    exit: "gone",
    variants: {
      gone: atOnce => atOnce ? {
        opacity: 0,
        transition: {
          duration: 0
        }
      } : t ? {
        opacity: 0
      } : {
        clipPath: o
      }
    },
    transition: {
      duration: (t ? TIME.fadeOut : TIME.sheet) / 1000,
      ease: EASE.curtainOut
    },
    children: [jsx("div", {
      className: "sheet-bar",
      children: jsxs("button", {
        type: "button",
        className: "sheet-close",
        onClick: closeSheet,
        "data-cursor": "Close",
        children: [jsx("span", {
          className: "sr-only",
          children: "Close"
        }), jsx("i", {
          "aria-hidden": "true"
        })]
      })
    }), e.sheet === "menu" && jsx(Menu, {}), e.sheet === "quick" && jsx(QuickVersion, {}), e.sheet === "try" && jsx(TryGlide, {}), e.sheet === "story" && jsx(Story, {
      id: e.id
    })]
  });
}
