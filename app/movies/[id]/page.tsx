import Link from "next/link";

type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  runtime: number;
  genres: {
    id: number;
    name: string;
  }[];
};

type MoviePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function MoviePage({
  params,
}: MoviePageProps) {
  const { id } = await params;

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/api/movies/${id}`,
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold">
            Movie Not Found
          </h1>

          <p className="mt-4 text-slate-400">
            We could not find this movie.
          </p>

          <Link
            href="/"
            className="mt-6 inline-block rounded-lg bg-red-600 px-6 py-3 font-semibold transition hover:bg-red-700"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const movie: Movie = await response.json();

  const year = movie.release_date
    ? movie.release_date.substring(0, 4)
    : "N/A";

  const runtimeHours = Math.floor(movie.runtime / 60);
  const runtimeMinutes = movie.runtime % 60;

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-950/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-2xl font-bold"
          >
            WRONG<span className="text-red-500">WAY</span>
          </Link>

          <Link
            href="/"
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 transition hover:border-red-500 hover:text-white"
          >
            ← Back to Movies
          </Link>
        </div>
      </nav>

      {/* Backdrop */}
      <section className="relative overflow-hidden border-b border-slate-800">
        {movie.backdrop_path && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
            }}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/80 to-slate-950" />

        <div className="relative mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-10 md:grid-cols-[300px_1fr] md:items-center">
            {/* Poster */}
            <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl">
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  className="h-auto w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[2/3] items-center justify-center text-slate-500">
                  No Poster Available
                </div>
              )}
            </div>

            {/* Information */}
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-red-500">
                Movie Details
              </p>

              <h1 className="text-4xl font-bold leading-tight md:text-6xl">
                {movie.title}
              </h1>

              {/* Movie Stats */}
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-300">
                <span className="rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2">
                  📅 {year}
                </span>

                <span className="rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2">
                  ⭐ {movie.vote_average.toFixed(1)}
                </span>

                {movie.runtime > 0 && (
                  <span className="rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2">
                    ⏱{" "}
                    {runtimeHours > 0
                      ? `${runtimeHours}h ${runtimeMinutes}m`
                      : `${runtimeMinutes}m`}
                  </span>
                )}
              </div>

              {/* Genres */}
              {movie.genres && movie.genres.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="rounded-full bg-red-600/10 px-4 py-2 text-sm text-red-400 ring-1 ring-red-500/30"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              {/* Overview */}
              <div className="mt-8 max-w-3xl">
                <h2 className="text-2xl font-bold">
                  Overview
                </h2>

                <p className="mt-4 text-base leading-8 text-slate-300">
                  {movie.overview ||
                    "No overview available for this movie."}
                </p>
              </div>

              {/* Movie ID */}
              <p className="mt-8 text-sm text-slate-500">
                Movie ID: {movie.id}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        © 2026 WRONGWAY — Built with Next.js & TypeScript
      </footer>
    </main>
  );
}