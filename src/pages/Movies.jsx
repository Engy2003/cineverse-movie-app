import React, { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [category, setCategory] = useState("popular");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMovies() {
      try {
        setLoading(true);
        setError(null);

        const url = search.trim()
          ? `${import.meta.env.VITE_API_URL}/search/movie?query=${encodeURIComponent(search)}`
          : `${import.meta.env.VITE_API_URL}/movie/${category}`;

        const res = await fetch(url, {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
          },
        });

        if (!res.ok) throw new Error("Failed to load movies");
        const data = await res.json();
        setMovies(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [category, search]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="text-2xl font-bold">Movies Catalog</h1>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for a movie..."
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm focus:border-rose-600 focus:outline-none sm:w-72 dark:border-slate-700 dark:bg-slate-900"
        />
      </div>

      {!search.trim() && (
        <div className="mb-6 flex flex-wrap gap-2">
          {["popular", "top_rated", "upcoming", "now_playing"].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-medium capitalize transition ${
                category === item
                  ? "bg-rose-600 text-white"
                  : "bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {item.replace("_", " ")}
            </button>
          ))}
        </div>
      )}

      {loading && <p className="py-10 text-center text-lg font-medium">Loading movies...</p>}
      {error && <p className="py-10 text-center text-rose-600">{error}</p>}

      {!loading && !error && movies.length === 0 && (
        <p className="py-10 text-center text-slate-500">No movies found.</p>
      )}

      {!loading && !error && movies.length > 0 && (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Movies;