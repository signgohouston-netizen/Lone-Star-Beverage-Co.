"use client";

import { useEffect, useState } from "react";

/**
 * Full-bleed hero background: autoplaying (muted, looping) water-bottling-plant
 * video. Respects prefers-reduced-motion — those users get a static product
 * image background instead of an autoplaying video.
 */
export default function HeroMedia() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (reduced) {
    return (
      <div
        className="hero__bgvideo hero__bgvideo--static"
        role="img"
        aria-label="PureIQ alkaline water"
      />
    );
  }

  return (
    <video
      className="hero__bgvideo"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster="/images/pureiq-bottle.png"
      aria-hidden="true"
    >
      <source src="/videos/bottling.mp4" type="video/mp4" />
    </video>
  );
}
