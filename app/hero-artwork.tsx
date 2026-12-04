"use client";

import { useRef, type PointerEvent } from "react";

export default function HeroArtwork() {
  const artwork = useRef<HTMLDivElement>(null);

  function followPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" ||
        !window.matchMedia("(prefers-reduced-motion: no-preference) and (any-hover: hover)").matches) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;

    artwork.current?.style.setProperty("--sno-rotate-x", `${-vertical * 16}deg`);
    artwork.current?.style.setProperty("--sno-rotate-y", `${horizontal * 20}deg`);
  }

  function resetPointer() {
    artwork.current?.style.removeProperty("--sno-rotate-x");
    artwork.current?.style.removeProperty("--sno-rotate-y");
  }

  return (
    <div className="snoHeroArt" aria-hidden="true"
      onPointerMove={followPointer} onPointerLeave={resetPointer} onPointerCancel={resetPointer}>
      <div className="snoHeroOrbit" />
      <div className="snoHeroShadow" />
      <div className="snoHeroObject" ref={artwork}>
        <div className="snoHeroVolume" />
      </div>
    </div>
  );
}
