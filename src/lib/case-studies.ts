import type { Shot } from "./projects";

export type CaseStudy = {
  links: { label: string; href: string }[];
  sections: { title: string; body: string[] }[];
  more?: Shot;
};

// Keyed by project slug, in the order the "Next" links follow.
export const caseStudies: Record<string, CaseStudy> = {
  "rto-beats": {
    links: [{ label: "Visit rtobeats.com", href: "https://rtobeats.com" }],
    sections: [
      {
        title: "What it is",
        body: ["RTO Beats is the home for my own music. Visitors can browse the releases and buy albums and EPs as downloads."],
      },
      {
        title: "What I built",
        body: [
          "Checkout runs through Stripe. Buyers get private, signed download links, so the files themselves are never public.",
          "An owner admin handles new releases and uploads, so adding a record doesn't mean changing code.",
        ],
      },
      {
        title: "How I keep it working",
        body: ["The store takes real payments, so it has more than 250 automated tests behind it."],
      },
    ],
    more: {
      src: "/work/rto-beats-albums.webp",
      width: 1600,
      height: 1000,
      alt: "RTO Beats albums page with a grid of album covers and filters",
      caption: "The catalog, with filters for albums, EPs and singles.",
    },
  },
  "mpc-link": {
    links: [],
    sections: [
      {
        title: "The problem",
        body: [
          "The MPC4000 is a classic sampler from 2002. Akai discontinued AKsys, its transfer software, so moving a sound onto the machine meant keeping a Windows XP virtual machine around.",
        ],
      },
      {
        title: "What I built",
        body: [
          "A desktop app that sends samples, folders and programs straight to the MPC4000 from a modern PC. A macOS build is in progress.",
        ],
      },
      {
        title: "The hard part",
        body: [
          "The USB protocol was never documented, so I worked it out from packet captures of the original software.",
          "I also wrote converters that turn modern MPC drum kits and instruments into the sampler's own binary program format, and kit sequences into MIDI files. In my own library, 554 of 559 drum kits and all 154 sequences convert.",
        ],
      },
    ],
    more: {
      src: "/work/mpc-link-samples.webp",
      width: 1920,
      height: 1200,
      alt: "Sample list with waveforms, some marked as already on the MPC",
      caption: "Samples with their waveforms, showing which ones are already on the MPC.",
    },
  },
};
