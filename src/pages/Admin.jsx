import { useEffect, useState } from "react";
import { db } from "../firebase/config";
import { collection, getDocs, doc, updateDoc, deleteDoc } from "firebase/firestore";
// import { getAuth } from "firebase/auth";

import { getAuth } from "firebase/auth";




import { auth } from "../firebase/config";


export default function Admin() {
  // const auth = getAuth();
  // const user = auth.currentUser;






   // 🔒 ADMIN CHECK
  if (auth.currentUser?.email !== "admin@gmail.com") {
    return <h2>Access Denied ❌</h2>;
  }
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const snapshot = await getDocs(collection(db, "orders"));
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setOrders(data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    const orderRef = doc(db, "orders", id);
    await updateDoc(orderRef, { status });
    fetchOrders();
  };

  const deleteOrder = async (id) => {
    await deleteDoc(doc(db, "orders", id));
    fetchOrders();
  };

  const totalOrders = orders.length;
  const delivered = orders.filter(o => o.status === "Delivered").length;

  return (
    <div style={{ padding: "20px" }}>
      <h2>👨‍🍳 Admin Dashboard</h2>
      <div style={{ margin: "15px 0" }}>
        <p>Total Orders: {totalOrders}</p>
        <p>Delivered: {delivered}</p>
      </div>
      {orders.length === 0 && <p>No orders yet</p>}
      {orders.map(order => (
        <div key={order.id} style={styles.card}>
          <h3>👤 {order.email}</h3>
          <div>
            {order.items ? (
  order.items.map((item, i) => (
    <p key={i}>
      {item.name} - ₹{item.price}
    </p>
  ))
) : (
  <p>
    {order.item} - ₹{order.price}
  </p>
)}
          </div>
          <h4>Total: ₹{order.total}</h4>
          <p>
            Status:{" "}
            <span
              style={{
                color: order.status === "Pending" ? "orange" : order.status === "Preparing" ? "blue" : "green",
                fontWeight: "bold"
              }}
            >
              {order.status}
            </span>
          </p>
          <button onClick={() => updateStatus(order.id, "Preparing")}>
            Preparing
          </button>
          <button onClick={() => updateStatus(order.id, "Delivered")}>
            Delivered
          </button>
          <button
            onClick={() => deleteOrder(order.id)}
            style={{
              background: "red",
              color: "white",
              marginLeft: "10px"
            }}
          >
            Delete ❌
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  card: {
    background: "white",
    padding: "15px",
    margin: "15px 0",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  }
};