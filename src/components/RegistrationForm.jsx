import React, { useState } from "react";
import user_icon from "../assets/person.png";
import email_icon from "../assets/email.png";
import pass_icon from "../assets/password.png";

function RegistrationForm() {
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(""); // Clear error message when user starts typing
  };

  const validateForm = () => {
    if (!isLogin && !formData.name.trim()) {
      setError("Username is required");
      return false;
    }
    if (!formData.email.trim()) {
      setError("Email is required");
      return false;
    }
    if (!formData.password.trim()) {
      setError("Password is required");
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    const url = isLogin ? "http://localhost:3000/login" : "http://localhost:3000/register";

    try {
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong");
        }

        alert(data.message || "Success!");

        if (isLogin) {
            localStorage.setItem("userId", data.userId);  // Store userId
            window.location.href = "/dashboard/home";  // Redirect to profile page
        }
    } catch (error) {
        alert(error.message);
    }
};


  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100">
      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md mx-4 hover:shadow-3xl transition-shadow duration-300">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
          {isLogin ? "Welcome Back!" : "Create Account"}
        </h2>
        <div className="mt-2 h-1.5 bg-gradient-to-r from-purple-400 to-indigo-500 w-20 mx-auto rounded-full"></div>

        {/* Error Message */}
        {error && (
          <div className="mt-4 p-2 bg-red-100 text-red-600 text-sm rounded-lg text-center">
            {error}
          </div>
        )}

        <div className="mt-8 space-y-6">
          {!isLogin && (
            <div className="flex items-center border-2 border-gray-200 rounded-xl p-3 bg-gray-50 hover:border-purple-300 transition-colors duration-200">
              <img src={user_icon} alt="User" className="w-6 h-6 mr-3 opacity-70" />
              <input
                type="text"
                name="name"
                placeholder="Username"
                className="w-full bg-transparent outline-none placeholder-gray-400 text-gray-700"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="flex items-center border-2 border-gray-200 rounded-xl p-3 bg-gray-50 hover:border-purple-300 transition-colors duration-200">
            <img src={email_icon} alt="Email" className="w-6 h-6 mr-3 opacity-70" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="w-full bg-transparent outline-none placeholder-gray-400 text-gray-700"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="flex items-center border-2 border-gray-200 rounded-xl p-3 bg-gray-50 hover:border-purple-300 transition-colors duration-200">
            <img src={pass_icon} alt="Password" className="w-6 h-6 mr-3 opacity-70" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full bg-transparent outline-none placeholder-gray-400 text-gray-700"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {isLogin && (
          <div className="text-right mt-4 text-sm text-purple-600 hover:text-purple-700 transition-colors duration-200">
            <a href="#" className="hover:underline">Forgot Password?</a>
          </div>
        )}

        <button
          onClick={handleSubmit}
          className="mt-8 w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold hover:from-purple-600 hover:to-indigo-600 transition-all duration-300 transform hover:scale-105 active:scale-95"
        >
          {isLogin ? "Login" : "Sign Up"}
        </button>

        <div className="mt-6 text-center text-sm text-gray-600">
          <span>{isLogin ? "Don't have an account?" : "Already have an account?"}</span>
          <button
            onClick={() => {
                setIsLogin(!isLogin);
                setError(""); // Clear error message
                setFormData({ name: "", email: "", password: "" }); // Reset form fields
              }}
            className="ml-2 text-purple-600 font-semibold hover:text-purple-700 hover:underline transition-colors duration-200"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RegistrationForm;