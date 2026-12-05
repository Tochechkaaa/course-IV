"use client";

import { useRef, useState } from "react";
import styles from "./Hero.module.scss";

type Props = { id: string };

// Браузери дозволяють автозапуск лише без звуку, тож відео стартує беззвучно,
// а кнопка (або клік по відео) вмикає/вимикає звук через YouTube IFrame API.
export function HeroVideo({ id }: Props) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [muted, setMuted] = useState(true);
  const [restarted, setRestarted] = useState(false);

  const src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&playsinline=1&rel=0&controls=0&disablekb=1&enablejsapi=1`;

  const command = (func: string, args: unknown[] = []) => {
    frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "*");
  };

  const toggle = () => {
    if (muted) {
      // Перше ввімкнення звуку — з початку ролика, щоб не почути його з середини.
      if (!restarted) {
        command("seekTo", [0, true]);
        setRestarted(true);
      }
      command("unMute");
      command("setVolume", [100]);
      command("playVideo");
    } else {
      command("mute");
    }
    setMuted(!muted);
  };

  return (
    <>
      <iframe ref={frame} src={src} title="Відео про курс IV-терапії" allow="autoplay; encrypted-media" tabIndex={-1} />
      <button type="button" className={styles.videoLink} onClick={toggle} aria-label={muted ? "Увімкнути звук" : "Вимкнути звук"} />
      <button type="button" className={styles.sound} onClick={toggle} aria-pressed={!muted}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" />
          {muted ? (
            <>
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </>
          ) : (
            <>
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M19 5a10 10 0 0 1 0 14" />
            </>
          )}
        </svg>
        {muted ? "Увімкнути звук" : "Вимкнути звук"}
      </button>
    </>
  );
}
