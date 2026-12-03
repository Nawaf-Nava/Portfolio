"use client";

import { useState } from "react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  speed?: number;
  reverse?: boolean;
  edgeColor?: string;
  duplicate?: boolean;
};

export default function Marquee({ children, speed = 40, reverse = false, edgeColor = "#0a0a0a", duplicate = true }: Props) {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={`relative ${duplicate ? "overflow-hidden" : "overflow-x-auto overscroll-x-contain snap-x snap-mandatory touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={duplicate ? undefined : { WebkitOverflowScrolling: "touch" }}
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-10"
        style={{ background: `linear-gradient(to right, ${edgeColor}, transparent)` }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-10"
        style={{ background: `linear-gradient(to left, ${edgeColor}, transparent)` }}
      />
      <div
        className={`flex w-max gap-6 ${duplicate ? "" : "px-5"} ${paused ? "animate-marquee-paused" : ""}`}
        style={{
          animation: duplicate ? `marquee-left ${speed}s linear infinite` : "none",
          animationDirection: reverse ? "reverse" : "normal",
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {children}
        {duplicate && children}
      </div>
    </div>
  );
}
