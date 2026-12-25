"use client";

import { useEffect, useRef, useState } from "react";

const file = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/song.mp3`;

/** Plays the site's own track. Nothing downloads or plays until it is pressed. */
export function Song() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const pause = () => document.hidden && audio.current?.pause();
    document.addEventListener("visibilitychange", pause);
    return () => document.removeEventListener("visibilitychange", pause);
  }, []);

  const toggle = () => {
    const track = audio.current!;
    if (!track.paused) return track.pause();
    track.volume = 0.6;
    track.play().catch(() => setPlaying(false));
  };

  return (
    <>
      <audio ref={audio} src={file} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" onClick={toggle} aria-label={playing ? "Pause the song" : "Play the song"} title={playing ? "Pause the song" : "Play the song"}
        className={`${playing ? "fixed" : "absolute md:fixed"} top-[max(14px,env(safe-area-inset-top))] right-3.5 z-20 grid size-11 place-items-center rounded-full border border-line bg-card text-ink shadow-[0_6px_20px_rgb(10_26_58/.18)] active:scale-95`}>
        {playing
          ? <span aria-hidden="true" className="flex h-4 items-end gap-[3px]">{[0, 1, 2, 3].map((i) => <i key={i} className="bar h-full w-[3px] rounded-full bg-acc" style={{ animationDelay: `${-i * 0.27}s` }} />)}</span>
          : <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></svg>}
      </button>
    </>
  );
}
