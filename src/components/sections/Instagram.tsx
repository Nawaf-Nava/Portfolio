import {
  ArrowUpRight,
  Bug,
  Fingerprint,
  Network,
  Play,
  ScanSearch,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Marquee from "@/components/ui/Marquee";

const INSTAGRAM_PROFILE = "https://www.instagram.com/nawaf_navaa/";

const COVERS = [
  {
    number: "01",
    title: "CYBER OPERATIONS",
    subtitle: "THREAT / MONITORING",
    tag: "CYBER SECURITY",
    icon: ShieldCheck,
    accent: "red",
    code: "01 // SECURE",
  },
  {
    number: "02",
    title: "NETWORK INTEL",
    subtitle: "PACKETS / TRAFFIC",
    tag: "NETWORKING",
    icon: Network,
    accent: "cyan",
    code: "02 // ANALYZE",
  },
  {
    number: "03",
    title: "TERMINAL OPS",
    subtitle: "COMMAND / SYSTEM",
    tag: "LINUX",
    icon: Terminal,
    accent: "red",
    code: "03 // ACCESS",
  },
  {
    number: "04",
    title: "THREAT HUNTING",
    subtitle: "DETECT / RESPOND",
    tag: "BLUE TEAM",
    icon: ScanSearch,
    accent: "cyan",
    code: "04 // DETECT",
  },
  {
    number: "05",
    title: "VULNERABILITY LAB",
    subtitle: "AUDIT / RESEARCH",
    tag: "SECURITY LAB",
    icon: Bug,
    accent: "red",
    code: "05 // ASSESS",
  },
  {
    number: "06",
    title: "DIGITAL IDENTITY",
    subtitle: "PRIVACY / DEFENSE",
    tag: "INFOSEC",
    icon: Fingerprint,
    accent: "cyan",
    code: "06 // PROTECT",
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
            className="inline-flex items-center gap-3 self-start md:mb-4 rounded-full border border-neon-red/35 bg-black/30 px-3 py-2 text-xs font-hack tracking-wider text-white/80 transition-all hover:border-neon-red hover:text-white hover:shadow-[0_0_18px_rgba(255,0,60,0.2)]"
          >
            <img
              src="https://unavatar.io/instagram/nawaf_navaa"
              alt="Nawaf Instagram profile picture"
              width="44"
              height="44"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-11 w-11 rounded-full border-2 border-neon-red object-cover shadow-[0_0_12px_rgba(255,0,60,0.35)]"
            />
            <span>@nawaf_navaa</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        <Marquee speed={34} edgeColor="#0a0d10">
          {COVERS.map((cover) => {
            const CoverIcon = cover.icon;
            const isRed = cover.accent === "red";

            return (
              <a
                key={cover.number}
                href={INSTAGRAM_PROFILE}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open Nawaf Instagram profile from cover ${cover.number}`}
                className={`group relative isolate aspect-[3/4] w-[230px] sm:w-[250px] shrink-0 overflow-hidden rounded-xl border bg-[#080b10] transition-all duration-300 hover:-translate-y-1 ${
                  isRed
                    ? "border-neon-red/25 hover:border-neon-red/80 hover:shadow-[0_12px_34px_rgba(255,0,60,0.2)]"
                    : "border-neon-cyan/25 hover:border-neon-cyan/80 hover:shadow-[0_12px_34px_rgba(0,229,255,0.18)]"
                }`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(0,229,255,0.13),transparent_58%),linear-gradient(145deg,#111722_0%,#080b10_62%,#10070c_100%)]" />
                <div className={`absolute inset-0 opacity-25 ${
                  isRed
                    ? "bg-[radial-gradient(circle_at_85%_15%,rgba(255,0,60,0.48),transparent_42%)]"
                    : "bg-[radial-gradient(circle_at_15%_15%,rgba(0,229,255,0.42),transparent_44%)]"
                }`} />
                <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(rgba(0,229,255,.13)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,.13)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />

                <div className="absolute left-3 top-3 right-3 flex items-center justify-between">
                  <span className={`font-hack text-[9px] tracking-[0.18em] ${
                    isRed ? "text-neon-red" : "text-neon-cyan"
                  }`}>{cover.code}</span>
                  <InstagramMark />
                </div>

                <div className="absolute inset-x-3 top-[23%] bottom-[24%] flex items-center justify-center">
                  <div className={`absolute h-28 w-28 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100 ${
                    isRed ? "bg-neon-red/20" : "bg-neon-cyan/20"
                  }`} />
                  <div className={`relative flex h-24 w-24 items-center justify-center border bg-black/45 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 ${
                    isRed
                      ? "border-neon-red/55 shadow-[0_0_24px_rgba(255,0,60,0.2),inset_0_0_22px_rgba(255,0,60,0.08)]"
                      : "border-neon-cyan/55 shadow-[0_0_24px_rgba(0,229,255,0.18),inset_0_0_22px_rgba(0,229,255,0.08)]"
                  }`}>
                    <div className={`absolute inset-2 border ${
                      isRed ? "border-neon-red/20" : "border-neon-cyan/20"
                    }`} />
                    <CoverIcon
                      size={43}
                      strokeWidth={1.25}
                      className={isRed ? "text-neon-red drop-shadow-[0_0_9px_rgba(255,0,60,0.8)]" : "text-neon-cyan drop-shadow-[0_0_9px_rgba(0,229,255,0.8)]"}
                    />
                    <span className={`absolute -top-1 -right-1 h-2 w-2 rounded-full ${
                      isRed ? "bg-neon-red shadow-[0_0_8px_#ff003c]" : "bg-neon-cyan shadow-[0_0_8px_#00e5ff]"
                    }`} />
                  </div>
                </div>

                <div className="absolute inset-x-3 bottom-3">
                  <div className={`mb-2 h-px w-full ${
                    isRed ? "bg-gradient-to-r from-neon-red/80 to-transparent" : "bg-gradient-to-r from-neon-cyan/80 to-transparent"
                  }`} />
                  <span className="block font-hack text-[8px] tracking-[0.2em] text-white/45">{cover.tag}</span>
                  <span className="mt-1 block font-display text-[10px] sm:text-[11px] font-bold leading-tight tracking-wide text-white">
                    {cover.title}
                  </span>
                  <span className={`mt-1 block font-hack text-[8px] tracking-[0.08em] ${
                    isRed ? "text-neon-red/75" : "text-neon-cyan/75"
                  }`}>{cover.subtitle}</span>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-hack text-[8px] tracking-[0.16em] text-white/35">NAVA / REEL</span>
                    <span className={`flex h-6 w-6 items-center justify-center rounded-full border bg-black/40 text-white transition-all ${
                      isRed
                        ? "border-neon-red/50 group-hover:bg-neon-red group-hover:border-neon-red"
                        : "border-neon-cyan/50 group-hover:bg-neon-cyan group-hover:border-neon-cyan group-hover:text-black"
                    }`}>
                      <Play size={10} fill="currentColor" />
                    </span>
                  </div>
                </div>

                <div className={`pointer-events-none absolute left-0 top-0 h-8 w-8 border-l border-t ${
                  isRed ? "border-neon-red/70" : "border-neon-cyan/70"
                }`} />
                <div className={`pointer-events-none absolute bottom-0 right-0 h-8 w-8 border-b border-r ${
                  isRed ? "border-neon-red/70" : "border-neon-cyan/70"
                }`} />
              </a>
            );
          })}
        </Marquee>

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
        <p className="mt-2 text-center font-hack text-[9px] text-white/25">
          Profile avatar provided by <a href="https://unavatar.io" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white/50">Unavatar</a>.
        </p>
      </div>
    </section>
  );
}

function InstagramMark() {
  return (
    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/25 bg-black/30 text-white/80">
      <span className="h-3.5 w-3.5 rounded-[5px] border border-current relative after:absolute after:left-1/2 after:top-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:border after:border-current before:absolute before:right-[2px] before:top-[2px] before:h-[2px] before:w-[2px] before:rounded-full before:bg-current" />
    </span>
  );
}
