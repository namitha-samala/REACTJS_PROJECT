// import { Link } from "react-router-dom";
// import { useContext, useState, useEffect } from "react";
// import { CartContext } from "../context/CartContext";
// import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";
// import "./Navbar.css";

// export default function Navbar() {
//   const { cart } = useContext(CartContext);
//   const auth = getAuth();
//   const [user, setUser] = useState(null);
//   const [showMenu, setShowMenu] = useState(false);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//     });
//     return () => unsubscribe();
//   }, [auth]);

//   const handleLogout = async () => {
//     await signOut(auth);
//     alert("Logged out successfully ✅");
//     setShowMenu(false);
//   };

//   return (
//     <div className="navbar">
//       <h2 className="logo">🍔 FoodieHub</h2>
//       <div className="nav-right">
//         <Link to="/" className="nav-link">Home</Link>
//         <Link to="/menu" className="nav-link">Menu</Link>
//         <Link to="/about" className="nav-link">About</Link>
//         <Link to="/contact" className="nav-link">Contact</Link>
//         <Link to="/cart" className="nav-link">Cart ({cart.length})</Link>
//         {user?.email === "admin@gmail.com" && (
//           <Link to="/admin" className="nav-link">Admin</Link>
//         )}
//         <div className="user-icon" onClick={() => setShowMenu(!showMenu)}>
//           👤
//           {showMenu && (
//             <div className="dropdown">
//               {!user ? (
//                 <>
//                   <Link to="/login?mode=login">Login</Link>
//                   <Link to="/login?mode=signup">Signup</Link>
//                 </>
//               ) : (
//                 <>
//                   <div className="user-email">{user.email}</div>
//                   <button onClick={handleLogout} className="logout-btn">
//                     Logout
//                   </button>
//                 </>
//               )}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }












import { Link } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { getAuth, signOut, onAuthStateChanged } from "firebase/auth";
import "./Navbar.css";

export default function Navbar() {
  const { cart } = useContext(CartContext);
  const auth = getAuth();
  const [user, setUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, [auth]);

  const handleLogout = async () => {
    await signOut(auth);
    alert("Logged out successfully ✅");
    setShowMenu(false);
  };

  return (
    <div className="navbar">
      <h2 className="logo">🍔 FoodieHub</h2>
      <div className="nav-right">
        <Link to="/" className="nav-link">🏠 Home</Link>
        <Link to="/menu" className="nav-link">📋 Menu</Link>
        <Link to="/about" className="nav-link">ℹ️ About</Link>
        <Link to="/contact" className="nav-link">📞 Contact</Link>
        <Link to="/cart" className="nav-link cart-link">
          🛒 Cart ({cart.length})
        </Link>
        
        {user && user.email !== "admin@gmail.com" && (
          <Link to="/orders" className="nav-link">📦 My Orders</Link>
        )}
        
        {user?.email === "admin@gmail.com" && (
          <Link to="/admin" className="nav-link">👨‍🍳 Admin</Link>
        )}
        
        <div className="user-icon" onClick={() => setShowMenu(!showMenu)}>
          👤
          {showMenu && (
            <div className="dropdown">
              {!user ? (
                <>
                  <Link to="/login?mode=login">🔐 Login</Link>
                  <Link to="/login?mode=signup">📝 Signup</Link>
                </>
              ) : (
                <>
                  <div className="user-email">👋 {user.email}</div>
                  <button onClick={handleLogout} className="logout-btn">
                    🚪 Logout
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}