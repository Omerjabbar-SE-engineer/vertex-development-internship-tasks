// resetOrders.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const Order = require("./models/Order");
const Product = require("./models/Product");
const User = require("./models/User");

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

async function resetOrders() {
  try {
    // 1️⃣ Delete all existing orders
    await Order.deleteMany({});
    console.log("✅ All orders deleted");

    // 2️⃣ Get a customer and a product from your DB
    const customer = await User.findOne({ role: "customer" });
    const product = await Product.findOne();

    if (!customer || !product) {
      console.log("❌ No customer or product found in DB. Please add them first.");
      process.exit();
    }

    // 3️⃣ Create a new sample order
    const order = await Order.create({
      customer: customer._id,
      products: [
        {
          product: product._id,
          quantity: 2,
          seller: product.seller,
        },
      ],
      totalAmount: product.price * 2,
    });

    console.log("✅ New order created:", order);
    process.exit();
  } catch (err) {
    console.error("Error resetting orders:", err);
    process.exit(1);
  }
}

resetOrders();
