import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const MARKERS = [
  {
    glow: { left: "27.81%", top: "14.42%", width: "12.19%", height: "8.77%" },
    label: { left: "34.06%", top: "17%" },
    lines: ["The Hall ", "of Alchemy"],
    to: "/hall-of-alchemy" as const,
  },
  {
    glow: { left: "70%", top: "71.03%", width: "12.19%", height: "11.78%" },
    label: { left: "76.09%", top: "75%" },
    lines: ["The Great ", "Library", "of Project"],
  },
  {
    glow: { left: "8.52%", top: "39.66%", width: "9.06%", height: "8.77%" },
    label: { left: "13.05%", top: "41%" },
    lines: ["The", "Scrivener's ", "Tower"],
    to: "/scriveners-tower" as const,
  },
  {
    glow: { left: "74.45%", top: "30.17%", width: "12.19%", height: "8.77%" },
    label: { left: "80.51%", top: "33%" },
    lines: ["The Owler", "Post Office"],
    to: "/owl-post" as const,
  },
] as const;

const TRANSITION = "opacity 1000ms ease-out, transform 1000ms ease-out, text-shadow 1000ms ease-out, filter 1000ms ease-out";

export function MapReveal() {
  const [lit, setLit] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setLit((v) => !v), 300);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        position: "fixed", // This breaks it out of any hidden App.css constraints
        inset: 0, // Snaps to top: 0, left: 0, right: 0, bottom: 0
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#2f191d",
        zIndex: 50, // Forces it to sit on top of everything else
      }}
    >
      <div
        style={{
          position: "relative",
          // Wrapped the math in calc() to ensure cross-browser CSS compatibility
          width: "max(100vw, calc(100vh * (1920 / 1080)))",
          height: "max(100vh, calc(100vw * (1080 / 1920)))",
          flexShrink: 0,
          filter: lit ? "brightness(1.06) saturate(1.05)" : "none",
          transition: TRANSITION,
          fontFamily: "'IM Fell English', serif",
        }}
      >
        <img
          src="/assets/map-base.png"
          alt="Parchment map"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            display: "block",
            objectFit: "cover",
          }}
        />

        <img
          src="/assets/red-castle.png"
          alt="Red castle badge"
          style={{
            position: "absolute",
            left: "43.9%",
            top: "41.2%",
            width: "12.5%",
            height: "26.0%",
            filter: lit
              ? "drop-shadow(0 0 14px #eadcb8) drop-shadow(0 0 6px #eadcb8)"
              : "drop-shadow(0 0 0px #eadcb8)",
            transition: TRANSITION,
          }}
        />

        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "49.2%",
            width: "10%",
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
            {"to" in m ? (
              <Link
                to={m.to}
                aria-label={`Enter ${m.lines.join("").trim()}`}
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
                  cursor: "pointer",
                  textDecoration: "none",
                  zIndex: 2,
                }}
              >
                {m.lines.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </Link>
            ) : (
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
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
