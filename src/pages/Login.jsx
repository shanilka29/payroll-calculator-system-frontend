import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    try {
      const res = await axios.post(`${backendUrl}/api/auth/login/`, {
        email,
        password,
      });

      toast.success("Login successful");

      // Save token and role
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);

      const user = res.data.user;

      // Navigate based on role
      if (user.role === 1) {
        navigate("/admin"); // Admin dashboard
      } else {
        navigate("/"); // Normal user homepage
      }
    } catch (error) {
      console.log("Login error:", error.response || error);
      toast.error(
        error.response?.data?.message || "Login failed"
      );
    }
  };

  return (
    <div
      className="w-full h-screen flex justify-center items-center bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1200')",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <form
        onSubmit={handleOnSubmit}
        className="relative z-10 w-[400px] flex flex-col gap-5 bg-white/90 backdrop-blur-lg p-10 rounded-xl shadow-2xl"
      >
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
          Login
        </h2>

        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-1">
            Email address
          </label>
          <input
            type="email"
            value={email}
            placeholder="Enter email"
            onChange={(e) => setEmail(e.target.value)}
            required
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-1">Password</label>
          <input
            type="password"
            value={password}
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
            required
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200"
          />
        </div>

        <button
          type="submit"
          className="mt-3 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-200 shadow-md"
        >
          Login
        </button>

        <p className="text-center text-gray-600 text-sm mt-2">
          Don’t have an account?{" "}
          <a href="/signup" className="text-blue-600 hover:underline">
            Register
          </a>
        </p>
      </form>
    </div>
  );
}
