import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function DashboardHome() {
  const [stats, setStats] = useState({
    products: 0,
    orders: 0,
    categories: 0,
  });

  const user = JSON.parse(localStorage.getItem("user")) || {};

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = user.token;

        let productsRes = { data: [] };
        if (user.role === "customer") {
          productsRes = await axios.get("http://localhost:5000/api/products/public");
        } else {
          productsRes = await axios.get("http://localhost:5000/api/products", {
            headers: { Authorization: `Bearer ${token}` },
          });
        }

        let categoriesRes = { data: [] };
        if (user.role === "admin") {
          categoriesRes = await axios.get("http://localhost:5000/api/categories", {
            headers: { Authorization: `Bearer ${token}` },
          });
        }

        let ordersRes;
        if (user.role === "admin") {
          ordersRes = await axios.get("http://localhost:5000/api/orders", {
            headers: { Authorization: `Bearer ${token}` },
          });
        } else if (user.role === "seller") {
          ordersRes = await axios.get("http://localhost:5000/api/orders/seller", {
            headers: { Authorization: `Bearer ${token}` },
          });
        } else {
          ordersRes = await axios.get("http://localhost:5000/api/orders/customer", {
            headers: { Authorization: `Bearer ${token}` },
          });
        }

        setStats({
          products: productsRes.data.length,
          categories: categoriesRes.data.length,
          orders: ordersRes.data.length,
        });
      } catch (error) {
        console.error("Failed to load stats:", error);
      }
    };

    fetchStats();
  }, [user.token, user.role]);

  const infoCards = [
    { title: "Multi-Vendor Marketplace", desc: "Multiple sellers, one unified shopping experience." },
    { title: "Secure System", desc: "JWT authentication and role-based access." },
    { title: "Real-time Orders", desc: "Instant order updates across the platform." },
    { title: "Scalable Architecture", desc: "Built with modular APIs and modern React." },
    { title: "Customer-Focused", desc: "Personalized recommendations and order tracking." },
    { title: "Seller Tools", desc: "Manage inventory, orders, and promotions easily." },
    { title: "Analytics", desc: "Get insights on sales, trends, and platform performance." },
    { title: "Responsive Design", desc: "Dashboard works on all devices seamlessly." },
    { title: "Performance Optimized", desc: "Fast loading with efficient API calls." },
    { title: "Notifications", desc: "Stay updated with important alerts." },
    { title: "Discount Campaigns", desc: "Create and manage sales and promo offers." },
    { title: "Customer Reviews", desc: "Monitor and respond to product reviews easily." },
    { title: "Inventory Alerts", desc: "Real-time low-stock notifications for sellers." },
    { title: "Shipping Management", desc: "Track and manage delivery statuses efficiently." },
    { title: "Wishlist & Favorites", desc: "Customers can save products for later." },
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-900 text-white">
      {/* Main content */}
      <div className="flex-1 p-4 md:p-6 overflow-y-auto">
        {/* Welcome */}
        <h1 className="text-3xl font-bold mb-1">Welcome, {user.name || "User"} 👋</h1>
        <p className="text-gray-400 mb-8">
          Explore your dashboard, see stats, and discover platform insights.
        </p>

        {/* Stats Cards (Darker & Responsive) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
          {[
            { title: "Products", value: stats.products },
            { title: "Orders", value: stats.orders },
            { title: "Categories", value: stats.categories },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="bg-gray-950 rounded-2xl p-6 shadow-lg hover:shadow-cyan-500/20 transition transform hover:-translate-y-1"
            >
              <h2 className="text-sm text-gray-400">{card.title}</h2>
              <p className="text-4xl font-bold mt-2">{card.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gray-950 rounded-2xl p-6 hover:scale-105 transition cursor-pointer shadow-md"
          >
            <h3 className="font-bold">Products</h3>
            <p className="text-sm opacity-80 mt-1">
              {user.role === "customer"
                ? "Browse and shop products"
                : "Create and manage products"}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-gray-950 rounded-2xl p-6 hover:scale-105 transition cursor-pointer shadow-md"
          >
            <h3 className="font-bold">Orders</h3>
            <p className="text-sm opacity-80 mt-1">Track your sales & purchases</p>
          </motion.div>

          {user.role === "admin" && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-gray-950 rounded-2xl p-6 hover:scale-105 transition cursor-pointer shadow-md"
            >
              <h3 className="font-bold">Categories</h3>
              <p className="text-sm opacity-80 mt-1">Organize the platform</p>
            </motion.div>
          )}
        </div>

        {/* Platform Insights (Transparent Cards) */}
        <h2 className="text-xl font-semibold text-gray-300 mb-6">Platform Insights</h2>
        <div className="space-y-6 pb-10">
          {infoCards.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white/10 backdrop-blur-md p-6 rounded-2xl shadow-md transition transform hover:translate-x-3 hover:scale-[1.02]"
            >
              <h3 className="font-bold">{item.title}</h3>
              <p className="text-sm text-gray-400 mt-1">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;
