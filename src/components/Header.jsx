import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import Logo from "../assets/Logo.png";

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header
      className={`border-b transition-all duration-300 ${
        theme === "light"
          ? "border-slate-200   bg-blue-200 text-slate-800 shadow-sm"
          : "border-slate-700 bg-slate-900 text-slate-100 shadow-lg"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <img
            src={Logo}
            alt="Logo"
            className="h-20 w-20 rounded-full ring-2 ring-white/70"
          />
        </div>

        <nav
          className={`flex items-center gap-3 font-medium ${
            theme === "light" ? "text-slate-700" : "text-slate-200"
          }`}
        >
          <Link
            to="/products"
            className={`rounded-full px-3 py-2 transition hover:opacity-80 ${
              theme === "light" ? "hover:bg-white/60" : "hover:bg-slate-800"
            }`}
          >
            Products
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            className="rounded-full px-4 py-2.5 text-[15px] font-semibold transition hover:opacity-80"
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
