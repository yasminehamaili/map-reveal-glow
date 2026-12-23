import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

const skills = [
  { title: "Programming", items: ["Python", "JavaScript", "TypeScript", "SQL"] },
  { title: "Web & mobile development", items: ["Next.js", "React", "Tailwind css", "Dart"] },
  { title: "ui/ux & design", items: ["Figma", "Photoshop", "Brand Identity"] },
  { title: "Data Science & ML", items: ["YOLO", "RNNs", "Pandas", "NumPy"] },
  { title: "Databases", items: ["MySQL", "SQL server", "SQLite", "Supabase"] },
  { title: "Tools & Version Control", items: ["Git", "GitHub", "VSCode", "Google Colab"] },
];

// Positions are in the 1344×756 space of the artwork.
const CARDS = [
  "353,694 443,657 498,667 409,710",
  "448,718 520,672 577,680 515,728",
  "564,732 589,681 667,683 654,736",
  "678,683 756,680 781,732 691,736",
  "766,680 825,671 896,718 830,728",
  "847,667 902,656 991,695 936,710",
];
const EYES = [
  { cx: 645, src: "eye-left" },
  { cx: 700, src: "eye-right" },
];
const art = (name: string) => `/assets/seer/${name}.webp`;

export function HallOfAlchemy() {
  const [open, setOpen] = useState<number | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const skill = open === null ? null : skills[open];

  useEffect(() => {
    const look = (e: PointerEvent) => {
      const matrix = svg.current?.getScreenCTM();
      if (!matrix) return;
      const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
      const dx = p.x - 672;
      const dy = p.y - 256;
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(d / 250, 1);
      svg.current?.querySelectorAll(".seer-pupil").forEach((el) => {
        el.setAttribute("transform", `translate(${(dx / d) * k * 6} ${(dy / d) * k * 3})`);
      });
    };
    window.addEventListener("pointermove", look);
    window.addEventListener("pointerdown", look);
    return () => {
      window.removeEventListener("pointermove", look);
      window.removeEventListener("pointerdown", look);
    };
  }, []);

  useEffect(() => {
    if (open !== null) dialog.current?.showModal();
  }, [open]);

  return (
    <main className="hall-stage seer-stage">
      <svg ref={svg} className="seer-scene" viewBox="0 118 1344 634" preserveAspectRatio="xMidYMax meet">
        <image href={art("room")} x="-60" y="-68" width="1464" height="823.5" />
        <image href={art("seer")} width="1344" height="756" />
        {EYES.map((eye) => (
          <g key={eye.src}>
            <clipPath id={`clip-${eye.src}`}>
              <ellipse cx={eye.cx} cy="256" rx="12" ry="7" />
            </clipPath>
            <g clipPath={`url(#clip-${eye.src})`}>
              <image className="seer-pupil" href={art(eye.src)} x={eye.cx - 6.5} y="249.5" width="13" height="13" />
            </g>
          </g>
        ))}
        <image href={art("glasses")} x="590.55" y="220.25" width="161.15" height="77.44" />
        <image href={art("table")} width="1344" height="756" />
        <image href={art("hands")} x="419" y="393" width="510.72" height="287.28" />
        {CARDS.map((points, i) => (
          <polygon
            key={points}
            className="seer-card"
            points={points}
            role="button"
            tabIndex={0}
            aria-label={`${skills[i]?.title} skills`}
            onClick={() => setOpen(i)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOpen(i);
              }
            }}
          >
            <title>{skills[i]?.title}</title>
          </polygon>
        ))}
      </svg>

      <Link className="hall-map-link" to="/" aria-label="Back to the map">
        <span aria-hidden="true">←</span> back to the map
      </Link>

      <dialog ref={dialog} className="seer-popup" onClose={() => setOpen(null)}>
        {skill && (
          <>
            <h1>{skill.title}</h1>
            <ul>
              {skill.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <button type="button" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </>
        )}
      </dialog>
    </main>
  );
}
