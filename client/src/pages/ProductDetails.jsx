import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { getProducts } from "../api/productApi";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const products = await getProducts();

        const selectedProduct = products.find(
          (p) => p._id === id
        );

        setProduct(selectedProduct);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    const savedReviews =
      JSON.parse(
        localStorage.getItem(`reviews_${id}`)
      ) || [];

    setReviews(savedReviews);
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);

    toast.success(
      `${product.name} added to cart!`
    );
  };

  const submitReview = () => {
    if (!reviewText.trim()) {
      toast.error("Please enter a review");
      return;
    }

    const newReview = {
      rating,
      comment: reviewText,
      date: new Date().toLocaleDateString(),
    };

    const updatedReviews = [
      newReview,
      ...reviews,
    ];

    setReviews(updatedReviews);

    localStorage.setItem(
      `reviews_${id}`,
      JSON.stringify(updatedReviews)
    );

    setReviewText("");
    setRating(5);

    toast.success(
      "Review Added Successfully!"
    );
  };

  if (!product) {
    return (
      <div className="container">
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <div
        style={{
          maxWidth: "800px",
          margin: "20px auto",
          background: "#ffffff",
          padding: "25px",
          borderRadius: "12px",
          boxShadow:
            "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "250px",
            height: "250px",
            objectFit: "contain",
            display: "block",
            margin: "0 auto 20px",
          }}
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/250?text=No+Image";
          }}
        />

        {/* Product Details */}
        <h1>{product.name}</h1>

        <p>{product.description}</p>

        <h2>₹{product.price}</h2>

        <p>
          <strong>Category:</strong>{" "}
          {product.category}
        </p>

        <p>
          <strong>Stock:</strong>{" "}
          {product.stock}
        </p>

        <button
          className="cart-btn"
          onClick={handleAddToCart}
        >
          Add To Cart
        </button>

        <hr
          style={{
            margin: "30px 0",
          }}
        />

        {/* Review Form */}
        <h2>⭐ Product Reviews</h2>

        <div
          style={{
            marginBottom: "20px",
          }}
        >
          <label>
            Rating
          </label>

          <br />

          <select
            value={rating}
            onChange={(e) =>
              setRating(
                Number(e.target.value)
              )
            }
            style={{
              padding: "10px",
              marginTop: "10px",
              marginBottom: "15px",
            }}
          >
            <option value={5}>
              ⭐⭐⭐⭐⭐
            </option>

            <option value={4}>
              ⭐⭐⭐⭐
            </option>

            <option value={3}>
              ⭐⭐⭐
            </option>

            <option value={2}>
              ⭐⭐
            </option>

            <option value={1}>
              ⭐
            </option>
          </select>

          <textarea
            rows="4"
            placeholder="Write your review..."
            value={reviewText}
            onChange={(e) =>
              setReviewText(
                e.target.value
              )
            }
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "10px",
              marginBottom: "15px",
            }}
          />

          <button
            className="cart-btn"
            onClick={submitReview}
          >
            Submit Review
          </button>
        </div>

        {/* Reviews List */}
        <h3>Customer Reviews</h3>

        {reviews.length === 0 ? (
          <p>No reviews yet.</p>
        ) : (
          reviews.map(
            (review, index) => (
              <div
                key={index}
                style={{
                  border:
                    "1px solid #ddd",
                  padding: "15px",
                  borderRadius: "8px",
                  marginBottom: "10px",
                }}
              >
                <h4>
                  {"⭐".repeat(
                    review.rating
                  )}
                </h4>

                <p>
                  {review.comment}
                </p>

                <small>
                  {review.date}
                </small>
              </div>
            )
          )
        )}
      </div>
    </div>
  );
}

export default ProductDetails;