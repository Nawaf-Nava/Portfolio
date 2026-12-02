import {
  ArrowUpRight,
  Code2,
  Cpu,
  Fingerprint,
  Layers3,
  Play,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const INSTAGRAM_PROFILE = "https://www.instagram.com/nawaf_navaa/";

const COVERS = [
  {
    number: "01",
    title: "DIGITAL WORLD",
    subtitle: "Ideas in motion",
    icon: Layers3,
    tone: "from-[#25101b] via-[#6d1232] to-[#120d18]",
    glow: "bg-neon-red/25",
  },
  {
    number: "02",
    title: "CODE & BUILD",
    subtitle: "Software experiments",
    icon: Code2,
    tone: "from-[#071b29] via-[#07566a] to-[#09121c]",
    glow: "bg-neon-cyan/25",
  },
  {
    number: "03",
    title: "CYBER SPACE",
    subtitle: "Security mindset",
    icon: ShieldCheck,
    tone: "from-[#17102c] via-[#493078] to-[#0b1020]",
    glow: "bg-violet-500/25",
  },
  {
    number: "04",
    title: "TECH SIGNAL",
    subtitle: "Beyond the screen",
    icon: Cpu,
    tone: "from-[#21150b] via-[#79501a] to-[#111018]",
    glow: "bg-amber-400/20",
  },
  {
    number: "05",
    title: "TERMINAL LIFE",
    subtitle: "Build. Test. Repeat.",
    icon: Terminal,
    tone: "from-[#071e18] via-[#075b43] to-[#08131a]",
    glow: "bg-emerald-400/20",
  },
  {
    number: "06",
    title: "IDENTITY",
    subtitle: "Nawaf / NAVA",
    icon: Fingerprint,
    tone: "from-[#21101a] via-[#6b243f] to-[#101522]",
    glow: "bg-rose-400/20",
  },
];

export default function Instagram() {
  return (
    <section id="instagram" className="relative py-24 px-5 md:px-8 bg-transparent">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <SectionHeading eyebrow="Short Form / Instagram" title="Instagram Reels" accent="red" />
          <a
            href={INSTAGRAM_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Nawaf Instagram profile"
            className="inline-flex items-center gap-2 self-start md:mb-4 rounded-full border border-neon-red/40 px-4 py-2 text-xs font-hack tracking-wider text-white/80 transition-all hover:border-neon-red hover:text-white hover:shadow-[0_0_18px_rgba(255,0,60,0.2)]"
          >
            <span>@nawaf_navaa</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {COVERS.map((cover) => {
            const CoverIcon = cover.icon;

            return (
              <a
                key={cover.number}
                href={INSTAGRAM_PROFILE}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open Nawaf Instagram profile from cover ${cover.number}`}
                className="group relative isolate aspect-[3/4] overflow-hidden rounded-xl border border-white/10 bg-[#0d1016] transition-all duration-300 hover:-translate-y-1 hover:border-neon-red/70 hover:shadow-[0_12px_34px_rgba(255,0,60,0.16)]"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cover.tone}`} />
                <div className={`absolute -right-8 -top-8 h-36 w-36 rounded-full blur-3xl ${cover.glow}`} />
                <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:22px_22px]" />
                <div className="absolute inset-0 flex flex-col justify-between p-3 sm:p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-hack text-[10px] tracking-[0.2em] text-white/65">NAVA / {cover.number}</span>
                    <InstagramMark />
                  </div>

                  <div className="flex flex-col items-center text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-black/20 shadow-[0_0_28px_rgba(0,0,0,0.25)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                      <CoverIcon size={34} strokeWidth={1.25} className="text-white" />
                    </div>
                    <span className="font-display text-xs sm:text-sm font-bold tracking-wider text-white drop-shadow-lg">
                      {cover.title}
                    </span>
                    <span className="mt-2 font-hack text-[9px] leading-relaxed text-white/65">
                      {cover.subtitle}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="font-hack text-[9px] tracking-[0.18em] text-white/55">VIEW ON INSTAGRAM</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-black/20 text-white transition-all group-hover:border-neon-red group-hover:bg-neon-red">
                      <Play size={11} fill="currentColor" />
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <div className="mt-8 flex justify-center">
          <a
            href={INSTAGRAM_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-neon-red px-6 py-3 font-hack text-xs uppercase tracking-wider text-white transition-all hover:shadow-[0_0_22px_rgba(255,0,60,0.4)]"
          >
            View all Instagram content
            <ArrowUpRight size={16} />
          </a>
        </div>
        <p className="mt-4 text-center font-hack text-[10px] tracking-wide text-white/35">
          Select any cover to visit the Instagram profile and explore all Reels.
        </p>
      </div>
    </section>
  );
}

function InstagramMark() {
  return (
    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/25 bg-black/20 text-white/80">
      <span className="h-3.5 w-3.5 rounded-[5px] border border-current relative after:absolute after:left-1/2 after:top-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:border after:border-current before:absolute before:right-[2px] before:top-[2px] before:h-[2px] before:w-[2px] before:rounded-full before:bg-current" />
    </span>
  );
}
