"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { audioTime, pads, playAt, starterBeat, STEPS, type Pad, type Pattern } from "@/lib/drums";

const KEYS = "1234qwerasdfzxcv";
const KICK = pads.find((pad) => pad.id === "A01")!;
const TEMPO = { min: 60, max: 140, step: 4, start: 88 };
const LOOKAHEAD = 0.12; // seconds of sound queued ahead, so a busy page can't make the beat stumble
const SWING = 0.18; // how late the off-beat steps land, as a share of one step

export function PadDeck() {
  const [chosen, setChosen] = useState<Pad>(KICK);
  const [touched, setTouched] = useState(false);
  const [lit, setLit] = useState<Record<string, boolean>>({});
  const [pattern, setPattern] = useState<Pattern>(starterBeat);
  const [tempo, setTempo] = useState(TEMPO.start);
  const [playing, setPlaying] = useState(false);
  const [now, setNow] = useState<number>();
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  // The running loop reads these, so edits are heard without restarting it.
  const live = useRef({ pattern, tempo });

  useEffect(() => {
    live.current = { pattern, tempo };
  }, [pattern, tempo]);

  useEffect(() => {
    const running = timers.current;
    return () => Object.values(running).forEach(clearTimeout);
  }, []);

  const flash = useCallback((id: string) => {
    setLit((current) => ({ ...current, [id]: true }));
    clearTimeout(timers.current[id]);
    timers.current[id] = setTimeout(() => setLit((current) => ({ ...current, [id]: false })), 140);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const queued = new Set<ReturnType<typeof setTimeout>>();
    let step = 0;
    let next = audioTime() + 0.06;

    const queue = () => {
      const time = audioTime();
      while (next < time + LOOKAHEAD) {
        const length = 60 / live.current.tempo / 4;
        const at = next + (step % 2 ? length * SWING : 0);
        const current = step;
        const hits = pads.filter((pad) => live.current.pattern[pad.id]?.includes(current));
        hits.forEach((pad) => playAt(pad, at));
        const timer = setTimeout(() => {
          queued.delete(timer);
          setNow(current);
          hits.forEach((pad) => flash(pad.id));
        }, (at - time) * 1000);
        queued.add(timer);
        next += length;
        step = (step + 1) % STEPS;
      }
    };
    const stopWhenHidden = () => document.hidden && setPlaying(false);

    queue();
    const loop = setInterval(queue, 25);
    document.addEventListener("visibilitychange", stopWhenHidden);
    return () => {
      clearInterval(loop);
      queued.forEach(clearTimeout);
      document.removeEventListener("visibilitychange", stopWhenHidden);
      setNow(undefined);
    };
  }, [playing, flash]);

  const hit = (pad: Pad) => {
    pad.play();
    setChosen(pad);
    setTouched(true);
    flash(pad.id);
  };

  // Letter keys only play while the sampler has focus, so they never clash with browser shortcuts.
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
    const pad = event.key.length === 1 ? pads[KEYS.indexOf(event.key.toLowerCase())] : undefined;
    if (pad) hit(pad);
  };

  const togglePlay = () => {
    audioTime(); // wakes the audio engine inside the click, which browsers require
    setTouched(true);
    setPlaying(!playing);
  };

  const steps = pattern[chosen.id] ?? [];
  const toggleStep = (step: number) =>
    setPattern({ ...pattern, [chosen.id]: steps.includes(step) ? steps.filter((s) => s !== step) : [...steps, step] });

  const isEmpty = Object.values(pattern).every((list) => list.length === 0);
  const changeTempo = (by: number) => setTempo(Math.min(TEMPO.max, Math.max(TEMPO.min, tempo + by)));

  return (
    <div className="deck" role="group" aria-label="Playable drum pads and beat maker" onKeyDown={onKeyDown}>
      <div className="lcd flex justify-between" aria-hidden="true">
        <span>{touched ? chosen.name.toUpperCase() : "HIT A PAD"}</span>
        <span>{tempo} BPM</span>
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

      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" className="deck-btn flex-1 border-accent bg-accent text-on-accent" onClick={togglePlay}>
          {playing ? "Stop" : "Play beat"}
        </button>
        <button type="button" className="deck-btn" onClick={() => changeTempo(-TEMPO.step)} aria-label="Slower">
          −
        </button>
        <button type="button" className="deck-btn" onClick={() => changeTempo(TEMPO.step)} aria-label="Faster">
          +
        </button>
        <button type="button" className="deck-btn" onClick={() => setPattern(isEmpty ? starterBeat : {})}>
          {isEmpty ? "Reset" : "Clear"}
        </button>
        <span role="status" className="sr-only">
          {touched ? `${tempo} beats per minute` : ""}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-8 gap-1.5" role="group" aria-label={`${chosen.name} steps`}>
        {Array.from({ length: STEPS }, (_, step) => (
          <button
            key={step}
            type="button"
            className="step"
            aria-label={`Step ${step + 1}`}
            aria-pressed={steps.includes(step)}
            data-now={now === step}
            onClick={() => toggleStep(step)}
          />
        ))}
      </div>
      <p className="mt-3 text-sm">
        Steps for <strong className="font-semibold">{chosen.name}</strong>. Hit another pad to change its steps.
        <span className="hidden pointer-fine:block">Keys 1–4, Q–R, A–F and Z–V play the pads too.</span>
      </p>
    </div>
  );
}
