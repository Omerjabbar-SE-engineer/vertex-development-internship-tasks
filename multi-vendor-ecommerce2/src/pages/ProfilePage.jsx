import React from "react";
import { motion } from "framer-motion";

function ProfilePage() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  // All e-commerce related cards to fill sidebar scroll space
  const extraCards = [
    { title: "Recent Orders", desc: "Overview of your latest purchases and order status.", gradient: "from-indigo-500 to-purple-600" },
    { title: "Pending Reviews", desc: "Leave feedback on products you recently bought.", gradient: "from-pink-500 to-red-500" },
    { title: "Recommended Products", desc: "Personalized product suggestions based on your activity.", gradient: "from-green-400 to-teal-500" },
    { title: "Discounts & Offers", desc: "Check ongoing deals and special promotions.", gradient: "from-yellow-400 to-orange-500" },
    { title: "Wishlist", desc: "Items you have saved for future purchase.", gradient: "from-blue-500 to-cyan-500" },
    { title: "Shipping Addresses", desc: "Manage your saved shipping addresses.", gradient: "from-purple-500 to-pink-600" },
    { title: "Order History", desc: "View all your past orders with status details.", gradient: "from-indigo-600 to-blue-700" },
    { title: "Payment Methods", desc: "Manage your saved credit/debit cards and wallets.", gradient: "from-green-500 to-lime-500" },
    { title: "Saved Searches", desc: "Quick access to your recent product searches.", gradient: "from-yellow-500 to-amber-500" },
    { title: "Top Categories", desc: "Explore your favorite product categories quickly.", gradient: "from-red-500 to-pink-500" },
    { title: "Notifications Settings", desc: "Control what alerts you want to receive.", gradient: "from-purple-500 to-indigo-500" },
    { title: "Subscription Plans", desc: "View your subscription benefits or upgrade plan.", gradient: "from-blue-500 to-cyan-500" },
    { title: "Gift Cards", desc: "Check your balance or send gift cards to friends.", gradient: "from-green-400 to-emerald-500" },
    { title: "Recently Viewed", desc: "Quickly return to products you recently checked.", gradient: "from-yellow-400 to-orange-500" },
    { title: "Customer Support", desc: "Get help with orders, returns, and account issues.", gradient: "from-red-500 to-pink-500" },
    { title: "Product Alerts", desc: "Receive notifications for price drops or stock updates.", gradient: "from-indigo-500 to-purple-600" },
    { title: "Seller Messages", desc: "Communicate with sellers regarding your orders.", gradient: "from-green-500 to-teal-500" },
    { title: "Trending Products", desc: "Discover what’s hot right now in the marketplace.", gradient: "from-yellow-400 to-orange-500" },
    { title: "Coupons & Vouchers", desc: "Apply discounts to your future orders.", gradient: "from-purple-500 to-pink-500" },
    { title: "Security Settings", desc: "Manage password, 2FA, and login notifications.", gradient: "from-blue-500 to-indigo-500" },
    { title: "Loyalty Points", desc: "Check your earned points and redeem rewards.", gradient: "from-teal-500 to-green-500" },
    { title: "Recent Favorites", desc: "Quick access to your recently favorited items.", gradient: "from-purple-600 to-indigo-600" },
    { title: "Special Promotions", desc: "Exclusive deals curated for you.", gradient: "from-pink-500 to-red-500" },
    { title: "Best Sellers", desc: "Check the top-selling products on the platform.", gradient: "from-indigo-500 to-blue-600" },
    { title: "New Arrivals", desc: "Explore newly added products in the marketplace.", gradient: "from-green-500 to-teal-500" },
    { title: "Featured Products", desc: "Highlighting curated products just for you.", gradient: "from-purple-500 to-pink-600" },
    { title: "Flash Sales", desc: "Catch time-limited deals before they expire.", gradient: "from-red-500 to-orange-500" },
    { title: "Shipping Status", desc: "Track ongoing shipments for your orders.", gradient: "from-yellow-400 to-amber-500" },
    { title: "Recommended Sellers", desc: "Connect with top-rated sellers easily.", gradient: "from-indigo-500 to-purple-500" },
    { title: "Platform Tips", desc: "Get tips on making the most of your shopping experience.", gradient: "from-teal-500 to-green-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-8 text-white">
      
      {/* Header */}
      <h2 className="text-4xl font-extrabold mb-10 text-center">
        {user.role === "seller" ? "Seller Profile" : "User Profile"}
      </h2>

      {/* Main Profile Card */}
      <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-md p-8 rounded-3xl shadow-2xl mb-10 animate-fadeUp">
        <div className="flex flex-col md:flex-row items-center gap-6">
          
          {/* Avatar */}
          <div className="w-28 h-28 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-4xl font-bold">
            {user.name?.charAt(0)?.toUpperCase()}
          </div>

          {/* Info */}
          <div className="space-y-2 text-center md:text-left">
            <p className="text-xl"><span className="text-gray-400">Name:</span> {user.name}</p>
            <p className="text-xl"><span className="text-gray-400">Email:</span> {user.email}</p>
            <p className="text-xl">
              <span className="text-gray-400">Role:</span> 
              <span className="ml-2 px-3 py-1 bg-indigo-600 rounded-full text-sm">
                {user.role}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Existing Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-6xl mx-auto mb-10">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 rounded-2xl shadow-xl hover:scale-105 transition">
          <h4 className="text-lg font-bold mb-2">Your Activity</h4>
          <p className="text-sm text-gray-200">
            Track your recent purchases, browsing history and interactions.
          </p>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 rounded-2xl shadow-xl hover:scale-105 transition">
          <h4 className="text-lg font-bold mb-2">Notifications</h4>
          <p className="text-sm text-gray-200">
            You’ll receive order updates and system alerts here.
          </p>
        </div>

        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-6 rounded-2xl shadow-xl hover:scale-105 transition">
          <h4 className="text-lg font-bold mb-2">Favorites</h4>
          <p className="text-sm text-gray-200">
            Save products you love for quick access.
          </p>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-6 rounded-2xl shadow-xl hover:scale-105 transition">
          <h4 className="text-lg font-bold mb-2">Settings</h4>
          <p className="text-sm text-gray-200">
            Manage account preferences and security options.
          </p>
        </div>
      </div>

      {/* New Animated Extra Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {extraCards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className={`bg-gradient-to-r ${card.gradient} p-6 rounded-2xl shadow-xl hover:scale-105 transition`}
          >
            <h4 className="text-lg font-bold mb-2">{card.title}</h4>
            <p className="text-sm text-gray-200">{card.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Footer */}
      <div className="text-center text-gray-400 text-sm mt-14">
        &copy; 2026 SMV E-Commerce Platform — Secure • Scalable • Professional
      </div>
    </div>
  );
}

export default ProfilePage;
