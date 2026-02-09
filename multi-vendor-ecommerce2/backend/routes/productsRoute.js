const express = require("express");
const Product = require("../models/Product");
const { protect, authorize } = require("../server");
const multer = require("multer");
const router = express.Router();

// Multer config for images
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// CREATE product (seller or admin)
router.post("/", protect, authorize("seller", "admin"), upload.single("image"), async (req, res) => {
  try {
    const product = await Product.create({
      title: req.body.title,
      price: req.body.price,
      stock: req.body.stock,
      images: req.file ? [req.file.path] : [],
      seller: req.user.id,
    });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET all seller products (seller dashboard)
router.get("/", protect, authorize("seller", "admin"), async (req, res) => {
  const products = await Product.find({ seller: req.user.id });
  res.json(products);
});

// PUBLIC - customer sees ALL products
router.get("/public", async (req, res) => {
  const products = await Product.find().populate("seller", "name email");
  res.json(products);
});

// DELETE product
router.delete("/:id", protect, authorize("seller", "admin"), async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });

  if (req.user.role !== "admin" && product.seller.toString() !== req.user.id)
    return res.status(403).json({ message: "Not authorized" });

  await product.deleteOne();
  res.json({ message: "Product deleted" });
});

module.exports = router;
