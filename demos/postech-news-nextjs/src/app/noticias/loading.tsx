export default function NoticiasLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="animate-pulse">
        {/* Header Loading */}
        <div className="mb-8">
          <div className="mb-4 h-8 w-1/3 rounded bg-gray-200"></div>
          <div className="h-4 w-2/3 rounded bg-gray-200"></div>
        </div>

        {/* Cards Loading */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="overflow-hidden rounded-lg bg-white shadow-md">
              <div className="h-48 bg-gray-200"></div>
              <div className="p-6">
                <div className="mb-3 h-4 w-1/4 rounded bg-gray-200"></div>
                <div className="mb-2 h-6 w-full rounded bg-gray-200"></div>
                <div className="mb-4 h-6 w-3/4 rounded bg-gray-200"></div>
                <div className="space-y-2">
                  <div className="h-4 w-full rounded bg-gray-200"></div>
                  <div className="h-4 w-2/3 rounded bg-gray-200"></div>
                </div>
                <div className="mt-4 flex items-center space-x-3">
                  <div className="h-4 w-20 rounded bg-gray-200"></div>
                  <div className="h-4 w-24 rounded bg-gray-200"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
