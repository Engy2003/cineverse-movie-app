import React from "react";
import { Link } from "react-router";

const MovieCard = ({ movie }) => {
  const imageUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Poster";

  return (
    <Link
      to={`/movies/${movie.id}`}
      className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="aspect-[2/3] overflow-hidden bg-slate-200 dark:bg-slate-800">
        <img
          src={imageUrl}
          alt={movie.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-4">
        <h3 className="line-clamp-1 text-base font-bold group-hover:text-rose-600">
          {movie.title}
        </h3>
        <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>{movie.release_date ? movie.release_date.slice(0, 4) : "N/A"}</span>
          <span className="font-semibold text-amber-500">
            ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "0.0"}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;