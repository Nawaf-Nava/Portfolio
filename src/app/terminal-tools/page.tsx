"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { terminalTools } from "../../data/terminal-tools";

const palettes = [
  { edge: "#00d9ff", glow: "rgba(0,217,255,.18)" },
  { edge: "#ff3e68", glow: "rgba(255,62,104,.17)" },
  { edge: "#9b83ff", glow: "rgba(155,131,255,.18)" },
  { edge: "#35dca5", glow: "rgba(53,220,165,.16)" },
];

function getMark(name: string) {
  return name === "Wireshark" ? "WS" : name === "Suricata" ? "S" : name === "Wazuh" ? "W" : name === "Snort" ? "Sn" : name === "Zeek" ? "Z" : name === "Trivy" ? "T" : name === "ClamAV" ? "C" : name === "osquery" ? "OS" : name.slice(0, 2).toUpperCase();
}

export default function TerminalToolsPage() {
  return (
    <main className="min-h-screen w-full overflow-hidden px-0 pb-24 pt-24 sm:pt-28">
      <div aria-label="Terminal tools library" className="honeycomb mx-auto grid w-fit grid-cols-[repeat(2,127.5px)] auto-rows-[147px] justify-center sm:grid-cols-[repeat(3,150px)] sm:auto-rows-[173.25px] lg:grid-cols-[repeat(4,165px)] lg:auto-rows-[190.5px]">
        {terminalTools.map((tool, index) => {
          const tone = palettes[index % palettes.length];
          return (
            <motion.div
              key={tool.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: index * 0.045, ease: "easeOut" }}
              className="hex-cell relative -ml-[21.25px] h-[196px] w-[170px] sm:-ml-[25px] sm:h-[231px] sm:w-[200px] lg:-ml-[27.5px] lg:h-[254px] lg:w-[220px]"
            >
              <Link
                href={"/terminal-tools/" + tool.slug}
                aria-label={"Open " + tool.name + " details"}
                className="tool-hex group absolute inset-0 isolate flex flex-col items-center justify-center overflow-hidden px-7 pb-4 pt-6 text-center outline-none transition duration-300 hover:brightness-125 focus-visible:ring-2 focus-visible:ring-cyan-300"
                style={{
                  clipPath: "polygon(25% 1%, 75% 1%, 100% 50%, 75% 99%, 25% 99%, 0 50%)",
                  background: "radial-gradient(circle at 50% 25%, " + tone.glow + ", transparent 49%), linear-gradient(145deg, #1b2939 0%, #101925 52%, #090f18 100%)",
                }}
              >
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ clipPath: "polygon(25% 1%, 75% 1%, 100% 50%, 75% 99%, 25% 99%, 0 50%)", background: "linear-gradient(145deg, " + tone.edge + " 0%, rgba(255,255,255,.16) 20%, rgba(255,255,255,.025) 58%, rgba(5,10,18,.8) 100%)" }} />
                <span aria-hidden="true" className="pointer-events-none absolute inset-[1.5px] -z-10" style={{ clipPath: "polygon(25% 1%, 75% 1%, 100% 50%, 75% 99%, 25% 99%, 0 50%)", background: "radial-gradient(circle at 50% 22%, " + tone.glow + ", transparent 52%), linear-gradient(155deg, #172434, #0a111b 80%)" }} />
                <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[15%] h-20 w-20 -translate-x-1/2 rounded-full blur-2xl transition duration-500 group-hover:scale-125" style={{ background: tone.glow }} />
                <span className="relative mb-3 flex h-[58px] w-[58px] items-center justify-center rounded-2xl border border-white/15 bg-[#080e17]/75 shadow-[0_8px_28px_rgba(0,0,0,.35)] sm:h-[66px] sm:w-[66px]">
                  {tool.logoUrl ? (
                    <img src={tool.logoUrl} alt={tool.name + " logo"} loading="lazy" className="h-9 w-9 object-contain drop-shadow-[0_0_12px_rgba(255,255,255,.18)] sm:h-11 sm:w-11" onError={(event) => { event.currentTarget.style.display = "none"; }} />
                  ) : (
                    <span className="font-display text-2xl font-black tracking-tight" style={{ color: tone.edge }}>{getMark(tool.name)}</span>
                  )}
                  <span aria-hidden="true" className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border border-[#0b121d]" style={{ background: tone.edge, boxShadow: "0 0 10px " + tone.glow }} />
                </span>
                <span className="relative font-display text-[17px] font-extrabold tracking-wide text-white drop-shadow sm:text-lg">{tool.name}</span>
                <span className="relative mt-2 line-clamp-2 max-w-[138px] text-[10px] leading-[1.5] text-slate-300/90 sm:text-[11px]">{tool.shortDescription}</span>
                <span className="relative mt-3 h-[2px] w-9 rounded-full transition-all duration-300 group-hover:w-14" style={{ background: tone.edge, boxShadow: "0 0 12px " + tone.glow }} />
              </Link>
            </motion.div>
          );
        })}
      </div>
      <style jsx>{`
        @media (max-width: 639px) {
          .hex-cell:nth-child(4n + 3),
          .hex-cell:nth-child(4n + 4) { transform: translateX(63.75px); }
        }
        @media (min-width: 640px) and (max-width: 1023px) {
          .hex-cell:nth-child(6n + 4),
          .hex-cell:nth-child(6n + 5),
          .hex-cell:nth-child(6n + 6) { transform: translateX(75px); }
        }
        @media (min-width: 1024px) {
          .hex-cell:nth-child(n + 5) { transform: translateX(82.5px); }
        }
      `}</style>
    </main>
  );
}
