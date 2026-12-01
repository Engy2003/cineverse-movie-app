import React from "react";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:text-left">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 text-lg font-bold text-rose-600">
            <img
              src={`${import.meta.env.BASE_URL}favicon.svg`}
              alt="CineVerse logo"
              className="h-6 w-6"
            />
            <span>CineVerse</span>
          </Link>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Discover popular and top-rated movies powered by TMDB API.
          </p>
        </div>

        <div className="flex gap-6 text-sm text-slate-600 dark:text-slate-400">
          <Link to="/" className="hover:text-rose-600">
            Home
          </Link>
          <Link to="/movies" className="hover:text-rose-600">
            Movies
          </Link>
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          &copy; 2026 All rights reserved to Engy Saeed
        </p>
      </div>
    </footer>
  );
};

export default Footer;