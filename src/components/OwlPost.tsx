import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

const art = (name: string) => `/assets/post/${name}.webp`;
const random = (min: number, max: number) => min + Math.random() * (max - min);

export function OwlPost() {
  const [caught, setCaught] = useState(false);
  const orb = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const position = useRef({ x: 50, y: 45 });

  useEffect(() => {
    if (caught || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mouse = { x: -999, y: -999 };
    let target = { x: random(15, 85), y: random(20, 80) };
    let last = performance.now();
    let frame = 0;
    const move = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const p = position.current;
      const near =
        Math.hypot(mouse.x - (p.x / 100) * innerWidth, mouse.y - (p.y / 100) * innerHeight) < 160;
      const dx = target.x - p.x;
      const dy = target.y - p.y;
      const d = Math.hypot(dx, dy);
      // Slower near the cursor, so it can be caught.
      const step = (near ? 8 : 28) * dt;
      if (d <= step) target = { x: random(15, 85), y: random(20, 80) };
      else {
        p.x += (dx / d) * step;
        p.y += (dy / d) * step;
      }
      if (orb.current) {
        orb.current.style.left = `${p.x}%`;
        orb.current.style.top = `${p.y}%`;
      }
      frame = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
    };
  }, [caught]);

  // Let the ball open before the letter appears.
  useEffect(() => {
    if (!caught) return;
    const timer = setTimeout(() => dialog.current?.showModal(), 900);
    return () => clearTimeout(timer);
  }, [caught]);

  return (
    <main className="post-stage">
      <Link className="hall-map-link" to="/" aria-label="Back to the map">
        <span aria-hidden="true">←</span> back to the map
      </Link>

      <button
        ref={orb}
        type="button"
        className={`post-orb ${caught ? "is-open" : ""}`}
        style={{ left: `${position.current.x}%`, top: `${position.current.y}%` }}
        onClick={() => setCaught(true)}
        aria-label="Catch the ball to open the letter"
      >
        <img className="post-wing is-left" src={art("wing")} alt="" />
        <img className="post-wing is-right" src={art("wing")} alt="" />
        <img className="post-ball" src={art("ball")} alt="" />
        <img className="post-half is-top" src={art("top")} alt="" />
        <img className="post-half is-bottom" src={art("bottom")} alt="" />
      </button>

      <button type="button" className="post-skip" onClick={() => setCaught(true)}>
        Open the letter
      </button>

      <dialog ref={dialog} className="post-letter" onClose={() => setCaught(false)}>
        <h1>Yasmine Hamaili</h1>
        <h2>Network &amp; Telecom Student | Web Developer</h2>
        <p>
          I study networks and telecommunications at ENSTICP in Algiers, and I love building things
          for the web and with AI. I co-founded RADIOVA, where we use computer vision to help
          dentists read X-rays. I like turning ideas into tools people actually use.
        </p>
        <nav>
          <a href="mailto:yasmine.hamaili@gmail.com">yasmine.hamaili@gmail.com</a>
          <a href="https://github.com/yasminehamaili" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/yasmine-hamaili/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="/Yasmine_Hamaili_CV.pdf" download>
            Download CV
          </a>
        </nav>
        <button type="button" onClick={() => dialog.current?.close()}>
          Close
        </button>
      </dialog>
    </main>
  );
}
