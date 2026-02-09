// CategoryList.jsx
// Purpose: Display all categories (public view)

import React, { useEffect, useState } from "react";
import axios from "axios";
import CategoryItem from "./CategoryItem";

export default function CategoryList() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("/api/categories");
        setCategories(res.data);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-3">Categories</h2>

      {categories.length === 0 && <p>No categories found.</p>}

      {categories.map((cat) => (
        <CategoryItem key={cat._id} category={cat} />
      ))}
    </div>
  );
}
