import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { IoPersonAdd as IoMdPersonAdd, IoArrowBack as IoMdArrowBack } from "react-icons/io5";
import { FaUser, FaLayerGroup } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import api from "../../utils/api";
import { useAuth } from "../../utils/AuthContext";
import Icon from "../../components/AppIcon";
import Button from "../../components/ui/Button";

const SignupPage = () => {
  const [accountType, setAccountType] = useState("customer");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false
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
      // Validation
      if (formData.name.trim().length < 2) {
        alert("Please enter your full name");
        setIsLoading(false);
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match");
        setIsLoading(false);
        return;
      }

      if (!formData.agreeToTerms) {
        alert("Please agree to the terms and conditions");
        setIsLoading(false);
        return;
      }

      const res = await api.post("/api/auth/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: accountType
      });

      login(res.data.token, res.data.user);
      navigate("/3d-custom-cake-designer");
    } catch (err) {
      alert(err?.response?.data?.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Sign Up - Cuppie Cake</title>
        <meta name="description" content="Create your Cuppie Cake account to start designing and ordering custom cakes." />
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
                <IoMdPersonAdd size={30} />
              </div>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
            <p className="text-gray-600">Sign up to start designing and ordering cakes 🎂</p>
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

          {/* Account Type Description */}
          <div className="text-center mb-6">
            <p className="text-sm text-gray-500">
              {accountType === "customer"
                ? "Access your orders, saved designs, and account settings."
                : "Manage bakery operations, inventory, and business dashboards."}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition-all"
                  required
                />
              </div>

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
                  placeholder="Create a strong password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition-all"
                  required
                />
              </div>

              {/* Confirm Password Field */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password <span className="text-rose-500">*</span>
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Re-enter your password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-rose-400 transition-all"
                  required
                />
              </div>

              {/* Terms and Conditions */}
              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleInputChange}
                  className="accent-rose-500 mt-1"
                  required
                />
                <label className="text-sm text-gray-600">
                  I agree to the{" "}
                  <Link to="/terms" className="text-rose-500 hover:underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="text-rose-500 hover:underline">
                    Privacy Policy
                  </Link>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-rose-400 to-rose-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Creating Account..." : "Create Account"}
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

              {/* Social Signup Buttons */}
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

            {/* Login Link */}
            <div className="text-center">
              <p className="text-gray-600">
                Already have an account?{" "}
                <Link to="/login" className="text-rose-500 hover:underline font-medium">
                  Sign in here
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

export default SignupPage;
