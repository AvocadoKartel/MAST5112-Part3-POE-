import React, { useState } from "react";
import { initialMeals } from "../data/MenuData";
import { Meal } from "../src/types";

const MenuScreen: React.FC = () => {
  // Local state holding menu items
  const [meals] = useState<Meal[]>(initialMeals);

  // Helper function to group meals by course type
  const getMealsByCourse = (course: string) =>
    meals.filter((meal) => meal.course === course);

  return (
    <div>
      <h1>Restaurant Menu</h1>

      {/* Display meals grouped by course */}
      <div>
        <h2>Starters</h2>
        <ul>
          {getMealsByCourse("Starter").map((meal) => (
            <li key={meal.id}>
              {meal.name} - ${meal.price}
            </li>
          ))}
        </ul>

        <h2>Mains</h2>
        <ul>
          {getMealsByCourse("Main").map((meal) => (
            <li key={meal.id}>
              {meal.name} - ${meal.price}
            </li>
          ))}
        </ul>

        <h2>Desserts</h2>
        <ul>
          {getMealsByCourse("Dessert").map((meal) => (
            <li key={meal.id}>
              {meal.name} - ${meal.price}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MenuScreen;
