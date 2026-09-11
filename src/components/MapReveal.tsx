import { useEffect, useState } from "react";

/*
 * MapReveal
 * ------------------------------------------------------------------
 * TODO — drop in these asset files before the component renders fully:
 *   /public/assets/map-base.png   (full parchment map, dark vignette, 1280x832)
 *   /public/assets/red-castle.png (isolated red castle badge, transparent, 160x198)
 *   /public/fonts/FeENrm2.ttf     (IM Fell English Regular)
 *   /public/fonts/FeENit2.ttf     (IM Fell English Italic)
 *
 * All inner positions are percentages of the 1280x832 design box so the
 * whole thing scales with the responsive wrapper.
 */

const MARKERS = [
  {
    glow: { left: "27.81%", top: "14.42%", width: "12.19%", height: "8.77%" },
    label: { left: "34.06%", top: "15.02%" },
    lines: ["The Hall ", "of Alchemy"],
  },
  {
    glow: { left: "70%", top: "71.03%", width: "12.19%", height: "11.78%" },
    label: { left: "76.09%", top: "72.24%" },
    lines: ["The Great ", "Library", "of Project"],
  },
  {
    glow: { left: "8.52%", top: "39.66%", width: "9.06%", height: "8.77%" },
    label: { left: "13.05%", top: "39.42%" },
    lines: ["The", "Scrivener's ", "Tower"],
  },
  {
    glow: { left: "74.45%", top: "30.17%", width: "12.19%", height: "8.77%" },
    label: { left: "80.51%", top: "31.73%" },
    lines: ["The Owler", "Post Office"],
  },
] as const;

const TRANSITION = "opacity 200ms ease-out, transform 200ms ease-out, text-shadow 200ms ease-out, filter 200ms ease-out";

export function MapReveal() {
  const [lit, setLit] = useState(false);

  // State machine: toggle every 300ms so dark/lit halves stay perfectly even.
  useEffect(() => {
    const id = setInterval(() => setLit((v) => !v), 300);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        aspectRatio: "1280 / 832",
        width: "100%",
        maxWidth: 1280,
        margin: "0 auto",
        position: "relative",
        overflow: "hidden",
        filter: lit ? "brightness(1.06) saturate(1.05)" : "none",
        transition: TRANSITION,
        fontFamily: "'IM Fell English', serif",
      }}
    >
      {/* Layer 1: constant dark base map */}
      <img
        src="/assets/map-base.png"
        alt="Parchment map"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Layer 2: red castle badge (562,348 / 160x198 of 1280x832) */}
      <img
        src="/assets/red-castle.png"
        alt="Red castle badge"
        style={{
          position: "absolute",
          left: "43.906%",
          top: "41.827%",
          width: "12.5%",
          height: "23.798%",
          filter: lit
            ? "drop-shadow(0 0 14px #eadcb8) drop-shadow(0 0 6px #eadcb8)"
            : "drop-shadow(0 0 0px #eadcb8)",
          transition: TRANSITION,
        }}
      />

      {/* Layer 3: "The Port folio" label centered on the badge */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "48.2%",
          width: "5.47%",
          transform: "translateX(-50%)",
          textAlign: "center",
          color: "#eadcb8",
          fontSize: "clamp(10px, 1.5625vw, 20px)",
          lineHeight: 1.1,
        }}
      >
        <em>The</em>
        <br />
        Port
        <br />
        folio
      </div>

      {/* Layer 4: location markers — glow blob behind label */}
      {MARKERS.map((m) => (
        <div key={m.lines.join("")}>
          <div
            style={{
              position: "absolute",
              ...m.glow,
              background:
                "radial-gradient(closest-side, #eadcb8 0%, rgba(234,220,184,0) 100%)",
              filter: "blur(6px)",
              opacity: lit ? 0.9 : 0.12,
              transform: lit ? "scale(1.8)" : "scale(1)",
              transition: TRANSITION,
            }}
          />
          <div
            style={{
              position: "absolute",
              ...m.label,
              transform: "translateX(-50%)",
              textAlign: "center",
              color: "#2f191d",
              fontWeight: 700,
              fontSize: "clamp(11px, 1.72vw, 22px)",
              lineHeight: 1,
              textShadow: lit ? "0 0 10px #eadcb8" : "none",
              transition: TRANSITION,
            }}
          >
            {m.lines.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
