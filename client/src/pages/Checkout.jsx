import { useState, useContext, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import { createOrder } from "../api/orderCreateApi";

function Checkout() {
  const { cartItems, clearCart } =
    useContext(CartContext);

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [address, setAddress] =
    useState("");
  const [phone, setPhone] = useState("");

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  // Protect Checkout Page
  useEffect(() => {
    if (!userInfo) {
      toast.error(
        "Please login to continue"
      );

      navigate("/login");
    }
  }, [userInfo, navigate]);

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.qty,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) =>
      total + item.qty,
    0
  );

  const placeOrderHandler =
    async () => {
      // Extra protection
      if (!userInfo) {
        toast.error(
          "Please login first"
        );

        navigate("/login");

        return;
      }

      if (
        !name ||
        !address ||
        !phone
      ) {
        toast.error(
          "Please fill all fields"
        );

        return;
      }

      try {
        const orderData = {
          user: userInfo._id,

          customerName: name,

          customerEmail:
            userInfo.email,

          address,

          phone,

          items: cartItems.map(
            (item) => ({
              productId: item._id,
              name: item.name,
              image: item.image,
              price: item.price,
              qty: item.qty,
            })
          ),

          totalItems,

          totalPrice,
        };

        console.log(
          "ORDER DATA:",
          orderData
        );

        await createOrder(
          orderData
        );

        toast.success(
          "Order Placed Successfully!"
        );

        clearCart();

        navigate("/orders");
      } catch (error) {
        console.error(error);

        toast.error(
          "Failed to place order"
        );
      }
    };

  return (
    <div className="form-container">
      <h1>Checkout</h1>

      <h2>₹{totalPrice}</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <input
        type="text"
        placeholder="Enter Address"
        value={address}
        onChange={(e) =>
          setAddress(e.target.value)
        }
      />

      <input
        type="text"
        placeholder="Enter Phone Number"
        value={phone}
        onChange={(e) =>
          setPhone(e.target.value)
        }
      />

      <button
        onClick={
          placeOrderHandler
        }
      >
        Place Order
      </button>
    </div>
  );
}

export default Checkout;