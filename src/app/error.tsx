"use client";

import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="section grid-bg flex min-h-[70vh] items-center">
      <div className="shell">
        <p className="eyebrow mb-5">Something went wrong</p>
        <h1 className="h2 max-w-2xl">
          That workflow hit an unexpected error.
        </h1>
        <p className="lede mt-5 max-w-xl">
          The problem has been noted on our side. Try again, or go back home —
          if it keeps happening, email us at{" "}
          <a
            href="mailto:jayasuryamahadevan@gmail.com"
            className="underline decoration-lime underline-offset-4"
          >
            jayasuryamahadevan@gmail.com
          </a>
          .
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="btn btn-dark">
            Try again
          </button>
          <Link href="/" className="btn btn-ghost">
            Back to home
          </Link>
        </div>
        {error?.digest && (
          <p className="mt-6 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-mute">
            Reference: {error.digest}
          </p>
        )}
      </div>
    </section>
  );
}
