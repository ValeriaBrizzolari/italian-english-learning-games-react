const levelColors = {
  basic: [
    ["red", "rosso", "#e53935"], ["blue", "blu", "#1e88e5"],
    ["green", "verde", "#43a047"], ["yellow", "giallo", "#fdd835"],
    ["orange", "arancione", "#fb8c00"], ["pink", "rosa", "#f06292"],
    ["purple", "viola", "#8e24aa"], ["black", "nero", "#212121"],
    ["white", "bianco", "#ffffff"], ["brown", "marrone", "#795548"],
    ["grey", "grigio", "#9e9e9e"], ["beige", "beige", "#d9c6a5"],
  ],
  advanced: [
    ["light blue", "azzurro", "#5bc0eb"], ["turquoise", "turchese", "#27c5c3"],
    ["navy blue", "blu scuro", "#173b73"], ["lilac", "lilla", "#c8a2c8"],
    ["fuchsia", "fucsia", "#e6007e"], ["coral", "corallo", "#ff7f70"],
    ["burgundy", "bordeaux", "#800020"], ["olive green", "verde oliva", "#708238"],
    ["cream", "crema", "#fff3c4"], ["gold", "oro", "#d4af37"],
    ["silver", "argento", "#c0c0c0"], ["bronze", "bronzo", "#cd7f32"],
  ],
};

function makeColor([en, it, color], level) {
  return {
    id: `color-${en.replaceAll(" ", "-")}`,
    level,
    translations: { en, it },
    color,
    audio: {
      en: `/assets/audio/words/en/colors/${en}.mp3`,
      it: `/assets/audio/words/it/colors/${it}.mp3`,
    },
  };
}

export const colorLevels = Object.fromEntries(
  Object.entries(levelColors).map(([level, entries]) => [level, entries.map((entry) => makeColor(entry, level))]),
);

export const colors = Object.values(colorLevels).flat();

export function getColorLevel(level) {
  return colorLevels[level];
}
