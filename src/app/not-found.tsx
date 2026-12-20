import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col justify-center pt-[var(--nav-h)]">
      <p className="label mb-6 text-accent">Error 404</p>
      <h1 className="text-step-4 leading-[0.95] font-medium tracking-[-0.045em]">
        No <em className="font-serif font-normal text-accent">signal</em> here.
      </h1>
      <svg viewBox="0 0 600 40" className="my-10 w-full max-w-xl text-line-strong" aria-hidden="true">
        <path d="M0 20h250l10-14 10 28 10-14h320" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <p className="max-w-md text-muted">The page you were looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-8">
        <Link href="/" className="btn btn-solid">
          Back home
        </Link>
      </div>
    </section>
  );
}
