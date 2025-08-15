import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock, ArrowRight, Sun, Moon } from "lucide-react";

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [theme, setTheme] = useState("light");
  const navigate = useNavigate();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const initialTheme = savedTheme || (systemDark ? "dark" : "light");
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    // Temporary bypass for demo login
    if (
      isLogin &&
      formData.username === "husain" &&
      formData.password === "password"
    ) {
      localStorage.setItem("token", "demo-token");
      setTimeout(() => {
        navigate("/dashboard");
      }, 500);
      setIsLoading(false);
      return;
    }

    try {
      const url = isLogin
        ? "http://localhost:5000/api/auth/login"
        : "http://localhost:5000/api/auth/register";
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
        }),
      });
      const data = await res.json();
      if (isLogin) {
        if (data.token) {
          localStorage.setItem("token", data.token);
          setTimeout(() => {
            navigate("/dashboard");
          }, 1000);
        } else {
          setError(data.message || "Login failed - Invalid credentials");
          setIsLoading(false);
        }
      } else {
        // Registration success: show green message, then auto-login
        setSuccess("Registered successfully! Logging you in...");
        setIsLoading(false);
        // Attempt login after short delay
        setTimeout(async () => {
          setIsLoading(true);
          try {
            const loginRes = await fetch(
              "http://localhost:5000/api/auth/login",
              {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  username: formData.username,
                  password: formData.password,
                }),
              }
            );
            const loginData = await loginRes.json();
            if (loginData.token) {
              localStorage.setItem("token", loginData.token);
              navigate("/dashboard");
            } else {
              setError(loginData.message || "Login failed after registration");
            }
          } catch (err) {
            setError("Login failed after registration");
            console.error("Auth error:", err);
          }
          setIsLoading(false);
        }, 1200);
      }
    } catch (err) {
      setError("Invalid username or password");
      console.error("Auth error:", err);
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Full Screen Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm">
          <div className="text-center">
            <div className="relative">
              <div className="w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                <ArrowRight className="w-16 h-16 text-purple-500 animate-spin" />
              </div>
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 animate-ping"></div>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
              {isLogin ? "Signing you in..." : "Registering..."}
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Please wait while we authenticate your account
            </p>
            <div className="mt-4 flex items-center justify-center space-x-1">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
              <div
                className="w-2 h-2 bg-pink-500 rounded-full animate-bounce"
                style={{ animationDelay: "0.1s" }}
              ></div>
              <div
                className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"
                style={{ animationDelay: "0.2s" }}
              ></div>
            </div>
          </div>
        </div>
      )}

      {/* Main Auth Page */}
      <div className="min-h-screen flex items-center justify-center relative">
        {/* Improved Glassmorphism Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-100/60 via-pink-100/60 to-orange-100/60 dark:from-gray-900/80 dark:via-gray-800/80 dark:to-gray-900/80 backdrop-blur-2xl"></div>
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-400/20 rounded-full blur-2xl animate-pulse"></div>
          <div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-400/20 rounded-full blur-2xl animate-pulse"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        {/* Auth Form Container */}
        <div className="relative z-10 w-full max-w-2xl md:max-w-3xl p-8 md:p-16">
          <div className="bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 dark:border-gray-700/50 p-10">
            {/* Theme Switcher */}
            <div className="absolute top-4 right-4">
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                  theme === "light"
                    ? "bg-white/80 hover:bg-white text-gray-600 hover:text-orange-500 shadow-lg"
                    : "bg-gray-700/80 hover:bg-gray-600 text-gray-300 hover:text-orange-400 shadow-lg"
                }`}
                aria-label="Toggle theme"
              >
                {theme === "light" ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Logo and Header */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-2xl flex items-center justify-center shadow-lg mr-4">
                  <span className="text-3xl font-bold text-white">A</span>
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                    Anjez
                  </h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Task Management Platform
                  </p>
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">
                {isLogin ? "Welcome Back" : "Create Your Account"}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {isLogin
                  ? "Sign in to access your dashboard"
                  : "Register to start managing your tasks"}
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
                <p className="text-red-600 dark:text-red-400 text-sm font-medium">
                  {error}
                </p>
              </div>
            )}
            {/* Success Message */}
            {success && (
              <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
                <p className="text-green-700 dark:text-green-400 text-sm font-medium">
                  {success}
                </p>
              </div>
            )}

            {/* Auth Form */}
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Username Field */}
              <div className="space-y-3">
                <label className="block text-base font-semibold text-gray-700 dark:text-gray-300">
                  Username
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 w-5 h-5" />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full pl-14 pr-4 py-4 bg-gray-50 dark:bg-gray-900 border border-purple-300 dark:border-purple-700 rounded-xl text-gray-800 dark:text-gray-200 placeholder-purple-400 dark:placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-purple-700 focus:border-purple-500 transition-all duration-200 text-lg"
                    placeholder="your username"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-3">
                <label className="block text-base font-semibold text-gray-700 dark:text-gray-300">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-pink-400 w-5 h-5" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-14 pr-14 py-4 bg-gray-50 dark:bg-gray-900 border border-pink-300 dark:border-pink-700 rounded-xl text-gray-800 dark:text-gray-200 placeholder-pink-400 dark:placeholder-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-400 dark:focus:ring-pink-700 focus:border-pink-500 transition-all duration-200 text-lg"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-orange-400 hover:text-pink-500 dark:hover:text-orange-300 transition-colors duration-200"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 hover:from-pink-500 hover:to-orange-500 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2 text-lg"
              >
                <span>{isLogin ? "Sign In" : "Register"}</span>
                <ArrowRight className="w-6 h-6" />
              </button>
            </form>

            {/* Toggle Login/Register Link */}
            <div className="mt-8 text-center">
              <p className="text-gray-600 dark:text-gray-400">
                {isLogin
                  ? "Don't have an account? "
                  : "Already have an account? "}
                <button
                  type="button"
                  className="font-semibold text-purple-600 hover:text-pink-500 dark:text-purple-400 dark:hover:text-pink-300 transition-colors duration-200 ml-1"
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setError(null);
                  }}
                >
                  {isLogin ? "Create Account" : "Sign In"}
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
