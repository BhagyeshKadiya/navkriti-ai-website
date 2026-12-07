import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/shared/Footer";
import { Navbar } from "@/components/shared/Navbar";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main
        id="main-content"
        className="container-editorial flex flex-1 flex-col items-center justify-center py-24 text-center"
      >
        <span className="rounded-sm bg-tint-indigo px-3 py-1 font-mono text-xs font-medium tracking-wider uppercase text-brand-primary">
          404 &middot; Route Not Found
        </span>
        <h1 className="mt-5 text-display-lg text-ink-primary">
          This page does not exist.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-7 text-ink-muted">
          The URL you requested could not be found. Explore our AI solutions,
          engineering services, or return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-sm bg-brand-primary px-5 text-sm font-medium text-white transition-colors hover:bg-brand-tertiary"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-11 items-center rounded-sm border border-border px-5 text-sm font-medium text-ink-primary transition-colors hover:bg-surface-light"
          >
            Discuss Your Project
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
