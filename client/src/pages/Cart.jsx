import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";

function Cart() {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
  } = useContext(CartContext);

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.qty,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.qty,
    0
  );

  const handleRemove = (item) => {
    removeFromCart(item._id);

    toast.info(
      `${item.name} removed from cart!`
    );
  };

  return (
    <div className="container">
      <h1>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <h3 style={{ textAlign: "center" }}>
          Your cart is empty 🛒
        </h3>
      ) : (
        <>
          <div className="product-grid">
            {cartItems.map((item) => (
              <div
                className="card"
                key={item._id}
              >
                
                <img
  src={item.image}
  alt={item.name}
  className="product-image"
/>

                <h2>{item.name}</h2>

                <h3>
                  ₹{item.price.toLocaleString()}
                </h3>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "10px",
                    alignItems: "center",
                    margin: "15px 0",
                  }}
                >
                  <button
                    onClick={() =>
                      decreaseQty(item._id)
                    }
                  >
                    -
                  </button>

                  <strong>
                    Qty: {item.qty}
                  </strong>

                  <button
                    onClick={() =>
                      increaseQty(item._id)
                    }
                  >
                    +
                  </button>
                </div>

                <p>
                  Subtotal: ₹
                  {(
                    item.price * item.qty
                  ).toLocaleString()}
                </p>

                <button
                  className="cart-btn"
                  onClick={() =>
                    handleRemove(item)
                  }
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div
            style={{
              textAlign: "center",
              marginTop: "30px",
            }}
          >
            <h2>
              Total Items: {totalItems}
            </h2>

            <h2>
              Total Price: ₹
              {totalPrice.toLocaleString()}
            </h2>

            <button
              className="cart-btn"
              onClick={clearCart}
            >
              Clear Cart
            </button>

            <br />
            <br />

            <Link to="/checkout">
              <button
                style={{
                  padding: "12px 20px",
                  border: "none",
                  borderRadius: "6px",
                  background: "#28a745",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "bold",
                }}
              >
                Proceed to Checkout
              </button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;