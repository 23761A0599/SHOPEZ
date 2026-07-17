import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const navigate = useNavigate();

  const { cartItems } =
    useContext(CartContext);

  const userInfo = JSON.parse(
    localStorage.getItem(
      "userInfo"
    )
  );

  const logoutHandler = () => {
    localStorage.removeItem(
      "userInfo"
    );
    navigate("/login");
  };

  const totalCartItems =
    cartItems.reduce(
      (total, item) =>
        total + item.qty,
      0
    );

  return (
    <nav className="navbar">
      <h2>
        <Link
          to="/"
          style={{
            textDecoration:
              "none",
            color: "white",
          }}
        >
          SHOPEZ
        </Link>
      </h2>

      <div className="nav-links">
        <Link to="/">
          Home
        </Link>

        <Link to="/cart">
          Cart (
          {totalCartItems})
        </Link>

        <Link to="/wishlist">
          Wishlist
        </Link>

        <Link to="/orders">
          Orders
        </Link>

        {userInfo && (
          <Link to="/profile">
            Profile
          </Link>
        )}

        {userInfo?.isAdmin && (
          <>
            <Link to="/admin">
              Admin
            </Link>

            <Link to="/admin/orders">
              Admin Orders
            </Link>

            <Link to="/admin/users">
              Admin Users
            </Link>
          </>
        )}

        {userInfo ? (
          <>
            <span
              style={{
                color:
                  "white",
                fontWeight:
                  "bold",
              }}
            >
              {userInfo.name}
            </span>

            <button
              onClick={
                logoutHandler
              }
              style={{
                padding:
                  "6px 12px",
                cursor:
                  "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;