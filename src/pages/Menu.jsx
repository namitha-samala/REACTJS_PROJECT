import { useEffect, useState, useContext } from "react";
// import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import { CartContext } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import FoodCard from "../components/FoodCard";
import "./Menu.css";
// import { addDoc, collection } from "firebase/firestore";
import { auth } from "../firebase/config";
import { collection, getDocs, addDoc } from "firebase/firestore"; 

export default function Menu() {
  const [foods, setFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");

  const { addToCart } = useContext(CartContext);
  const { showToast } = useToast();

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const snapshot = await getDocs(collection(db, "foods"));
        const foodData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setFoods(foodData);
        setFilteredFoods(foodData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching foods:", error);
        showToast("Failed to load menu", "error");
        setLoading(false);
      }
    };
    fetchFoods();
  }, [showToast]);

  useEffect(() => {
    let results = foods;
    if (searchTerm) {
      results = results.filter(food => 
        food.name && food.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (category !== "All") {
      results = results.filter(food => food.category === category);
    }
    setFilteredFoods(results);
  }, [searchTerm, category, foods]);

  const categories = ["All", ...new Set(foods.map(food => food.category).filter(Boolean))];

  // const handleAddToCart = (item) => {
  //   addToCart(item);
  //   showToast(`${item.name} added to cart successfully!`, "success");
  // };








const handleAddToCart = (item) => {
  addToCart(item);

  // ✅ ONLY add to cart — NO FIREBASE HERE
  showToast(`${item.name} added to cart successfully!`, "success");
};

  return (
    <div className="menu-container">
      <div className="menu-header">
        <h1>Our Delicious Menu</h1>
        <p>Discover mouth-watering dishes crafted with love</p>
      </div>
      <div className="search-section">
        <div className="search-bar-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="🔍 Search for your favorite dish..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button className="clear-search" onClick={() => setSearchTerm("")}>
              ✕
            </button>
          )}
        </div>
      </div>
      <div className="category-filters">
        {categories.map(cat => (
          <button
            key={cat}
            className={`category-btn ${category === cat ? "active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      {loading ? (
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading delicious food...</p>
        </div>
      ) : filteredFoods.length === 0 ? (
        <div className="no-results">
          <p>😢 No items found. Try searching for something else!</p>
        </div>
      ) : (
        <div className="food-grid">
          {filteredFoods.map(food => (
            <FoodCard 
              key={food.id} 
              food={food} 
              addToCart={handleAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}