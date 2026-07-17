const express = require("express");

const {
  registerUser,
  loginUser,
  getAllUsers,
} = require("../controllers/userController");

const {
  protect,
  admin,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// Admin - Get All Users
router.get(
  "/all",
  protect,
  admin,
  getAllUsers
);

module.exports = router;