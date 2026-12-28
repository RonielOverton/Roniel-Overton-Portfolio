import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <h1 className="text-4xl">This page doesn&apos;t exist</h1>
      <p className="mt-4 text-lg text-muted">The link may be old, or the address may have a typo.</p>
      <a className="btn btn-primary mt-8" href="/">Go to the homepage</a>
    </div>
  );
}
