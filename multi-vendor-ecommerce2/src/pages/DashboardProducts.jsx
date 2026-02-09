import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function DashboardProducts() {
  const [products, setProducts] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState(null);
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const token = user.token;

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("price", price);
      formData.append("stock", stock);
      if (image) formData.append("image", image);

      await axios.post("http://localhost:5000/api/products", formData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        },
      });
      fetchProducts();
      setTitle(""); setPrice(""); setStock(""); setImage(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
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
        onSubmit={handleAddProduct}
        className="mb-8 flex flex-col gap-3 max-w-2xl mx-auto bg-white/10 backdrop-blur-md rounded-3xl p-6 shadow-lg"
      >
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="border border-gray-600 p-2 rounded-xl bg-gray-800/60 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={e => setPrice(e.target.value)}
          className="border border-gray-600 p-2 rounded-xl bg-gray-800/60 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />
        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={e => setStock(e.target.value)}
          className="border border-gray-600 p-2 rounded-xl bg-gray-800/60 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />
        <input
          type="file"
          onChange={e => setImage(e.target.files[0])}
          className="border border-gray-600 p-2 rounded-xl bg-gray-800/60 text-white placeholder-gray-400"
        />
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
              onClick={() => handleDelete(p._id)}
              className="mt-3 bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded-xl transition"
            >
              Delete
            </button>
          </motion.div>
        ))}

        {/* Placeholder cards for scroll consistency */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`extra-${i}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="bg-gray-800/60 backdrop-blur-md rounded-2xl p-5 shadow-lg hover:scale-105 transition flex items-center justify-center text-gray-400 text-center h-48"
          >
            More products will appear here...
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default DashboardProducts;
