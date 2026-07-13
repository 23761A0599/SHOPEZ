import { useEffect, useState } from "react";
import { getOrders } from "../api/orderApi";

import "../styles/Orders.css";

function Orders() {
  const [orders, setOrders] =
    useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const userInfo = JSON.parse(
        localStorage.getItem("userInfo")
      );

      const data = await getOrders(
        userInfo?._id
      );

      setOrders(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="orders-container">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <h3>No Orders Found</h3>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="order-card"
          >
            <h2>
              Order #
              {order._id.slice(-6)}
            </h2>

            <p>
              <strong>
                Customer:
              </strong>{" "}
              {order.customerName}
            </p>

            <p>
              <strong>
                Date:
              </strong>{" "}
              {new Date(
                order.createdAt
              ).toLocaleDateString()}
            </p>

            <p>
              <strong>
                Items:
              </strong>{" "}
              {order.totalItems}
            </p>

            <p>
              <strong>
                Total:
              </strong>{" "}
              ₹
              {order.totalPrice.toLocaleString()}
            </p>

            <p className="status">
              Status: {order.status}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;