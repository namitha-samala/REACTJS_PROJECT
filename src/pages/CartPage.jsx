import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { db } from "../firebase/config";
import { collection, addDoc } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { useToast } from "../context/ToastContext";
import { Link } from "react-router-dom";
import "./CartPage.css";

import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const { cart, addToCart, decreaseQty, removeFromCart, clearCart } = useContext(CartContext);
  const { showToast } = useToast();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = subtotal > 500 ? 0 : 40;
  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + deliveryFee + tax;

  // const handlePlaceOrder = async () => {
  //   try {
  //     const auth = getAuth();
  //     const user = auth.currentUser;

  //     if (!user) {
  //       showToast("Please login to place order", "error");
  //       return;
  //     }

  //     if (cart.length === 0) {
  //       showToast("Your cart is empty", "error");
  //       return;
  //     }

  //     await addDoc(collection(db, "orders"), {
  //       email: user.email,
  //       items: cart,
  //       subtotal: subtotal,
  //       deliveryFee: deliveryFee,
  //       tax: tax,
  //       total: total,
  //       status: "Pending",
  //       createdAt: new Date()
  //     });

  //     showToast("Order placed successfully! 🎉", "success");
      
  //   } catch (error) {
  //     console.log(error);
  //     showToast("Error placing order", "error");
  //   }
  // };











const [loading, setLoading] = useState(false);

const navigate = useNavigate();

const handlePlaceOrder = async () => {
  const auth = getAuth();
  const user = auth.currentUser;

  if (!user) {
    showToast("Please login first ❗", "error");
    return;
  }

  if (cart.length === 0) {
    showToast("Cart is empty ❗", "error");
    return;
  }

  if (loading) return;

  setLoading(true);

  try {
    await addDoc(collection(db, "orders"), {
      email: user.email,
      items: cart,
      total: total,
      status: "Pending",
      createdAt: new Date()
    });

    showToast("Order placed successfully ✅ Redirecting...", "success");

    clearCart();       // ✅ clear cart
    navigate("/orders"); // ✅ go to orders page

  } catch (error) {
    console.log(error);
    showToast("Error placing order ❌", "error");
  }

  setLoading(false);
};

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <div className="empty-cart-container">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any items to your cart yet</p>
          <Link to="/menu" className="browse-menu-btn">
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <p>{cart.length} {cart.length === 1 ? 'item' : 'items'}</p>
        </div>

        <div className="cart-content">
          {/* Cart Items Section */}
          <div className="cart-items-section">
            <div className="cart-items-header">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Total</span>
              <span></span>
            </div>

            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-product">
                  <div className="cart-item-image">
                    <img 
                      src={item.image || "https://via.placeholder.com/80x80?text=Food"} 
                      alt={item.name}
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/80x80?text=Food";
                      }}
                    />
                  </div>
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p className="cart-item-category">{item.category || "Main Course"}</p>
                  </div>
                </div>

                <div className="cart-item-price">₹{item.price}</div>

                <div className="cart-item-quantity">
                  <button 
                    className="qty-btn"
                    onClick={() => decreaseQty(item.id)}
                  >
                    -
                  </button>
                  <span className="qty-value">{item.qty}</span>
                  <button 
                    className="qty-btn"
                    onClick={() => addToCart(item)}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-total">₹{item.price * item.qty}</div>

                <button 
                  className="cart-item-remove"
                  onClick={() => removeFromCart(item.id)}
                  title="Remove item"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary Section */}
          <div className="order-summary">
            <h2>Order Summary</h2>
            
            <div className="summary-details">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Fee</span>
                <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
              </div>
              <div className="summary-row">
                <span>Tax (5%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="summary-divider"></div>
              <div className="summary-row total">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            {/* <button className="place-order-btn" onClick={handlePlaceOrder}>
              Place Order 📦
            </button> */}








            <button 
  className="place-order-btn" 
  onClick={handlePlaceOrder} 
  disabled={loading}
>
  {loading ? "Placing Order..." : "Place Order 📦"}
</button>

            <div className="delivery-info">
              <p>🚚 Free delivery on orders above ₹500</p>
              <p>✅ 30-minute delivery guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}