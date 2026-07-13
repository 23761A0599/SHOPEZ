import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { createProduct } from "../api/productApi";

import "../styles/AddProduct.css";

function AddProduct() {
  const navigate = useNavigate();

  const userInfo = JSON.parse(
    localStorage.getItem("userInfo")
  );

  const [name, setName] =
    useState("");

  const [description,
    setDescription] =
    useState("");

  const [price, setPrice] =
    useState("");

  const [image, setImage] =
    useState("");

  const [category,
    setCategory] =
    useState("");

  const [stock, setStock] =
    useState("");

  if (!userInfo) {
    return <Navigate to="/login" />;
  }

  if (!userInfo.isAdmin) {
    return <h2>Access Denied</h2>;
  }

  const submitHandler =
    async (e) => {
      e.preventDefault();

      if (
        !name ||
        !description ||
        !price ||
        !category
      ) {
        toast.error(
          "Please fill all required fields"
        );
        return;
      }

      try {
        await createProduct({
          name,
          description,
          price: Number(price),
          image,
          category,
          stock: Number(stock),
        });

        toast.success(
          "Product Added Successfully"
        );

        navigate("/admin");
      } catch (error) {
        console.log(error);

        toast.error(
          "Failed to add product"
        );
      }
    };

  return (
    <div className="add-product-container">
      <h1>Add Product</h1>

      <form
        className="add-product-form"
        onSubmit={
          submitHandler
        }
      >
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) =>
            setPrice(
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) =>
            setImage(
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) =>
            setCategory(
              e.target.value
            )
          }
        />

        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) =>
            setStock(
              e.target.value
            )
          }
        />

        <button
          type="submit"
          className="add-product-btn"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;