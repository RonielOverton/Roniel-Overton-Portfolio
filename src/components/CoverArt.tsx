// Flat sleeve art for projects that have no screenshot yet. Decorative only.
const waves = [1, 2, 3, 4].map((harmonic) => {
  const y = 32 + (harmonic - 1) * 45;
  const points = Array.from({ length: 101 }, (_, i) => {
    const x = i * 4;
    return `${x} ${(y - Math.sin((i / 100) * Math.PI * 2 * harmonic) * 17).toFixed(1)}`;
  });
  return `M${points.join("L")}`;
});

export function CoverArt({ kind }: { kind: "record" | "overtones" }) {
  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" className="block aspect-[2/1] w-full" aria-hidden="true">
      {kind === "record" ? (
        <>
          <rect width="400" height="200" fill="#c8432b" />
          <circle cx="262" cy="128" r="150" fill="#191713" />
          <g fill="none" stroke="#3d3830" strokeWidth="1.5">
            <circle cx="262" cy="128" r="136" />
            <circle cx="262" cy="128" r="117" />
            <circle cx="262" cy="128" r="94" />
            <circle cx="262" cy="128" r="76" />
          </g>
          <circle cx="262" cy="128" r="54" fill="#e8b92e" />
          <circle cx="262" cy="128" r="6" fill="#c8432b" />
        </>
      ) : (
        <>
          <rect width="400" height="200" fill="#23495a" />
          <g fill="none" stroke="#e8b92e">
            {waves.map((d, i) => (
              <path key={d} d={d} strokeWidth={13 - i * 3} />
            ))}
          </g>
        </>
      )}
    </svg>
  );
}
