// frontend/src/pages/CustomerProducts.jsx
import { useEffect, useState } from "react";
import axios from "axios";

export default function CustomerProducts() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
    quantity: 1,
  });
  const [zoomImage, setZoomImage] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/products/public")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  const orderProduct = async () => {
    if (!form.name || !form.email || !form.address || !form.phone) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/orders",
        {
          products: [{ product: selected._id, quantity: form.quantity }],
          customer: form,
        },
        {
          headers: { Authorization: `Bearer ${user.token}` },
        }
      );

      alert("Order placed successfully");
      setSelected(null);
      setForm({ name: "", email: "", address: "", phone: "", quantity: 1 });
    } catch (err) {
      alert("Failed to place order");
    }
  };

  const addToCart = async (product) => {
    try {
      await axios.post(
        "http://localhost:5000/api/cart",
        { productId: product._id, quantity: 1 },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      alert("Added to cart");
    } catch (err) {
      alert("Failed to add to cart");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-8 text-white">
      <h1 className="text-4xl font-extrabold mb-10 text-center">
        Explore Our Products 🛍️
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {products.map((p) => (
          <div
            key={p._id}
            className="bg-white/5 backdrop-blur-md p-5 rounded-2xl shadow-xl hover:scale-105 transition-all animate-fadeUp"
          >
            <img
              src={
                p.images && p.images[0]
                  ? `http://localhost:5000/${p.images[0]}`
                  : "https://via.placeholder.com/150"
              }
              alt={p.title}
              className="w-full h-48 object-cover rounded-xl mb-3 cursor-pointer"
              onClick={() =>
                setZoomImage(`http://localhost:5000/${p.images[0]}`)
              }
            />

            <h2 className="font-bold text-lg">{p.title}</h2>
            <p className="text-indigo-400">${p.price}</p>

            <div className="flex gap-3 mt-4">
              <button
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 py-2 rounded-xl"
                onClick={() => setSelected(p)}
              >
                Order Now
              </button>

              <button
                className="flex-1 bg-yellow-500 hover:bg-yellow-600 py-2 rounded-xl text-black"
                onClick={() => addToCart(p)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Zoom */}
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

      {/* Order Modal */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-40"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-gray-900 p-8 rounded-2xl w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold mb-4">
              Order: {selected.title}
            </h2>

            {["name", "email", "address", "phone"].map((field) => (
              <input
                key={field}
                placeholder={field}
                className="w-full mb-3 p-2 rounded bg-gray-800"
                value={form[field]}
                onChange={(e) =>
                  setForm({ ...form, [field]: e.target.value })
                }
              />
            ))}

            <input
              type="number"
              min="1"
              className="w-full mb-4 p-2 rounded bg-gray-800"
              value={form.quantity}
              onChange={(e) =>
                setForm({ ...form, quantity: Number(e.target.value) })
              }
            />

            <button
              className="w-full bg-green-600 py-2 rounded-xl hover:bg-green-700"
              onClick={orderProduct}
            >
              Confirm Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
