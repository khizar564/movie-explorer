export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-center text-white">
      <div>
        <p className="text-7xl font-bold text-red-500">404</p>

        <h1 className="mt-6 text-3xl font-bold">
          Movie Not Found
        </h1>

        <p className="mt-3 text-slate-400">
          The movie you&apos;re looking for doesn&apos;t exist.
        </p>

        <a
          href="/"
          className="mt-8 inline-block rounded-lg bg-red-600 px-6 py-3 font-semibold transition hover:bg-red-700"
        >
          Back to Movies
        </a>
      </div>
    </main>
  );
}