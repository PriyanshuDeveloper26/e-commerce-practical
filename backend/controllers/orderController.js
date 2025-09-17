const Order = require("../models/Order");

// Create new order
const createOrder = async (req, res, next) => {
  try {
    const { items, total, user } = req.body;
    if (!items || items.length === 0) {
      res.status(400);
      throw new Error("No items in order");
    }

    const order = new Order({ items, total, user });
    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    next(error);
  }
};

// Get all orders (for admin/dev)
const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

module.exports = { createOrder, getOrders };
