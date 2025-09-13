import React from "react";
import "./RecipeCard.css";

const difficultyColors = {
  Easy: "#28a745",   // green
  Medium: "#ff9800", // orange
  Hard: "#e53935",   // red
};

const tagColors = {
  Vegetarian: "#8bc34a",
  Vegan: "#4caf50",
  "Gluten-Free": "#03a9f4",
};

const RecipeCard = ({
  name,
  cookingTime,
  difficulty,
  description,
  image,
  ingredients,
  dietaryTags,
}) => {
  return (
    <div className="recipe-card">
      <div className="image-container">
        {image ? (
          <img src={image} alt={name} className="recipe-img" />
        ) : (
          <div className="fallback-img">No Image</div>
        )}
      </div>
      <div className="recipe-content">
        <h2 className="recipe-title">{name}</h2>
        <p className="time">
          ⏱ <strong>{cookingTime} mins</strong>
        </p>
        <p
          className="difficulty"
          style={{ color: difficultyColors[difficulty] || "#333" }}
        >
          🔥 {difficulty}
        </p>
        <p className="description">{description}</p>

        {ingredients && ingredients.length > 0 && (
          <div className="ingredients">
            <h4>Ingredients</h4>
            <ul>
              {ingredients.map((item, idx) => (
                <li key={idx}>• {item}</li>
              ))}
            </ul>
          </div>
        )}

        {dietaryTags && dietaryTags.length > 0 && (
          <div className="tags">
            {dietaryTags.map((tag, idx) => (
              <span
                key={idx}
                className="tag"
                style={{ background: tagColors[tag] || "#ddd" }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeCard;
