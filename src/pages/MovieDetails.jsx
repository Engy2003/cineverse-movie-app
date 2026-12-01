import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMovieDetails() {
      try {
        setLoading(true);
        const res = await fetch(`${import.meta.env.VITE_API_URL}/movie/${id}`, {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
          },
        });
        if (!res.ok) throw new Error("Can not fetch movie details");
        const data = await res.json();
        setMovie(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMovieDetails();
  }, [id]);

  if (loading) {
    return <p className="py-16 text-center text-lg font-medium">Loading details...</p>;
  }

  if (error || !movie) {
    return <p className="py-16 text-center text-rose-600">{error || "Movie not found"}</p>;
  }

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Poster";

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 cursor-pointer rounded-lg bg-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700"
      >
        ← Back
      </button>

      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-3 dark:border-slate-800 dark:bg-slate-900">
        <img
          src={posterUrl}
          alt={movie.title}
          className="mx-auto w-64 rounded-xl object-cover md:w-full"
        />

        <div className="space-y-4 md:col-span-2">
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          {movie.tagline && (
            <p className="text-sm italic text-slate-500 dark:text-slate-400">{movie.tagline}</p>
          )}

          <div className="flex flex-wrap gap-3 text-sm">
            <span className="rounded-full bg-amber-500/15 px-3 py-1 font-semibold text-amber-500">
              ⭐ {movie.vote_average?.toFixed(1)}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
              📅 {movie.release_date || "N/A"}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 dark:bg-slate-800">
              ⏱️ {movie.runtime ? `${movie.runtime} min` : "N/A"}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {movie.genres?.map((genre) => (
              <span
                key={genre.id}
                className="rounded-md border border-slate-300 px-2.5 py-1 text-xs font-medium dark:border-slate-700"
              >
                {genre.name}
              </span>
            ))}
          </div>

          <div>
            <h2 className="mb-1 text-base font-bold">Overview</h2>
            <p className="leading-relaxed text-slate-600 dark:text-slate-300">
              {movie.overview || "No description available."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;