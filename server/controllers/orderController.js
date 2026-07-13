const Order = require("../models/Order");

// Create Order
const createOrder = async (req, res) => {
  try {
    const orderData = {
      ...req.body,
      user: req.user.id,
    };

    const order = await Order.create(orderData);

    res.status(201).json(order);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Orders
const getOrders = async (req, res) => {
  try {
    let orders;

    // Admin can see all orders
    if (req.user.isAdmin) {
      orders = await Order.find().sort({
        createdAt: -1,
      });
    }
    // Normal users can only see their own orders
    else {
      orders = await Order.find({
        user: req.user.id,
      }).sort({
        createdAt: -1,
      });
    }

    res.json(orders);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Order Status (Admin Only)
const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(
      req.params.id
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    order.status = req.body.status;

    const updatedOrder =
      await order.save();

    res.json(updatedOrder);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getOrders,
  updateOrderStatus,
};