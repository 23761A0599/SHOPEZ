import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import {
  getOrders,
  updateOrderStatus,
} from "../api/orderApi";

import "../styles/AdminOrders.css";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const data = await getOrders();
      setOrders(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleStatusChange = async (
    id,
    status
  ) => {
    try {
      await updateOrderStatus(id, status);
      fetchOrders();
    } catch (error) {
      console.error(error);
    }
  };

  if (!userInfo) {
    return <Navigate to="/login" />;
  }

  if (!userInfo.isAdmin) {
    return <h2>Access Denied</h2>;
  }

  return (
    <div className="orders-container">
      <h1>Admin Orders</h1>

      {orders.length === 0 ? (
        <h3>No Orders Found</h3>
      ) : (
        orders.map((order) => (
          <div
            className="order-card"
            key={order._id}
          >
            <h3>{order.customerName}</h3>

            <p>
              <strong>Email:</strong>{" "}
              {order.customerEmail}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {order.phone}
            </p>

            <p>
              <strong>Address:</strong>{" "}
              {order.address}
            </p>

            <p>
              <strong>Total Items:</strong>{" "}
              {order.totalItems}
            </p>

            <p>
              <strong>Total Price:</strong> ₹
              {order.totalPrice}
            </p>

            <select
              value={order.status}
              onChange={(e) =>
                handleStatusChange(
                  order._id,
                  e.target.value
                )
              }
            >
              <option>Pending</option>
              <option>Processing</option>
              <option>Shipped</option>
              <option>Delivered</option>
            </select>
          </div>
        ))
      )}
    </div>
  );
}

export default AdminOrders;