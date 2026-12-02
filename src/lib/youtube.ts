import profile from "@/data/profile.json";
import socials from "@/data/socials.json";

export type VideoItem = {
  id: string;
  title: string;
  thumbnail: string;
  views: string;
  date: string;
  duration?: string;
  url: string;
  playlistId?: string;
};

// The one eJPT-related item allowed in the Videos section: the playlist
// itself, not the individual eJPT videos (those are filtered out below).
const EJPT_PLAYLIST_ID = "PL8IqB6CZ63ln_-nI2oX57nh0tGR7UeMkk";

function formatViews(raw: string): string {
  const n = parseInt(raw, 10);
  if (!Number.isFinite(n)) return "";
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return String(n);
}

function timeAgo(iso: string): string {
  const then = new Date(iso).getTime();
  if (!Number.isFinite(then)) return "";
  const days = Math.max(0, Math.floor((Date.now() - then) / 86_400_000));
  if (days < 1) return "today";
  if (days < 7) return `${days} day${days > 1 ? "s" : ""} ago`;
  if (days < 30) {
    const w = Math.floor(days / 7);
    return `${w} week${w > 1 ? "s" : ""} ago`;
  }
  if (days < 365) {
    const m = Math.floor(days / 30);
    return `${m} month${m > 1 ? "s" : ""} ago`;
  }
  const y = Math.floor(days / 365);
  return `${y} year${y > 1 ? "s" : ""} ago`;
}

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

// Excludes INE/eJPT-branded videos (the eJPT playlist card covers that
// content instead — see getEjptPlaylistCard below).
function isEjpt(title: string): boolean {
  return /\b(INE|eJPT)\b/i.test(title);
}

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

function findAll(node: Json, key: string, out: Json[]): void {
  if (!node || typeof node !== "object") return;
  if (Array.isArray(node)) {
    for (const item of node) findAll(item, key, out);
    return;
  }
  for (const k of Object.keys(node)) {
    if (k === key) out.push(node[k]);
    else findAll(node[k], key, out);
  }
}

function asObj(v: Json | undefined): { [key: string]: Json } | null {
  return v && typeof v === "object" && !Array.isArray(v) ? v : null;
}
function asArr(v: Json | undefined): Json[] | null {
  return Array.isArray(v) ? v : null;
}
function asStr(v: Json | undefined): string {
  return typeof v === "string" ? v : "";
}

/**
 * Scrapes the channel's "Videos" tab (the ytInitialData JSON YouTube embeds
 * in the page's initial HTML — no JS execution or API key needed) instead of
 * the public RSS feed, which caps out at the 15 most recent uploads and was
 * hiding most of the channel's real (non-Short) videos. Every lockupViewModel
 * with content type VIDEO is a genuine long-form upload; Shorts use a
 * different renderer entirely, so no separate Shorts filter is needed here.
 */
export type YoutubeComment = { id: string; author: string; avatarUrl: string; text: string; likes: string; published: string; videoTitle: string; videoUrl: string };
type ScrapedChannelData = {
  channelId: string;
  avatarUrl: string | null;
  subscriberCount: string;
  totalViews: string;
  videoCount: string;
  videos: VideoItem[];
};

