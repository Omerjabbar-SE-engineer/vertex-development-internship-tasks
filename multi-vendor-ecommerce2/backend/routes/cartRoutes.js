const express = require("express");
const router = express.Router();
const { protect, authorize } = require("../server");
const Cart = require("../models/Cart"); // Cart model

// Get customer cart
router.get("/", protect, authorize("customer"), async (req, res) => {
  try {
    const cart = await Cart.findOne({ customer: req.user.id }).populate("products.product");
    if (!cart) return res.json({ products: [] });
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Add product to cart
router.post("/", protect, authorize("customer"), async (req, res) => {
  try {
    let cart = await Cart.findOne({ customer: req.user.id });
    if (!cart) {
      cart = new Cart({ customer: req.user.id, products: [] });
    }

    const index = cart.products.findIndex(p => p.product.toString() === req.body.productId);
    if (index > -1) {
      cart.products[index].quantity += req.body.quantity || 1;
    } else {
      cart.products.push({ product: req.body.productId, quantity: req.body.quantity || 1 });
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Remove single product from cart
router.delete("/:productId", protect, authorize("customer"), async (req, res) => {
  try {
    let cart = await Cart.findOne({ customer: req.user.id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.products = cart.products.filter(p => p.product.toString() !== req.params.productId);
    await cart.save();
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Clear entire cart (delete all products in cart)
router.delete("/clear", protect, authorize("customer"), async (req, res) => {
  try {
    const cart = await Cart.findOne({ customer: req.user.id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    // Remove all products from the cart
    cart.products = [];
    await cart.save();

    res.json({ message: "Cart completely cleared!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to clear cart" });
  }
});

module.exports = router;
