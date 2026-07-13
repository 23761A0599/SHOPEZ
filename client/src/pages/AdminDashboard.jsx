import { useEffect, useState } from "react";
import axios from "axios";
import {
  Navigate,
  Link,
} from "react-router-dom";
import { toast } from "react-toastify";
import "./AdminDashboard.css";
import BASE_URL from "../config";

function AdminDashboard() {
  const [products, setProducts] =
    useState([]);

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(
        `${BASE_URL}/api/products`
      );

      setProducts(data);
    } catch (error) {
      console.log(error);
      toast.error(
        "Failed to load products"
      );
    }
  };

  const deleteHandler = async (
    id
  ) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this product?"
      );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `${BASE_URL}/api/products/${id}`
      );

      setProducts(
        products.filter(
          (product) =>
            product._id !== id
        )
      );

      toast.success(
        "Product deleted successfully"
      );
    } catch (error) {
      console.log(error);
      toast.error(
        "Delete failed"
      );
    }
  };

  if (!userInfo) {
    return <Navigate to="/login" />;
  }

  if (!userInfo.isAdmin) {
    return (
      <div className="admin-container">
        <h2>Access Denied</h2>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <h1 className="admin-title">
        Admin Dashboard
      </h1>

      <Link
        to="/admin/add-product"
        style={{
          textDecoration: "none",
        }}
      >
        <button
          style={{
            marginBottom: "20px",
            padding:
              "10px 20px",
            cursor: "pointer",
          }}
        >
          Add Product
        </button>
      </Link>

      <div className="stats-container">
        <div className="stat-card">
          <h2>
            {products.length}
          </h2>
          <p>Total Products</p>
        </div>

        <div className="stat-card">
          <h2>
            {userInfo.name}
          </h2>
          <p>Administrator</p>
        </div>
      </div>

      <div className="products-section">
        <h2>
          Manage Products
        </h2>

        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="4">
                  No Products Found
                </td>
              </tr>
            ) : (
              products.map(
                (product) => (
                  <tr
                    key={
                      product._id
                    }
                  >
                    <td>
                      {
                        product.name
                      }
                    </td>

                    <td>
                      ₹
                      {
                        product.price
                      }
                    </td>

                    <td>
                      {product.category
                        ?.name ||
                        product.category}
                    </td>

                    <td>
                      <Link
                        to={`/admin/edit-product/${product._id}`}
                        style={{
                          textDecoration:
                            "none",
                        }}
                      >
                        <button
                          style={{
                            marginRight:
                              "10px",
                            padding:
                              "8px 15px",
                            cursor:
                              "pointer",
                          }}
                        >
                          Edit
                        </button>
                      </Link>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          deleteHandler(
                            product._id
                          )
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                )
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminDashboard;