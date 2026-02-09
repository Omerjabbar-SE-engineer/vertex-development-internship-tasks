// src/components/CustomerCart.jsx
import { useEffect, useState } from "react";
import axios from "axios";

export default function CustomerCart() {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const [cart, setCart] = useState({ products: [] });
  const [loading, setLoading] = useState(true);
  const [zoomImage, setZoomImage] = useState(null);

  // Fetch cart
  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/cart", {
        headers: { Authorization: `Bearer ${user.token}` },
      });

      // Filter out invalid products from cart immediately
      const validProducts = res.data.products.filter(
        (item) => item.product && item.product._id
      );

      setCart({ products: validProducts });
    } catch (err) {
      console.error("Cart fetch error:", err.response?.data || err);
      setCart({ products: [] });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Place order
  const placeOrder = async () => {
    if (cart.products.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const validProducts = cart.products.filter((item) => item.product && item.product._id);

    if (validProducts.length === 0) {
      alert("No valid products in your cart to place an order!");
      return;
    }

    try {
      const productsArray = validProducts.map((item) => ({
        product: item.product._id,
        quantity: item.quantity,
      }));

      const res = await axios.post(
        "http://localhost:5000/api/orders",
        { products: productsArray },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );

      alert(res.data.message || "Order placed successfully!");
      setCart({ products: [] }); // Clear cart after successful order
    } catch (err) {
      console.error("Order error:", err.response?.data || err);
      alert(err.response?.data?.message || "Failed to place order");
    }
  };

  // Remove product
  const removeFromCart = async (productId) => {
    try {
      await axios.delete(`http://localhost:5000/api/cart/${productId}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      setCart({
        products: cart.products.filter((p) => p.product?._id !== productId),
      });
    } catch (err) {
      console.error("Remove cart item error:", err);
      alert("Failed to remove item from cart");
    }
  };

  if (loading)
    return <p className="text-center mt-10 text-gray-300">Loading cart...</p>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-8 text-white">
      <h1 className="text-4xl font-extrabold mb-10 text-center">
        🛒 My Shopping Cart
      </h1>

      {cart.products.length === 0 ? (
        <p className="text-center text-gray-400">
          Your cart is empty.
        </p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
            {cart.products.map((item) => (
              <div
                key={item.product._id}
                className="bg-white/5 backdrop-blur-md p-5 rounded-2xl shadow-xl hover:scale-105 transition-all animate-fadeUp relative"
              >
                {item.product.images && item.product.images[0] ? (
                  <img
                    src={`http://localhost:5000/${item.product.images[0]}`}
                    alt={item.product.title}
                    className="w-full h-40 object-cover rounded-xl mb-3 cursor-pointer"
                    onClick={() =>
                      setZoomImage(`http://localhost:5000/${item.product.images[0]}`)
                    }
                  />
                ) : (
                  <div className="w-full h-40 bg-gray-700 mb-3 flex items-center justify-center rounded-xl text-gray-300">
                    No Image
                  </div>
                )}

                <h2 className="font-bold text-lg text-center">
                  {item.product.title || "Product removed"}
                </h2>
                <p className="text-center text-indigo-400">
                  ${item.product.price || "-"}
                </p>
                <p className="text-center text-sm text-gray-300">
                  Quantity: {item.quantity}
                </p>

                <button
                  className="absolute top-3 right-3 bg-red-600 hover:bg-red-700 text-white w-7 h-7 rounded-full flex items-center justify-center"
                  onClick={() => removeFromCart(item.product._id)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <button
              className="bg-green-600 hover:bg-green-700 px-10 py-3 rounded-2xl text-lg font-bold shadow-xl animate-fadeUp"
              onClick={placeOrder}
            >
              Place Order
            </button>
          </div>
        </>
      )}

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
