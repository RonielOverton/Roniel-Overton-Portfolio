import Image from "next/image";
import { CoverArt } from "@/components/CoverArt";
import { caseStudies } from "@/lib/case-studies";
import type { Project } from "@/lib/projects";

type Props = { project: Project; large?: boolean; className?: string };

export function ProjectTile({ project, large = false, className = "" }: Props) {
  const { slug, name, status, summary, image } = project;
  return (
    <article
      className={`group relative flex flex-col ${
        large ? "md:col-span-4 md:row-span-2" : "md:col-span-2"
      } ${className}`}
    >
      {image ? (
        <div
          className={`relative overflow-hidden bg-[#191713] ${
            large ? "aspect-[16/10] md:aspect-auto md:min-h-80 md:flex-1" : "aspect-[2/1]"
          }`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={large ? "(min-width: 768px) 750px, 100vw" : "(min-width: 768px) 370px, 100vw"}
            className="object-cover object-top"
            // Same name as the screenshot on the project page, so one moves into the other.
            style={{ viewTransitionName: `shot-${slug}` }}
          />
        </div>
      ) : (
        <CoverArt kind="record" />
      )}
      <div className="mt-4">
        <div>
          <h3 className={large ? "text-3xl sm:text-4xl" : "text-2xl"}>
            {slug in caseStudies ? (
              // The link covers the whole tile.
              <a
                href={`/work/${slug}`}
                className="decoration-2 underline-offset-4 group-hover:underline after:absolute after:inset-0"
              >
                {name}
              </a>
            ) : (
              name
            )}
          </h3>
          <p className="mt-1 text-sm text-muted">{status}</p>
        </div>
        <p className={`mt-2 ${large ? "text-lg" : ""}`}>{summary}</p>
      </div>
    </article>
  );
}
