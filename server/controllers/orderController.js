const Order = require("../models/Order");

const createOrder = async (req, res) => {
  try {
    console.log("================================");
    console.log("REQ BODY RECEIVED:");
    console.log(req.body);
    console.log("================================");

    const order = await Order.create(req.body);

    console.log("================================");
    console.log("ORDER SAVED:");
    console.log(order);
    console.log("================================");

    res.status(201).json(order);
  } catch (error) {
    console.log("================================");
    console.log("ORDER ERROR:");
    console.log(error);
    console.log("================================");

    res.status(500).json({
      message: error.message,
    });
  }
};

const getOrders = async (req, res) => {
  try {
    const userId = req.query.userId;

    console.log("================================");
    console.log("USER ID RECEIVED:", userId);
    console.log("================================");

    if (userId) {
      const orders = await Order.find({
        user: userId,
      }).sort({
        createdAt: -1,
      });

      console.log(
        `Found ${orders.length} orders for user ${userId}`
      );

      return res.json(orders);
    }

    const orders = await Order.find().sort({
      createdAt: -1,
    });

    console.log(
      `Returning all ${orders.length} orders`
    );

    res.json(orders);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const updateOrderStatus = async (
  req,
  res
) => {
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