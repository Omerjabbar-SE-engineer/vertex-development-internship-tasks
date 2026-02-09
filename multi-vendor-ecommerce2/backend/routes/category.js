const express = require("express");
const Category = require("../models/Category");
const { protect, authorize } = require("../server");
const router = express.Router();

// CREATE category
router.post("/", protect, authorize("seller", "admin"), async (req, res) => {
  const category = await Category.create({ name: req.body.name });
  res.json(category);
});

// GET all categories
router.get("/", protect, authorize("seller", "admin"), async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
});

module.exports = router;
