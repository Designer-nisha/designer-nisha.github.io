import { ReactDOM, jsxRuntime } from "./vendor.js";
import { CSS_TIME } from "./motion.js";
import { SettingsProvider } from "./settings.js";
import { DotCanvas } from "./dots.js";
import { Curtain, openSheet, useRoute } from "./go.js";
import { ScrollArea } from "./parts.js";
import { Cursor, Header, ProjectRail, ScrollBar, Sheets } from "./shell.js";
import { About, End, Giottus, Glide, Hello, HowIWork, Metro, More, Sanchar, TokenDrift } from "./sections.js";

const { Fragment, jsx, jsxs } = jsxRuntime;

for (const [name, value] of Object.entries(CSS_TIME)) {
  document.documentElement.style.setProperty(name, value);
}

function App() {
  let e = useRoute().sheet !== "none";
  return jsxs(Fragment, {
    children: [jsx("a", {
      inert: e,
      className: "sr-only-focusable",
      href: "#/quick",
      onClick: e => {
        e.preventDefault();
        openSheet("quick");
      },
      children: "Skip to the short version"
    }), jsx(DotCanvas, {}), jsx(Header, {
      hidden: e
    }), jsx("main", {
      inert: e,
      children: jsxs(ScrollArea, {
        children: [jsx(Hello, {}), jsx(HowIWork, {}), jsx(Glide, {}), jsx(Giottus, {}), jsx(TokenDrift, {}), jsx(Metro, {}), jsx(Sanchar, {}), jsx(About, {}), jsx(More, {}), jsx(End, {})]
      })
    }), jsx(ProjectRail, {
      hidden: e
    }), jsx(ScrollBar, {
      hidden: e
    }), jsx(Sheets, {}), jsx(Curtain, {}), jsx(Cursor, {})]
  });
}

ReactDOM.createRoot(document.getElementById("root")).render(jsx(function () {
  return jsx(SettingsProvider, {
    children: jsx(App, {})
  });
}, {}));
