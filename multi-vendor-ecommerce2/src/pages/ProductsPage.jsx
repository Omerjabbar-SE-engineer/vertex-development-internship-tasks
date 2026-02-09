import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function ProductsPage() {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const [products, setProducts] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const token = user.token;
    try {
      const res = await axios.get("http://localhost:5000/api/products", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addProduct = async (e) => {
    e.preventDefault();
    const token = user.token;
    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("stock", stock);
    if (image) formData.append("image", image);

    try {
      await axios.post("http://localhost:5000/api/products", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
      setTitle("");
      setPrice("");
      setStock("");
      setImage(null);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProduct = async (id) => {
    const token = user.token;
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <h2 className="text-3xl font-bold mb-6 text-center">Manage Products</h2>

      {/* Add Product Form */}
      <form
        onSubmit={addProduct}
        className="mb-8 flex flex-col gap-3 max-w-2xl mx-auto bg-white/10 backdrop-blur-md rounded-3xl p-6 shadow-lg"
      >
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-gray-600 p-2 rounded-xl bg-gray-800/60 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border border-gray-600 p-2 rounded-xl bg-gray-800/60 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />
        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="border border-gray-600 p-2 rounded-xl bg-gray-800/60 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />

        {/* Custom File Input */}
        <label className="flex items-center justify-center border border-gray-600 rounded-xl p-2 bg-gray-800/60 text-white cursor-pointer hover:bg-gray-700 transition">
          {image ? image.name : "Choose Image"}
          <input
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
            className="hidden"
          />
        </label>

        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl transition">
          Add Product
        </button>
      </form>

      {/* Products List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {products.map((p, i) => (
          <motion.div
            key={p._id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-gray-800/60 backdrop-blur-md rounded-2xl p-5 shadow-lg hover:scale-105 transition transform"
          >
            {p.images && p.images[0] ? (
              <img
                src={`http://localhost:5000/${p.images[0]}`}
                alt={p.title}
                className="w-full h-40 object-cover rounded-xl mb-3"
              />
            ) : (
              <div className="w-full h-40 bg-gray-700 flex items-center justify-center rounded-xl mb-3 text-gray-400">
                No Image
              </div>
            )}
            <h3 className="font-bold text-lg mb-1">{p.title}</h3>
            <p className="text-gray-300">Price: ${p.price}</p>
            <p className="text-gray-300">Stock: {p.stock}</p>
            <button
              onClick={() => deleteProduct(p._id)}
              className="mt-3 bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded-xl transition"
            >
              Delete
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default ProductsPage;
