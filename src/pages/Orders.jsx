
import { useEffect, useState } from "react";
import { db } from "../firebase/config";
import { collection, getDocs } from "firebase/firestore";
import { getAuth } from "firebase/auth";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const auth = getAuth();
  const user = auth.currentUser;

  useEffect(() => {
    const fetchOrders = async () => {
      const snapshot = await getDocs(collection(db, "orders"));
      const data = snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(order => order.email === user?.email);
      setOrders(data);
    };
    fetchOrders();
  }, [user]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Orders</h2>
      {orders.map(order => (
        <div key={order.id} style={styles.orderCard}>
          <p>Total: ₹{order.total || 0}</p>
<p>Status: {order.status || "Pending"}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  orderCard: {
    background: "white",
    padding: "15px",
    margin: "10px 0",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  }
};