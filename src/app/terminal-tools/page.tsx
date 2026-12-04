"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { terminalTools } from "../../data/terminal-tools";

export default function TerminalToolsPage() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#070a10] px-0 pb-20 pt-24 sm:pt-28">
      <div
        aria-label="Terminal tools library"
        className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center justify-center gap-0 px-2 sm:px-6"
      >
        {terminalTools.map((tool, index) => (
          <motion.div
            key={tool.slug}
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1, y: index % 2 === 0 ? 0 : 54 }}
            transition={{ duration: 0.42, delay: Math.min(index * 0.045, 0.5) }}
            className="relative -mx-5 -my-7 h-[220px] w-[190px] shrink-0 sm:-mx-6 sm:-my-8 sm:h-[258px] sm:w-[224px]"
          >
            <Link
              href={"/terminal-tools/" + tool.slug}
              aria-label={"Open " + tool.name + " details"}
              className="group absolute inset-0 overflow-hidden bg-[#10151d] text-left outline-none transition duration-300 hover:z-10 hover:scale-[1.045] focus-visible:ring-2 focus-visible:ring-neon-cyan"
              style={{
                clipPath: "polygon(25% 2%, 75% 2%, 100% 50%, 75% 98%, 25% 98%, 0 50%)",
                backgroundImage: tool.coverImage
                  ? "linear-gradient(180deg, rgba(5,8,14,.06) 4%, rgba(5,8,14,.9) 100%), url(\"" + tool.coverImage + "\")"
                  : "linear-gradient(145deg, rgba(0,229,255,.18), transparent 42%), linear-gradient(25deg, rgba(255,0,60,.22), transparent 58%), #10151d",
                backgroundPosition: "center",
                backgroundSize: "cover",
              }}
            >
              <span aria-hidden="true" className="absolute inset-0 opacity-70 transition-opacity duration-300 group-hover:opacity-100" style={{ clipPath: "polygon(25% 2%, 75% 2%, 100% 50%, 75% 98%, 25% 98%, 0 50%)", background: "linear-gradient(145deg, rgba(0,229,255,.16), transparent 38%, rgba(255,0,60,.18))" }} />
              <span className="absolute inset-0 flex flex-col justify-end px-8 pb-10 sm:px-9 sm:pb-12">
                <span className="font-display text-base font-bold leading-tight text-white drop-shadow-lg sm:text-lg">{tool.name}</span>
                <span className="mt-2 line-clamp-2 text-[10px] leading-4 text-white/70 drop-shadow sm:text-xs">{tool.shortDescription}</span>
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </main>
  );
}