"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Search, Terminal, ShieldCheck } from "lucide-react";
import { terminalTools } from "../../data/terminal-tools";

const CATEGORY_LABELS = {
  "my-tools": "MY TOOLS",
  modified: "MODIFIED TOOL",
  used: "USED TOOL",
} as const;

export default function TerminalToolsPage() {
  const [search, setSearch] = useState("");

  const visibleTools = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return terminalTools;
    return terminalTools.filter((tool) =>
      [tool.name, tool.shortDescription, tool.ownership, CATEGORY_LABELS[tool.category]]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [search]);

  return (
    <main className="relative min-h-screen overflow-hidden px-5 pb-24 pt-32 md:px-8 md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 opacity-30" />
        <div className="absolute -top-40 left-1/2 h-[28rem] w-[42rem] -translate-x-1/2 rounded-full bg-neon-cyan/[0.07] blur-[120px]" />
        <div className="absolute right-[-10rem] top-[35rem] h-80 w-80 rounded-full bg-neon-red/[0.08] blur-[100px]" />
      </div>

      <div className="mx-auto w-full max-w-7xl">
        <Link
          href="/#terminal-tools"
          className="mb-10 inline-flex items-center gap-2 font-hack text-[11px] uppercase tracking-[0.16em] text-white/50 transition-colors hover:text-neon-cyan"
        >
          <ArrowLeft size={14} />
          Back to portfolio
        </Link>

        <motion.header
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative mb-12 border-b border-white/10 pb-10"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-neon-cyan/25 bg-neon-cyan/[0.06] px-3 py-1.5">
            <Terminal size={13} className="text-neon-cyan" />
            <span className="font-hack text-[10px] uppercase tracking-[0.2em] text-neon-cyan">
              Nawaf / Tool Repository
            </span>
          </div>

          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                TERMINAL <span className="neon-text-cyan">TOOLS</span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
                A visual library of command-line utilities, original projects,
                and technical tools used across development and cybersecurity.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start border-l-2 border-neon-red/70 pl-4 lg:self-auto">
              <div>
                <p className="font-hack text-[10px] uppercase tracking-wider text-white/40">
                  Total collection
                </p>
                <p className="text-2xl font-semibold tabular-nums text-white">
                  {String(terminalTools.length).padStart(2, "0")}
                  <span className="ml-2 text-xs font-normal text-white/35">TOOLS</span>
                </p>
              </div>
            </div>
          </div>
        </motion.header>

        <section aria-label="All terminal tools">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-hack text-[10px] uppercase tracking-[0.2em] text-neon-red">
                Honeycomb collection
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                All tools <span className="text-white/35">/</span>{" "}
                <span className="text-sm font-normal text-white/40">One library</span>
              </h2>
            </div>

            <div className="relative w-full sm:max-w-sm">
              <Search
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/35"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search all tools..."
                aria-label="Search all tools"
                className="h-12 w-full rounded-lg border border-white/10 bg-white/[0.035] pl-11 pr-4 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-neon-cyan/50"
              />
            </div>
          </div>

          {visibleTools.length > 0 ? (
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-1 gap-y-[-1.25rem] sm:gap-x-2">
              {visibleTools.map((tool, index) => (
                <motion.div
                  key={tool.slug}
                  initial={{ opacity: 0, scale: 0.88, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: index % 2 ? 34 : 0 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.045, 0.5) }}
                  className="relative h-[218px] w-[188px] shrink-0 sm:h-[250px] sm:w-[216px]"
                >
                  <Link
                    href={`/terminal-tools/${tool.slug}`}
                    aria-label={`Open ${tool.name} details`}
                    className="group absolute inset-0 overflow-hidden bg-[#10151d] text-left outline-none transition duration-300 hover:z-10 hover:scale-[1.045] focus-visible:ring-2 focus-visible:ring-neon-cyan"
                    style={{
                      clipPath:
                        "polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%)",
                      backgroundImage: tool.coverImage
                        ? `linear-gradient(180deg, rgba(5,8,14,.08) 5%, rgba(5,8,14,.88) 100%), url("${tool.coverImage}")`
                        : "linear-gradient(145deg, rgba(0,229,255,.14), transparent 42%), linear-gradient(25deg, rgba(255,0,60,.2), transparent 58%), #10151d",
                      backgroundPosition: "center",
                      backgroundSize: "cover",
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-[2px] opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        clipPath:
                          "polygon(25% 3%, 75% 3%, 100% 50%, 75% 97%, 25% 97%, 0 50%)",
                        background:
                          "linear-gradient(145deg, rgba(0,229,255,.18), transparent 38%, rgba(255,0,60,.16))",
                      }}
                    />
                    <span className="absolute inset-0 flex flex-col justify-end px-8 pb-10 sm:px-9 sm:pb-12">
                      <span className="mb-2 flex items-center justify-between gap-2">
                        <span className="font-hack text-[8px] tracking-[0.13em] text-neon-cyan sm:text-[9px]">
                          {CATEGORY_LABELS[tool.category]}
                        </span>
                        <ArrowUpRight
                          size={15}
                          className="shrink-0 text-white/55 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-neon-cyan"
                        />
                      </span>
                      <span className="line-clamp-2 font-display text-base font-bold leading-tight text-white sm:text-lg">
                        {tool.name}
                      </span>
                      <span className="mt-2 line-clamp-2 text-[10px] leading-4 text-white/60 sm:text-xs">
                        {tool.shortDescription}
                      </span>
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-2xl py-16 text-center">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center text-neon-cyan">
                <ShieldCheck size={30} />
              </div>
              <h3 className="font-display text-lg font-semibold text-white">
                {search ? "No matching tools" : "The tool library is being prepared"}
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-white/45">
                {search
                  ? "Try another search term."
                  : "Verified tools will appear here as individual hexagonal covers. Each cell opens its own details page and README. No sample or unverified tools are displayed."}
              </p>
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-5 text-xs text-neon-cyan transition-colors hover:text-white"
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </section>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-hack text-[9px] uppercase tracking-[0.16em] text-white/25">
            NAWAF / TERMINAL TOOLS / HONEYCOMB INDEX
          </p>
          <Link
            href="/#terminal-tools"
            className="inline-flex items-center gap-2 text-xs text-white/45 transition-colors hover:text-neon-cyan"
          >
            Return to main portfolio
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </main>
  );
}
