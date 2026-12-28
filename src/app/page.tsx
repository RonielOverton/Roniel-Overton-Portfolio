import { PadDeck } from "@/components/PadDeck";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <section className="wrap grid items-center gap-10 py-10 sm:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <div>
        <h1 className="text-[clamp(2.4rem,6vw,4.25rem)] leading-[1.02]">I build software, and I make beats.</h1>
        <p className="mt-6 max-w-xl text-lg text-muted sm:text-xl">
          I&apos;m Roniel Overton, a web developer in Fairfield, California. I build web, mobile and desktop apps, many
          of them for people who make and collect music.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a className="btn btn-primary" href="#work">See my work</a>
          <a className="btn" href={site.resume} target="_blank" rel="noreferrer">Resume (PDF)</a>
        </div>
      </div>
      <PadDeck />
    </section>
  );
}
