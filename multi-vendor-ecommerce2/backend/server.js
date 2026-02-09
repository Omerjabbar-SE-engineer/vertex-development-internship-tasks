// backend/server.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");

dotenv.config();
const app = express();

// ---------- MIDDLEWARE ----------
// Allow requests from any origin for development
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"], // include both dev ports
  credentials: true,
}));
app.use(express.json());
app.use("/uploads", express.static("uploads")); // serve uploaded images

// ---------- DATABASE ----------
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// ---------- AUTH MIDDLEWARE ----------
const protect = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    try {
      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = {
        id: decoded.id,
        role: decoded.role,
      };
      next();
    } catch (err) {
      console.error("Token verify error:", err);
      return res.status(401).json({ message: "Token invalid" });
    }
  } else {
    return res.status(401).json({ message: "No token" });
  }
};

const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: "Access denied" });
  }
  next();
};

// Export for routes
module.exports = { protect, authorize };

// ---------- ROUTES ----------
app.use("/api/auth", require("./routes/auth"));
app.use("/api/categories", require("./routes/category"));
app.use("/api/products", require("./routes/productsRoute"));
app.use("/api/orders", require("./routes/orders"));
app.use("/api/cart", require("./routes/cartRoutes"));

// ---------- SERVER ----------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
