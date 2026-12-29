import { site } from "@/lib/site";

export function Footer() {
  const link = "link flex min-h-11 items-center";
  return (
    <footer className="border-t-2 border-ink">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6">
        <p className="text-muted">Roniel Overton, Fairfield, California</p>
        <ul className="flex flex-wrap gap-x-6">
          <li><a className={link} href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a className={link} href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a className={link} href={`mailto:${site.email}`}>Email</a></li>
          <li><a className={link} href={site.resume} target="_blank" rel="noreferrer">Resume</a></li>
        </ul>
      </div>
    </footer>
  );
}
