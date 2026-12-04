"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  Bug,
  Eye,
  Network,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  TerminalSquare,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { terminalTools } from "../../data/terminal-tools";

const toolIcons: Record<string, LucideIcon> = {
  wazuh: ShieldCheck,
  wireshark: Network,
  suricata: Eye,
  zeek: Activity,
  snort: ShieldAlert,
  trivy: ScanSearch,
  clamav: Bug,
  osquery: TerminalSquare,
};

const palettes = [
  { edge: "#00d9ff", glow: "rgba(0,217,255,.2)" },
  { edge: "#ff3e68", glow: "rgba(255,62,104,.19)" },
  { edge: "#9b83ff", glow: "rgba(155,131,255,.2)" },
  { edge: "#35dca5", glow: "rgba(53,220,165,.18)" },
];

export default function TerminalToolsPage() {
  return (
    <main className="min-h-screen w-full overflow-hidden px-0 pb-24 pt-24 sm:pt-28">
      <div
        aria-label="Terminal tools library"
        className="honeycomb mx-auto grid w-fit grid-cols-[repeat(2,112.5px)] auto-rows-[129.9px] pr-[56.25px] sm:grid-cols-[repeat(3,142.5px)] sm:auto-rows-[164.55px] sm:pr-[71.25px] lg:grid-cols-[repeat(4,165px)] lg:auto-rows-[190.5px] lg:pr-[82.5px]"
      >
        {terminalTools.map((tool, index) => {
          const tone = palettes[index % palettes.length];
          const ToolIcon = toolIcons[tool.slug] ?? ShieldCheck;

          return (
            <motion.div
              key={tool.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: index * 0.045, ease: "easeOut" }}
              className="hex-cell relative h-[173.2px] w-[150px] sm:h-[219.4px] sm:w-[190px] lg:h-[254px] lg:w-[220px]"
            >
              <Link
                href={"/terminal-tools/" + tool.slug}
                aria-label={"Open " + tool.name + " details"}
                className="tool-hex group absolute inset-0 isolate flex flex-col items-center justify-center overflow-hidden px-7 pb-4 pt-5 text-center outline-none transition duration-300 hover:brightness-125 focus-visible:ring-2 focus-visible:ring-cyan-300"
                style={{
                  clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0 50%)",
                  background: "linear-gradient(145deg, " + tone.edge + " 0%, rgba(255,255,255,.13) 18%, rgba(255,255,255,.025) 58%, rgba(5,10,18,.9) 100%)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[1.5px] -z-10"
                  style={{
                    clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0 50%)",
                    background: "radial-gradient(circle at 50% 25%, " + tone.glow + ", transparent 52%), linear-gradient(155deg, #172434, #0a111b 82%)",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[15%] h-24 w-24 -translate-x-1/2 rounded-full blur-2xl transition duration-500 group-hover:scale-125"
                  style={{ background: tone.glow }}
                />
                <span
                  className="relative mb-3 flex h-[58px] w-[58px] items-center justify-center rounded-2xl border border-white/15 bg-[#080e17]/80 shadow-[0_8px_28px_rgba(0,0,0,.38)] sm:h-[66px] sm:w-[66px]"
                  style={{ color: tone.edge, boxShadow: "0 8px 28px rgba(0,0,0,.38), 0 0 22px " + tone.glow }}
                >
                  <ToolIcon aria-hidden="true" size={34} strokeWidth={1.8} />
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border border-[#0b121d]"
                    style={{ background: tone.edge, boxShadow: "0 0 10px " + tone.glow }}
                  />
                </span>
                <span className="relative font-display text-[17px] font-extrabold tracking-wide text-white drop-shadow sm:text-lg">
                  {tool.name}
                </span>
                <span className="relative mt-2 line-clamp-2 max-w-[138px] text-[10px] leading-[1.5] text-slate-300/90 sm:text-[11px]">
                  {tool.shortDescription}
                </span>
                <span
                  className="relative mt-3 h-[2px] w-9 rounded-full transition-all duration-300 group-hover:w-14"
                  style={{ background: tone.edge, boxShadow: "0 0 12px " + tone.glow }}
                />
              </Link>
            </motion.div>
          );
        })}
      </div>
      <style jsx>{`
        /* Each row advances by 75% of a hexagon's width and height.
           Alternate rows move by half that horizontal pitch: a true honeycomb. */
        @media (max-width: 639px) {
          .hex-cell:nth-child(4n + 3),
          .hex-cell:nth-child(4n + 4) { transform: translateX(56.25px); }
        }
        @media (min-width: 640px) and (max-width: 1023px) {
          .hex-cell:nth-child(6n + 4),
          .hex-cell:nth-child(6n + 5),
          .hex-cell:nth-child(6n + 6) { transform: translateX(71.25px); }
        }
        @media (min-width: 1024px) {
          .hex-cell:nth-child(n + 5) { transform: translateX(82.5px); }
        }
      `}</style>
    </main>
  );
}
