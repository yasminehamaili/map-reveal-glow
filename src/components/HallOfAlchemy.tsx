// TODO: Add the final artwork at these exact paths:
// /public/assets/hall-wall.png
// /public/assets/hall-frame.png

import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

const skills = [
  { title: "Programming", items: ["Python", "JavaScript", "TypeScript", "SQL"] },
  { title: "Web & mobile development", items: ["Next.js", "React", "Tailwind css", "Dart"] },
  { title: "ui/ux & design", items: ["Figma", "Photoshop", "Brand Identity"] },
  { title: "Data Science & ML", items: ["YOLO", "RNNs", "Pandas", "NumPy"] },
  { title: "Databases", items: ["MySQL", "SQL server", "SQLite", "Supabase"] },
  { title: "Tools & Version Control", items: ["Git", "GitHub", "VSCode", "Google Colab"] },
];

// Desktop: 3 columns × 2 rows (percentages of the 1280×832 canvas).
const DESKTOP = {
  cols: [8.44, 37.11, 65.78],
  rows: [4.09, 51.2],
  perRow: 3,
  cardW: 22.5,
  cardH: 45.07,
  focus: { left: 27.19, top: 5.65, scale: 2.024 }, // exactly 2.024× the base card
};

// Narrow/portrait: 2 columns × 3 rows of smaller cards, focused card centered.
const COMPACT = {
  cols: [4, 52],
  rows: [3, 35, 67],
  perRow: 2,
  cardW: 44,
  cardH: 30,
  focus: { left: 6, top: 15, scale: 2 },
};

function useCompactLayout() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(max-aspect-ratio: 20/13)");
    const onChange = () => setCompact(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  return compact;
}

export function HallOfAlchemy() {
  const [focused, setFocused] = useState<number | null>(null);
  const compact = useCompactLayout();
  const layout = compact ? COMPACT : DESKTOP;

  const slot = (i: number) => ({
    left: layout.cols[i % layout.perRow] ?? 0,
    top: layout.rows[Math.floor(i / layout.perRow)] ?? 0,
  });

  const focusTransform = (i: number) => {
    const s = slot(i);
    const dx = ((layout.focus.left - s.left) / layout.cardW) * 100;
    const dy = ((layout.focus.top - s.top) / layout.cardH) * 100;
    return `translate(${dx}%, ${dy}%) scale(${layout.focus.scale})`;
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFocused(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main className="hall-stage">
      <div className="hall-canvas">
        <img className="hall-wall" src="/assets/hall-wall.png" alt="" draggable={false} />

        <button
          type="button"
          className={`hall-dim ${focused !== null ? "is-active" : ""}`}
          onClick={() => setFocused(null)}
          aria-label="Close the focused skill card"
          aria-hidden={focused === null}
          tabIndex={focused !== null ? 0 : -1}
        />

        <Link className="hall-map-link" to="/" aria-label="Back to the map">
          <span aria-hidden="true">←</span> back to the map
        </Link>

        {skills.map((skill, i) => {
          const isFocused = focused === i;
          const isHidden = focused !== null && !isFocused;
          return (
            <button
              key={skill.title}
              type="button"
              className={`hall-card ${isFocused ? "is-focused" : ""} ${isHidden ? "is-hidden" : ""}`}
              style={{
                left: `${slot(i).left}%`,
                top: `${slot(i).top}%`,
                width: `${layout.cardW}%`,
                height: `${layout.cardH}%`,
                transform: isFocused ? focusTransform(i) : undefined,
              }}
              onClick={() => setFocused(isFocused ? null : i)}
              aria-label={`${skill.title} skills`}
              aria-expanded={isFocused}
              aria-hidden={isHidden}
              tabIndex={isHidden ? -1 : 0}
            >
              <img src="/assets/hall-frame.png" alt="" draggable={false} />
              <div className="hall-panel">
                <div className="hall-panel-copy">
                  <h1>{skill.title}</h1>
                  <ul>
                    {skill.items.map((item) => (
                      <li key={item}>-{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </button>
          );
        })}

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className={`hall-close ${focused !== null ? "is-open" : ""}`}
          onClick={() => setFocused(null)}
          aria-label="Close the focused skill card"
          tabIndex={focused !== null ? 0 : -1}
        >
          <X aria-hidden="true" />
        </Button>
      </div>
    </main>
  );
}
