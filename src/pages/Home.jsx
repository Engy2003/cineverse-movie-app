import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import MovieCard from "../components/MovieCard";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMovies() {
      try {
        setLoading(true);
        const res = await fetch(`${import.meta.env.VITE_API_URL}/movie/popular`, {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
          },
        });
        if (!res.ok) throw new Error("Can not fetch movies");
        const data = await res.json();
        setMovies(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <section className="mb-10 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-500 p-8 text-white shadow-md sm:p-12">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Welcome to CineVerse</h1>
        <p className="mt-3 max-w-xl text-sm text-white/90 sm:text-base">
          Browse trending movies, check ratings, and explore detailed information about your favorite films.
        </p>
        <Link
          to="/movies"
          className="mt-6 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-rose-600 transition hover:bg-slate-100"
        >
          Explore All Movies
        </Link>
      </section>

      <h2 className="mb-6 text-2xl font-bold">Popular Movies</h2>

      {loading && <p className="py-10 text-center text-lg font-medium">Loading movies...</p>}
      {error && <p className="py-10 text-center text-rose-600">{error}</p>}

      {!loading && !error && (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;