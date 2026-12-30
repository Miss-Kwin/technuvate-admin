export function Loading() {
  return (
    <div
      className="grid min-h-svh place-items-center"
      role="status"
      aria-live="polite"
    >
      <span className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
