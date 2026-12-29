import { getProject } from "@/lib/projects";
import { ProjectTile } from "./ProjectTile";

export function Work() {
  return (
    <section id="work" className="wrap py-12 sm:py-16">
      <h2 className="text-3xl sm:text-4xl">Work</h2>
      <div className="mt-8 grid gap-x-8 gap-y-11 md:grid-cols-6">
        <ProjectTile project={getProject("rto-beats")} large />
        {/* Second in reading order; placed on the right of the lower rows on wide screens. */}
        <ProjectTile project={getProject("mpc-link")} large className="md:col-start-3 md:row-start-3" />
        <ProjectTile project={getProject("rto-119")} />
        <ProjectTile project={getProject("discogs-record-scanner")} />
        <ProjectTile project={getProject("ratie-mate")} />
        <article className="tile border-t border-muted pt-3.5 md:col-span-2">
          <h3 className="text-xl">Overtone</h3>
          <p className="mt-0.5 text-sm text-muted">In development</p>
          <p className="mt-2 text-muted">
            A desktop app for reading and managing music metadata, built with Next.js, Electron and Supabase.
          </p>
        </article>
      </div>
    </section>
  );
}
