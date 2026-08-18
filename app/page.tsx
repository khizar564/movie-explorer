"use client";

import { useEffect, useState } from "react";

type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
};

type MovieResponse = {
  results: Movie[];
};

export default function Home() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Popular");
  const [lastUrl, setLastUrl] = useState("/api/movies");

  async function loadMovies(url: string) {
    try {
      setLoading(true);
      setError("");
         setLastUrl(url);

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch movies");
      }

      const data: MovieResponse = await response.json();

      setMovies(data.results || []);
    } catch (err) {
      console.error(err);
      setError("Unable to load movies. Please try again.");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

 function searchMovies() {
  const query = search.trim();

  if (!query) {
    setSelectedCategory("Popular");
    loadMovies("/api/movies");
    return;
  }

  setSelectedCategory("");
  loadMovies(`/api/movies?search=${encodeURIComponent(query)}`);
}

  useEffect(() => {
    loadMovies("/api/movies");
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
  {/* Navbar */}
<nav className="border-b border-slate-800 bg-slate-950">
  <div className="mx-auto max-w-7xl px-6 py-5">

    <div className="flex items-center justify-between">

      {/* Logo */}
      <a href="/" className="text-2xl font-bold">
        WRONG<span className="text-red-500">WAY</span>
      </a>

      {/* Desktop Navigation */}
      <div className="hidden gap-6 text-sm text-slate-300 md:flex">
        <a href="/" className="transition hover:text-white">
          Home
        </a>

        <a href="#movies" className="transition hover:text-white">
          Popular
        </a>

        <a href="#categories" className="transition hover:text-white">
          Categories
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        className="text-2xl text-white md:hidden"
        aria-label="Toggle menu"
      >
        ☰
      </button>

    </div>

    {/* Mobile Navigation */}
    {menuOpen && (
      <div className="mt-5 flex flex-col gap-4 border-t border-slate-800 pt-5 text-sm text-slate-300 md:hidden">

        <a
          href="/"
          onClick={() => setMenuOpen(false)}
          className="transition hover:text-white"
        >
          Home
        </a>

        <a
          href="#movies"
          onClick={() => setMenuOpen(false)}
          className="transition hover:text-white"
        >
          Popular
        </a>

        <a
          href="#categories"
          onClick={() => setMenuOpen(false)}
          className="transition hover:text-white"
        >
          Categories
        </a>

      </div>
    )}

  </div>
</nav>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-14 pt-20 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-red-500">
          Discover your next movie
        </p>

        <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
          Find Movies You&apos;ll Love
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-slate-400">
          Search thousands of movies, explore popular titles, and discover
          something great to watch tonight.
        </p>

        {/* Search Box */}
        <div className="mx-auto mt-8 flex max-w-2xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-xl transition focus-within:border-red-500 focus-within:shadow-red-500/10">
          <input
            type="text"
            placeholder="Search for a movie..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                searchMovies();
              }
            }}
            className="w-full bg-transparent px-5 py-4 text-white outline-none placeholder:text-slate-500"
          />

          <button
            type="button"
            onClick={searchMovies}
         className="bg-red-600 px-4 text-sm font-semibold transition hover:bg-red-700 sm:px-7 sm:text-base"
          >
            Search
          </button>
        </div>
      </section>

   {/* Categories */}
{/* Categories */}
<section
  id="categories"
  className="mx-auto max-w-7xl px-6 py-4"
>
  <h2 className="mb-6 text-2xl font-bold">
    Browse Categories
  </h2>

  <div className="flex flex-wrap gap-3">
    {[
      { name: "Popular", value: "" },
      { name: "Action", value: "action" },
      { name: "Comedy", value: "comedy" },
      { name: "Drama", value: "drama" },
      { name: "Horror", value: "horror" },
      { name: "Sci-Fi", value: "sci-fi" },
    ].map((category) => (
      <button
        key={category.name}
        type="button"
        onClick={() => {
          setSearch("");
          setSelectedCategory(category.name);

          if (category.value === "") {
            loadMovies("/api/movies");
          } else {
            loadMovies(
              `/api/movies?category=${encodeURIComponent(
                category.value,
              )}`,
            );
          }
        }}
        className={`rounded-full border px-5 py-2 text-sm transition ${
          selectedCategory === category.name
            ? "border-red-500 bg-red-600 text-white"
            : "border-slate-700 text-slate-300 hover:border-red-500 hover:bg-red-600 hover:text-white"
        }`}
      >
        {category.name}
      </button>
    ))}
  </div>
</section>

      {/* Movies */}
      <section
        id="movies"
        className="mx-auto max-w-7xl px-6 py-12"
      >
        <div className="mb-8">
          <h2 className="text-2xl font-bold">
        {search.trim()
  ? `Search Results for "${search}"`
  : `${selectedCategory} Movies`}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
           {search.trim()
  ? "Movies matching your search."
  : `Discover ${selectedCategory.toLowerCase()} movies.`}
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-20 text-center">
            <p className="text-lg text-slate-400">
              Loading movies...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
        <div className="rounded-2xl border border-red-900 bg-red-950/30 p-8 text-center">
  <div className="mb-4 text-4xl">
    ⚠️
  </div>

  <h3 className="text-xl font-semibold text-white">
    Something went wrong
  </h3>

  <p className="mt-2 text-red-400">
    {error}
  </p>

  <button
    type="button"
    onClick={() => loadMovies(lastUrl)}
    className="mt-6 rounded-lg bg-red-600 px-6 py-3 font-semibold transition hover:bg-red-700"
  >
    Try Again
  </button>
</div>
        )}

        {/* No Movies */}
        {!loading && !error && movies.length === 0 && (
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-10 text-center">
            <h3 className="text-xl font-semibold">
              No movies found
            </h3>

            <p className="mt-2 text-slate-500">
              Try searching for another movie.
            </p>
          </div>
        )}

        {/* Movie Grid */}
        {!loading && !error && movies.length > 0 && (
       <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {movies.map((movie) => (
              <a
                key={movie.id}
                href={`/movies/${movie.id}`}
                className="group block overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-red-500 hover:shadow-red-500/10"
              >
                {/* Poster */}
               <div className="relative aspect-[2/3] overflow-hidden bg-slate-800">
                  {movie.poster_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      alt={movie.title}
                     className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-500">
                      No Poster
                    </div>
                  )}
                </div>

                {/* Movie Information */}
                <div className="p-5">
                  <h3 className="line-clamp-1 text-lg font-semibold transition group-hover:text-red-400">
                    {movie.title}
                  </h3>

                  <div className="mt-2 flex items-center justify-between text-sm text-slate-400">
                    <span>
                      {movie.release_date
                        ? movie.release_date.substring(0, 4)
                        : "N/A"}
                    </span>

                    <span>
                      ⭐ {movie.vote_average.toFixed(1)}
                    </span>
                  </div>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                    {movie.overview || "No description available."}
                  </p>

                  <p className="mt-4 text-sm font-semibold text-red-500">
                    View Details →
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        © 2026 WRONGWAY — Built with Next.js & TypeScript
      </footer>
    </main>
  );
}