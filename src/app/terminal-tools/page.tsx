"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Boxes,
  Code2,
  GitFork,
  Search,
  Terminal,
  Wrench,
  Layers3,
  ShieldCheck,
  BookOpen,
} from "lucide-react";

type CategoryId = "all" | "my-tools" | "modified" | "used";

const CATEGORIES: {
  id: CategoryId;
  title: string;
  subtitle: string;
  description: string;
  icon: typeof Terminal;
  accent: "red" | "cyan";
}[] = [
  {
    id: "my-tools",
    title: "My Tools",
    subtitle: "ORIGINAL DEVELOPMENT",
    description:
      "Command-line tools and utilities designed and built by Nawaf.",
    icon: Code2,
    accent: "red",
  },
  {
    id: "modified",
    title: "Modified Tools",
    subtitle: "OPEN-SOURCE EXTENSIONS",
    description:
      "Open-source projects that have been adapted, extended, or improved.",
    icon: GitFork,
    accent: "cyan",
  },
  {
    id: "used",
    title: "Used Tools",
    subtitle: "DAILY TOOLKIT",
    description:
      "External tools and utilities used across development and technical work.",
    icon: Wrench,
    accent: "red",
  },
];

const FILTERS: { id: CategoryId; label: string }[] = [
  { id: "all", label: "All tools" },
  { id: "my-tools", label: "My tools" },
  { id: "modified", label: "Modified" },
  { id: "used", label: "Used tools" },
];

export default function TerminalToolsPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const [search, setSearch] = useState("");

  const visibleCategories = useMemo(() => {
    const query = search.trim().toLowerCase();
    return CATEGORIES.filter((category) => {
      const matchesCategory =
        activeCategory === "all" || category.id === activeCategory;
      const matchesSearch =
        !query ||
        category.title.toLowerCase().includes(query) ||
        category.description.toLowerCase().includes(query) ||
        category.subtitle.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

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
                A curated library of command-line utilities, original projects,
                and technical tools used across development and cybersecurity.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 lg:self-auto">
              <Boxes size={19} className="text-neon-red" />
              <div>
                <p className="font-hack text-[10px] uppercase tracking-wider text-white/40">
                  Collection
                </p>
                <p className="text-sm font-semibold text-white">3 categories</p>
              </div>
            </div>
          </div>
        </motion.header>

        <section aria-label="Tool categories" className="mb-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-hack text-[10px] uppercase tracking-[0.2em] text-neon-red">
                Browse repository
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-white">
                Explore categories
              </h2>
            </div>
            <span className="font-hack text-[10px] uppercase tracking-wider text-white/35">
              03 / Collections
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {CATEGORIES.map((category, index) => {
              const Icon = category.icon;
              const selected = activeCategory === category.id;
              const cyan = category.accent === "cyan";
              return (
                <motion.button
                  key={category.id}
                  type="button"
                  onClick={() =>
                    setActiveCategory(selected ? "all" : category.id)
                  }
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  aria-pressed={selected}
                  className={`group relative min-h-56 overflow-hidden rounded-xl border p-6 text-left transition-all duration-300 hover:-translate-y-1 ${
                    selected
                      ? cyan
                        ? "border-neon-cyan/70 bg-neon-cyan/[0.08] shadow-[0_0_28px_rgba(0,229,255,0.12)]"
                        : "border-neon-red/70 bg-neon-red/[0.07] shadow-[0_0_28px_rgba(255,0,60,0.12)]"
                      : "border-white/10 bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.045]"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`rounded-lg border p-3 ${
                        cyan
                          ? "border-neon-cyan/25 bg-neon-cyan/10 text-neon-cyan"
                          : "border-neon-red/25 bg-neon-red/10 text-neon-red"
                      }`}
                    >
                      <Icon size={22} />
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-white/30 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                    />
                  </div>
                  <p
                    className={`mt-7 font-hack text-[9px] tracking-[0.18em] ${
                      cyan ? "text-neon-cyan/70" : "text-neon-red/70"
                    }`}
                  >
                    {category.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/45">
                    {category.description}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </section>

        <section aria-label="Tools library">
          <div className="mb-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-hack text-[10px] uppercase tracking-[0.2em] text-neon-cyan">
                Repository index
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-white">
                Tool library
              </h2>
            </div>

            <div className="relative w-full md:max-w-sm">
              <Search
                size={17}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/35"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search categories..."
                aria-label="Search tool categories"
                className="h-12 w-full rounded-lg border border-white/10 bg-white/[0.035] pl-11 pr-4 text-sm text-white outline-none transition-colors placeholder:text-white/30 focus:border-neon-cyan/50"
              />
            </div>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveCategory(filter.id)}
                aria-pressed={activeCategory === filter.id}
                className={`rounded-md border px-4 py-2 font-hack text-[10px] uppercase tracking-wider transition-colors ${
                  activeCategory === filter.id
                    ? "border-neon-red/60 bg-neon-red/10 text-white"
                    : "border-white/10 bg-white/[0.02] text-white/45 hover:border-white/25 hover:text-white/80"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {visibleCategories.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visibleCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    className="flex items-center gap-4 rounded-lg border border-white/10 bg-[#0b0d12]/75 p-4 text-left transition-colors hover:border-neon-cyan/35"
                  >
                    <div className="rounded-md bg-white/[0.05] p-3 text-neon-cyan">
                      <Icon size={19} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-white">{category.title}</p>
                      <p className="mt-1 truncate text-xs text-white/40">
                        {category.subtitle}
                      </p>
                    </div>
                    <ArrowUpRight size={16} className="text-white/35" />
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-white/10 bg-white/[0.02] px-6 py-12 text-center">
              <Search size={24} className="mx-auto text-white/30" />
              <p className="mt-4 text-sm font-semibold text-white">
                No matching categories
              </p>
              <p className="mt-2 text-xs text-white/40">
                Try another search term or reset the category filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActiveCategory("all");
                }}
                className="mt-5 rounded-md border border-neon-cyan/35 px-4 py-2 font-hack text-[10px] uppercase tracking-wider text-neon-cyan transition-colors hover:bg-neon-cyan/10"
              >
                Reset filters
              </button>
            </div>
          )}

          <div className="mt-8 rounded-xl border border-dashed border-white/15 bg-white/[0.015] p-7 sm:p-9">
            <div className="mx-auto max-w-xl text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-neon-red/25 bg-neon-red/[0.07] text-neon-red">
                <Layers3 size={22} />
              </div>
              <h3 className="mt-5 font-display text-base font-semibold text-white">
                The collection is being organized
              </h3>
              <p className="mt-3 text-sm leading-7 text-white/45">
                Tool entries will appear here after their names, sources,
                categories, and documentation have been verified. No placeholder
                tools or unverified project details are listed.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-[10px] text-white/35">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck size={13} className="text-neon-cyan" />
                  Verified sources
                </span>
                <span className="inline-flex items-center gap-2">
                  <BookOpen size={13} className="text-neon-red" />
                  README documentation
                </span>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="font-hack text-[9px] uppercase tracking-[0.16em] text-white/25">
            NAWAF / TERMINAL TOOLS / INDEX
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
