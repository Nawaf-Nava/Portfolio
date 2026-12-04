"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Terminal } from "lucide-react";

const bannerImage =
  "https://raw.githubusercontent.com/Nawaf-Nava/Portfolio/master/file_00000000b1808211a43d3eb981a1e1a5.png";

export default function TerminalToolsEntry() {
  return (
    <section
      id="terminal-tools"
      className="px-5 py-12 md:px-8 md:py-16"
      aria-labelledby="terminal-tools-title"
    >
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="relative isolate flex min-h-[260px] items-center overflow-hidden rounded-2xl border border-white/10 bg-[#080b12] sm:min-h-[320px] lg:min-h-[380px]"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(4, 7, 13, .88) 0%, rgba(4, 7, 13, .58) 48%, rgba(4, 7, 13, .16) 100%), url("${bannerImage}")`,
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070c]/45 via-transparent to-[#05070c]/10"
          />

          <div className="relative z-10 max-w-2xl px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-neon-cyan/35 bg-black/45 px-3 py-1.5 backdrop-blur-sm">
              <Terminal size={13} className="text-neon-cyan" />
              <span className="font-hack text-[10px] uppercase tracking-[0.22em] text-neon-cyan">
                Command-line collection
              </span>
            </div>

            <h2
              id="terminal-tools-title"
              className="font-display text-3xl font-bold tracking-wide text-white sm:text-4xl lg:text-5xl"
            >
              Terminal <span className="neon-text-cyan">Tools</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
              Explore the command-line tools, utilities, and technical projects
              collected in one dedicated library.
            </p>

            <Link
              href="/terminal-tools"
              className="glow-btn mt-7 inline-flex items-center gap-3 rounded-md border border-neon-red/80 bg-neon-red px-5 py-3 font-hack text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_8px_30px_rgba(255,0,60,.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_26px_rgba(255,0,60,.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d13]"
            >
              Explore tools
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
