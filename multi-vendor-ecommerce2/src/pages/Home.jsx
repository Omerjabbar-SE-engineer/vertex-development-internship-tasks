// src/pages/Home.jsx
import { useEffect, useRef, useState } from "react";

// Hook to detect element in viewport
const useInView = (options) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, options);

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [ref, options]);

  return [ref, isVisible];
};

function Home() {
  const features = [
    {
      title: "Fast Checkout",
      description: "Quickly add products to cart and complete purchases with secure payment gateways."
    },
    {
      title: "Role-Based Access",
      description: "Admins, sellers, and customers have dedicated dashboards for complete control."
    },
    {
      title: "Multi-Vendor Management",
      description: "Manage multiple stores from a single platform. Easy product listings and tracking."
    },
    {
      title: "Secure Payments",
      description: "Encrypted transactions and PCI-compliant payment systems ensure full security."
    },
    {
      title: "Analytics Dashboard",
      description: "Track orders, sales, and user activity in real-time with intuitive charts."
    },
    {
      title: "24/7 Support",
      description: "Our team is ready to help anytime via chat, email, or tickets."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 px-6 md:px-20 py-10 space-y-16">

      {/* Top Welcome Card */}
      <div className="w-full max-w-6xl mx-auto
        bg-black/50 backdrop-blur-3xl border border-white/20
        rounded-3xl p-10 shadow-[0_25px_50px_rgba(0,0,0,0.8)]
        flex flex-col md:flex-row items-center gap-10
        transform transition duration-500 hover:scale-105 hover:shadow-[0_30px_55px_rgba(0,0,0,0.9)]">

        {/* Left Text */}
        <div className="flex-1">
          <h1 className="text-3xl md:text-5xl font-extrabold
            text-transparent bg-clip-text
            bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 mb-4">
            Welcome to Multi-Vendor E-Commerce
          </h1>
          <p className="text-gray-300 text-sm md:text-base mb-4">
            Buy, Sell & Manage your store professionally. Access dashboards, manage products, and track orders with ease.
          </p>
          <ul className="text-gray-400 text-sm md:text-base list-disc ml-5 space-y-1">
            <li>Fast & secure checkout</li>
            <li>Role-based access for all users</li>
            <li>Analytics & reports</li>
            <li>24/7 support available</li>
          </ul>
        </div>

        {/* Right Highlight Box */}
        <div className="flex-none w-full md:w-96 bg-black/40 backdrop-blur-2xl border border-white/20 rounded-2xl p-6
          shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-[0_20px_40px_rgba(0,0,0,0.7)]">
          <h2 className="text-2xl font-semibold text-indigo-400 mb-2">Get Started</h2>
          <p className="text-gray-300 text-sm mb-4">
            Join thousands of users managing their multi-vendor stores efficiently.
          </p>
          <button
            onClick={() => window.location.href = '/login'}
            className="w-full py-2 rounded-xl
              bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
              text-white font-semibold text-sm md:text-base
              shadow-md hover:scale-105 hover:brightness-110
              transition transform duration-300 mb-2"
          >
            Login
          </button>
          <button
            onClick={() => window.location.href = '/register'}
            className="w-full py-2 rounded-xl
              border border-indigo-400 text-indigo-300
              font-semibold text-sm md:text-base
              bg-white/5 backdrop-blur-sm
              hover:bg-gradient-to-r hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500
              hover:text-white hover:scale-105
              transition transform duration-300"
          >
            Register
          </button>
        </div>
      </div>

      {/* Login/Register Focus Card - Large */}
      <div className="flex justify-center">
        <div className="w-full max-w-md md:max-w-lg
          p-10 rounded-3xl
          bg-black/55 backdrop-blur-3xl
          border border-white/20 shadow-[0_25px_50px_rgba(0,0,0,0.8)]
          transform transition duration-500 hover:scale-105 hover:shadow-[0_30px_55px_rgba(0,0,0,0.9)]">

          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-semibold
              bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500
              text-transparent bg-clip-text drop-shadow-md">
              Login / Register
            </h2>
            <p className="text-gray-300 mt-2 text-sm md:text-base">
              Secure access to your account
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <button
              onClick={() => window.location.href = '/login'}
              className="w-full py-3 rounded-xl
                bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
                text-white font-semibold text-lg
                shadow-lg shadow-indigo-600/50
                hover:scale-105 hover:brightness-110
                transition transform duration-300"
            >
              Login to Your Account
            </button>

            <button
              onClick={() => window.location.href = '/register'}
              className="w-full py-3 rounded-xl
                border border-indigo-400 text-indigo-300
                font-semibold text-lg
                bg-white/5 backdrop-blur-sm
                hover:bg-gradient-to-r hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500
                hover:text-white hover:scale-105
                transition transform duration-300"
            >
              Create New Account
            </button>
          </div>

          <p className="text-center text-sm text-gray-400 mt-6">
            Secure login • Role-based access • Fast checkout
          </p>
        </div>
      </div>

      {/* Features / Info Cards */}
      <div className="flex flex-col gap-12 mt-16">
        {features.map((feature, idx) => {
          const [ref, inView] = useInView({ threshold: 0.2 });
          return (
            <div
              key={idx}
              ref={ref}
              className={`w-full max-w-5xl mx-auto p-8 md:p-10 rounded-3xl
                bg-black/30 backdrop-blur-xl border border-white/10
                shadow-lg transition-all duration-700
                ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
              `}
            >
              <h3 className="text-xl md:text-2xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-300 text-sm md:text-base">{feature.description}</p>
            </div>
          );
        })}
      </div>

    </div>
  );
}

export default Home;
