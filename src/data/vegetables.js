const levelWords = {
  easy: [
    ["carrot", "carota"], ["potato", "patata"], ["tomato", "pomodoro"],
    ["onion", "cipolla"], ["lettuce", "lattuga"], ["cucumber", "cetriolo"],
    ["pepper", "peperone"], ["broccoli", "broccoli"], ["cauliflower", "cavolfiore"],
    ["peas", "piselli"], ["sweetcorn", "mais"], ["mushroom", "fungo"],
    ["courgette", "zucchina"], ["aubergine", "melanzana"], ["pumpkin", "zucca"],
  ],
  difficult: [
    ["cabbage", "cavolo"], ["spinach", "spinaci"], ["leek", "porro"],
    ["celery", "sedano"], ["asparagus", "asparago"], ["artichoke", "carciofo"],
    ["radish", "ravanello"], ["beetroot", "barbabietola"], ["turnip", "rapa"],
    ["green beans", "fagiolini"], ["Brussels sprouts", "cavoletti di Bruxelles"],
    ["fennel", "finocchio"], ["garlic", "aglio"], ["sweet potato", "patata dolce"],
    ["chard", "bietola"],
  ],
};

function makeVegetable([en, it], level) {
  return {
    id: `vegetable-${en.toLowerCase().replaceAll(" ", "-")}`,
    level,
    translations: { en, it },
    image: `/assets/images/vegetables/${en.toLowerCase()}.png`,
    audio: {
      en: `/assets/audio/words/en/vegetables/${en.toLowerCase()}.mp3`,
      it: `/assets/audio/words/it/vegetables/${it.toLowerCase()}.mp3`,
    },
  };
}

export const vegetableLevels = Object.fromEntries(
  Object.entries(levelWords).map(([level, words]) => [level, words.map((word) => makeVegetable(word, level))]),
);
export const vegetables = Object.values(vegetableLevels).flat();
export function getVegetableLevel(level) { return vegetableLevels[level]; }
