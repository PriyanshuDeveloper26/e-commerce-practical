const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    productId: String,
    title: String,
    price: Number,
    quantity: Number,
    thumbnail: String,
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    items: [itemSchema],
    total: { type: Number, required: true },
    user: {
      name: { type: String, required: true },
      email: { type: String, required: true },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
