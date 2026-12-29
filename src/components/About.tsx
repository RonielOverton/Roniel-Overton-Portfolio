import Image from "next/image";

const skills = [
  ["Frontend and mobile", "React, Next.js, TypeScript, JavaScript, React Native (Expo), Electron, HTML, CSS, Tailwind CSS, Bootstrap, Angular"],
  ["Backend and data", "Ruby on Rails, Ruby, Node.js, Nest.js, SQL (PostgreSQL, Supabase), C++ (JUCE)"],
  ["Testing and CI", "Jest, Vitest, React Testing Library, RSpec, Maestro, GitHub Actions"],
  ["Tools", "Git, GitHub, Jira, Trello, CMake, Claude Code, Lovable"],
];

export function About() {
  return (
    <section id="about" className="wrap grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      <div>
        <h2 className="text-3xl sm:text-4xl">About</h2>
        <Image
          src="/work/roniel.webp"
          alt="Roniel Overton smiling, wearing glasses and a red T-shirt"
          width={300}
          height={400}
          className="mt-6 w-52 rounded-lg lg:w-72"
        />
      </div>
      <div>
        <div className="max-w-2xl space-y-4 text-lg">
          <p>
            I completed LEARN Academy&apos;s full-stack bootcamp, then interned at San Diego Startup Map, where I worked
            on a Ruby web app with senior developers. I&apos;ve been building my own projects since 2022.
          </p>
          <p>
            I use AI-assisted development tools, including Claude Code and Lovable, and I check the work with automated
            tests and continuous integration.
          </p>
        </div>
        <dl className="mt-10 border-t border-line">
          {skills.map(([area, tools]) => (
            <div key={area} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
              <dt className="font-semibold">{area}</dt>
              <dd className="text-muted">{tools}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
