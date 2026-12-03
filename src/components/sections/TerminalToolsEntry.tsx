"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Terminal, Command, Layers3 } from "lucide-react";

export default function TerminalToolsEntry() {
  return (
    <section
      id="terminal-tools"
      className="relative px-5 py-20 md:px-8"
      aria-labelledby="terminal-tools-title"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="group relative isolate overflow-hidden rounded-2xl border border-white/10 bg-[#090d13]/85"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,229,255,.055) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,.055) 1px, transparent 1px)",
              backgroundSize: "34px 34px",
              maskImage: "linear-gradient(90deg, black, transparent 85%)",
            }}
          />
          <div className="pointer-events-none absolute -right-24 -top-28 -z-10 h-80 w-80 rounded-full bg-neon-cyan/10 blur-3xl transition-colors duration-700 group-hover:bg-neon-red/15" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 -z-10 h-72 w-72 rounded-full bg-neon-red/10 blur-3xl" />

          <div className="grid items-center gap-10 p-7 sm:p-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-14 lg:p-14">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-neon-cyan/25 bg-neon-cyan/[0.06] px-3 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan shadow-[0_0_10px_rgba(0,229,255,.9)]" />
                <span className="font-hack text-[10px] uppercase tracking-[0.22em] text-neon-cyan">
                  Command-line collection
                </span>
              </div>

              <p className="mb-3 font-hack text-xs uppercase tracking-[0.3em] text-white/45">
                {"// Explore the toolkit"}
              </p>
              <h2
                id="terminal-tools-title"
                className="font-display text-3xl font-bold tracking-wide text-white sm:text-4xl lg:text-5xl"
              >
                Terminal <span className="neon-text-cyan">Tools</span>
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
                A dedicated library for command-line tools, utilities, and technical
                software, with organized information and documentation for every tool.
              </p>

              <Link
                href="/terminal-tools"
                className="glow-btn mt-8 inline-flex items-center gap-3 rounded-md border border-neon-red/70 bg-neon-red px-5 py-3 font-hack text-xs font-bold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(255,0,60,.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d13]"
              >
                Explore tools
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-5 rounded-2xl border border-neon-cyan/10 rotate-2" />
              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#05080d] shadow-[0_22px_70px_rgba(0,0,0,.45)]">
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.035] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-neon-red/90" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-neon-cyan/80" />
                  </div>
                  <span className="font-hack text-[10px] tracking-widest text-white/35">
                    NAWAF / TOOLKIT
                  </span>
                  <Terminal size={14} className="text-neon-cyan/70" />
                </div>

                <div className="space-y-5 p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-lg border border-neon-cyan/20 bg-neon-cyan/[0.07] text-neon-cyan">
                      <Command size={21} />
                    </div>
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        TOOL DIRECTORY
                      </p>
                      <p className="mt-1 font-hack text-[10px] text-white/35">
                        Browse • Discover • Learn
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 font-hack text-xs">
                    <p className="text-white/35">
                      <span className="text-neon-red">nawaf@toolkit</span>
                      <span className="text-white/35">:~$</span> explore --library
                    </p>
                    <div className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-neon-cyan">01 / TOOLS</span>
                        <Layers3 size={14} className="text-white/35" />
                      </div>
                      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-neon-red to-neon-cyan" />
                      </div>
                    </div>
                    <p className="text-white/45">
                      <span className="text-neon-red">nawaf@toolkit</span>
                      <span className="text-white/35">:~$</span>
                      <span className="ml-2 inline-block h-3 w-1.5 translate-y-0.5 bg-neon-cyan/80" />
                    </p>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-4 -right-3 h-16 w-16 rounded-full border border-neon-red/20" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
