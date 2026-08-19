import { Navigate, useParams } from "react-router-dom";
import GameBoard from "../components/game/GameBoard.jsx";
import LevelSelection from "../components/game/LevelSelection.jsx";
import { getCategory } from "../data/categories.js";
import { getAnimalLevel } from "../data/animals.js";
import { getColorLevel } from "../data/colors.js";
import { getFruitLevel } from "../data/fruit.js";
import { getVegetableLevel } from "../data/vegetables.js";
import { getVehicleLevel } from "../data/vehicles.js";
import { getClothingLevel } from "../data/clothes.js";

export default function GamePage() {
  const { category: categoryId, level } = useParams();
  const category = getCategory(categoryId);
  if (!category) return <Navigate to="/" replace />;
  const levelGetters = {
    animals: getAnimalLevel,
    colors: getColorLevel,
    fruit: getFruitLevel,
    vegetables: getVegetableLevel,
    vehicles: getVehicleLevel,
    clothes: getClothingLevel,
  };
  const getLevel = levelGetters[category.id];
  if (getLevel && !level) return <LevelSelection category={category} />;
  if (getLevel) {
    const items = getLevel(level);
    if (!items) return <Navigate to={`/games/${category.id}`} replace />;
    return <GameBoard category={{ ...category, items, level }} />;
  }
  return <GameBoard category={category} />;
}
