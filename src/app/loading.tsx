export default function Loading() {
  return (
    <div
      className="shell flex min-h-[60vh] items-center justify-center"
      role="status"
      aria-label="Loading page"
    >
      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.2em] text-ink-mute">
        <span
          aria-hidden="true"
          className="mr-3 inline-block h-2 w-2 rounded-full bg-lime align-middle blink"
        />
        Loading
      </p>
    </div>
  );
}
