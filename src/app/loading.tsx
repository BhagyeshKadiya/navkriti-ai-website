export default function Loading() {
  return (
    <div className="container-editorial py-24">
      <div className="flex flex-col gap-6">
        <div className="h-5 w-36 animate-pulse rounded-sm bg-surface-container" />
        <div className="h-12 w-3/4 max-w-2xl animate-pulse rounded-sm bg-surface-light" />
        <div className="h-6 w-2/3 max-w-xl animate-pulse rounded-sm bg-surface-light" />
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="h-56 animate-pulse rounded-lg border border-border bg-surface-light"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
