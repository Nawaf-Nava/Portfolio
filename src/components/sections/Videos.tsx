import Image from "next/image";
import { SiYoutube as Youtube } from "react-icons/si";
import SectionHeading from "@/components/ui/SectionHeading";
import VideoGallery from "@/components/ui/VideoGallery";
import { getYoutubeChannelData } from "@/lib/youtube";
import socials from "@/data/socials.json";

function compactSubscriberCount(value: string): string {
  return value.replace(/\s*subscribers?\s*$/i, "").trim();
}

export default async function Videos() {
  const { videos, avatarUrl, subscriberCount } = await getYoutubeChannelData();
  const channel = socials.find((s) => s.name === "YouTube")?.url ?? "#";
  const subscribers = compactSubscriberCount(subscriberCount);

  return (
    <section id="videos" className="relative py-24 px-5 md:px-8 bg-transparent">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <SectionHeading eyebrow="From The Channel" title="YouTube Videos" accent="red" />
          <a
            href={channel}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Nawaf YouTube channel"
            className="inline-flex items-center gap-2 -mt-5 rounded-full transition-transform hover:scale-105"
          >
            {avatarUrl ? (
              <Image
                src={avatarUrl}
                alt="Nawaf YouTube channel"
                width={40}
                height={40}
                unoptimized
                className="h-10 w-10 rounded-full object-cover border-2 border-neon-red shadow-[0_0_12px_rgba(255,0,60,0.35)]"
              />
            ) : (
              <span className="h-10 w-10 rounded-full border-2 border-neon-red flex items-center justify-center text-[10px] font-hack text-neon-red">
                NAWAF
              </span>
            )}
            <Youtube size={20} className="text-neon-red" aria-label="YouTube" />
            {subscribers && (
              <span className="text-[11px] font-hack text-white/55 tabular-nums">
                {subscribers}
              </span>
            )}
          </a>
        </div>
      </div>

      <VideoGallery videos={videos} />
    </section>
  );
}
