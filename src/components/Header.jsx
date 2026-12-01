import React from "react";
import { Link, NavLink } from "react-router";
import { useTheme } from "../hooks/useTheme";

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  const linkStyle = ({ isActive }) =>
    isActive
      ? "rounded-lg bg-rose-600 px-3 py-1.5 text-sm font-semibold text-white"
      : "rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-2.5 text-xl font-bold text-rose-600">
          <img
            src={`${import.meta.env.BASE_URL}favicon.svg`}
            alt="CineVerse logo"
            className="h-7 w-7"
          />
          <span>CineVerse</span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-4">
          <NavLink to="/" end className={linkStyle}>
            Home
          </NavLink>
          <NavLink to="/movies" className={linkStyle}>
            Movies
          </NavLink>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="cursor-pointer rounded-lg border border-slate-300 bg-slate-100 px-3 py-1.5 text-base transition hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;