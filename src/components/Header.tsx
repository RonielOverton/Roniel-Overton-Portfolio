import { site } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

// Plain links (not next/link) so the browser's own page transitions can run.
export function Header() {
  const link = "flex min-h-11 items-center rounded-md px-2 hover:bg-panel sm:px-3";
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg">
      <div className="wrap flex min-h-16 flex-wrap items-center justify-between">
        <a href="/" className="flex min-h-11 min-w-11 items-center font-display text-lg font-semibold">
          <span className="sm:hidden" aria-hidden="true">RO</span>
          <span className="sr-only sm:not-sr-only">{site.name}</span>
        </a>
        <nav aria-label="Main" className="flex flex-wrap items-center text-sm font-medium sm:text-base">
          <a className={link} href="/#work">Work</a>
          <a className={link} href="/#about">About</a>
          {/* On the narrowest phones the resume link stays in the footer. */}
          <a className={`${link} max-[359px]:hidden`} href={site.resume} target="_blank" rel="noreferrer">Resume</a>
          <a className={link} href="/#contact">Contact</a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
