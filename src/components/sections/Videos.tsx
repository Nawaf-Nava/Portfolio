import Image from "next/image";
import { Eye, MessageCircle, Users, Video, Play, ExternalLink } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import VideoGallery from "@/components/ui/VideoGallery";
import { getYoutubeChannelData } from "@/lib/youtube";
import socials from "@/data/socials.json";

function StatCard({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) {
  return (
    <div className="cyber-card min-w-0 p-5 border border-white/10 bg-black/30">
      <div className="flex items-center gap-2 text-white/50 text-xs uppercase tracking-[0.18em] font-hack">
        <Icon size={15} className="text-neon-red" /> {label}
      </div>
      <p className="mt-3 text-2xl md:text-3xl font-display font-bold text-white break-words">
        {value || "Not publicly shown"}
      </p>
    </div>
  );
}

export default async function Videos() {
  const data = await getYoutubeChannelData();
  const { videos, avatarUrl, subscriberCount, totalViews, videoCount, comments } = data;
  const channel = socials.find((s) => s.name === "YouTube")?.url ?? "#";

  return (
    <section id="videos" className="relative py-24 px-5 md:px-8 bg-transparent">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <SectionHeading eyebrow="Live Public Channel Data" title="YouTube Videos" accent="red" />
          <a href={channel} target="_blank" rel="noopener noreferrer"
            aria-label="Visit Nawaf YouTube channel"
            className="inline-flex items-center gap-3 self-start md:mb-4 rounded-full border border-white/10 bg-black/30 px-3 py-2 hover:border-neon-red/50 transition-colors">
            {avatarUrl ? (
              <Image src={avatarUrl} alt="Nawaf YouTube channel" width={42} height={42} unoptimized
                className="h-10 w-10 rounded-full object-cover border-2 border-neon-red" />
            ) : (
              <span className="h-10 w-10 rounded-full border-2 border-neon-red flex items-center justify-center text-[10px] font-hack text-neon-red">NAVA</span>
            )}
            <span className="text-left">
              <span className="block text-sm font-semibold">Nawaf</span>
              <span className="block text-xs text-white/45">@nawaf_nava</span>
            </span>
            <ExternalLink size={14} className="text-white/40" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-12">
          <StatCard icon={Users} label="Subscribers" value={subscriberCount} />
          <StatCard icon={Eye} label="Channel views" value={totalViews} />
          <StatCard icon={Video} label="Videos" value={videoCount} />
          <StatCard icon={MessageCircle} label="Recent comments" value={comments.length ? String(comments.length) : "Unavailable"} />
        </div>

        <div className="flex items-center gap-3 mb-5">
          <span className="h-px flex-1 bg-white/10" />
          <h3 className="text-xs font-hack uppercase tracking-[0.22em] text-white/55">Latest uploads</h3>
          <span className="h-px flex-1 bg-white/10" />
        </div>
      </div>

      <VideoGallery videos={videos} />

      <div className="mx-auto max-w-7xl mt-16">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-[10px] font-hack uppercase tracking-[0.2em] text-neon-red mb-1">Community</p>
            <h3 className="text-xl md:text-2xl font-display font-bold">Recent comments</h3>
          </div>
          <a href={channel} target="_blank" rel="noopener noreferrer"
            className="text-xs text-white/50 hover:text-neon-red transition-colors">Open channel ↗</a>
        </div>

        {comments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {comments.map((comment) => (
              <article key={comment.id} className="cyber-card p-4 md:p-5 border border-white/10 bg-black/30">
                <div className="flex items-center gap-3 mb-3">
                  {comment.avatarUrl ? (
                    <Image src={comment.avatarUrl} alt="" width={36} height={36} unoptimized className="w-9 h-9 rounded-full object-cover" />
                  ) : <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-xs">YT</span>}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate">{comment.author}</p>
                    <p className="text-[11px] text-white/40">{comment.published || "Public comment"}</p>
                  </div>
                  <span className="ml-auto text-xs text-white/45 flex items-center gap-1"><MessageCircle size={12} /> {comment.likes}</span>
                </div>
                <p className="text-sm text-white/75 leading-relaxed whitespace-pre-wrap break-words line-clamp-4">{comment.text}</p>
                <a href={comment.videoUrl} target="_blank" rel="noopener noreferrer"
                  className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-xs text-neon-red hover:text-white transition-colors">
                  <Play size={12} /> {comment.videoTitle}
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className="cyber-card p-6 border border-white/10 bg-black/25 text-sm text-white/45">
            Public comments could not be read from YouTube right now. Comments disabled by the video owner, hidden by YouTube, or page changes can prevent public extraction.
          </div>
        )}
        <p className="mt-5 text-[10px] text-white/30 font-hack">
          Data is read from publicly available YouTube pages. YouTube may hide, abbreviate, or change the information shown.
        </p>
      </div>
    </section>
  );
}
