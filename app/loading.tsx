export default function Loading() {
  return (
    <main className="min-h-screen bg-gray-950 px-6 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Page title skeleton */}
        <div className="mb-8 h-10 w-64 animate-pulse rounded-lg bg-gray-800" />

        {/* Movie cards */}
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl bg-gray-900"
            >
              {/* Poster skeleton */}
              <div className="aspect-[2/3] w-full animate-pulse bg-gray-800" />

              {/* Text skeleton */}
              <div className="space-y-3 p-4">
                <div className="h-5 w-4/5 animate-pulse rounded bg-gray-800" />

                <div className="h-4 w-2/5 animate-pulse rounded bg-gray-800" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}