// src/pages/Register.jsx
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Animation for main form
  const formRef = useRef(null);
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setFormVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (formRef.current) observer.observe(formRef.current);
    return () => observer.disconnect();
  }, []);

  // Scroll animation for info cards
  const cardRefs = useRef([]);
  const [cardVisible, setCardVisible] = useState([]);

  useEffect(() => {
    cardRefs.current = cardRefs.current.slice(0, 4); // 4 cards
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, idx) => {
          if (entry.isIntersecting) {
            setCardVisible((prev) => {
              const newState = [...prev];
              newState[idx] = true;
              return newState;
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    cardRefs.current.forEach((ref) => ref && observer.observe(ref));

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setMessage("Please enter all required fields");
      return;
    }
    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/auth/register",
        { name, email, password, role }
      );
      const userData = {
        id: data.user._id,
        name: data.user.name,
        email: data.user.email,
        role: data.user.role,
        token: data.token,
      };
      localStorage.setItem("user", JSON.stringify(userData));
      setMessage(data.message);
      navigate("/dashboard");
    } catch (error) {
      const errMsg = error.response?.data?.message || "Error occurred";
      setMessage(errMsg);
      console.error("Register error:", error.response?.data || error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 px-6 py-10 space-y-16">

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-extrabold
            text-transparent bg-clip-text
            bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500
            drop-shadow-lg mb-4">
            Welcome to Multi-Vendor E-Commerce
          </h1>
          <p className="text-gray-300 text-sm md:text-base mb-4">
            Join thousands of vendors and customers managing their stores efficiently.
          </p>
          <ul className="text-gray-400 text-sm md:text-base list-disc ml-5 space-y-1">
            <li>Fast & secure registration</li>
            <li>Role-based dashboards</li>
            <li>Analytics & reports</li>
            <li>24/7 support available</li>
          </ul>
        </div>

        <div className="flex-none w-full md:w-96 bg-black/40 backdrop-blur-2xl border border-white/20 rounded-2xl p-6
          shadow-lg transform transition duration-500 hover:scale-105 hover:shadow-[0_20px_40px_rgba(0,0,0,0.7)]">
          <h2 className="text-2xl font-semibold text-indigo-400 mb-2">Get Started Now</h2>
          <p className="text-gray-300 text-sm mb-4">
            Create your account and explore your dashboard.
          </p>
          <button
            onClick={() => window.location.href = '/register'}
            className="w-full py-2 rounded-xl
              bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
              text-white font-semibold text-sm md:text-base
              shadow-md hover:scale-105 hover:brightness-110
              transition transform duration-300 mb-2"
          >
            Register
          </button>
          <button
            onClick={() => window.location.href = '/login'}
            className="w-full py-2 rounded-xl
              border border-indigo-400 text-indigo-300
              font-semibold text-sm md:text-base
              bg-white/5 backdrop-blur-sm
              hover:bg-gradient-to-r hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500
              hover:text-white hover:scale-105
              transition transform duration-300"
          >
            Login
          </button>
        </div>
      </div>

      {/* Register Form */}
      <div ref={formRef} className={`flex justify-center transition-transform duration-700 ${formVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"}`}>
        <div className="w-full max-w-md md:max-w-lg
          p-10 rounded-3xl
          bg-black/55 backdrop-blur-3xl
          border border-white/20 shadow-[0_25px_50px_rgba(0,0,0,0.8)]
          transform transition duration-500 hover:scale-105 hover:shadow-[0_30px_55px_rgba(0,0,0,0.9)]">

          <h2 className="text-3xl md:text-4xl font-extrabold
            text-transparent bg-clip-text
            bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500
            text-center mb-6 drop-shadow-md">
            Create Your Account
          </h2>

          <p className="text-gray-300 text-center mb-6 text-sm md:text-base">
            Join thousands of vendors and customers managing their stores professionally.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              placeholder="Name"
              className="border border-white/30 bg-black/20 backdrop-blur-sm text-white p-3 rounded-xl
                placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              placeholder="Email"
              className="border border-white/30 bg-black/20 backdrop-blur-sm text-white p-3 rounded-xl
                placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              placeholder="Password"
              type="password"
              className="border border-white/30 bg-black/20 backdrop-blur-sm text-white p-3 rounded-xl
                placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="border border-white/30 bg-black/20 backdrop-blur-sm text-white p-3 rounded-xl
                placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            >
              <option value="customer">Customer</option>
              <option value="seller">Seller</option>
              <option value="admin">Admin</option>
            </select>

            <button className="w-full py-3 rounded-xl
              bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
              text-white font-semibold text-lg shadow-lg shadow-indigo-600/50
              hover:scale-105 hover:brightness-110 transition transform duration-300 mt-2">
              Register
            </button>
          </form>

          {message && <p className="text-red-500 mt-4 text-center">{message}</p>}

          <p className="text-center text-gray-400 text-sm mt-6">
            Secure registration • Role-based access • Fast checkout
          </p>
        </div>
      </div>

      {/* Scrolling Info Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        {[
          { title: "Secure Platform", desc: "Your data is safe with end-to-end encryption.", color: "from-green-400 via-teal-500 to-blue-500" },
          { title: "Easy Dashboard", desc: "Manage your products, orders & analytics with ease.", color: "from-pink-400 via-purple-500 to-indigo-500" },
          { title: "24/7 Support", desc: "Our team is always here to help you anytime.", color: "from-yellow-400 via-orange-500 to-red-500" },
          { title: "Fast Checkout", desc: "Customers can place orders quickly with smooth payments.", color: "from-indigo-400 via-purple-500 to-pink-500" },
        ].map((card, idx) => (
          <div
            key={idx}
            ref={(el) => (cardRefs.current[idx] = el)}
            className={`p-6 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/20 shadow-lg
              transform transition duration-700
              ${cardVisible[idx] ? "translate-x-0 opacity-100" : idx % 2 === 0 ? "translate-x-20 opacity-0" : "-translate-x-20 opacity-0"}
              hover:scale-105 hover:shadow-[0_15px_35px_rgba(0,0,0,0.7)]`}
          >
            <h3 className={`text-lg md:text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${card.color}`}>
              {card.title}
            </h3>
            <p className="text-gray-300 text-sm mt-2">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Register;
