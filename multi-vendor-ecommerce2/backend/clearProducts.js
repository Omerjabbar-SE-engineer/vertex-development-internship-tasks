// backend/clearProducts.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

async function clear() {
  try {
    await Product.deleteMany(); // removes all products
    console.log("All products deleted!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

clear();
