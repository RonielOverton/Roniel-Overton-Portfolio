export type Shot = { src: string; width: number; height: number; alt: string; caption?: string };

export type Project = {
  slug: string;
  name: string;
  status: string;
  summary: string;
  stack: string[];
  image?: Shot;
};

export const projects: Project[] = [
  {
    slug: "rto-beats",
    name: "RTO Beats",
    status: "Live",
    summary: "A music website and store that sells album and EP downloads.",
    stack: ["React", "TypeScript", "TanStack Start", "Supabase", "Stripe", "Cloudflare"],
    image: {
      src: "/work/rto-beats.webp",
      width: 1600,
      height: 1000,
      alt: "RTO Beats homepage with large lettering over a black and white photo of a producer at work",
    },
  },
  {
    slug: "mpc-link",
    name: "MPC Link",
    status: "In development",
    summary: "A Windows app that sends samples and programs to an Akai MPC4000 over USB.",
    stack: ["Electron", "React", "TypeScript", "Node.js"],
    image: {
      src: "/work/mpc-link.webp",
      width: 1920,
      height: 1440,
      alt: "MPC Link workspace with a grid of drum pads beside the sampler's own folder",
      caption: "A kit laid out on pads, and the same kit on the sampler's disk. Shown here under its earlier name, MPC4000 Companion.",
    },
  },
  {
    slug: "rto-119",
    name: "RTO 119 Compander",
    status: "In development",
    summary: "A compressor and expander plugin modeled on the 1970s dbx 119.",
    stack: ["C++17", "JUCE 9", "CMake"],
    image: {
      src: "/work/rto-119.webp",
      width: 620,
      height: 299,
      alt: "RTO 119 plugin panel with three knobs between wooden side panels",
    },
  },
  {
    slug: "discogs-record-scanner",
    name: "Discogs Record Scanner",
    status: "In development",
    summary: "A phone app being built to identify a record from a photo and add the exact pressing to a Discogs collection.",
    stack: ["React Native", "Expo", "TypeScript", "Node.js", "Vercel"],
  },
  {
    slug: "ratie-mate",
    name: "Ratie Mate",
    status: "Team capstone",
    summary: "A movie rating app built with three teammates at LEARN Academy.",
    stack: ["Ruby on Rails", "React", "JavaScript"],
    image: {
      src: "/work/ratie-mate.webp",
      width: 1600,
      height: 663,
      alt: "Ratie Mate landing page styled as a cinema ticket booth in front of red curtains",
    },
  },
];

export function getProject(slug: string) {
  const project = projects.find((p) => p.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}
