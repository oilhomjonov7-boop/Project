import React from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../contexts/ThemeContext";

const Card = ({ id, image, price, title, info }) => {
  const navigate = useNavigate();
  const { theme } = useTheme();

  return (
    <div
      className={`group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
        theme === "light"
          ? "border-slate-200 bg-white/90"
          : "border-slate-800 bg-slate-900/90"
      }`}
    >
      <div
        onClick={() => navigate(`/products/${id}`)}
        className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800"
      >
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div onClick={() => navigate(`/products/${id}`)}>
          <h3
            className={`mb-2 line-clamp-2 text-sm font-semibold leading-tight ${
              theme === "light" ? "text-slate-800" : "text-slate-100"
            }`}
          >
            {title}
          </h3>
          <p
            className={`mb-3 line-clamp-2 text-xs ${theme === "light" ? "text-slate-500" : "text-slate-400"}`}
          >
            {info}
          </p>
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
          <div className="flex flex-col">
            <span
              className={`text-base font-bold ${theme === "light" ? "text-slate-900" : "text-white"}`}
            >
              {price}
            </span>
          </div>

          <button
            onClick={() => navigate(`/products/${id}`)}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              theme === "light"
                ? "bg-violet-600 text-white hover:bg-violet-700"
                : "bg-violet-500 text-white hover:bg-violet-600"
            }`}
          >
            Batafsil
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;
