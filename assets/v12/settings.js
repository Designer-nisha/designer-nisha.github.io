import { React, jsxRuntime } from "./vendor.js";

const { jsx } = jsxRuntime;

const palettes = {
  full: {
    glide: "#2881fd",
    giottus: "#fb7a30",
    tokendrift: "#fdc11d",
    metro: "#1ac97d",
    sanchar: "#fc3f49"
  },
  cvd: {
    glide: "#56b4e9",
    giottus: "#e69f00",
    tokendrift: "#f0e442",
    metro: "#009e73",
    sanchar: "#d55e00"
  },
  grey: {
    glide: "#a3a3a3",
    giottus: "#c6c6c6",
    tokendrift: "#ededed",
    metro: "#b4b4b4",
    sanchar: "#8d8d8d"
  }
};

export const visionLabels = {
  full: "Full colour",
  cvd: "Colour-blind safe",
  grey: "No colour"
};

const SettingsContext = React.createContext(null);

function readSetting(e) {
  try {
    return localStorage.getItem(e);
  } catch {
    return null;
  }
}

function saveSetting(e, t) {
  try {
    localStorage.setItem(e, t);
  } catch {}
}

export function SettingsProvider({
  children: e
}) {
  let [t, n] = React.useState(() => {
    let e = readSetting("nisha-vision");
    return e === "cvd" || e === "grey" ? e : "full";
  });
  let [r, i] = React.useState(() => {
    let e = readSetting("nisha-still");
    return e ? e === "1" : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  React.useEffect(() => {
    // Follow the computer's own setting, unless the visitor chose here.
    let system = window.matchMedia("(prefers-reduced-motion: reduce)");
    let follow = () => readSetting("nisha-still") || i(system.matches);
    system.addEventListener("change", follow);
    return () => system.removeEventListener("change", follow);
  }, []);
  React.useEffect(() => {
    document.documentElement.dataset.vision = t;
  }, [t]);
  React.useEffect(() => {
    document.documentElement.dataset.motion = r ? "off" : "on";
  }, [r]);
  let a = React.useCallback(e => {
    n(e);
    saveSetting("nisha-vision", e);
  }, []);
  let o = React.useCallback(e => {
    i(e);
    saveSetting("nisha-still", e ? "1" : "0");
  }, []);
  let s = React.useMemo(() => ({
    vision: t,
    setVision: a,
    still: r,
    setStill: o,
    palette: palettes[t]
  }), [t, a, r, o]);
  return jsx(SettingsContext.Provider, {
    value: s,
    children: e
  });
}

export function useSettings() {
  let e = React.useContext(SettingsContext);
  if (!e) {
    throw Error("useVision needs VisionProvider");
  }
  return e;
}
