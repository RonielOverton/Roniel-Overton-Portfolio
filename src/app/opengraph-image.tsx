import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Roniel Overton, web developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Fetched once at build time, like the site's other fonts.
async function displayFont() {
  const css = await fetch("https://fonts.googleapis.com/css2?family=Caprasimo").then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1];
  if (!url) throw new Error("Could not find the Caprasimo font file");
  return fetch(url).then((r) => r.arrayBuffer());
}

export default async function OpenGraphImage() {
  const lit = [1, 6, 8, 15];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 72,
          background: "#e8b92e",
          color: "#191713",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 580 }}>
          <div style={{ fontSize: 88, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ fontSize: 36, marginTop: 28, color: "#191713" }}>Web, mobile and desktop apps</div>
          <div style={{ fontSize: 30, marginTop: 20, color: "#191713" }}>ronieloverton.com</div>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            width: 442,
            height: 442,
            gap: 12,
            padding: 14,
            borderRadius: 6,
            border: "3px solid #191713",
            background: "#d3d0c6",
          }}
        >
          {Array.from({ length: 16 }, (_, i) => (
            <div
              key={i}
              style={{ width: 93, height: 93, borderRadius: 4, background: lit.includes(i) ? "#d8432b" : "#4a4740" }}
            />
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Caprasimo", data: await displayFont() }] },
  );
}
