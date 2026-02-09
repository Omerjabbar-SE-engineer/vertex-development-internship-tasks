//temproay db cleane d
// resetData.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const Order = require("./models/Order");
const Product = require("./models/Product");
const Cart = require("./models/Cart"); // if you have a Cart model
const User = require("./models/user"); // optional: only if you want to reset sellers/customers

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

async function resetData() {
  try {
    // Delete all orders
    await Order.deleteMany({});
    console.log("All orders deleted ✅");

    // Optional: Delete all products added by sellers (if you want truly fresh)
    await Product.deleteMany({});
    console.log("All products deleted ✅");

    // Optional: Clear all carts
    await Cart.deleteMany({});
    console.log("All carts cleared ✅");

    console.log("Reset complete!");
  } catch (err) {
    console.error("Error resetting data:", err);
  } finally {
    mongoose.connection.close();
  }
}

resetData();
