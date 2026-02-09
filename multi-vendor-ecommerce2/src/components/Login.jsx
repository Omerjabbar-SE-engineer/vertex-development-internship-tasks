import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("http://localhost:5000/api/auth/login", { email, password });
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
      setMessage(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center
      bg-gradient-to-tr from-gray-900 via-black to-gray-800 px-6 md:px-20 gap-10">

      {/* Left side - Info / marketing box */}
      <div className="flex-1 hidden md:flex flex-col gap-6">
        <div className="bg-black/40 backdrop-blur-2xl border border-white/20 rounded-3xl
          p-8 shadow-xl animate-fadeIn">
          <h2 className="text-3xl font-bold text-transparent bg-clip-text
            bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 mb-4">
            Welcome to Multi-Vendor E-Commerce
          </h2>
          <p className="text-gray-300 text-base">
            Buy • Sell • Manage your store professionally. Access exclusive dashboards and advanced order management features designed for sellers and customers.
          </p>
        </div>

        <div className="bg-black/30 backdrop-blur-md border border-white/10 rounded-2xl p-6
          shadow-md hover:scale-105 transition transform duration-300 animate-slideUp">
          <h3 className="text-lg font-semibold text-white mb-2">Fast Checkout</h3>
          <p className="text-gray-300 text-sm">Complete your purchases quickly with secure payments and optimized cart experience.</p>
        </div>

        <div className="bg-black/30 backdrop-blur-md border border-white/10 rounded-2xl p-6
          shadow-md hover:scale-105 transition transform duration-300 animate-slideUp delay-150">
          <h3 className="text-lg font-semibold text-white mb-2">Role-Based Access</h3>
          <p className="text-gray-300 text-sm">Admin, seller, and customer dashboards give you full control and visibility over your store and orders.</p>
        </div>
      </div>

      {/* Right side - Login Card */}
      <div className="flex-1 max-w-md
        p-8 md:p-10 rounded-3xl
        bg-black/50 backdrop-blur-3xl
        border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.8)]
        transform transition duration-500 hover:scale-105 hover:shadow-[0_25px_55px_rgba(0,0,0,0.9)]">

        <h2 className="text-2xl md:text-3xl font-semibold text-center
          bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500
          text-transparent bg-clip-text mb-6 drop-shadow-md">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            placeholder="Email"
            className="p-3 rounded-xl bg-black/25 backdrop-blur-sm border border-white/10
              placeholder-gray-400 text-white text-sm
              focus:ring-2 focus:ring-indigo-500 focus:outline-none
              transition duration-300"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            placeholder="Password"
            type="password"
            className="p-3 rounded-xl bg-black/25 backdrop-blur-sm border border-white/10
              placeholder-gray-400 text-white text-sm
              focus:ring-2 focus:ring-indigo-500 focus:outline-none
              transition duration-300"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button className="py-3 rounded-xl
            bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
            text-white font-medium text-sm
            shadow-md shadow-indigo-500/40
            hover:scale-105 hover:brightness-110 transition transform duration-300">
            Login
          </button>
        </form>

        {message && (
          <p className="text-red-400 mt-4 text-center text-sm font-medium">{message}</p>
        )}
      </div>
    </div>
  );
}

export default Login;
