import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly }) {
  const { user, loading } = useAuth();

  // 🔥 wait until auth loads
  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (adminOnly && user.email !== "admin@gmail.com") {
    return <Navigate to="/" />;
  }

  return children;
}