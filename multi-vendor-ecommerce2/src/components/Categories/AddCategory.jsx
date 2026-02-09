// AddCategory.jsx
// Purpose: Admin/Seller can add new category (protected)

import React, { useState } from "react";
import axios from "axios";

export default function AddCategory({ token }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "/api/categories",
        { name, description },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.message);
      setName("");
      setDescription("");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error creating category");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-5">
      <h2 className="text-lg font-bold mb-2">Add New Category</h2>

      <input
        type="text"
        placeholder="Category Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="border p-2 mb-2 w-full"
      />

      <input
        type="text"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="border p-2 mb-2 w-full"
      />

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add Category
      </button>
    </form>
  );
}
