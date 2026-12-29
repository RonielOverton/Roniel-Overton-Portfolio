import type { Metadata } from "next";
import Image from "next/image";
import { caseStudies } from "@/lib/case-studies";
import { getProject, type Shot } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

// Any address that isn't a known project shows the 404 page.
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(caseStudies).map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

function Screenshot({ shot, name, priority }: { shot: Shot; name?: string; priority?: boolean }) {
  return (
    <figure>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        priority={priority}
        sizes="(min-width: 1152px) 1088px, 100vw"
        className="w-full rounded-sm border border-line"
        style={{ viewTransitionName: name }}
      />
      {shot.caption && <figcaption className="mt-3 text-muted">{shot.caption}</figcaption>}
    </figure>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  const study = caseStudies[slug];
  const slugs = Object.keys(caseStudies);
  const next = getProject(slugs[(slugs.indexOf(slug) + 1) % slugs.length]);

  return (
    <article className="wrap py-10 sm:py-16">
      <a className="link inline-flex min-h-11 items-center" href="/#work">All work</a>
      <h1 className="mt-4 text-[clamp(2.4rem,6.6vw,4.4rem)] leading-[1.05]">{project.name}</h1>
      <p className="mt-4 max-w-2xl text-xl text-muted">{project.summary}</p>
      {study.links.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-3">
          {study.links.map((link, i) => (
            <a key={link.href} className={i ? "btn" : "btn btn-primary"} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      )}
      <dl className="mt-8 grid gap-x-10 gap-y-3 border-y border-line py-5 sm:grid-cols-[auto_1fr]">
        <div>
          <dt className="font-semibold">Status</dt>
          <dd className="text-muted">{project.status}</dd>
        </div>
        <div>
          <dt className="font-semibold">Built with</dt>
          <dd className="text-muted">{project.stack.join(", ")}</dd>
        </div>
      </dl>

      {project.image && (
        <div className="mt-10">
          <Screenshot shot={project.image} name={`shot-${slug}`} priority />
        </div>
      )}

      <div className="mt-12 space-y-10">
        {study.sections.map((section) => (
          <section key={section.title} className="grid gap-3 lg:grid-cols-[1fr_2fr] lg:gap-10">
            <h2 className="text-2xl">{section.title}</h2>
            <div className="max-w-2xl space-y-4 text-lg">
              {section.body.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {study.more && (
        <div className="mt-12">
          <Screenshot shot={study.more} />
        </div>
      )}

      <p className="mt-16 border-t border-line pt-6 text-xl">
        Next: <a className="link font-semibold" href={`/work/${next.slug}`}>{next.name}</a>
      </p>
    </article>
  );
}
