import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState("light");
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const initialTheme = savedTheme || (systemDark ? "dark" : "light");
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  }, []);

  const themeToggleHandler = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setIsAnimating(true);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <>
      {/* Desktop Version - Two buttons */}
      <div className="hidden sm:flex relative">
        <div className="flex items-center p-1 bg-gray-100 dark:bg-gray-700 rounded-xl shadow-inner border border-gray-200 dark:border-gray-600 transition-all duration-300">
          <button
            onClick={themeToggleHandler}
            className={`relative flex items-center justify-center w-10 h-8 rounded-lg transition-all duration-300 transform ${
              theme === "light"
                ? "bg-white dark:bg-gray-800 shadow-md scale-105 text-orange-500"
                : "bg-transparent hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-400 dark:text-gray-500"
            } ${isAnimating ? "animate-pulse" : ""}`}
            aria-label="Switch to light mode"
            title="Light mode"
          >
            <Sun
              className={`w-4 h-4 transition-all duration-300 ${
                theme === "light"
                  ? "text-orange-500 drop-shadow-sm"
                  : "text-gray-400 dark:text-gray-500"
              }`}
            />
            {theme === "light" && (
              <div className="absolute inset-0 rounded-lg bg-orange-500/10 animate-ping"></div>
            )}
          </button>

          <button
            onClick={themeToggleHandler}
            className={`relative flex items-center justify-center w-10 h-8 rounded-lg transition-all duration-300 transform ${
              theme === "dark"
                ? "bg-white dark:bg-gray-800 shadow-md scale-105 text-blue-500 dark:text-blue-400"
                : "bg-transparent hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-400 dark:text-gray-500"
            } ${isAnimating ? "animate-pulse" : ""}`}
            aria-label="Switch to dark mode"
            title="Dark mode"
          >
            <Moon
              className={`w-4 h-4 transition-all duration-300 ${
                theme === "dark"
                  ? "text-blue-500 dark:text-blue-400 drop-shadow-sm"
                  : "text-gray-400 dark:text-gray-500"
              }`}
            />
            {theme === "dark" && (
              <div className="absolute inset-0 rounded-lg bg-blue-500/10 dark:bg-blue-400/10 animate-ping"></div>
            )}
          </button>
        </div>
        {/* Subtle indicator dot */}
        <div
          className={`absolute -top-1 -right-1 w-2 h-2 rounded-full transition-all duration-300 ${
            theme === "light" ? "bg-orange-400" : "bg-blue-400"
          } ${isAnimating ? "animate-bounce" : ""}`}
        ></div>
      </div>

      {/* Mobile Version - Single icon that always shows and toggles theme */}
      <div className="flex sm:hidden">
        <button
          onClick={themeToggleHandler}
          className={`relative p-2.5 rounded-xl transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-lg border-2 ${
            theme === "light"
              ? "bg-white hover:bg-gray-50 text-blue-600 border-blue-200 hover:border-blue-300 shadow-blue-100"
              : "bg-gray-800 hover:bg-gray-700 text-orange-400 border-orange-400/30 hover:border-orange-400/50 shadow-orange-400/10"
          } ${isAnimating ? "animate-pulse" : ""}`}
          aria-label={`Toggle theme (currently ${theme})`}
          title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {/* Always show current theme icon, not the target */}
          {theme === "light" ? (
            <Sun className="w-6 h-6 text-orange-500 transition-all duration-300 drop-shadow-sm" />
          ) : (
            <Moon className="w-6 h-6 text-blue-400 transition-all duration-300 drop-shadow-sm" />
          )}

          {/* Subtle glow effect */}
          <div
            className={`absolute inset-0 rounded-xl transition-all duration-300 ${
              theme === "light"
                ? "bg-gradient-to-r from-orange-500/10 to-yellow-500/10"
                : "bg-gradient-to-r from-blue-500/10 to-indigo-500/10"
            } ${isAnimating ? "animate-ping" : ""}`}
          ></div>

          {/* Active state indicator dot */}
          <div
            className={`absolute -top-1 -right-1 w-3 h-3 rounded-full transition-all duration-300 ${
              theme === "light"
                ? "bg-orange-400 shadow-orange-400/50"
                : "bg-blue-400 shadow-blue-400/50"
            } ${isAnimating ? "animate-bounce" : ""} shadow-lg`}
          ></div>
        </button>
      </div>
    </>
  );
}
