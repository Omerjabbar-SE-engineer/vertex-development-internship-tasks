const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const User = require("./models/user");

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

async function seed() {
  try {
    // Clear previous products
    await Product.deleteMany();
    console.log("Old products removed");

    // Find or create a seller
    let seller = await User.findOne({ role: "seller" });
    if (!seller) {
      seller = await User.create({
        name: "Demo Seller",
        email: "seller@example.com",
        password: "123456",
        role: "seller"
      });
      console.log("Demo seller created:", seller._id);
    }

    // Dummy products
    const products = [
     {
    title: "Red T-Shirt",
    description: "Comfortable cotton red t-shirt for everyday wear",
    price: 19.99,
    stock: 50,
    images: ["https://via.placeholder.com/300x300?text=Red+T-Shirt"],
    seller: null
  },
  {
    title: "Blue Jeans",
    description: "Stylish blue jeans for casual outings",
    price: 39.99,
    stock: 30,
    images: ["https://via.placeholder.com/300x300?text=Blue+Jeans"],
    seller: null
  },
  {
    title: "Sports Shoes",
    description: "Lightweight running shoes for men and women",
    price: 59.99,
    stock: 20,
    images: ["https://via.placeholder.com/300x300?text=Sports+Shoes"],
    seller: null
  },
  {
    title: "Leather Wallet",
    description: "Genuine leather wallet with multiple compartments",
    price: 24.99,
    stock: 40,
    images: ["https://via.placeholder.com/300x300?text=Leather+Wallet"],
    seller: null
  },
  {
    title: "Smart Watch",
    description: "Track fitness and notifications on the go",
    price: 99.99,
    stock: 15,
    images: ["https://via.placeholder.com/300x300?text=Smart+Watch"],
    seller: null
  },
  {
    title: "Wireless Earbuds",
    description: "High quality sound and noise cancellation",
    price: 79.99,
    stock: 25,
    images: ["https://via.placeholder.com/300x300?text=Wireless+Earbuds"],
    seller: null
  },
  {
    title: "Sunglasses",
    description: "UV protection with stylish frames",
    price: 29.99,
    stock: 60,
    images: ["https://via.placeholder.com/300x300?text=Sunglasses"],
    seller: null
  },
  {
    title: "Backpack",
    description: "Durable backpack for travel and school",
    price: 49.99,
    stock: 35,
    images: ["https://via.placeholder.com/300x300?text=Backpack"],
    seller: null
  },
  {
    title: "Coffee Mug",
    description: "Ceramic mug for hot and cold beverages",
    price: 9.99,
    stock: 80,
    images: ["https://via.placeholder.com/300x300?text=Coffee+Mug"],
    seller: null
  },
  {
    title: "Gaming Keyboard",
    description: "Mechanical keyboard with RGB lighting",
    price: 59.99,
    stock: 20,
    images: ["https://via.placeholder.com/300x300?text=Gaming+Keyboard"],
    seller: null
  },
  {
    title: "Bluetooth Speaker",
    description: "Portable speaker with deep bass",
    price: 39.99,
    stock: 30,
    images: ["https://via.placeholder.com/300x300?text=Bluetooth+Speaker"],
    seller: null
  },
  {
    title: "Laptop Sleeve",
    description: "Protect your laptop in style",
    price: 19.99,
    stock: 50,
    images: ["https://via.placeholder.com/300x300?text=Laptop+Sleeve"],
    seller: null
  },
  {
    title: "Notebook",
    description: "Hardcover notebook for notes and sketches",
    price: 12.99,
    stock: 100,
    images: ["https://via.placeholder.com/300x300?text=Notebook"],
    seller: null
  },
  {
    title: "Water Bottle",
    description: "Stainless steel, leak-proof bottle",
    price: 14.99,
    stock: 70,
    images: ["https://via.placeholder.com/300x300?text=Water+Bottle"],
    seller: null
  },
  {
    title: "Office Chair",
    description: "Ergonomic chair for home and office",
    price: 129.99,
    stock: 10,
    images: ["https://via.placeholder.com/300x300?text=Office+Chair"],
    seller: null
  },
  {
    title: "Desk Lamp",
    description: "LED lamp with adjustable brightness",
    price: 34.99,
    stock: 40,
    images: ["https://via.placeholder.com/300x300?text=Desk+Lamp"],
    seller: null
  },
  {
    title: "Wireless Mouse",
    description: "Ergonomic and responsive wireless mouse",
    price: 24.99,
    stock: 50,
    images: ["https://via.placeholder.com/300x300?text=Wireless+Mouse"],
    seller: null
  },
  {
    title: "Phone Case",
    description: "Durable phone case with shock absorption",
    price: 14.99,
    stock: 60,
    images: ["https://via.placeholder.com/300x300?text=Phone+Case"],
    seller: null
  },
  {
    title: "Headphones",
    description: "Over-ear headphones with noise cancellation",
    price: 89.99,
    stock: 25,
    images: ["https://via.placeholder.com/300x300?text=Headphones"],
    seller: null
  },
  {
    title: "Fitness Tracker",
    description: "Track steps, sleep, and heart rate",
    price: 49.99,
    stock: 30,
    images: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNGcRLei8Bx6M41oEE96wsN0hrt6uuD41pPw&s",
    seller: null
  }
      // … you can continue adding the rest of your 20 products here
    ];

    // Assign seller and insert into DB
    for (let p of products) {
      p.seller = seller._id;
      await Product.create(p);
    }

    console.log("Products seeded successfully!");
    process.exit(); // exit the script
  } catch (err) {
    console.error("Seeder error:", err);
    process.exit(1);
  }
}

seed();
