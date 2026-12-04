"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { terminalTools } from "../../data/terminal-tools";

const palettes = [
  { a: "#00d5ff", b: "#1456a0", c: "rgba(0,213,255,.22)" },
  { a: "#ff315c", b: "#7a173e", c: "rgba(255,49,92,.22)" },
  { a: "#9b7bff", b: "#392078", c: "rgba(155,123,255,.22)" },
  { a: "#36e0a1", b: "#12684f", c: "rgba(54,224,161,.20)" },
  { a: "#ffb454", b: "#78401b", c: "rgba(255,180,84,.20)" },
];

function getMark(name: string) {
  return name === "Wireshark" ? "WS" : name === "Suricata" ? "S" : name === "Wazuh" ? "W" : name === "Snort" ? "Sn" : name === "Zeek" ? "Z" : name === "Trivy" ? "T" : name === "ClamAV" ? "C" : name === "osquery" ? "OS" : name.slice(0, 2).toUpperCase();
}

export default function TerminalToolsPage() {
  return (
    <main className="min-h-screen w-full overflow-hidden px-0 pb-24 pt-24 sm:pt-28">
      <div aria-label="Terminal tools library" className="mx-auto grid w-full max-w-[1180px] grid-cols-[repeat(2,170px)] justify-center justify-items-center gap-x-0 gap-y-0 px-0 sm:grid-cols-[repeat(3,200px)] sm:px-0 lg:grid-cols-[repeat(4,220px)]">
        {terminalTools.map((tool, index) => {
          const tone = palettes[index % palettes.length];
          return (
            <motion.div
              key={tool.slug}
              initial={{ opacity: 0, y: 24, scale: 0.92 }}
              animate={{ opacity: 1, y: index % 2 ? 94 : 0, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.055, ease: "easeOut" }}
              className="relative -mx-2 -mb-10 h-[230px] w-[190px] sm:-mx-4 sm:-mb-12 sm:h-[260px] sm:w-[216px] lg:h-[278px] lg:w-[232px]"
              style={{ zIndex: 10 + (index % 4) }}
            >
              <Link
                href={"/terminal-tools/" + tool.slug}
                aria-label={"Open " + tool.name + " details"}
                className="tool-hex group absolute inset-0 isolate flex flex-col items-center justify-center overflow-hidden px-8 pb-5 pt-8 text-center outline-none transition duration-500 hover:-translate-y-2 hover:scale-[1.045] focus-visible:ring-2 focus-visible:ring-cyan-300"
                style={{
                  clipPath: "polygon(25% 1%, 75% 1%, 100% 50%, 75% 99%, 25% 99%, 0 50%)",
                  background: "radial-gradient(circle at 50% 24%, " + tone.c + ", transparent 48%), linear-gradient(145deg, #182231 0%, #0b111b 58%, #101827 100%)",
                  filter: "drop-shadow(0 14px 22px rgba(0,0,0,.28))",
                }}
              >
                <span aria-hidden="true" className="pointer-events-none absolute inset-[2px] -z-10" style={{ clipPath: "polygon(25% 1%, 75% 1%, 100% 50%, 75% 99%, 25% 99%, 0 50%)", background: "linear-gradient(145deg, " + tone.a + " 0%, rgba(255,255,255,.10) 28%, rgba(255,255,255,.025) 65%, " + tone.b + " 100%)" }} />
                <span aria-hidden="true" className="pointer-events-none absolute inset-[3px] -z-10" style={{ clipPath: "polygon(25% 1%, 75% 1%, 100% 50%, 75% 99%, 25% 99%, 0 50%)", background: "radial-gradient(circle at 50% 20%, " + tone.c + ", transparent 52%), linear-gradient(155deg, #172333, #090f19 78%)" }} />
                <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[17%] h-24 w-24 -translate-x-1/2 rounded-full blur-2xl transition duration-500 group-hover:scale-150" style={{ background: tone.c }} />
                <span className="relative mb-4 flex h-[68px] w-[68px] items-center justify-center rounded-2xl border border-white/15 bg-black/25 shadow-[0_8px_28px_rgba(0,0,0,.3)] sm:h-[76px] sm:w-[76px]">
                  <span className="font-display text-2xl font-black tracking-tight sm:text-3xl" style={{ color: tone.a, textShadow: "0 0 24px " + tone.c }}>{getMark(tool.name)}</span>
                </span>
                <span className="relative font-display text-[17px] font-extrabold tracking-wide text-white drop-shadow sm:text-xl">{tool.name}</span>
                <span className="relative mt-2 line-clamp-2 max-w-[150px] text-[10px] leading-[1.55] text-slate-300/85 sm:text-[11px]">{tool.shortDescription}</span>
                <span className="relative mt-3 h-[2px] w-10 rounded-full transition-all duration-300 group-hover:w-16" style={{ background: tone.a, boxShadow: "0 0 12px " + tone.c }} />
              </Link>
            </motion.div>
          );
        })}
      </div>
      <style jsx>{`
        @media (min-width: 640px) {
          .tool-hex { transform-origin: center; }
        }
      `}</style>
    </main>
  );
}