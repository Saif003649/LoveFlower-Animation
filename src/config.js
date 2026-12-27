/**
 * Love Flower settings. Edit values here, then refresh the browser.
 * Color arrays follow the original gradient stops in order.
 */
export const CONFIG = {
  // Every petal inscription starts with this message.
  message: "LOVE YOU",

  // Optional names. Set showNames to false to hide them without deleting the list.
  names: [],
  showNames: true,

  // animationSpeed is a multiplier (1 = original speed).
  backgroundColor: "#070306",
  animationSpeed: 1,
  textSize: 84,

  // Original flower gradients: darker/inner color through lighter/outer color.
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

/** Keep the original 117 text slots so flower geometry stays unchanged. */
export function buildTextEntries(config = CONFIG) {
  const fallbackMessage = CONFIG.message;
  const message = String(config.message ?? fallbackMessage).trim() || fallbackMessage;
  const names = config.showNames
    ? (Array.isArray(config.names) ? config.names : [config.names])
        .map(name => String(name).trim())
        .filter(Boolean)
    : [];
  const variants = names.length ? names.map(name => `${message} - ${name}`) : [message];
  return Array.from({ length: 117 }, (_, index) => ({
    lang: "Configured", text: variants[index % variants.length], font: "latin"
  }));
}

/** Replace gradient colors while preserving the original stop positions. */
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
