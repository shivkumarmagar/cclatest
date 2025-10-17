import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { IoLogIn as IoMdLogIn, IoArrowBack as IoMdArrowBack } from "react-icons/io5";
import { FaUser, FaLayerGroup } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import api from "../../utils/api";
import { useAuth } from "../../utils/AuthContext";
import Icon from "../../components/AppIcon";
import Button from "../../components/ui/Button";

const LoginPage = () => {
  const [accountType, setAccountType] = useState("customer");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await api.post("/api/auth/login", {
        email: formData.email,
        password: formData.password
      });

      login(res.data.token, res.data.user);
      navigate("/3d-custom-cake-designer");
    } catch (err) {
      alert(err?.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Login - Cuppie Cake</title>
        <meta name="description" content="Sign in to your Cuppie Cake account to access your orders, saved designs, and more." />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50 flex items-center justify-center p-4">
        {/* Back to Home Button */}
        <Link
          to="/3d-interactive-homepage"
          className="absolute top-6 left-6 flex items-center gap-2 text-gray-600 hover:text-rose-500 transition-colors"
        >
          <IoMdArrowBack size={20} />
          <span className="font-medium">Back to Home</span>
        </Link>

        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <Link to="/3d-interactive-homepage" className="inline-block mb-6">
              <div className="bg-gradient-to-tr from-rose-400 to-rose-600 text-white w-16 h-16 flex items-center justify-center rounded-2xl shadow-lg mx-auto">
                <IoMdLogIn size={30} />
              </div>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back!</h1>
            <p className="text-gray-600">Sign in to continue your sweet journey 🍰</p>
          </div>

          {/* Account Type Selection */}
          <div className="flex justify-center gap-3 mb-6">
            <button
              onClick={() => setAccountType("customer")}
              className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium transition-all duration-200 ${
                accountType === "customer"
                  ? "bg-rose-50 border-rose-400 text-rose-600 shadow-sm"
                  : "border-gray-300 text-gray-600 hover:bg-gray-50"
              }`}
            >
              <FaUser size={14} /> Customer
            </button>
            <button
              onClick={() => setAccountType("admin")}
              className={`flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium transition-all duration-200 ${
                accountType === "admin"
                  ? "bg-rose-50 border-rose-400 text-rose-600 shadow-sm"
                  : "border-gray-300 text-gray-600 hover:bg-gray-50"
              }`}
            >
              <FaLayerGroup size={14} /> Admin
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition-all"
                  required
                />
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password <span className="text-rose-500">*</span>
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition-all"
                  required
                />
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleInputChange}
                    className="accent-rose-500"
                  />
                  <span className="text-gray-600">Remember me</span>
                </label>
                <button
                  type="button"
                  className="text-rose-500 hover:underline font-medium"
                >
                  Forgot password?
                </button>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-rose-400 to-rose-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Signing In..." : "Sign In"}
              </button>
            </form>

            {/* Divider */}
            <div className="mt-6">
              <div className="flex items-center justify-center relative mb-6">
                <div className="absolute w-full border-t border-gray-200"></div>
                <span className="relative z-10 bg-white text-xs text-gray-400 px-4">
                  OR CONTINUE WITH
                </span>
              </div>

              {/* Social Login Buttons */}
              <div className="flex gap-3 mb-6">
                <button className="flex items-center justify-center gap-2 w-full border border-gray-300 rounded-lg py-3 hover:bg-gray-50 transition">
                  <FcGoogle size={20} />
                  <span className="text-sm font-medium text-gray-700">Google</span>
                </button>
                <button className="flex items-center justify-center gap-2 w-full border border-gray-300 rounded-lg py-3 hover:bg-gray-50 transition">
                  <FaUser size={20} className="text-gray-700" />
                  <span className="text-sm font-medium text-gray-700">Apple</span>
                </button>
              </div>
            </div>

            {/* Sign Up Link */}
            <div className="text-center">
              <p className="text-gray-600">
                Don't have an account?{" "}
                <Link to="/signup" className="text-rose-500 hover:underline font-medium">
                  Create one here
                </Link>
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-8">
            <p className="text-sm text-gray-500">
              Secured with enterprise-grade encryption 🔒
            </p>
            <p className="text-xs text-gray-400 mt-2">
              © 2025 <span className="text-rose-500 font-semibold">Cuppie Cake</span> — All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginPage;
