import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

function ProductsPageSeller() {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const [products, setProducts] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [image, setImage] = useState(null);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/products?seller=${user.id}`);
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [user.id]);

  const addProduct = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("stock", stock);
    if (image) formData.append("image", image);

    try {
      await axios.post("http://localhost:5000/api/products", formData, {
        headers: {
          Authorization: `Bearer ${user.token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      setTitle(""); setPrice(""); setStock(""); setImage(null);
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to add product.");
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure to delete this product?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to delete product.");
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <h2 className="text-3xl font-bold mb-6 text-center">Manage Products</h2>

      {/* Add Product Form */}
      <form
        onSubmit={addProduct}
        className="mb-6 bg-white/5 backdrop-blur-md p-6 rounded-3xl shadow-2xl max-w-2xl mx-auto"
      >
        <h3 className="font-semibold mb-4 text-lg">Add New Product</h3>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-gray-700 p-2 w-full mb-3 rounded bg-white/10 text-white placeholder-gray-400"
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border border-gray-700 p-2 w-full mb-3 rounded bg-white/10 text-white placeholder-gray-400"
          required
        />
        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="border border-gray-700 p-2 w-full mb-3 rounded bg-white/10 text-white placeholder-gray-400"
          required
        />
        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          className="border border-gray-700 p-2 w-full mb-3 rounded bg-white/10 text-white"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-xl hover:bg-blue-500 transition"
        >
          Add Product
        </button>
      </form>

      {/* Product List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-6">
        {products.map((p, i) => (
          <motion.div
            key={p._id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-4 shadow-xl hover:scale-105 transition cursor-pointer"
          >
            {p.images && p.images[0] ? (
              <img
                src={`http://localhost:5000/${p.images[0]}`}
                alt={p.title}
                className="w-full h-40 object-cover mb-3 rounded-2xl"
              />
            ) : (
              <div className="w-full h-40 bg-gray-700/30 flex items-center justify-center mb-3 rounded-2xl">
                No Image
              </div>
            )}
            <h3 className="font-bold text-lg mb-1">{p.title}</h3>
            <p className="text-gray-300">Price: ${p.price}</p>
            <p className="text-gray-300">Stock: {p.stock}</p>
            <button
              onClick={() => deleteProduct(p._id)}
              className="bg-red-600 text-white px-4 py-1 rounded mt-3 hover:bg-red-500 transition"
            >
              Delete
            </button>
          </motion.div>
        ))}

        {/* Extra placeholder cards for visual consistency with sidebar */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`extra-${i}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-4 shadow-xl hover:scale-105 transition cursor-pointer flex items-center justify-center text-gray-400 text-sm h-40"
          >
            More products coming soon...
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default ProductsPageSeller;
