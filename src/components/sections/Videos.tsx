import SectionHeading from "@/components/ui/SectionHeading";
import VideoGallery from "@/components/ui/VideoGallery";
import InstagramAvatar from "@/components/ui/InstagramAvatar";
import { getYoutubeChannelData } from "@/lib/youtube";
import socials from "@/data/socials.json";

function compactSubscriberCount(value: string): string {
  return value.replace(/\s*subscribers?\s*$/i, "").trim();
}

export default async function Videos() {
  const { videos, subscriberCount } = await getYoutubeChannelData();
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
            <InstagramAvatar />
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
