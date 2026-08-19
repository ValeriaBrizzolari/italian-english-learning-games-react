const levelWords = {
  easy: [
    ["apple", "mela"], ["cherry", "ciliegia"], ["plum", "prugna"],
    ["strawberry", "fragola"], ["blackberry", "mora"], ["blueberry", "mirtillo"],
    ["raspberry", "lampone"], ["lemon", "limone"], ["orange", "arancia"],
    ["apricot", "albicocca"], ["watermelon", "anguria"], ["pear", "pera"],
    ["peach", "pesca"], ["banana", "banana"], ["grapes", "uva"],
  ],
  difficult: [
    ["pomegranate", "melograno"], ["pineapple", "ananas"], ["kiwi", "kiwi"],
    ["melon", "melone"], ["coconut", "cocco"], ["mango", "mango"],
    ["fig", "fico"], ["lime", "lime"], ["grapefruit", "pompelmo"],
    ["cranberry", "mirtillo rosso"], ["papaya", "papaya"],
    ["passion fruit", "frutto della passione"], ["avocado", "avocado"],
    ["persimmon", "caco"], ["date", "dattero"], ["dragon fruit", "pitaya"],
  ],
};

function makeFruit([en, it], level) {
  return {
    id: `fruit-${en.replaceAll(" ", "-")}`,
    level,
    translations: { en, it },
    image: `/assets/images/fruit/${en}.png`,
    audio: {
      en: `/assets/audio/words/en/fruit/${en}.mp3`,
      it: `/assets/audio/words/it/fruit/${it}.mp3`,
    },
  };
}

export const fruitLevels = Object.fromEntries(
  Object.entries(levelWords).map(([level, words]) => [level, words.map((word) => makeFruit(word, level))]),
);

export const fruit = Object.values(fruitLevels).flat();

export function getFruitLevel(level) {
  return fruitLevels[level];
}
