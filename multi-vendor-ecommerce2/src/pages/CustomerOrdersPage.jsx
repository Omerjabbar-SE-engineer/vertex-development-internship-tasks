import React, { useEffect, useState } from "react";
import axios from "axios";

function CustomerOrdersPage() {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [zoomImage, setZoomImage] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders/customer", {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setOrders(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [user.token]);

  if (loading)
    return <p className="text-center mt-10 text-gray-300">Loading orders...</p>;

  if (orders.length === 0)
    return (
      <p className="text-center mt-10 text-gray-400">
        You have no orders yet.
      </p>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-8 text-white">
      <h1 className="text-4xl font-extrabold mb-10 text-center">
        📦 My Orders
      </h1>

      <div className="space-y-10">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white/5 backdrop-blur-md p-6 rounded-2xl shadow-xl animate-fadeUp"
          >
            <div className="flex flex-wrap justify-between items-center mb-4">
              <h2 className="font-bold text-lg">
                Order #{order._id.slice(-6)}
              </h2>
              <span className="px-4 py-1 rounded-full bg-indigo-600 text-sm">
                {order.status}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-300">
              <p>Total: <span className="text-white">${order.totalAmount}</span></p>
              <p>Date: <span className="text-white">{new Date(order.createdAt).toLocaleString()}</span></p>
              <p>Items: <span className="text-white">{order.products.length}</span></p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
              {order.products.map((item) => (
                <div
                  key={item.product._id}
                  className="bg-black/40 p-3 rounded-xl hover:scale-105 transition-all"
                >
                  {item.product.images && item.product.images[0] ? (
                    <img
                      src={`http://localhost:5000/${item.product.images[0]}`}
                      alt={item.product.title}
                      className="w-full h-28 object-cover rounded-lg mb-2 cursor-pointer"
                      onClick={() =>
                        setZoomImage(
                          `http://localhost:5000/${item.product.images[0]}`
                        )
                      }
                    />
                  ) : (
                    <div className="w-full h-28 bg-gray-700 flex items-center justify-center rounded-lg mb-2">
                      No Image
                    </div>
                  )}
                  <h3 className="font-semibold text-center">
                    {item.product.title}
                  </h3>
                  <p className="text-center text-sm text-gray-400">
                    Qty: {item.quantity}
                  </p>
                  <p className="text-center text-indigo-400">
                    ${item.product.price}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Image Zoom */}
      {zoomImage && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setZoomImage(null)}
        >
          <img
            src={zoomImage}
            className="max-h-[90vh] rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}

export default CustomerOrdersPage;
