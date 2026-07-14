import { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const items =
      JSON.parse(localStorage.getItem("wishlist")) || [];

    console.log("Wishlist Items:", items);

    setWishlist(items);
  }, []);

  const removeWishlist = (id) => {
    const updatedWishlist = wishlist.filter(
      (item) => item._id !== id
    );

    setWishlist(updatedWishlist);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(updatedWishlist)
    );

    toast.info("Removed from Wishlist");
  };

  const moveToCart = (product) => {
    addToCart(product);
    removeWishlist(product._id);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="container">
      <h1>❤️ Wishlist</h1>

      {wishlist.length === 0 ? (
        <h3>Your Wishlist is Empty</h3>
      ) : (
        <div className="product-grid">
          {wishlist.map((item) => (
            <div className="card" key={item._id}>
              <img
                src={
                  item.image ||
                  item.imageUrl ||
                  (item.images && item.images[0]) ||
                  "https://via.placeholder.com/300"
                }
                alt={item.name}
                className="product-image"
              />

              <h2>{item.name}</h2>

              <h3>₹{item.price}</h3>

              <button
                className="cart-btn"
                onClick={() => moveToCart(item)}
              >
                Move To Cart
              </button>

              <button
                className="cart-btn"
                style={{
                  marginTop: "10px",
                  background: "red",
                }}
                onClick={() =>
                  removeWishlist(item._id)
                }
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;