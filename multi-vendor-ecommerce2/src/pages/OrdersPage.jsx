import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const user = JSON.parse(localStorage.getItem("user")) || {};

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        let url =
          user.role === "customer"
            ? "http://localhost:5000/api/orders/customer"
            : user.role === "seller"
            ? "http://localhost:5000/api/orders/seller"
            : "http://localhost:5000/api/orders";

        const res = await axios.get(url, {
          headers: { Authorization: `Bearer ${user.token}` },
        });

        setOrders(res.data);
      } catch (err) {
        console.error(`${user.role} orders fetch error:`, err);
      }
    };

    fetchOrders();
  }, [user.token, user.role]);

  const markCompleted = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/orders/${id}/complete`,
        {},
        { headers: { Authorization: `Bearer ${user.token}` } }
      );

      setOrders((prev) => prev.filter((o) => o._id !== id));
    } catch (err) {
      console.error("Mark order completed error:", err);
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <h2 className="text-3xl font-bold mb-6 text-center">My Orders</h2>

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
                <strong>Status:</strong>{" "}
                <span
                  className={`px-2 py-1 rounded-full text-sm ${
                    o.status.toLowerCase() === "pending"
                      ? "bg-yellow-500/30 text-yellow-200"
                      : o.status.toLowerCase() === "completed"
                      ? "bg-green-500/30 text-green-200"
                      : "bg-red-500/30 text-red-200"
                  }`}
                >
                  {o.status}
                </span>
              </p>

              {user.role === "seller" && o.customer && (
                <p className="mt-1">
                  <strong>Customer:</strong> {o.customer.name} - {o.customer.email}
                </p>
              )}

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

              {user.role === "seller" && o.status.toLowerCase() !== "completed" && (
                <button
                  onClick={() => markCompleted(o._id)}
                  className="mt-3 bg-green-600 text-white py-1 px-3 rounded hover:bg-green-500"
                >
                  Mark as Completed
                </button>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrdersPage;
