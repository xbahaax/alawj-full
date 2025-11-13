"use client";

import React from "react";
import { useTheme } from "@/context/themeContext";
import { FaMoon, FaSun } from "react-icons/fa";

/**
 * ToggleTheme2 component for switching between light and dark mode
 * Smaller version without fixed positioning
 * @returns {JSX.Element}
 */
const ToggleTheme2: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`p-2 rounded-full shadow-lg transition-all duration-300 z-50 transform hover:scale-110 ${
        isDark
          ? "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
          : "bg-gray-800 text-white hover:bg-gray-700"
      }`}
      aria-label="Toggle theme"
    >
      {isDark ? <FaSun size={20} /> : <FaMoon size={20} />}
    </button>
  );
};

export default ToggleTheme2;
