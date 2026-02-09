import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function CategoriesPage() {
  const categories = [
    { name: "Electronics", desc: "Mobiles, laptops, gadgets", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" },
    { name: "Fashion", desc: "Clothes, shoes, watches", image: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd47" },
    { name: "Home & Kitchen", desc: "Furniture, decor, appliances", image: "https://images.unsplash.com/photo-1556911220-e15b29be8c5d" },
    { name: "Books", desc: "Education & novels", image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f" },
    { name: "Sports", desc: "Gym, outdoor & fitness", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b" },
    { name: "Beauty", desc: "Makeup & skincare", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9" },
    { name: "Toys & Games", desc: "Kids toys, puzzles, board games", image: "https://images.unsplash.com/photo-1587574293340-4f2a327beeb0" },
    { name: "Automotive", desc: "Car accessories & tools", image: "https://images.unsplash.com/photo-1618401475693-0c5933735d10" },
    { name: "Groceries", desc: "Food, snacks, beverages", image: "https://images.unsplash.com/photo-1586201375761-83865001eeb4" },
    { name: "Health", desc: "Supplements, medical supplies", image: "https://images.unsplash.com/photo-1590080876024-29d2717e7f6d" },
    { name: "Music & Instruments", desc: "Guitars, pianos, accessories", image: "https://images.unsplash.com/photo-1511376777868-611b54f68947" },
    { name: "Office Supplies", desc: "Stationery & work essentials", image: "https://images.unsplash.com/photo-1556228724-4f19154a06fc" },
    { name: "Pet Supplies", desc: "Food, toys & accessories for pets", image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d" },
    { name: "Travel & Luggage", desc: "Bags, suitcases, travel gear", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
    { name: "Art & Craft", desc: "Supplies for creativity", image: "https://images.unsplash.com/photo-1532634726-8b9fb9981c42" },
    { name: "Gaming", desc: "Consoles, games, accessories", image: "https://images.unsplash.com/photo-1606813902610-77b6b18ef34c" },
    { name: "Jewelry & Accessories", desc: "Rings, necklaces, watches", image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3" },
    { name: "Shoes", desc: "Sneakers, boots, sandals", image: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f" },
    { name: "Baby Care", desc: "Diapers, clothes, toys for babies", image: "https://images.unsplash.com/photo-1590080876024-29d2717e7f6d" },
    { name: "Gardening", desc: "Plants, tools, decor", image: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2" },
    // Extra categories to match sidebar scroll
    { name: "Smart Home", desc: "Home automation devices", image: "https://images.unsplash.com/photo-1581091215362-3b4b0425a91a" },
    { name: "Photography", desc: "Cameras & accessories", image: "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92" },
    { name: "Stationery", desc: "Pens, notebooks, planners", image: "https://images.unsplash.com/photo-1506086679520-7e57d2e2c22e" },
    { name: "Footwear", desc: "Casual, formal, and sports shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff" }
  ];

  return (
    <div className="p-6 min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      <h2 className="text-3xl font-bold mb-6 text-center">Shop by Category</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="bg-gray-800/60 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg hover:shadow-cyan-500/30 hover:scale-105 transition transform"
          >
            <Link to={`/category/${cat.name}`}>
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{cat.name}</h3>
                <p className="text-sm text-gray-300">{cat.desc}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default CategoriesPage;
