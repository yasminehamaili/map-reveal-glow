// TODO: Add the final artwork at these exact paths:
// /public/assets/tower-room.png
// /public/assets/tower-envelope.png
// /public/assets/tower-seal.png
// /public/assets/tower-parchment.png

import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

export function ScrivenersTower() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="tower-stage">
      <div className="tower-canvas">
        <video
          className="tower-room"
          src="/assets/tower-room.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        <div className="tower-dim" aria-hidden="true" />

        <Link className="tower-map-link" to="/" aria-label="Back to the map">
          <span aria-hidden="true">←</span> back to the map
        </Link>

        <button
          type="button"
          className={`tower-envelope ${isOpen ? "is-open" : ""}`}
          onClick={() => setIsOpen(true)}
          aria-label="Open the sealed letter"
          aria-expanded={isOpen}
          disabled={isOpen}
        >
          <img src="/assets/tower-envelope.png" alt="" draggable={false} />
          <img className="tower-seal" src="/assets/tower-seal.png" alt="" draggable={false} />
        </button>

        <button
          type="button"
          className={`tower-letter ${isOpen ? "is-open" : ""}`}
          onClick={() => setIsOpen(false)}
          aria-label="Close the letter"
          aria-hidden={!isOpen}
          tabIndex={isOpen ? 0 : -1}
        >
          <img src="/assets/tower-parchment.png" alt="" draggable={false} />
          <div className="tower-letter-copy">
            <h1>The Magic Behind the Screen</h1>
            <div className="tower-letter-body">
              <p>Greetings, traveler!</p>
              <p>
                I am Yasmine Hamaili, a 4th year student navigating the intricate magical
                pathways of network and telecommunications at ensticp.
              </p>
              <p>While my core studies focus on the invisible threads that connect our world.</p>
              <p>
                My true spellcasting lies at the intersection of full-stack web development,
                ui/ux design, and ai.
              </p>
            </div>
          </div>
        </button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className={`tower-close ${isOpen ? "is-open" : ""}`}
          onClick={() => setIsOpen(false)}
          aria-label="Close the letter"
          tabIndex={isOpen ? 0 : -1}
        >
          <X aria-hidden="true" />
        </Button>
      </div>
    </main>
  );
}