import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Marquee from "@/components/ui/Marquee";
import { getYoutubeChannelData } from "@/lib/youtube";

const INSTAGRAM_PROFILE = "https://www.instagram.com/nawaf_navaa/";

const COVERS = [
  { number: "01", title: "REEL 01", subtitle: "CYBER CONTENT", tag: "NAVA / INSTAGRAM", image: "/images/instagram/reel-01.gif", accent: "red", code: "01 // PLAY" },
  { number: "02", title: "REEL 02", subtitle: "CYBER CONTENT", tag: "NAVA / INSTAGRAM", image: "/images/instagram/reel-02.gif", accent: "cyan", code: "02 // PLAY" },
  { number: "03", title: "REEL 03", subtitle: "CYBER CONTENT", tag: "NAVA / INSTAGRAM", image: "/images/instagram/reel-03.gif", accent: "red", code: "03 // PLAY" },
];

export default async function Instagram() {
  const { avatarUrl } = await getYoutubeChannelData();

  return (
    <section id="instagram" className="relative bg-transparent px-5 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Short Form / Instagram" title="Instagram Reels" accent="red" />
          <a href={INSTAGRAM_PROFILE} target="_blank" rel="noopener noreferrer" aria-label="Visit Nawaf Instagram profile" className="inline-flex items-center gap-3 self-start rounded-full border border-neon-red/35 bg-black/30 px-3 py-2 text-xs font-hack tracking-wider text-white/80 transition-all hover:border-neon-red hover:text-white md:mb-4">
            {avatarUrl ? (
              <Image
                src={avatarUrl}
                alt="Nawaf YouTube channel"
                width={44}
                height={44}
                unoptimized
                className="h-11 w-11 rounded-full border-2 border-neon-red object-cover shadow-[0_0_12px_rgba(255,0,60,0.35)]"
              />
            ) : (
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-neon-red text-[10px] text-neon-red">NAWAF</span>
            )}
            <span>@nawaf_navaa</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="relative left-1/2 w-screen -translate-x-1/2 md:left-auto md:w-full md:translate-x-0">
        <Marquee speed={34} edgeColor="#0a0d10">
          {COVERS.map((cover) => {
            const isRed = cover.accent === "red";
            return (
              <a key={cover.number} href={INSTAGRAM_PROFILE} target="_blank" rel="noopener noreferrer" aria-label={`Open Nawaf Instagram profile from Reel ${cover.number}`} className={`group relative isolate aspect-[3/4] w-[200px] shrink-0 overflow-hidden rounded-xl border bg-[#080b10] transition-all duration-300 hover:-translate-y-1 sm:w-[220px] ${isRed ? "border-neon-red/35 hover:border-neon-red/80 hover:shadow-[0_12px_34px_rgba(255,0,60,0.2)]" : "border-neon-cyan/35 hover:border-neon-cyan/80 hover:shadow-[0_12px_34px_rgba(0,229,255,0.18)]"}`}>
                <img src={cover.image} alt={`Animated cover for Instagram Reel ${cover.number}`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/5 to-black/90" />
                <div className={`pointer-events-none absolute inset-0 opacity-25 ${isRed ? "bg-[radial-gradient(circle_at_85%_15%,rgba(255,0,60,0.48),transparent_42%)]" : "bg-[radial-gradient(circle_at_15%_15%,rgba(0,229,255,0.42),transparent_44%)]"}`} />
                <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(0,229,255,.13)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,.13)_1px,transparent_1px)] [background-size:18px_18px]" />
                <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
                  <span className={`font-hack text-[9px] tracking-[0.18em] ${isRed ? "text-neon-red" : "text-neon-cyan"}`}>{cover.code}</span>
                  <InstagramMark />
                </div>
                <div className="absolute inset-x-3 bottom-3">
                  <div className={`mb-2 h-px w-full ${isRed ? "bg-gradient-to-r from-neon-red/80 to-transparent" : "bg-gradient-to-r from-neon-cyan/80 to-transparent"}`} />
                  <span className="block font-hack text-[8px] tracking-[0.2em] text-white/65">{cover.tag}</span>
                  <span className="mt-1 block font-display text-[13px] font-bold leading-tight tracking-wide text-white drop-shadow-lg">{cover.title}</span>
                  <span className={`mt-1 block font-hack text-[8px] tracking-[0.08em] ${isRed ? "text-neon-red" : "text-neon-cyan"}`}>{cover.subtitle}</span>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-hack text-[8px] tracking-[0.16em] text-white/55">NAVA / REEL</span>
                    <span className={`flex h-7 w-7 items-center justify-center rounded-full border bg-black/55 text-white transition-all ${isRed ? "border-neon-red/70 group-hover:bg-neon-red" : "border-neon-cyan/70 group-hover:bg-neon-cyan group-hover:text-black"}`}><Play size={11} fill="currentColor" /></span>
                  </div>
                </div>
                <div className={`pointer-events-none absolute left-0 top-0 h-8 w-8 border-l border-t ${isRed ? "border-neon-red/80" : "border-neon-cyan/80"}`} />
                <div className={`pointer-events-none absolute bottom-0 right-0 h-8 w-8 border-b border-r ${isRed ? "border-neon-red/80" : "border-neon-cyan/80"}`} />
              </a>
            );
          })}
        </Marquee>
        </div>

        <div className="mt-8 flex justify-center">
          <a href={INSTAGRAM_PROFILE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-neon-red px-6 py-3 font-hack text-xs uppercase tracking-wider text-white transition-all hover:shadow-[0_0_22px_rgba(255,0,60,0.4)]">
            View all Instagram content <ArrowUpRight size={16} />
          </a>
        </div>
        <p className="mt-4 text-center font-hack text-[10px] tracking-wide text-white/35">Select any animated cover to visit the Instagram profile and explore all Reels.</p>
        <p className="mt-2 text-center font-hack text-[9px] text-white/25">Profile avatar provided by <a href="https://unavatar.io" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white/50">Unavatar</a>.</p>
      </div>
    </section>
  );
}

function InstagramMark() {
  return <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/25 bg-black/30 text-white/80"><span className="relative h-3.5 w-3.5 rounded-[5px] border border-current after:absolute after:left-1/2 after:top-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:border after:border-current before:absolute before:right-[2px] before:top-[2px] before:h-[2px] before:w-[2px] before:rounded-full before:bg-current" /></span>;
}
