import {
  useEffect,
  useState,
  useContext,
} from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../api/productApi";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";

function Home() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] =
    useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const { addToCart } =
    useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);

    toast.success(
      `${product.name} added to cart successfully!`
    );
  };

  const addToWishlist = (product) => {
    const wishlist =
      JSON.parse(
        localStorage.getItem("wishlist")
      ) || [];

    const exists = wishlist.find(
      (item) => item._id === product._id
    );

    if (exists) {
      toast.info(
        "Already in Wishlist"
      );
      return;
    }

    wishlist.push(product);

    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    );

    toast.success(
      `${product.name} added to Wishlist`
    );
  };

  const categories = [
    "All",
    ...new Set(
      products.map(
        (product) => product.category
      )
    ),
  ];

  const filteredProducts =
    products.filter((product) => {
      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      const matchesCategory =
        selectedCategory === "All" ||
        product.category ===
          selectedCategory;

      return (
        matchesSearch &&
        matchesCategory
      );
    });

  return (
    <div className="container">
      <h1>SHOPEZ E-Commerce Store</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search Products..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(
              e.target.value
            )
          }
          style={{
            width: "350px",
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "16px",
          }}
        />
      </div>

      <div
        style={{
          textAlign: "center",
          marginBottom: "25px",
        }}
      >
        {categories.map((category) => (
          <button
            key={category}
            onClick={() =>
              setSelectedCategory(
                category
              )
            }
            style={{
              margin: "5px",
              padding:
                "10px 15px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {filteredProducts.map(
          (product) => (
            <div
              className="card"
              key={product._id}
            >
              <img
                src={
                  product.image?.startsWith(
                    "http"
                  )
                    ? product.image
                    : `/images/${product.image}`
                }
                alt={product.name}
                className="product-image"
                onError={(e) => {
                  e.target.src =
                    "https://dummyimage.com/300x300/cccccc/000000&text=No+Image";
                }}
              />

              <Link
                to={`/product/${product._id}`}
                style={{
                  textDecoration:
                    "none",
                }}
              >
                <h2
                  style={{
                    color: "#000",
                  }}
                >
                  {product.name}
                </h2>
              </Link>

              <p
                style={{
                  color: "#333",
                }}
              >
                {product.description}
              </p>

              <h3>
                ₹{product.price}
              </h3>

              <p
                style={{
                  color: "#333",
                }}
              >
                Category:{" "}
                {product.category}
              </p>

              <p
                style={{
                  color: "#333",
                }}
              >
                Stock: {product.stock}
              </p>

              <button
                className="cart-btn"
                onClick={() =>
                  handleAddToCart(
                    product
                  )
                }
              >
                Add To Cart
              </button>

              <button
                className="cart-btn"
                style={{
                  marginTop: "10px",
                  background:
                    "#e91e63",
                }}
                onClick={() =>
                  addToWishlist(
                    product
                  )
                }
              >
                ❤️ Add To Wishlist
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default Home;