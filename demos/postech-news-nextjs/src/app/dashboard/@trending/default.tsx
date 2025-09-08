export default function DefaultTrending() {
  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
      <div className="animate-pulse">
        <div className="mb-4 h-4 w-1/3 rounded bg-gray-200"></div>
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center space-x-3">
              <div className="h-6 w-6 rounded-full bg-gray-200"></div>
              <div className="flex-1">
                <div className="mb-2 h-3 w-3/4 rounded bg-gray-200"></div>
                <div className="h-2 w-1/2 rounded bg-gray-200"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
