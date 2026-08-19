const levelWords = {
  easy: [
    ["T-shirt", "maglietta"], ["shirt", "camicia"], ["trousers", "pantaloni"],
    ["jeans", "jeans"], ["dress", "vestito"], ["skirt", "gonna"],
    ["jumper", "maglione"], ["coat", "cappotto"], ["jacket", "giacca"],
    ["shoes", "scarpe"], ["trainers", "scarpe da ginnastica"], ["socks", "calzini"],
    ["hat", "cappello"], ["pyjamas", "pigiama"], ["shorts", "pantaloncini"],
  ],
  difficult: [
    ["boots", "stivali"], ["sandals", "sandali"], ["scarf", "sciarpa"],
    ["gloves", "guanti"], ["swimsuit", "costume da bagno"], ["underwear", "biancheria intima"],
    ["raincoat", "impermeabile"], ["hoodie", "felpa con cappuccio"], ["cardigan", "cardigan"],
    ["waistcoat", "gilet"], ["belt", "cintura"], ["tie", "cravatta"],
    ["cap", "berretto"], ["tracksuit", "tuta"], ["wellies", "stivali di gomma"],
  ],
};

function makeClothing([en, it], level) {
  const filename = en.toLowerCase();
  return {
    id: `clothing-${filename.replaceAll(" ", "-")}`,
    level,
    translations: { en, it },
    image: `/assets/images/clothes/${filename}.png`,
    audio: {
      en: `/assets/audio/words/en/clothes/${filename}.mp3`,
      it: `/assets/audio/words/it/clothes/${it}.mp3`,
    },
  };
}

export const clothingLevels = Object.fromEntries(
  Object.entries(levelWords).map(([level, words]) => [level, words.map((word) => makeClothing(word, level))]),
);
export const clothes = Object.values(clothingLevels).flat();
export function getClothingLevel(level) { return clothingLevels[level]; }