async function scrapeChannelPage(channelUrl: string): Promise<ScrapedChannelData | null> {
  const pageUrl = channelUrl.replace(/\/$/, "") + "/videos";
  let avatarStage = "videos-request";
  let res: Response;
  try {
    res = await fetch(pageUrl, {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(7000),
    });
  } catch (error) {
    console.error("[youtube-avatar] videos-request-error", {
      name: error instanceof Error ? error.name : "UnknownError",
      message: error instanceof Error ? error.message : String(error),
    });
    return null;
  }
  if (!res.ok) {
    console.error("[youtube-avatar] videos-http-error", { status: res.status });
    return null;
  }

  const html = await res.text();
  console.info("[youtube-avatar] videos-response", {
    status: res.status,
    contentType: res.headers.get("content-type"),
    htmlLength: html.length,
  });
  const htmlForParsing = html
    .replace(/\\\//g, "/")
    .replace(/\\u0026/g, "&")
    .replace(/&amp;/g, "&");
  const channelId =
    htmlForParsing.match(/<meta[^>]+itemprop=["']channelId["'][^>]+content=["'](UC[A-Za-z0-9_-]{22})["']/i)?.[1] ??
    htmlForParsing.match(/"externalId"\s*:\s*"(UC[A-Za-z0-9_-]{22})"/)?.[1] ??
    htmlForParsing.match(/"channelId"\s*:\s*"(UC[A-Za-z0-9_-]{22})"/)?.[1] ??
    htmlForParsing.match(/"browseId"\s*:\s*"(UC[A-Za-z0-9_-]{22})"/)?.[1] ??
    "";
  const match = html.match(/(?:var\s+)?ytInitialData\s*=\s*(\{[\s\S]*?\});/);
  let data: Json = {};
  let initialDataParsed = false;
  if (match) {
    try {
      data = JSON.parse(match[1]) as Json;
      initialDataParsed = true;
    } catch (error) {
      console.error("[youtube-avatar] videos-json-parse-error", {
        name: error instanceof Error ? error.name : "UnknownError",
        message: error instanceof Error ? error.message : String(error),
        capturedLength: match[1].length,
      });
    }
  }
  console.info("[youtube-avatar] videos-initial-data", {
    found: Boolean(match),
    parsed: initialDataParsed,
    channelIdFound: Boolean(channelId),
  });

  // Use the original channel metadata avatar extraction first.
  const metadataNodes: Json[] = [];
  findAll(data, "channelMetadataRenderer", metadataNodes);
  const legacyHeaderNodes: Json[] = [];
  if (metadataNodes.length === 0) findAll(data, "c4TabbedHeaderRenderer", legacyHeaderNodes);
  const channelMetadata = asObj(metadataNodes[0] ?? legacyHeaderNodes[0]);
  const avatar = asObj(channelMetadata?.avatar);
  const avatarThumbs = asArr(avatar?.thumbnails) ?? [];
  let resolvedAvatarUrl: string | null =
    asStr(asObj(avatarThumbs[avatarThumbs.length - 1])?.url).replace(/\\u0026/g, "&") || null;
  if (resolvedAvatarUrl) avatarStage = "channelMetadataRenderer.avatar";

  // Fallback for YouTube's newer channel header structure.
  if (!resolvedAvatarUrl) {
    const headerNodes: Json[] = [];
    findAll(data, "pageHeaderViewModel", headerNodes);
    for (const rawHeader of headerNodes) {
      const header = asObj(rawHeader);
      if (!header) continue;
      const avatarCandidates: Json[] = [];
      findAll(header, "avatar", avatarCandidates);
      findAll(header, "image", avatarCandidates);
      for (const candidate of avatarCandidates) {
        const obj = asObj(candidate);
        const thumbs = asArr(obj?.thumbnails) ?? asArr(obj?.sources) ?? [];
        const candidateUrl = asStr(asObj(thumbs[thumbs.length - 1])?.url);
        if (candidateUrl.startsWith("https://")) {
          resolvedAvatarUrl = candidateUrl.replace(/\\u0026/g, "&");
          avatarStage = "pageHeaderViewModel";
          break;
        }
      }
      if (resolvedAvatarUrl) break;
    }
  }
  if (!resolvedAvatarUrl) {
    const channelImage = htmlForParsing.match(/https?:\/\/(?:yt3\.ggpht\.com|yt3\.googleusercontent\.com)\/[^"'\s<]+/i)?.[0];
    resolvedAvatarUrl =
      channelImage?.replace(/\\u0026/g, "&").replace(/&amp;/g, "&") ??
      htmlForParsing.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1]?.replace(/&amp;/g, "&") ??
      htmlForParsing.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)?.[1]?.replace(/&amp;/g, "&") ??
      null;
    if (resolvedAvatarUrl) avatarStage = channelImage ? "channel-image-url-regex" : "og-image";
  }

  // Fetch the channel's home page separately for its real profile image.
  // The /videos page may omit channel-header metadata in YouTube's current layout.
  if (!resolvedAvatarUrl) {
    try {
      avatarStage = "channel-home-request";
      const rootRes = await fetch(channelUrl, {
        headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(6000),
      });
      console.info("[youtube-avatar] channel-home-response", {
        status: rootRes.status,
        contentType: rootRes.headers.get("content-type"),
      });
      if (rootRes.ok) {
        const rootHtml = (await rootRes.text())
          .replace(/\\\//g, "/")
          .replace(/\u0026/g, "&")
          .replace(/&amp;/g, "&");
        const rootDataMatch = rootHtml.match(/(?:var\s+)?ytInitialData\s*=\s*(\{[\s\S]*?\});/);
        if (rootDataMatch) {
          try {
            const rootData = JSON.parse(rootDataMatch[1]) as Json;
            const rootMetadata: Json[] = [];
            findAll(rootData, "channelMetadataRenderer", rootMetadata);
            const rootAvatar = asObj(asObj(rootMetadata[0])?.avatar);
            const rootThumbs = asArr(rootAvatar?.thumbnails) ?? [];
            resolvedAvatarUrl = asStr(asObj(rootThumbs[rootThumbs.length - 1])?.url) || null;
            if (resolvedAvatarUrl) avatarStage = "home-channelMetadataRenderer.avatar";
          } catch (error) {
            console.error("[youtube-avatar] home-json-parse-error", {
              name: error instanceof Error ? error.name : "UnknownError",
              message: error instanceof Error ? error.message : String(error),
              capturedLength: rootDataMatch[1].length,
            });
          }
        }
        resolvedAvatarUrl ??=
          rootHtml.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1] ??
          rootHtml.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)?.[1] ??
          rootHtml.match(/https?:\/\/(?:yt3\.ggpht\.com|yt3\.googleusercontent\.com)\/[^"'\s<]+/i)?.[0] ??
          null;
        if (resolvedAvatarUrl) {
          resolvedAvatarUrl = resolvedAvatarUrl.replace(/\\u0026/g, "&").replace(/&amp;/g, "&");
          if (avatarStage === "channel-home-request") avatarStage = "home-og-image-or-channel-image";
        }
      }
    } catch (error) {
      console.error("[youtube-avatar] channel-home-request-error", {
        name: error instanceof Error ? error.name : "UnknownError",
        message: error instanceof Error ? error.message : String(error),
      });
    }
  }

  console.info("[youtube-avatar] extraction-result", {
    found: Boolean(resolvedAvatarUrl),
    source: resolvedAvatarUrl ? avatarStage : "not-found",
    imageHost: resolvedAvatarUrl ? (() => { try { return new URL(resolvedAvatarUrl).hostname; } catch { return "invalid-url"; } })() : null,
    channelIdFound: Boolean(channelId),
  });

  const subscriberNodes: Json[] = [];
  findAll(data, "subscriberCountText", subscriberNodes);
  const subscriberCount = asStr(asObj(subscriberNodes[0])?.simpleText) ||
    (asArr(asObj(subscriberNodes[0])?.runs) ?? []).map((r) => asStr(asObj(r)?.text)).join("");
  const viewNodes: Json[] = [];
  findAll(data, "viewCountText", viewNodes);
  const totalViews = asStr(asObj(viewNodes[0])?.simpleText);
  const videoNodes: Json[] = [];
  findAll(data, "videoCountText", videoNodes);
  const videoCount = asStr(asObj(videoNodes[0])?.simpleText);

  // Do not collect every lockup on the page: YouTube embeds recommendations
  // and other shelves in the same initial data. The channel uploads RSS feed
  // is used below as the authoritative allow-list for video IDs.
  const lockups: Json[] = [];
  const tabs: Json[] = [];
  findAll(data, "tabRenderer", tabs);
  const videosTab = tabs.find((raw) => asObj(raw)?.selected === true);
  const videosTabFallback = tabs.find((raw) => {
    const tab = asObj(raw);
    const title = asObj(tab?.title);
    const label = asStr(title?.simpleText) ||
      (asArr(title?.runs) ?? []).map((part) => asStr(asObj(part)?.text)).join("");
    return /^(videos|uploads)$/i.test(label.trim());
  });
  if (videosTab) findAll(videosTab, "lockupViewModel", lockups);
  else if (videosTabFallback) findAll(videosTabFallback, "lockupViewModel", lockups);
  const seen = new Set<string>();
  const videos: VideoItem[] = [];

  for (const raw of lockups) {
    const lockup = asObj(raw);
    if (!lockup) continue;
    const id = asStr(lockup.contentId);
    const contentType = asStr(lockup.contentType);
    if (!id || seen.has(id) || contentType !== "LOCKUP_CONTENT_TYPE_VIDEO") continue;

    const metadataVm = asObj(asObj(lockup.metadata)?.lockupMetadataViewModel);
    const title = decodeEntities(asStr(asObj(metadataVm?.title)?.content));
    if (!title || isEjpt(title)) continue;

    const rows = asArr(
      asObj(asObj(metadataVm?.metadata)?.contentMetadataViewModel)?.metadataRows
    );
    const parts = asArr(asObj(rows?.[0])?.metadataParts) ?? [];
    const views = asStr(asObj(asObj(parts[0])?.text)?.content).replace(/\\s*views?$/i, "");
    const date = asStr(asObj(asObj(parts[1])?.text)?.content);

    const thumbOverlays =
      asArr(asObj(asObj(lockup.contentImage)?.thumbnailViewModel)?.overlays) ?? [];
    const bottomOverlay = thumbOverlays
      .map((o) => asObj(o)?.thumbnailBottomOverlayViewModel)
      .find((o): o is Json => !!o);
    const badges = asArr(asObj(bottomOverlay)?.badges) ?? [];
    const duration = asStr(asObj(asObj(badges[0])?.thumbnailBadgeViewModel)?.text);

    seen.add(id);
    videos.push({
      id,
      title,
      thumbnail: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg",
      views,
      date,
      duration,
      url: "https://www.youtube.com/watch?v=" + id,
    });
  }

  if (!channelId && !resolvedAvatarUrl && videos.length === 0) return null;
  return { channelId, avatarUrl: resolvedAvatarUrl, subscriberCount, totalViews, videoCount, videos };
}

async function scrapeVideoComments(video: VideoItem): Promise<YoutubeComment[]> {
  if (video.playlistId) return [];
  try {
    const res = await fetch(video.url, {
      headers: { "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36" },
      next: { revalidate: 1800 },
    });
    if (!res.ok) return [];
    const html = await res.text();
    const match = html.match(/(?:var\s+)?ytInitialData\s*=\s*(\{[\s\S]*?\});/);
    if (!match) return [];
    let data: Json;
    try { data = JSON.parse(match[1]) as Json; } catch { return []; }
    const nodes: Json[] = [];
    findAll(data, "commentRenderer", nodes);
    const comments: YoutubeComment[] = [];
    for (const raw of nodes) {
      const item = asObj(raw);
      if (!item) continue;
      const author = asStr(asObj(item.authorText)?.simpleText) ||
        (asArr(asObj(item.authorText)?.runs) ?? []).map((r) => asStr(asObj(r)?.text)).join("");
      const textObj = asObj(item.contentText);
      const text = asStr(textObj?.simpleText) ||
        (asArr(textObj?.runs) ?? []).map((r) => asStr(asObj(r)?.text)).join("");
      const thumbs = asArr(asObj(item.authorThumbnail)?.thumbnails) ?? [];
      const avatarUrl = asStr(asObj(thumbs[thumbs.length - 1])?.url);
      const publishedObj = asObj(item.publishedTimeText);
      const published = asStr(publishedObj?.simpleText) || (asArr(publishedObj?.runs) ?? []).map((r) => asStr(asObj(r)?.text)).join("");
      const likeCount = asStr(asObj(item.voteCount)?.simpleText) || "0";
      if (!text.trim()) continue;
      comments.push({
        id: asStr(item.commentId) || String(comments.length),
        author: author || "YouTube user",
        avatarUrl,
        text: decodeEntities(text),
        likes: likeCount,
        published,
        videoTitle: video.title,
        videoUrl: video.url,
      });
      if (comments.length >= 3) break;
    }
    return comments;
  } catch { return []; }
}

// Fetches the eJPT playlist's RSS feed and builds a single card that embeds
// the whole playlist (not the individual videos in it).
async function getEjptPlaylistCard(): Promise<VideoItem | null> {
  try {
    const res = await fetch(
      `https://www.youtube.com/feeds/videos.xml?playlist_id=${EJPT_PLAYLIST_ID}`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) }
    );
    if (!res.ok) return null;
    const xml = await res.text();

    const feedTitle = decodeEntities(
      xml.match(/<feed[\s\S]*?<title>([\s\S]*?)<\/title>/)?.[1]?.trim() ?? ""
    );
    const entries = xml.split("<entry>").slice(1);
    const firstId = entries[0]?.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1] ?? "";
    if (!feedTitle || !firstId) return null;

    return {
      id: firstId,
      title: feedTitle,
      thumbnail: `https://i.ytimg.com/vi/${firstId}/hqdefault.jpg`,
      views: "",
      date: "Playlist",
      duration: `${entries.length} Videos`,
      url: `https://www.youtube.com/playlist?list=${EJPT_PLAYLIST_ID}`,
      playlistId: EJPT_PLAYLIST_ID,
    };
  } catch {
    return null;
  }
}

// Fallback if the channel page scrape ever fails: the public RSS feed is
// simpler but only exposes the 15 most recent uploads.
async function getVideosViaRss(channelId: string): Promise<VideoItem[] | null> {
  let res: Response;
  try {
    res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
  } catch {
    return null;
  }
  if (!res.ok) return null;
  const xml = await res.text();

  const videos: VideoItem[] = xml
    .split("<entry>")
    .slice(1)
    .map((entry) => {
      const pick = (re: RegExp) => entry.match(re)?.[1] ?? "";
      const id = pick(/<yt:videoId>(.*?)<\/yt:videoId>/);
      const title = decodeEntities(pick(/<title>([\s\S]*?)<\/title>/).trim());
      const isShort = /\/shorts\//.test(entry);
      return {
        isShort,
        video: {
          id,
          title,
          thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
          views: formatViews(pick(/<media:statistics[^>]*views="(\d+)"/)),
          date: timeAgo(pick(/<published>(.*?)<\/published>/)),
          url: `https://www.youtube.com/watch?v=${id}`,
        },
      };
    })
    .filter(({ video }) => video.id && video.title && !isEjpt(video.title))
    .filter(({ isShort }) => !isShort)
    .map(({ video }) => video);

  return videos.length > 0 ? videos : null;
}

/**
 * Gets the channel avatar from the documented Invidious Channels API.
 * This is independent from YouTube page scraping and needs no API key.
 */
async function getChannelAvatarFromApi(channelId: string): Promise<string | null> {
  const instances = [
    "https://inv.nadeko.net",
    "https://invidious.nerdvpn.de",
    "https://yt.chocolatemoo53.com",
    "https://invidious.tiekoetter.com",
  ];

  const requests = instances.map(async (instance) => {
    const response = await fetch(
      `${instance}/api/v1/channels/${encodeURIComponent(channelId)}`,
      { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(6500), next: { revalidate: 3600 } }
    );
    if (!response.ok) throw new Error(`Channel API returned HTTP ${response.status}`);

    const data = await response.json() as {
      authorId?: string;
      authorThumbnails?: Array<{ url?: string; width?: number }>;
    };
    if (data.authorId !== channelId || !Array.isArray(data.authorThumbnails)) {
      throw new Error("Channel API returned unexpected channel data");
    }

    const thumbnails = data.authorThumbnails
      .filter((item) => typeof item.url === "string" && /^https:\/\/(?:yt3\.googleusercontent\.com|yt3\.ggpht\.com)\//i.test(item.url))
      .sort((a, b) => (b.width ?? 0) - (a.width ?? 0));
    const avatarUrl = thumbnails[0]?.url;
    if (!avatarUrl) throw new Error("Channel API did not return a valid avatar URL");
    return avatarUrl;
  });

  try {
    return await Promise.any(requests);
  } catch {
    console.error("[youtube-avatar] channel-api-unavailable", {
      instancesTried: instances.length,
    });
    return null;
  }
}

/**
 * Resolves the public channel URL, then returns the real uploads and channel avatar.
 */
export async function getYoutubeChannelData(): Promise<{
  videos: VideoItem[];
  avatarUrl: string | null;
  subscriberCount: string;
  totalViews: string;
  videoCount: string;
  comments: YoutubeComment[];
}> {
  const channelUrl = socials.find((item) => item.name === "YouTube")?.url;
  if (!channelUrl) {
    console.error("[youtube-avatar] channel-url-missing");
    return { videos: [], avatarUrl: null, subscriberCount: "", totalViews: "", videoCount: "", comments: [] };
  }

  try {
    // Use the configured permanent channel ID for stable channel metadata
    // and avatar extraction, matching the previously working channel lookup.
    const channelId = profile.youtubeChannelId || "";
    const canonicalChannelUrl = channelId
      ? `https://www.youtube.com/channel/${channelId}`
      : channelUrl;
    const scraped = await scrapeChannelPage(canonicalChannelUrl);
    console.info("[youtube-avatar] scrape-summary", {
      scrapeSucceeded: Boolean(scraped),
      avatarFound: Boolean(scraped?.avatarUrl),
      scrapedVideoCount: scraped?.videos.length ?? 0,
    });

    // Use the channel's own uploads only; RSS is a fallback when scraping fails.
    const channelVideos = scraped?.videos.length
      ? scraped.videos
      : (channelId ? (await getVideosViaRss(channelId)) ?? [] : []);
    const playlistCard = await getEjptPlaylistCard();
    // The playlist card must not duplicate an upload already present in the feed.
    const visibleVideos = playlistCard && !channelVideos.some((video) => video.id === playlistCard.id)
      ? [...channelVideos, playlistCard]
      : channelVideos;
    return {
      videos: visibleVideos,
      avatarUrl: channelId ? await getChannelAvatarFromApi(channelId) : null,
      subscriberCount: scraped?.subscriberCount ?? "",
      totalViews: scraped?.totalViews ?? "",
      videoCount: scraped?.videoCount ?? "",
      comments: [],
    };
  } catch (error) {
    console.error("[youtube-avatar] channel-data-error", {
      name: error instanceof Error ? error.name : "UnknownError",
      message: error instanceof Error ? error.message : String(error),
    });
    // Do not display stale hard-coded videos if live channel retrieval fails.
    return { videos: [], avatarUrl: null, subscriberCount: "", totalViews: "", videoCount: "", comments: [] };
  }
}

export async function getLatestVideos(): Promise<VideoItem[]> {
  const data = await getYoutubeChannelData();
  return data.videos;
}
