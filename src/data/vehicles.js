const levelWords = {
  easy: [
    ["car", "macchina"], ["bus", "autobus"], ["train", "treno"],
    ["bicycle", "bicicletta"], ["motorbike", "motocicletta"], ["lorry", "camion"],
    ["van", "furgone"], ["taxi", "taxi"], ["plane", "aereo"],
    ["boat", "barca"], ["ship", "nave"], ["helicopter", "elicottero"],
    ["tractor", "trattore"], ["scooter", "monopattino"], ["tram", "tram"],
  ],
  difficult: [
    ["digger", "escavatore"], ["crane", "gru"], ["bulldozer", "bulldozer"],
    ["fire engine", "camion dei pompieri"], ["ambulance", "ambulanza"],
    ["police car", "auto della polizia"], ["racing car", "auto da corsa"],
    ["submarine", "sottomarino"], ["rocket", "razzo"], ["hot-air balloon", "mongolfiera"],
    ["ferry", "traghetto"], ["underground", "metropolitana"], ["camper van", "camper"],
    ["forklift", "carrello elevatore"], ["cement mixer", "betoniera"],
  ],
};

function makeVehicle([en, it], level) {
  return {
    id: `vehicle-${en.replaceAll(" ", "-")}`,
    level,
    translations: { en, it },
    image: `/assets/images/vehicles/${en}.png`,
    audio: {
      en: `/assets/audio/words/en/vehicles/${en}.mp3`,
      it: `/assets/audio/words/it/vehicles/${it}.mp3`,
    },
  };
}

export const vehicleLevels = Object.fromEntries(
  Object.entries(levelWords).map(([level, words]) => [level, words.map((word) => makeVehicle(word, level))]),
);
export const vehicles = Object.values(vehicleLevels).flat();
export function getVehicleLevel(level) { return vehicleLevels[level]; }
