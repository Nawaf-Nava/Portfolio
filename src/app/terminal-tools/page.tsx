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
      <div aria-label="Terminal tools library" className="honeycomb mx-auto grid w-fit grid-flow-col grid-rows-[repeat(4,196px)] auto-cols-[127.5px] justify-center">
        {terminalTools.map((tool, index) => {
          const tone = palettes[index % palettes.length];
          return (
            <motion.div
              key={tool.slug}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.05, ease: "easeOut" }}
              className="hex-cell relative -ml-[21.25px] h-[196px] w-[170px]"
            >
              <Link
                href={"/terminal-tools/" + tool.slug}
                aria-label={"Open " + tool.name + " details"}
                className="tool-hex group absolute inset-0 isolate flex flex-col items-center justify-center overflow-hidden px-7 pb-4 pt-6 text-center outline-none transition duration-300 hover:brightness-125 focus-visible:ring-2 focus-visible:ring-cyan-300"
                style={{
                  clipPath: "polygon(25% 1%, 75% 1%, 100% 50%, 75% 99%, 25% 99%, 0 50%)",
                  background: "radial-gradient(circle at 50% 24%, " + tone.c + ", transparent 48%), linear-gradient(145deg, #182231 0%, #0b111b 58%, #101827 100%)",
                }}
              >
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ clipPath: "polygon(25% 1%, 75% 1%, 100% 50%, 75% 99%, 25% 99%, 0 50%)", background: "linear-gradient(145deg, " + tone.a + " 0%, rgba(255,255,255,.12) 28%, rgba(255,255,255,.025) 65%, " + tone.b + " 100%)" }} />
                <span aria-hidden="true" className="pointer-events-none absolute inset-[2px] -z-10" style={{ clipPath: "polygon(25% 1%, 75% 1%, 100% 50%, 75% 99%, 25% 99%, 0 50%)", background: "radial-gradient(circle at 50% 20%, " + tone.c + ", transparent 52%), linear-gradient(155deg, #172333, #090f19 78%)" }} />
                <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[17%] h-20 w-20 -translate-x-1/2 rounded-full blur-2xl" style={{ background: tone.c }} />
                <span className="relative mb-3 flex h-[58px] w-[58px] items-center justify-center rounded-2xl border border-white/15 bg-black/25 shadow-[0_8px_28px_rgba(0,0,0,.3)]">
                  <span className="font-display text-2xl font-black tracking-tight" style={{ color: tone.a, textShadow: "0 0 24px " + tone.c }}>{getMark(tool.name)}</span>
                </span>
                <span className="relative font-display text-[17px] font-extrabold tracking-wide text-white drop-shadow">{tool.name}</span>
                <span className="relative mt-2 line-clamp-2 max-w-[138px] text-[10px] leading-[1.5] text-slate-300/90">{tool.shortDescription}</span>
                <span className="relative mt-3 h-[2px] w-9 rounded-full" style={{ background: tone.a, boxShadow: "0 0 12px " + tone.c }} />
              </Link>
            </motion.div>
          );
        })}
      </div>
      <style jsx>{`
        @media (min-width: 640px) {
          .honeycomb {
            grid-template-rows: repeat(3, 231px);
            grid-auto-columns: 150px;
          }
          .hex-cell {
            width: 200px;
            height: 231px;
            margin-left: -25px;
          }
          .hex-cell:nth-child(n + 4):nth-child(-n + 6) {
            transform: translateY(115.5px);
          }
        }
        @media (max-width: 639px) {
          .hex-cell:nth-child(n + 5) {
            transform: translateY(98px);
          }
        }
        @media (min-width: 1024px) {
          .honeycomb {
            grid-template-rows: repeat(2, 254px);
            grid-auto-columns: 165px;
          }
          .hex-cell {
            width: 220px;
            height: 254px;
            margin-left: -27.5px;
          }
          .hex-cell:nth-child(4n + 3),
          .hex-cell:nth-child(4n + 4) {
            transform: translateY(127px);
          }
        }
      `}</style>
    </main>
  );
}
