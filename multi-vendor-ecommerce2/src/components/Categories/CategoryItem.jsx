// CategoryItem.jsx
// Purpose: Single category card, used inside CategoryList

import React from "react";

export default function CategoryItem({ category }) {
  return (
    <div className="border p-3 rounded shadow mb-2">
      <h3 className="font-bold">{category.name}</h3>
      {category.description && <p>{category.description}</p>}
      <small>
        Created by: {category.createdBy?.name || "Unknown"}
      </small>
    </div>
  );
}
