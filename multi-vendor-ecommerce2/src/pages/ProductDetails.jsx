import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function ProductDetails() {
  const { id } = useParams(); // get product id from URL
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:5000/api/products/${id}`)
      .then(res => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError("Failed to load product");
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading product...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!product) return <p>Product not found</p>;

  return (
    <div className="p-4 border rounded shadow">
      <h2 className="text-2xl font-bold mb-2">{product.title}</h2>
      <p className="mb-2">Price: ${product.price}</p>
      <p className="mb-2">Stock: {product.stock}</p>
      <p className="mb-2">Description: {product.description}</p>
    </div>
  );
}

export default ProductDetails;
