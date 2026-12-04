"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Binary,
  ClipboardCheck,
  FileSearch,
  Globe,
  LockKeyhole,
  Radar,
  ShieldPlus,
  Siren,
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
  nmap: Radar,
  ghidra: Binary,
  yara: FileSearch,
  falco: Siren,
  lynis: ClipboardCheck,
  testssl: LockKeyhole,
  nikto: Globe,
  openvas: ShieldPlus,
};

const palettes = [
  { edge: "#16dfff", glow: "rgba(22,223,255,.34)", soft: "rgba(22,223,255,.13)" },
  { edge: "#ff416d", glow: "rgba(255,65,109,.32)", soft: "rgba(255,65,109,.12)" },
  { edge: "#4aa8ff", glow: "rgba(74,168,255,.32)", soft: "rgba(74,168,255,.13)" },
  { edge: "#ff3158", glow: "rgba(255,49,88,.3)", soft: "rgba(255,49,88,.12)" },
];

export default function TerminalToolsPage() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden px-0 pb-28 pt-24 sm:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[620px] overflow-hidden">
        <div className="library-ambient library-ambient-cyan absolute left-[8%] top-16 h-72 w-72 rounded-full" />
        <div className="library-ambient library-ambient-red absolute right-[7%] top-28 h-80 w-80 rounded-full" />
        <div className="library-grid absolute inset-0 opacity-40" />
      </div>

      <header className="relative z-10 mx-auto mb-10 w-full max-w-5xl px-5 text-center sm:mb-14">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-4 py-2 font-hack text-[9px] tracking-[0.24em] text-cyan-100/80 shadow-[0_0_24px_rgba(0,217,255,.08)] sm:text-[10px]">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(0,217,255,.95)]" />
          NAVA // SECURITY TOOLKIT
        </div>
        <h1 className="font-display text-3xl font-black tracking-[0.08em] text-white drop-shadow-[0_0_22px_rgba(0,217,255,.18)] sm:text-5xl">
          TOOLS <span className="library-title-accent">LIBRARY</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-xs leading-6 text-slate-300/75 sm:text-sm">
          A curated collection of terminal and cybersecurity tools.
          Explore each tool to discover its capabilities and resources.
        </p>
        <div className="mx-auto mt-6 flex w-fit items-center gap-3 rounded-full border border-white/10 bg-[#080e17]/70 px-4 py-2 shadow-[0_8px_32px_rgba(0,0,0,.25)] backdrop-blur-md">
          <span className="font-hack text-[10px] tracking-[0.16em] text-slate-400">AVAILABLE TOOLS</span>
          <span className="h-4 w-px bg-white/15" />
          <span className="font-display text-sm font-bold text-cyan-200">{String(terminalTools.length).padStart(2, "0")}</span>
        </div>
      </header>

      <div
        aria-label="Terminal tools library"
        className="honeycomb relative z-10 grid w-full justify-center pb-28"
      >
        {terminalTools.map((tool, index) => {
          const tone = palettes[index % palettes.length];
          const ToolIcon = toolIcons[tool.slug] ?? ShieldCheck;

          return (
            <motion.div
              key={tool.slug}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.48, delay: index * 0.055, ease: "easeOut" }}
              className="hex-cell relative h-[129.9px] w-[150px] sm:h-[164.55px] sm:w-[190px] lg:h-[190.5px] lg:w-[220px]"
            >
              <Link
                href={"/terminal-tools/" + tool.slug}
                aria-label={"Open " + tool.name + " details"}
                className="tool-hex group absolute inset-0 isolate flex flex-col items-center justify-center overflow-hidden px-7 pb-4 pt-5 text-center outline-none transition duration-500 hover:brightness-125 focus-visible:ring-2 focus-visible:ring-cyan-300"
                style={{
                  clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0 50%)",
                  background: "linear-gradient(145deg, " + tone.edge + " 0%, rgba(255,255,255,.2) 13%, rgba(255,255,255,.035) 48%, rgba(5,10,18,.96) 100%)",
                  filter: "drop-shadow(0 0 9px " + tone.soft + ")",
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[1.5px] -z-10"
                  style={{
                    clipPath: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0 50%)",
                    background: "radial-gradient(circle at 50% 24%, " + tone.soft + ", transparent 48%), linear-gradient(155deg, #17283a 0%, #0c1725 48%, #080d16 100%)",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full blur-3xl transition duration-700 group-hover:scale-150 group-hover:opacity-100"
                  style={{ background: tone.glow, opacity: 0.55 }}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-[24%] top-[18%] h-px opacity-40"
                  style={{ background: "linear-gradient(90deg, transparent, " + tone.edge + ", transparent)", boxShadow: "0 0 14px " + tone.glow }}
                />
                <span
                  className="relative mb-3 flex h-[62px] w-[62px] items-center justify-center text-white transition duration-500 group-hover:-translate-y-1 group-hover:scale-110 sm:h-[72px] sm:w-[72px]"
                  style={{ color: tone.edge, filter: "drop-shadow(0 0 10px " + tone.glow + ") drop-shadow(0 0 24px " + tone.soft + ")" }}
                >
                  <ToolIcon aria-hidden="true" size={42} strokeWidth={1.65} />
                  <span
                    aria-hidden="true"
                    className="absolute right-0 top-1 h-2 w-2 rounded-full border border-[#0b121d]"
                    style={{ background: tone.edge, boxShadow: "0 0 12px " + tone.glow }}
                  />
                </span>
                <span className="relative font-display text-[16px] font-extrabold tracking-wide text-white drop-shadow sm:text-lg">
                  {tool.name}
                </span>
                <span className="relative mt-2 line-clamp-2 max-w-[142px] text-[10px] leading-[1.55] text-slate-200/75 sm:text-[11px]">
                  {tool.shortDescription}
                </span>
                <span
                  className="relative mt-3 flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-300 group-hover:scale-110"
                  style={{ borderColor: tone.edge + "66", color: tone.edge, background: tone.soft, boxShadow: "0 0 15px " + tone.soft }}
                >
                  <ArrowUpRight aria-hidden="true" size={13} />
                </span>
              </Link>
            </motion.div>
          );
        })}
      </div>

      <style jsx>{`
        .library-ambient {
          pointer-events: none;
          filter: blur(85px);
          opacity: .22;
        }
        .library-ambient-cyan {
          background: radial-gradient(circle, rgba(0,217,255,.42), transparent 68%);
        }
        .library-ambient-red {
          background: radial-gradient(circle, rgba(255,0,60,.32), transparent 68%);
        }
        .library-grid {
          background-image:
            linear-gradient(rgba(0,217,255,.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,217,255,.035) 1px, transparent 1px);
          background-size: 52px 52px;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
        }
        .library-title-accent {
          color: #8ceeff;
          text-shadow: 0 0 10px rgba(0,217,255,.55), 0 0 28px rgba(0,217,255,.22);
        }
        .tool-hex {
          transform: translateZ(0);
          will-change: filter;
        }
        .tool-hex:hover {
          filter: brightness(1.18) drop-shadow(0 0 16px rgba(0,217,255,.18));
        }
        /* Flat-top hexagons packed as a real staggered-row tessellation.
           Each row advances by 3/4 of the hex width; alternate rows shift
           by half that pitch so neighboring angled edges meet. */
        .honeycomb {
          --hex-pitch: 97.5px;
          grid-template-columns: repeat(3, var(--hex-pitch));
          grid-auto-rows: 112.58px;
          align-content: start;
          justify-items: start;
        }
        .hex-cell {
          width: 130px;
          height: 112.58px;
        }
        @media (max-width: 374px) {
          .honeycomb {
            --hex-pitch: 112.5px;
            grid-template-columns: repeat(2, var(--hex-pitch));
            grid-auto-rows: 129.9px;
          }
          .hex-cell {
            width: 150px;
            height: 129.9px;
          }
        }
        @media (min-width: 640px) {
          .honeycomb {
            --hex-pitch: 142.5px;
            grid-template-columns: repeat(3, var(--hex-pitch));
            grid-auto-rows: 164.55px;
          }
          .hex-cell {
            width: 190px;
            height: 164.55px;
          }
        }
        @media (min-width: 689px) {
          .honeycomb {
            grid-template-columns: repeat(4, var(--hex-pitch));
          }
        }
        @media (min-width: 1100px) {
          .honeycomb {
            --hex-pitch: 165px;
            grid-template-columns: repeat(5, var(--hex-pitch));
            grid-auto-rows: 190.5px;
          }
          .hex-cell {
            width: 220px;
            height: 190.5px;
          }
        }
        @media (min-width: 1128px) {
          .honeycomb {
            grid-template-columns: repeat(6, var(--hex-pitch));
          }
        }
        @media (min-width: 1536px) {
          .honeycomb {
            grid-template-columns: repeat(8, var(--hex-pitch));
          }
        }
        /* Offset complete alternate rows, not every cell after a column. */
        @media (max-width: 374px) {
          .hex-cell:nth-child(4n + 3),
          .hex-cell:nth-child(4n + 4) {
            translate: calc(var(--hex-pitch) / 2) 0;
          }
        }
        @media (min-width: 375px) and (max-width: 639px) {
          .hex-cell:nth-child(6n + 4),
          .hex-cell:nth-child(6n + 5),
          .hex-cell:nth-child(6n + 6) {
            translate: calc(var(--hex-pitch) / 2) 0;
          }
        }
        @media (min-width: 640px) and (max-width: 688px) {
          .hex-cell:nth-child(6n + 4),
          .hex-cell:nth-child(6n + 5),
          .hex-cell:nth-child(6n + 6) {
            translate: calc(var(--hex-pitch) / 2) 0;
          }
        }
        @media (min-width: 689px) and (max-width: 1099px) {
          .hex-cell:nth-child(8n + 5),
          .hex-cell:nth-child(8n + 6),
          .hex-cell:nth-child(8n + 7),
          .hex-cell:nth-child(8n + 8) {
            translate: calc(var(--hex-pitch) / 2) 0;
          }
        }
        @media (min-width: 1100px) and (max-width: 1127px) {
          .hex-cell:nth-child(10n + 6),
          .hex-cell:nth-child(10n + 7),
          .hex-cell:nth-child(10n + 8),
          .hex-cell:nth-child(10n + 9),
          .hex-cell:nth-child(10n + 10) {
            translate: calc(var(--hex-pitch) / 2) 0;
          }
        }
        @media (min-width: 1128px) and (max-width: 1535px) {
          .hex-cell:nth-child(12n + 7),
          .hex-cell:nth-child(12n + 8),
          .hex-cell:nth-child(12n + 9),
          .hex-cell:nth-child(12n + 10),
          .hex-cell:nth-child(12n + 11),
          .hex-cell:nth-child(12n + 12) {
            translate: calc(var(--hex-pitch) / 2) 0;
          }
        }
        @media (min-width: 1536px) {
          .hex-cell:nth-child(16n + 9),
          .hex-cell:nth-child(16n + 10),
          .hex-cell:nth-child(16n + 11),
          .hex-cell:nth-child(16n + 12),
          .hex-cell:nth-child(16n + 13),
          .hex-cell:nth-child(16n + 14),
          .hex-cell:nth-child(16n + 15),
          .hex-cell:nth-child(16n + 16) {
            translate: calc(var(--hex-pitch) / 2) 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .tool-hex, .tool-hex * { transition-duration: .01ms !important; }
        }
      `}</style>
    </main>
  );
}
