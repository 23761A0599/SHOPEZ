import { useEffect, useState } from "react";
import {
  useParams,
  useNavigate,
  Navigate,
} from "react-router-dom";

import { toast } from "react-toastify";

import {
  getProductById,
  updateProduct,
} from "../api/productApi";

import "../styles/EditProduct.css";

function EditProduct() {
  const { id } = useParams();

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

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct =
    async () => {
      try {
        const data =
          await getProductById(id);

        setName(data.name);
        setDescription(
          data.description
        );
        setPrice(data.price);
        setImage(data.image);
        setCategory(
          data.category
        );
        setStock(data.stock);
      } catch (error) {
        console.log(error);
      }
    };

  const submitHandler =
    async (e) => {
      e.preventDefault();

      try {
        await updateProduct(id, {
          name,
          description,
          price,
          image,
          category,
          stock,
        });

        toast.success(
          "Product Updated Successfully"
        );

        navigate("/admin");
      } catch (error) {
        console.log(error);

        toast.error(
          "Update Failed"
        );
      }
    };

  if (!userInfo) {
    return <Navigate to="/login" />;
  }

  if (!userInfo.isAdmin) {
    return <h2>Access Denied</h2>;
  }

  return (
    <div className="edit-product-container">
      <h1>Edit Product</h1>

      <form
        className="edit-product-form"
        onSubmit={
          submitHandler
        }
      >
        <input
          type="text"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
        />

        <textarea
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
        />

        <input
          type="number"
          value={price}
          onChange={(e) =>
            setPrice(
              e.target.value
            )
          }
        />

        <input
          type="text"
          value={image}
          onChange={(e) =>
            setImage(
              e.target.value
            )
          }
        />

        <input
          type="text"
          value={category}
          onChange={(e) =>
            setCategory(
              e.target.value
            )
          }
        />

        <input
          type="number"
          value={stock}
          onChange={(e) =>
            setStock(
              e.target.value
            )
          }
        />

        <button
          type="submit"
        >
          Update Product
        </button>
      </form>
    </div>
  );
}

export default EditProduct;