import { useEffect, useState } from "react";

/*
 * OrientationGate — shows a "rotate your phone" overlay on narrow
 * coarse-pointer (touch) devices held in portrait. Desktop browsers
 * resized narrow are NOT gated (fine pointer).
 */

const QUERY =
  "(pointer: coarse) and (max-width: 900px) and (orientation: portrait)";

function useShouldGate(): boolean {
  const [gated, setGated] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(QUERY);
    const update = () => setGated(mql.matches);
    update();
    mql.addEventListener("change", update);
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    return () => {
      mql.removeEventListener("change", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  return gated;
}

export default function OrientationGate({
  children,
}: {
  children: React.ReactNode;
}) {
  const gated = useShouldGate();

  useEffect(() => {
    if (!gated) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [gated]);

  return (
    <>
      {children}
      {gated && (
        <div
          className="orientation-gate"
          role="alert"
          aria-live="polite"
          aria-label="Turn your device to explore the map"
        >
          <svg
            className="orientation-gate-icon"
            viewBox="0 0 64 96"
            width="72"
            height="108"
            aria-hidden="true"
          >
            <rect
              x="8"
              y="4"
              width="48"
              height="88"
              rx="8"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
            />
            <line
              x1="24"
              y1="84"
              x2="40"
              y2="84"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
          <h2 className="orientation-gate-title">
            Turn your device to explore the map
          </h2>
          <p className="orientation-gate-sub">Best experienced in landscape.</p>
        </div>
      )}
    </>
  );
}
