import React, { useState } from "react";
import { Meal } from "../src/types";
import { initialMeals } from "../data/MenuData";

const OrderScreen: React.FC = () => {
  const [meals] = useState<Meal[]>(initialMeals);
  const [order, setOrder] = useState<Meal[]>([]);

  // Add a meal to the current order
  const addToOrder = (meal: Meal) => {
    setOrder([...order, meal]);
  };

  // Calculate total number of items and total price
  const totalItems = order.length;
  const totalPrice = order.reduce((sum, meal) => sum + meal.price, 0);

  return (
    <div>
      <h1>Place Your Order</h1>

      {/* Menu list with Add buttons */}
      <ul>
        {meals.map((meal) => (
          <li key={meal.id}>
            {meal.name} - ${meal.price}{" "}
            <button onClick={() => addToOrder(meal)}>Add</button>
          </li>
        ))}
      </ul>

      {/* Order summary */}
      <h3>Order Summary</h3>
      <p>Total Items: {totalItems}</p>
      <p>Total Price: ${totalPrice}</p>

      <ul>
        {order.map((meal, index) => (
          <li key={index}>{meal.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default OrderScreen;
