import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="grid-bg section flex min-h-[70vh] items-center">
      <div className="shell">
        <p className="eyebrow mb-5">404 — page not found</p>
        <h1 className="h2 max-w-2xl">
          This workflow doesn't exist — but ours do.
        </h1>
        <p className="lede mt-5 max-w-xl">
          The page you're looking for may have moved. Head back home, or jump
          straight to what we build.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-dark">
            <ArrowLeft aria-hidden="true" size={16} />
            Back to home
          </Link>
          <Link href="/solutions" className="btn btn-ghost">
            Explore what we build
            <ArrowRight aria-hidden="true" size={16} strokeWidth={2.2} />
          </Link>
        </div>
      </div>
    </section>
  );
}
