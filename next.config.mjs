/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: import.meta.dirname,
  // Keep links to the old site working.
  async redirects() {
    return [
      { source: "/RatieMate", destination: "/work/ratie-mate", permanent: true },
      { source: "/Donutform", destination: "/#work", permanent: false },
      { source: "/resume", destination: "/Roniel_Overton_Resume.pdf", permanent: false },
    ];
  },
};

export default nextConfig;
