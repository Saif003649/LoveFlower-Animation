/** Shared defaults and safe session handoff for the two-page Love Flower app. */
export const SESSION_KEY = "love-flower:session:v1";

export const CONFIG = {
  message: "LOVE YOU",
  names: [],
  showNames: false,
  backgroundColor: "#070306",
  animationSpeed: 1,
  textSize: 84,
  colors: {
    petal: ["#3f0619", "#7c0f38", "#bf1f5c", "#e4517f", "#f594b1", "#fcd6df"],
    innerPetal: ["#4a0626", "#9a1050", "#d43c78", "#f287ac"],
    edge: ["#f6a9bf", "#fbc9d3", "#f1cf9f"],
    centre: ["#fbedc8", "#ecc58a", "#c9607f"],
    stem: ["#0d3524", "#1d6a45", "#4f9d6e"],
    leaf: ["#13492f", "#2f8f5c", "#a8d8b0"],
    sepal: ["#164a31", "#86c196"]
  }
};

const green = {
  stem: CONFIG.colors.stem,
  leaf: CONFIG.colors.leaf,
  sepal: CONFIG.colors.sepal
};

// Each preset keeps the original shader gradient stops and flower geometry.
export const COLOR_PRESETS = {
  rose: {
    label: "Rose",
    swatch: "#d94b82",
    colors: CONFIG.colors
  },
  orchid: {
    label: "Orchid",
    swatch: "#a45ac2",
    colors: {
      ...green,
      petal: ["#24102f", "#51206f", "#823d9e", "#b465bf", "#d599df", "#f0d9f5"],
      innerPetal: ["#291238", "#59216f", "#9442a3", "#d37bdd"],
      edge: ["#d79cea", "#ead4f0", "#f4dfce"],
      centre: ["#fff0c7", "#efc77a", "#b45a86"]
    }
  },
  ruby: {
    label: "Ruby",
    swatch: "#d43155",
    colors: {
      ...green,
      petal: ["#310718", "#720d2b", "#aa183c", "#d93651", "#f16c78", "#ffd1d3"],
      innerPetal: ["#3a0820", "#85113b", "#c92b59", "#f08091"],
      edge: ["#f19aaa", "#ffd1d6", "#f1cf9f"],
      centre: ["#fff0c7", "#efc77a", "#c65b74"]
    }
  },
  champagne: {
    label: "Champagne",
    swatch: "#dda85d",
    colors: {
      ...green,
      petal: ["#4b1724", "#853344", "#bd5a5a", "#de8a72", "#f1b99a", "#ffead4"],
      innerPetal: ["#4b1a2b", "#944357", "#d47b86", "#f3b7ad"],
      edge: ["#f7c4ac", "#ffead4", "#f5dbad"],
      centre: ["#fff0c7", "#e9bd72", "#bb6870"]
    }
  }
};

function cleanText(value, maxLength) {
  return [...String(value ?? "").normalize("NFC").replace(/[\u0000-\u001f\u007f]/g, " ").trim()]
    .slice(0, maxLength)
    .join("");
}

export function makeSessionPayload(values = {}) {
  const requestedPreset = String(values.colorPreset ?? "rose");
  return {
    yourName: cleanText(values.yourName, 24),
    recipientName: cleanText(values.recipientName, 24),
    message: cleanText(values.message, 48) || CONFIG.message,
    colorPreset: Object.hasOwn(COLOR_PRESETS, requestedPreset) ? requestedPreset : "rose"
  };
}

export function readSessionPayload(storage) {
  try {
    if (globalThis.__LOVE_FLOWER_PAYLOAD) return makeSessionPayload(globalThis.__LOVE_FLOWER_PAYLOAD);
    const sessionStore = storage ?? globalThis.sessionStorage;
    const serialized = sessionStore?.getItem(SESSION_KEY);
    return serialized ? makeSessionPayload(JSON.parse(serialized)) : null;
  } catch {
    return null;
  }
}

export function resolveFlowerConfig(payload = null) {
  const safe = makeSessionPayload(payload ?? {});
  const names = [safe.yourName, safe.recipientName].filter(Boolean);
  return {
    ...CONFIG,
    message: safe.message,
    names,
    showNames: names.length > 0,
    colorPreset: safe.colorPreset,
    colors: COLOR_PRESETS[safe.colorPreset].colors,
    yourName: safe.yourName,
    recipientName: safe.recipientName
  };
}

/** Keep the original 117 atlas slots and use the configured inscription. */
export function buildTextEntries(config = CONFIG) {
  const message = cleanText(config.message, 48) || CONFIG.message;
  const names = config.showNames
    ? (Array.isArray(config.names) ? config.names : [config.names])
        .map(name => cleanText(name, 24))
        .filter(Boolean)
    : [];
  const inscription = names.length ? `${message} - ${names.join(" & ")}` : message;
  return Array.from({ length: 117 }, () => ({
    lang: "Configured", text: inscription, font: "latin"
  }));
}

/** Preserve the original gradient stop positions while applying a selected preset. */
export function applyConfiguredColors(colors = CONFIG.colors) {
  const positions = {
    petal: [0, .2, .42, .64, .84, 1],
    innerPetal: [0, .4, .75, 1],
    edge: [0, .55, 1],
    centre: [0, .5, 1],
    stem: [0, .5, 1],
    leaf: [0, .45, 1],
    sepal: [0, 1]
  };
  return Object.fromEntries(Object.entries(positions).map(([group, stops]) => [
    group,
    stops.map((position, index) => [position, colors?.[group]?.[index] || CONFIG.colors[group][index]])
  ]));
}
