import React from "react";
import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-extrabold text-rose-600">404</h1>
      <p className="mt-3 text-xl font-semibold">Page Not Found</p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-rose-700"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;