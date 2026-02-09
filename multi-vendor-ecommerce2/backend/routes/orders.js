const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Product = require("../models/Product");
const { protect, authorize } = require("../server");

// ---------- CREATE ORDER (customer) ----------
router.post("/", protect, authorize("customer"), async (req, res) => {
  const { products } = req.body;

  try {
    if (!products || products.length === 0)
      return res.status(400).json({ message: "No products provided" });

    let totalAmount = 0;
    const orderProducts = [];

    for (let item of products) {
      const product = await Product.findById(item.product);
      if (!product)
        return res.status(404).json({ message: `Product not found: ${item.product}` });

      totalAmount += product.price * item.quantity;
      orderProducts.push({
        product: product._id,
        quantity: item.quantity,
        seller: product.seller,
      });
    }

    const order = await Order.create({
      customer: req.user.id,
      products: orderProducts,
      totalAmount,
    });

    res.json({ message: "Order placed successfully", order });
  } catch (err) {
    console.error("Order creation error:", err);
    res.status(500).json({ message: err.message || "Order failed" });
  }
});

// ---------- CUSTOMER ORDERS ----------
router.get("/customer", protect, authorize("customer"), async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user.id })
      .populate("products.product")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    console.error("Fetch customer orders error:", err);
    res.status(500).json({ message: "Failed to fetch customer orders" });
  }
});

// ---------- SELLER ORDERS ----------
router.get("/seller", protect, authorize("seller"), async (req, res) => {
  try {
    const orders = await Order.find({ "products.seller": req.user.id })
      .populate("products.product")
      .populate("customer", "name email") // ✅ customer details included
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    console.error("Fetch seller orders error:", err);
    res.status(500).json({ message: "Failed to fetch seller orders" });
  }
});

// ---------- MARK ORDER AS COMPLETED (seller) ----------
// order.js - MARK ORDER AS COMPLETED (seller)
// MARK ORDER AS COMPLETED
router.put("/:id/complete", protect, authorize("seller"), async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("customer");
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = "completed"; // ✅ enum now allows this
    await order.save();

    res.json({ message: "Order marked as completed", order });
  } catch (err) {
    console.error("Mark order completed error:", err);
    res.status(500).json({ message: err.message || "Failed to mark order as completed" });
  }
});



// ---------- ADMIN ORDERS ----------
router.get("/", protect, authorize("admin"), async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("products.product")
      .populate("customer", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    console.error("Fetch admin orders error:", err);
    res.status(500).json({ message: "Failed to fetch admin orders" });
  }
});

module.exports = router;
