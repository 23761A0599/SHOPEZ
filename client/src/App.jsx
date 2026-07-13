import EditProduct from "./pages/EditProduct";
import AddProduct from "./pages/AddProduct";
import AdminOrders from "./pages/AdminOrders";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Wishlist from "./pages/Wishlist";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/profile" element={<Profile />} />

        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        <Route
          path="/checkout"
          element={<Checkout />}
        />

        <Route
          path="/orders"
          element={<Orders />}
        />

        <Route
          path="/wishlist"
          element={<Wishlist />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
          
        />
        <Route
  path="/admin/orders"
  element={<AdminOrders />}
        
/>
<Route
  path="/admin/add-product"
  element={<AddProduct />}
/>
      <Route
  path="/admin/edit-product/:id"
  element={<EditProduct />}
/>
      </Routes>
    </>
  );
}

export default App;