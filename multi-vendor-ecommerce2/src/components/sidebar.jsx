// src/pages/Sidebar.jsx
import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const role = user.role;
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    if (role === "customer") {
      const fetchOrders = async () => {
        try {
          const res = await axios.get("http://localhost:5000/api/orders/customer", {
            headers: { Authorization: `Bearer ${user.token}` },
          });
          setOrders(res.data);
        } catch (err) {
          console.error("Error fetching orders:", err);
        } finally {
          setLoadingOrders(false);
        }
      };
      fetchOrders();
    }
  }, [role, user.token]);

  const purchasedProducts = orders.flatMap(order =>
    order.products.map(item => item.product)
  );

  const uniqueProducts = Array.from(
    new Map(purchasedProducts.map(p => [p._id, p])).values()
  );

  const extraCards = [
    "Check out our weekly deals for amazing discounts!",
    "Earn reward points on every purchase you make.",
    "Discover new arrivals in your favorite categories.",
    "Refer a friend and get exclusive coupons!",
    "Need help? Visit our support center anytime.",
    "Explore top-rated products based on customer reviews.",
    "Get notified about flash sales instantly!",
    "Enjoy free shipping on orders above $50.",
    "Join our VIP club for exclusive perks.",
    "Special offers await in your favorite categories!",
    "Track your wishlist and never miss deals.",
    "Stay updated with seller promotions and news.",
    "Discover recommended products just for you."
  ];

  return (
    <div className="w-64 min-h-screen bg-gradient-to-b from-black/90 via-indigo-900/90 to-black/95 text-white flex flex-col p-4 shadow-2xl backdrop-blur-md">
      <h1 className="text-2xl font-extrabold mb-8 text-center bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent drop-shadow-lg">
        SMV E-Commerce
      </h1>

      <nav className="flex flex-col gap-4">
        <Link
          to="/dashboard"
          className="hover:bg-blue-700/50 p-2 rounded transition-all duration-300 shadow hover:shadow-lg backdrop-blur-sm"
        >
          Dashboard Home
        </Link>

        {role === "seller" && (
          <>
            <Link
              to="/dashboard/products"
              className="hover:bg-blue-700/50 p-2 rounded transition-all duration-300 shadow hover:shadow-lg backdrop-blur-sm"
            >
              Manage Products
            </Link>
            <Link
              to="/dashboard/categories"
              className="hover:bg-blue-700/50 p-2 rounded transition-all duration-300 shadow hover:shadow-lg backdrop-blur-sm"
            >
              Manage Categories
            </Link>
            <Link
              to="/dashboard/orders"
              className="hover:bg-blue-700/50 p-2 rounded transition-all duration-300 shadow hover:shadow-lg backdrop-blur-sm"
            >
              Orders
            </Link>
            <Link
              to="/dashboard/profile"
              className="hover:bg-blue-700/50 p-2 rounded transition-all duration-300 shadow hover:shadow-lg backdrop-blur-sm"
            >
              Profile
            </Link>
          </>
        )}

        {role === "customer" && (
          <>
            <Link
              to="/dashboard/customer/products"
              className="hover:bg-blue-700/50 p-2 rounded transition-all duration-300 shadow hover:shadow-lg backdrop-blur-sm"
            >
              Browse Products
            </Link>
            <Link
              to="/dashboard/customer/cart"
              className="hover:bg-blue-700/50 p-2 rounded transition-all duration-300 shadow hover:shadow-lg backdrop-blur-sm"
            >
              My Cart
            </Link>
            <Link
              to="/dashboard/customer/orders"
              className="hover:bg-blue-700/50 p-2 rounded transition-all duration-300 shadow hover:shadow-lg backdrop-blur-sm"
            >
              My Orders
            </Link>
            <Link
              to="/dashboard/profile"
              className="hover:bg-blue-700/50 p-2 rounded transition-all duration-300 shadow hover:shadow-lg backdrop-blur-sm"
            >
              Profile
            </Link>

            <div className="mt-4">
              <h3 className="text-lg font-semibold mb-2">Purchased Products</h3>
              {loadingOrders ? (
                <p className="text-sm text-gray-200">Loading...</p>
              ) : uniqueProducts.length === 0 ? (
                <p className="text-sm text-gray-200">No products yet.</p>
              ) : (
                <div className="flex flex-col gap-2">
                  {uniqueProducts.map((product) => (
                    <div
                      key={product._id}
                      className="flex items-center gap-2 p-1 hover:bg-blue-700/40 rounded transition-all duration-300 backdrop-blur-sm"
                    >
                      {product.images && product.images[0] ? (
                        <img
                          src={`http://localhost:5000/${product.images[0]}`}
                          alt={product.title}
                          className="w-8 h-8 object-cover rounded shadow"
                        />
                      ) : (
                        <div className="w-8 h-8 bg-gray-300 rounded flex items-center justify-center text-xs">
                          No Img
                        </div>
                      )}
                      <p className="text-sm truncate">{product.title}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {role === "admin" && (
          <>
            <Link
              to="/dashboard/products"
              className="hover:bg-blue-700/50 p-2 rounded transition-all duration-300 shadow hover:shadow-lg backdrop-blur-sm"
            >
              All Products
            </Link>
            <Link
              to="/dashboard/orders"
              className="hover:bg-blue-700/50 p-2 rounded transition-all duration-300 shadow hover:shadow-lg backdrop-blur-sm"
            >
              All Orders
            </Link>
            <Link
              to="/dashboard/profile"
              className="hover:bg-blue-700/50 p-2 rounded transition-all duration-300 shadow hover:shadow-lg backdrop-blur-sm"
            >
              Profile
            </Link>
          </>
        )}

        <button
          onClick={() => {
            localStorage.removeItem("user");
            window.location.href = "/login";
          }}
          className="mt-4 bg-red-600/80 p-2 rounded hover:bg-red-500 shadow-lg transition-all duration-300 backdrop-blur-sm"
        >
          Logout
        </button>

        {/* EXTRA CARDS WITH GLASSY & ANIMATION */}
        <div className="mt-8 flex flex-col gap-4">
          <h3 className="text-lg font-semibold mb-2">Tips & Highlights</h3>

          {extraCards.map((text, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-lg p-3 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-500"
            >
              <p className="text-sm text-white/90">{text}</p>
            </motion.div>
          ))}
        </div>
      </nav>
    </div>
  );
}

export default Sidebar;
