import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Roniel Overton, web developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Fetched once at build time, like the site's other fonts.
async function displayFont() {
  const css = await fetch("https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@600").then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1];
  if (!url) throw new Error("Could not find the Barlow font file");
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
          background: "#121416",
          color: "#eceef0",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 580 }}>
          <div style={{ fontSize: 88, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ fontSize: 36, marginTop: 28, color: "#a3abb2" }}>Web, mobile and desktop apps</div>
          <div style={{ fontSize: 30, marginTop: 20, color: "#ff6a4d" }}>ronieloverton.com</div>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            width: 436,
            height: 436,
            gap: 12,
            padding: 14,
            borderRadius: 18,
            background: "#2b3035",
          }}
        >
          {Array.from({ length: 16 }, (_, i) => (
            <div
              key={i}
              style={{ width: 93, height: 93, borderRadius: 10, background: lit.includes(i) ? "#ff6a4d" : "#50575d" }}
            />
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Barlow Semi Condensed", data: await displayFont() }] },
  );
}
