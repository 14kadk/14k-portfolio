"use client";
import { useState } from "react";
import Image from "next/image";

export function EditorialPortrait() {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="portrait-frame">
      <button
        type="button"
        className="portrait-trigger relative block aspect-square w-full overflow-hidden rounded-full cursor-pointer bg-bg-surface"
        onClick={() => setRevealed((v) => !v)}
        aria-label="Reveal portrait color"
        aria-pressed={revealed}
        data-revealed={revealed}
      >
        <Image
          src="/images/portrait.png"
          alt="Akbar Dwi Kurniawan"
          fill
          priority
          sizes="(max-width: 768px) 70vw, 420px"
          className="portrait-reveal object-cover object-[50%_35%]"
        />
      </button>
    </div>
  );
}
