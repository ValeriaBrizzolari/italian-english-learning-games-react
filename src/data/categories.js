import { animals } from "./animals.js";
import { colors } from "./colors.js";
import { fruit } from "./fruit.js";
import { vegetables } from "./vegetables.js";
import { vehicles } from "./vehicles.js";
import { clothes } from "./clothes.js";

export const categories = [
  { id: "animals", title: { en: "Animals", it: "Animali" }, icon: "animals-icon.png", description: { en: "Match animal names in Italian and English with a playful picture game.", it: "Abbina i nomi degli animali in italiano e inglese con un gioco illustrato." }, choiceType: "image", items: animals },
  { id: "colors", title: { en: "Colors", it: "Colori" }, icon: "colours-icon.png", description: { en: "Learn everyday color words and test yourself by clicking the right one.", it: "Impara i nomi dei colori e mettiti alla prova cliccando quello giusto." }, choiceType: "color", items: colors },
  { id: "fruit", title: { en: "Fruit", it: "Frutta" }, icon: "fruit-icon.png", description: { en: "Practise fruit vocabulary in both languages with a simple visual game.", it: "Pratica il vocabolario della frutta in entrambe le lingue con un semplice gioco visivo." }, choiceType: "image", items: fruit },
  { id: "vegetables", title: { en: "Vegetables", it: "Verdure" }, homeIcon: "vegetables-icon.png", emoji: "🥕", description: { en: "Learn familiar vegetables and useful words from the kitchen and garden.", it: "Impara le verdure più comuni e parole utili della cucina e dell'orto." }, choiceType: "image", items: vegetables },
  { id: "vehicles", title: { en: "Vehicles & Machines", it: "Veicoli e macchine" }, homeIcon: "vehicles-icon.png", emoji: "🚜", description: { en: "Discover cars, trains, construction machines, and other vehicles kids love.", it: "Scopri auto, treni, macchine da cantiere e altri veicoli amati dai bambini." }, choiceType: "image", items: vehicles },
  { id: "clothes", title: { en: "Clothes", it: "Vestiti" }, homeIcon: "clothes-icon.png", emoji: "👕", description: { en: "Practise useful British English words for clothes and what we wear.", it: "Impara parole utili per i vestiti e ciò che indossiamo." }, choiceType: "image", items: clothes },
];

export function getCategory(id) {
  return categories.find((category) => category.id === id);
}
