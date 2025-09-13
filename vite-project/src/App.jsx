import React from "react";
import RecipeCard from "./RecipeCard";
import "./App.css";

const recipes = [
  {
    name: "Spaghetti Bolognese",
    cookingTime: 45,
    difficulty: "Medium",
    description: "A hearty Italian pasta dish with rich tomato sauce.",
    image: "https://media.istockphoto.com/id/1430018137/photo/italian-spaghetti-bolognese-on-plate.jpg?s=612x612&w=0&k=20&c=nsrLKi7HDirJrHi7pv83dTkK8X5GH7N0rB0bOrvm8MY=",
    ingredients: ["Spaghetti", "Tomato", "Ground Beef", "Garlic"],
    dietaryTags: ["Gluten-Free"],
  },
  {
    name: "Grilled Cheese Sandwich",
    cookingTime: 10,
    difficulty: "Easy",
    description: "Crispy and golden grilled cheese sandwich.",
    image: "https://cdn.loveandlemons.com/wp-content/uploads/2023/01/grilled-cheese.jpg",
    dietaryTags: ["Vegetarian"],
  },
  {
    name: "Vegan Salad Bowl",
    cookingTime: 15,
    difficulty: "Easy",
    description: "A refreshing salad with chickpeas, avocado, and greens.",
    image: "https://www.wearesovegan.com/wp-content/uploads/2021/07/veganmexicansaladbowlwalnutrecipeh2.jpg",
    dietaryTags: ["Vegan", "Gluten-Free"],
  },
  {
    name: "Butter Chicken",
    cookingTime: 60,
    difficulty: "Hard",
    description: "Rich and creamy Indian curry dish with tender chicken.",
    image: "https://t3.ftcdn.net/jpg/06/01/41/68/360_F_601416862_AfYdeefqT1kGqWTx1DZCsJZVzYIDFzPR.jpg",
    ingredients: ["Chicken", "Tomato", "Butter", "Cream", "Spices"],
  },
];

function App() {
  return (
    <div className="app-container">
      <h1 className="title">🍳 Delicious Recipes</h1>
      <div className="horizontal-scroll">
        {recipes.map((recipe, idx) => (
          <RecipeCard key={idx} {...recipe} />
        ))}
      </div>
    </div>
  );
}

export default App;
