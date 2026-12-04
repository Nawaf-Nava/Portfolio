import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, BookOpen, ExternalLink, Terminal } from "lucide-react";
import MarkdownReader from "../../../components/terminal-tools/MarkdownReader";
import { getTerminalTool } from "../../../data/terminal-tools";

interface ToolDetailsPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ToolDetailsPage({ params }: ToolDetailsPageProps) {
  const { slug } = await params;
  const tool = getTerminalTool(slug);

  if (!tool) notFound();

  const categoryLabel =
    tool.category === "my-tools"
      ? "MY TOOLS / ORIGINAL DEVELOPMENT"
      : tool.category === "modified"
        ? "MODIFIED TOOLS / OPEN-SOURCE EXTENSION"
        : tool.category === "used"
        ? "USED TOOLS / EXTERNAL TOOLKIT"
        : "EXTERNAL PROJECT / OPEN-SOURCE REPOSITORY";

  return (
    <main className="relative min-h-screen overflow-hidden px-5 pb-24 pt-32 md:px-8 md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 opacity-25" />
        <div className="absolute -top-40 left-1/2 h-[28rem] w-[42rem] -translate-x-1/2 rounded-full bg-neon-cyan/[0.06] blur-[120px]" />
        <div className="absolute right-[-10rem] top-[36rem] h-80 w-80 rounded-full bg-neon-red/[0.07] blur-[100px]" />
      </div>

      <div className="mx-auto w-full max-w-6xl">
        <Link
          href="/terminal-tools"
          className="mb-9 inline-flex items-center gap-2 font-hack text-[11px] uppercase tracking-[0.16em] text-white/50 transition-colors hover:text-neon-cyan"
        >
          <ArrowLeft size={14} />
          Back to tools library
        </Link>

        <header className="mb-8 border-b border-white/10 pb-8">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-neon-cyan/25 bg-neon-cyan/[0.06] px-3 py-1.5">
            <Terminal size={13} className="text-neon-cyan" />
            <span className="font-hack text-[10px] uppercase tracking-[0.18em] text-neon-cyan">
              {categoryLabel}
            </span>
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {tool.name}
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/55 sm:text-base">
            {tool.shortDescription}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-white/45">
            <span className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-3 py-2">
              <BookOpen size={14} className="text-neon-red" />
              README Documentation
            </span>
            <span className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-2">
              {tool.ownership}
            </span>
            {tool.repositoryUrl && (
              <a
                href={tool.repositoryUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-md border border-neon-cyan/25 px-3 py-2 text-neon-cyan transition-colors hover:bg-neon-cyan/[0.07]"
              >
                Source repository <ExternalLink size={13} />
              </a>
            )}
            {tool.sourceUrl && (
              <a
                href={tool.sourceUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-white/55 transition-colors hover:border-white/25 hover:text-white"
              >
                Official website <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        </header>

        <section className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0d12]/85">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.025] px-5 py-4">
            <div className="flex items-center gap-3">
              <BookOpen size={17} className="text-neon-cyan" />
              <h2 className="font-hack text-xs uppercase tracking-[0.16em] text-white">
                README.md
              </h2>
            </div>
            <span className="font-hack text-[9px] uppercase tracking-wider text-white/30">
              Tool documentation
            </span>
          </div>
          <div className="px-5 py-6 sm:px-8 sm:py-8">
            <MarkdownReader content={tool.readme} />
          </div>
        </section>

        <div className="mt-8 border-t border-white/10 pt-6">
          <Link
            href="/terminal-tools"
            className="inline-flex items-center gap-2 text-xs text-white/45 transition-colors hover:text-neon-cyan"
          >
            <ArrowLeft size={14} />
            Return to terminal tools
          </Link>
        </div>
      </div>
    </main>
  );
}
