"use client";

import { useEffect, useRef, useState } from "react";
import { pads, type Pad } from "@/lib/drums";

const KEYS = "1234qwerasdfzxcv";

export function PadDeck() {
  const [last, setLast] = useState<Pad>();
  const [lit, setLit] = useState<Record<string, boolean>>({});
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  useEffect(() => {
    const running = timers.current;
    return () => Object.values(running).forEach(clearTimeout);
  }, []);

  const hit = (pad: Pad) => {
    pad.play();
    setLast(pad);
    setLit((now) => ({ ...now, [pad.id]: true }));
    clearTimeout(timers.current[pad.id]);
    timers.current[pad.id] = setTimeout(() => setLit((now) => ({ ...now, [pad.id]: false })), 140);
  };

  // Letter keys only play while a pad has focus, so they never clash with browser shortcuts.
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    const pad = event.key.length === 1 ? pads[KEYS.indexOf(event.key.toLowerCase())] : undefined;
    if (pad) hit(pad);
  };

  return (
    <div className="deck" role="group" aria-label="Playable drum pads" onKeyDown={onKeyDown}>
      <div className="lcd flex justify-between" aria-hidden="true">
        <span>{last ? `PAD ${last.id}` : "HIT A PAD"}</span>
        <span>{last?.name.toUpperCase()}</span>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2.5 sm:gap-3">
        {pads.map((pad) => (
          <button
            key={pad.id}
            type="button"
            className="pad"
            data-on={lit[pad.id] ?? false}
            // Mouse plays on press for tight timing; touch waits for the click so scrolling stays silent.
            onPointerDown={(event) => event.pointerType === "mouse" && event.button === 0 && hit(pad)}
            onClick={(event) => {
              const native = event.nativeEvent as PointerEvent;
              if (event.detail === 0 || native.pointerType !== "mouse") hit(pad);
            }}
          >
            {pad.name}
          </button>
        ))}
      </div>
      <p className="mt-4 hidden text-sm text-[#c5cbd0] pointer-fine:block">
        Click a pad, then play with keys 1–4, Q–R, A–F and Z–V.
      </p>
    </div>
  );
}
