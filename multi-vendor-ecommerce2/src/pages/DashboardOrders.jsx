import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function DashboardOrders() {
  const token = JSON.parse(localStorage.getItem("user"))?.token;
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/orders", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (orderId, newStatus) => {
    try {
      await axios.put(
        `http://localhost:5000/api/orders/${orderId}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchOrders();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <h2 className="text-3xl font-bold mb-6 text-center">Manage Orders</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {orders.map((order, i) => (
          <motion.div
            key={order._id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-gray-800/60 backdrop-blur-md p-5 rounded-2xl shadow-lg hover:scale-105 transition transform"
          >
            <p className="mb-1"><strong>Order ID:</strong> {order._id}</p>
            <p className="mb-1"><strong>Total:</strong> ${order.totalAmount}</p>
            <p className="mb-3"><strong>Status:</strong> {order.status}</p>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => updateStatus(order._id, "Shipped")}
                className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded transition"
              >
                Mark Shipped
              </button>
              <button
                onClick={() => updateStatus(order._id, "Delivered")}
                className="bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded transition"
              >
                Mark Delivered
              </button>
            </div>
          </motion.div>
        ))}

        {/* Extra placeholder cards for sidebar scroll consistency */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`extra-${i}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="bg-gray-800/60 backdrop-blur-md p-5 rounded-2xl shadow-lg hover:scale-105 transition flex items-center justify-center text-gray-400 text-center h-36"
          >
            More orders will appear here...
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default DashboardOrders;
