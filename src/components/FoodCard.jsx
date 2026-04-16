import { useState } from "react";
import "./FoodCard.css";

export default function FoodCard({ food, addToCart }) {
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(food);
    setTimeout(() => setIsAdding(false), 300);
  };

  return (
    <div className="food-card">
      <div className="food-image-wrapper">
        <img 
          src={food.image || "https://via.placeholder.com/300x200?text=Delicious+Food"} 
          alt={food.name} 
          className="food-img"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/300x200?text=Food+Image";
          }}
        />
        {food.isPopular && <span className="popular-badge">🔥 Popular</span>}
      </div>
      
      <div className="food-info">
        <h3>{food.name}</h3>
        <p className="food-description">{food.description || "Delicious dish made with fresh ingredients"}</p>
        <div className="food-footer">
          <span className="price">₹{food.price}</span>
          <button 
            className={`add-to-cart-btn ${isAdding ? "adding" : ""}`}
            onClick={handleAddToCart}
            disabled={isAdding}
          >
            {isAdding ? "Adding..." : "Add to Cart 🛒"}
          </button>
        </div>
      </div>
    </div>
  );
}