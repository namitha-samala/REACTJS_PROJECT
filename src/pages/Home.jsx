import { Link } from "react-router-dom";
import "./Home.css";

export default function Home() {
  return (
    <div className="home">
      <div className="overlay">
        <h1 className="title">🍔 FoodieHub</h1>
        <p className="subtitle">
          Delicious food delivered to your doorstep 🍕
        </p>
        <Link to="/menu" className="menu-btn">
          Explore Menu
        </Link>
      </div>
    </div>
  );
}