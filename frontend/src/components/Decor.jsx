import React from "react";

/* Decorative SVG vines + glowing ambient blobs used on auth screens */
export function FloralDecor({ side = "right" }) {
  return (
    <svg
      className={`absolute top-0 ${side === "right" ? "right-0" : "left-0"} w-[280px] h-[420px] pointer-events-none opacity-50 -z-0`}
      viewBox="0 0 280 420"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M260 -20 C220 80, 280 180, 230 280 C190 360, 260 400, 250 440"
        stroke="#C7C9D1"
        strokeWidth="1"
        fill="none"
      />
      <circle cx="245" cy="80" r="3.5" fill="#DAECB8" />
      <circle cx="226" cy="220" r="3" fill="#FAD8DF" />
      <circle cx="232" cy="340" r="2.5" fill="#AEDBE1" />
      <path
        d="M245 90 q-12 0 -10 14 q10 -2 10 -14 z"
        fill="#DAECB8"
        opacity="0.6"
      />
      <path
        d="M230 230 q-10 -2 -8 12 q10 -2 8 -12 z"
        fill="#FAD8DF"
        opacity="0.6"
      />
    </svg>
  );
}

export function AmbientGlows() {
  return (
    <>
      <div
        className="ambient-glow"
        style={{ top: "-20%", left: "-15%" }}
        aria-hidden="true"
      />
      <div
        className="ambient-glow pink"
        style={{ bottom: "-25%", right: "-10%" }}
        aria-hidden="true"
      />
    </>
  );
}

export function CornerLeaf({ position = "top-right" }) {
  const map = {
    "top-right": "top-0 right-0",
    "top-left": "top-0 left-0",
    "bottom-right": "bottom-0 right-0",
    "bottom-left": "bottom-0 left-0",
  };
  return (
    <svg
      className={`absolute ${map[position]} w-[200px] h-[200px] opacity-40 pointer-events-none`}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M180 0 C160 60, 200 100, 160 160 C140 180, 120 200, 100 200"
        stroke="#DAECB8"
        strokeWidth="1.2"
        fill="none"
      />
      <circle cx="170" cy="80" r="4" fill="#DAECB8" />
      <circle cx="148" cy="140" r="3" fill="#FAD8DF" />
    </svg>
  );
}
