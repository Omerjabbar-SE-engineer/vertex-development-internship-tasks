import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function OrdersPageSeller() {
  const [orders, setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem("user")) || {};

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders/seller", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setOrders(res.data);
      } catch (err) {
        console.error("Seller orders fetch error:", err);
      }
    };
    fetchOrders();
  }, [user.token]);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <h2 className="text-3xl font-bold mb-6 text-center">Manage Orders</h2>

      {orders.length === 0 ? (
        <p className="text-gray-400 text-center mt-10">No orders found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {orders.map((o, i) => (
            <motion.div
              key={o._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-gray-800/60 backdrop-blur-md rounded-2xl p-5 shadow-lg hover:scale-105 transition transform cursor-pointer"
            >
              <p>
                <strong>Customer:</strong> {o.customer?.name || "N/A"}
              </p>
              <p className="mt-1">
                <strong>Status:</strong>{" "}
                <span
                  className={`px-2 py-1 rounded-full text-sm ${
                    o.status === "pending"
                      ? "bg-yellow-500/30 text-yellow-200"
                      : o.status === "completed"
                      ? "bg-green-500/30 text-green-200"
                      : "bg-red-500/30 text-red-200"
                  }`}
                >
                  {o.status || "pending"}
                </span>
              </p>

              <p className="mt-3 font-semibold">Products:</p>
              <ul className="ml-4 list-disc text-gray-300">
                {o.products.map((p, idx) => (
                  <li key={idx}>
                    {p.product
                      ? `${p.product.title} - $${p.product.price} x ${p.quantity}`
                      : "Product deleted"}
                  </li>
                ))}
              </ul>

              <p className="mt-3 font-semibold text-gray-300">
                Total: ${o.totalAmount}
              </p>
            </motion.div>
          ))}

          {/* Extra placeholder cards for scroll consistency */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`extra-${i}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="bg-gray-800/60 backdrop-blur-md rounded-2xl p-5 shadow-lg hover:scale-105 transition transform flex items-center justify-center text-gray-400 text-sm h-48"
            >
              More orders will appear here...
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPageSeller;
