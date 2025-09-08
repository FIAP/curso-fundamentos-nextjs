export default function DefaultActivity() {
  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
      <div className="animate-pulse">
        <div className="mb-4 h-4 w-1/3 rounded bg-gray-200"></div>
        <div className="space-y-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-start space-x-3">
              <div className="h-8 w-8 rounded-lg bg-gray-200"></div>
              <div className="flex-1">
                <div className="mb-2 h-3 w-full rounded bg-gray-200"></div>
                <div className="h-2 w-1/3 rounded bg-gray-200"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
