"use client";

import { Fragment, type ReactNode } from "react";

function renderInline(source: string): ReactNode[] {
  const tokenPattern = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  const parts = source.split(tokenPattern).filter(Boolean);

  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={index}
          className="rounded border border-neon-cyan/20 bg-neon-cyan/[0.07] px-1.5 py-0.5 font-hack text-[0.9em] text-neon-cyan"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }

    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (link) {
      return (
        <a
          key={index}
          href={link[2]}
          target="_blank"
          rel="noreferrer noopener"
          className="text-neon-cyan underline decoration-neon-cyan/30 underline-offset-4 hover:decoration-neon-cyan"
        >
          {link[1]}
        </a>
      );
    }

    return <Fragment key={index}>{part}</Fragment>;
  });
}

interface MarkdownReaderProps {
  content: string;
}

export default function MarkdownReader({ content }: MarkdownReaderProps) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (!line.trim()) {
      index += 1;
      continue;
    }

    const fence = line.match(/^\s*```([\w+-]*)\s*$/);
    if (fence) {
      const language = fence[1] || "text";
      const codeLines: string[] = [];
      index += 1;
      while (index < lines.length && !/^\s*```\s*$/.test(lines[index])) {
        codeLines.push(lines[index]);
        index += 1;
      }
      if (index < lines.length) index += 1;
      blocks.push(
        <div key={blocks.length} className="my-5 overflow-hidden rounded-lg border border-white/10 bg-[#07090d]">
          <div className="border-b border-white/10 px-4 py-2 font-hack text-[10px] uppercase tracking-wider text-neon-cyan/70">
            {language}
          </div>
          <pre className="overflow-x-auto p-4 text-xs leading-6 text-white/75 sm:text-sm">
            <code>{codeLines.join("\n")}</code>
          </pre>
        </div>
      );
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const className =
        level === 1
          ? "mt-9 mb-4 font-display text-2xl font-bold text-white"
          : level === 2
            ? "mt-8 mb-3 font-display text-xl font-semibold text-white"
            : level === 3
              ? "mt-6 mb-2 text-lg font-semibold text-white"
              : "mt-5 mb-2 text-base font-semibold text-white";
      blocks.push(
        <div key={blocks.length} className={className}>
          {renderInline(heading[2])}
        </div>
      );
      index += 1;
      continue;
    }

    if (/^\s*(---|\*\*\*|___)\s*$/.test(line)) {
      blocks.push(<hr key={blocks.length} className="my-7 border-white/10" />);
      index += 1;
      continue;
    }

    if (/^\s*>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (index < lines.length && /^\s*>\s?/.test(lines[index])) {
        quoteLines.push(lines[index].replace(/^\s*>\s?/, ""));
        index += 1;
      }
      blocks.push(
        <blockquote key={blocks.length} className="my-5 border-l-2 border-neon-red/60 bg-white/[0.025] px-5 py-3 text-sm leading-7 text-white/60">
          {quoteLines.map((quoteLine, quoteIndex) => (
            <p key={quoteIndex}>{renderInline(quoteLine)}</p>
          ))}
        </blockquote>
      );
      continue;
    }

    if (/^\s*[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\s*[-*+]\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*[-*+]\s+/, ""));
        index += 1;
      }
      blocks.push(
        <ul key={blocks.length} className="my-4 list-disc space-y-2 pl-6 text-sm leading-7 text-white/65 marker:text-neon-cyan">
          {items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item)}</li>)}
        </ul>
      );
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\s*\d+\.\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\s*\d+\.\s+/, ""));
        index += 1;
      }
      blocks.push(
        <ol key={blocks.length} className="my-4 list-decimal space-y-2 pl-6 text-sm leading-7 text-white/65 marker:text-neon-red">
          {items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item)}</li>)}
        </ol>
      );
      continue;
    }

    const paragraph: string[] = [];
    while (
      index < lines.length &&
      lines[index].trim() &&
      !/^#{1,4}\s+/.test(lines[index]) &&
      !/^\s*```/.test(lines[index]) &&
      !/^\s*>/.test(lines[index]) &&
      !/^\s*[-*+]\s+/.test(lines[index]) &&
      !/^\s*\d+\.\s+/.test(lines[index]) &&
      !/^\s*(---|\*\*\*|___)\s*$/.test(lines[index])
    ) {
      paragraph.push(lines[index]);
      index += 1;
    }
    blocks.push(
      <p key={blocks.length} className="my-3 text-sm leading-7 text-white/65">
        {renderInline(paragraph.join(" "))}
      </p>
    );
  }

  return <div className="min-w-0">{blocks}</div>;
}
