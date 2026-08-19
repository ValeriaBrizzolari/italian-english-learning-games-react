const levelWords = {
  easy: [
    ["dog", "cane"], ["cat", "gatto"], ["rabbit", "coniglio"], ["horse", "cavallo"],
    ["pig", "maiale"], ["cow", "mucca"], ["sheep", "pecora"], ["duck", "papera"],
    ["goat", "capra"], ["chicken", "gallina"], ["mouse", "topo"], ["bird", "uccello"],
    ["lion", "leone"], ["frog", "rana"], ["tiger", "tigre"], ["giraffe", "giraffa"],
    ["elephant", "elefante"], ["monkey", "scimmia"], ["bear", "orso"], ["zebra", "zebra"],
  ],
  medium: [
    ["deer", "cervo"], ["crocodile", "coccodrillo"], ["swan", "cigno"], ["butterfly", "farfalla"],
    ["crab", "granchio"], ["turtle", "tartaruga"], ["dolphin", "delfino"], ["penguin", "pinguino"],
    ["fox", "volpe"], ["wolf", "lupo"], ["owl", "gufo"], ["eagle", "aquila"],
    ["shark", "squalo"], ["whale", "balena"], ["octopus", "polpo"], ["seal", "foca"],
    ["kangaroo", "canguro"], ["hippopotamus", "ippopotamo"], ["rhinoceros", "rinoceronte"], ["camel", "cammello"],
  ],
  hard: [
    ["ant", "formica"], ["cricket", "grillo"], ["ladybug", "coccinella"], ["squirrel", "scoiattolo"],
    ["hedgehog", "riccio"], ["narwhal", "narvalo"], ["otter", "lontra"], ["raccoon", "procione"],
    ["badger", "tasso"], ["beaver", "castoro"], ["chameleon", "camaleonte"], ["flamingo", "fenicottero"],
    ["jellyfish", "medusa"], ["seahorse", "cavalluccio marino"], ["stingray", "razza"], ["lobster", "aragosta"],
    ["peacock", "pavone"], ["sloth", "bradipo"], ["koala", "koala"], ["parrot", "pappagallo"],
  ],
};

function makeAnimal([en, it], level) {
  return {
    id: `animal-${en}`,
    level,
    translations: { en, it },
    image: `/assets/images/animals/${en}.png`,
    audio: {
      en: `/assets/audio/words/en/animals/${en}.mp3`,
      it: `/assets/audio/words/it/animals/${it}.mp3`,
    },
  };
}

export const animalLevels = Object.fromEntries(
  Object.entries(levelWords).map(([level, words]) => [level, words.map((word) => makeAnimal(word, level))]),
);

export const animals = Object.values(animalLevels).flat();

export function getAnimalLevel(level) {
  return animalLevels[level];
}
