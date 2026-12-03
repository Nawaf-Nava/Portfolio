"use client";

import { useState } from "react";

const AVATAR_SOURCES = [
  "https://unavatar.io/instagram/nawaf_navaa",
  "https://images.weserv.nl/?url=unavatar.io%2Finstagram%2Fnawaf_navaa",
];

export default function InstagramAvatar() {
  const [sourceIndex, setSourceIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  return (
    <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-neon-red bg-black/70 shadow-[0_0_12px_rgba(255,0,60,0.35)]">
      {!failed ? (
        <img
          src={AVATAR_SOURCES[sourceIndex]}
          alt="Nawaf Instagram profile picture"
          width={40}
          height={40}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
          onError={() => {
            if (sourceIndex < AVATAR_SOURCES.length - 1) {
              setSourceIndex((index) => index + 1);
            } else {
              setFailed(true);
            }
          }}
        />
      ) : (
        <span className="font-hack text-[10px] text-neon-red">NAVA</span>
      )}
    </span>
  );
}
