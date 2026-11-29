export default function Loading() {
  return (
    <div className="container-page py-16 md:py-24" role="status" aria-live="polite">
      <span className="sr-only">Loading content</span>
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-48 rounded-md bg-line/60" />
        <div className="h-12 w-3/4 max-w-2xl rounded-md bg-line/60" />
        <div className="h-5 w-1/2 max-w-xl rounded-md bg-line/50" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div className="h-44 rounded-lg border border-line bg-surface" />
          <div className="h-44 rounded-lg border border-line bg-surface" />
          <div className="h-44 rounded-lg border border-line bg-surface" />
        </div>
      </div>
    </div>
  );
}
