// src/pages/CustomerDashboard.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

function CustomerDashboard() {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const productsRes = await axios.get("http://localhost:5000/api/products");
        setProducts(productsRes.data);

        const categoriesRes = await axios.get("http://localhost:5000/api/categories");
        setCategories(categoriesRes.data);

        const ordersRes = await axios.get("http://localhost:5000/api/orders/customer", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setOrders(ordersRes.data);
      } catch (err) {
        console.error("Customer dashboard fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    if (user.token) fetchData();
  }, [user.token]);

  if (loading) return <p className="text-center mt-4 text-gray-300">Loading dashboard...</p>;

  return (
    <div className="p-6 bg-gradient-to-br from-gray-900 via-black to-gray-800 min-h-screen text-white">

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-extrabold mb-10
        text-transparent bg-clip-text
        bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500
        drop-shadow-lg animate-fadeIn">
        Welcome, {user.name}!
      </h2>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[ 
          { title: "Total Orders", value: orders.length, color: "from-blue-600 to-indigo-700" },
          { title: "Total Products", value: products.length, color: "from-green-400 to-green-600" },
          { title: "Total Categories", value: categories.length, color: "from-yellow-400 to-yellow-500" }
        ].map((stat, i) => (
          <div
            key={i}
            className={`bg-gradient-to-r ${stat.color}
              p-6 rounded-2xl shadow-lg text-center
              hover:scale-105 transition-all duration-500
              animate-slideUp`}
          >
            <h4 className="font-semibold text-lg">{stat.title}</h4>
            <p className="text-3xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Featured Products */}
      <div className="mb-12 animate-slideUp">
        <h3 className="text-2xl font-bold mb-4 border-b border-gray-600 pb-2">
          Featured Products
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.slice(0, 8).map((p) => (
            <div
              key={p._id}
              className="bg-black/50 backdrop-blur-sm
                p-3 rounded-2xl shadow-lg
                hover:scale-105 transition-all duration-500"
            >
              <img
                src={p.images && p.images.length > 0
                  ? `http://localhost:5000/${p.images[0]}`
                  : "https://via.placeholder.com/150"}
                alt={p.title}
                className="w-full h-32 object-cover rounded-lg mb-2"
              />
              <p className="font-semibold">{p.title}</p>
              <p className="text-sm text-gray-300">${p.price}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="mb-12 animate-slideUp">
        <h3 className="text-2xl font-bold mb-4 border-b border-gray-600 pb-2">
          Categories
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((c) => (
            <div
              key={c._id}
              className="bg-black/50 backdrop-blur-sm
                p-4 rounded-2xl shadow-lg
                hover:scale-105 transition-all duration-500 text-center"
            >
              <p className="font-semibold">{c.name}</p>
              <p className="text-sm text-gray-300">
                {c.description || "No description"}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="animate-slideUp">
        <h3 className="text-2xl font-bold mb-4 border-b border-gray-600 pb-2">
          Recent Orders
        </h3>
        <div className="bg-black/50 backdrop-blur-sm
          p-4 rounded-2xl shadow-lg">
          {orders.slice(0, 5).map((o) => (
            <div
              key={o._id}
              className="flex justify-between
                border-b border-gray-700 py-2"
            >
              <span>Order #{o._id.slice(-6)}</span>
              <span>{o.status}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default CustomerDashboard;
