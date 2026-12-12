import { AppLayout } from "../components/layout/AppLayout";
import { GlassCard } from "../components/ui/GlassCard";
import { Heart, Music2, Pause, Play, Search, SkipBack, SkipForward } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCommonsMusic, type CommonsTrack } from "../lib/commonsMusic";

export default function Music() {
  const [query, setQuery] = useState("");
  const [search, setSearch] = useState("");
  const [retry, setRetry] = useState(0);
  const [current, setCurrent] = useState<CommonsTrack | null>(null);
  const [liked, setLiked] = useState<number[]>([]);
  const [playbackError, setPlaybackError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(query.trim()), 500);
    return () => window.clearTimeout(timer);
  }, [query]);

  const { tracks, loading, error } = useCommonsMusic(search, retry);
  const activeIndex = useMemo(
    () => tracks.findIndex((track) => track.id === current?.id),
    [tracks, current]
  );

  async function playTrack(track: CommonsTrack) {
    const audio = audioRef.current;
    if (!audio) return;

    setPlaybackError(null);
    if (current?.id === track.id) {
      if (audio.paused) {
        try {
          await audio.play();
        } catch {
          setPlaybackError("Playback could not start. Try pressing play again.");
        }
      } else {
        audio.pause();
      }
      return;
    }

    setCurrent(track);
    audio.src = track.audioUrl;
    audio.load();
    try {
      await audio.play();
    } catch {
      setPlaybackError("This file could not be played. Try another track.");
    }
  }

  function playRelativeTrack(direction: -1 | 1) {
    if (tracks.length === 0) return;
    const nextIndex = activeIndex < 0
      ? 0
      : (activeIndex + direction + tracks.length) % tracks.length;
    void playTrack(tracks[nextIndex]);
  }

  return (
    <AppLayout title="Music">
      <div className="mb-6 grid gap-4 md:grid-cols-[1fr_280px]">
        <GlassCard className="bg-void-radial">
          <span className="eyebrow">Open music library</span>
          <div className="mt-4 flex items-center gap-5">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-700 to-cyan-500">
              <Music2 size={36} className="text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-2xl font-bold">{current?.title ?? "Choose a track"}</h2>
              <p className="mt-1 truncate text-sm text-muted">{current?.artist ?? "Free, openly licensed audio"}</p>
              <div className="mt-4 flex items-center gap-3">
                <button onClick={() => playRelativeTrack(-1)} disabled={!tracks.length} className="text-muted hover:text-paper disabled:opacity-40" aria-label="Previous track">
                  <SkipBack size={19} />
                </button>
                <button
                  onClick={() => current ? void playTrack(current) : tracks[0] && void playTrack(tracks[0])}
                  disabled={!tracks.length}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-pulse-gradient text-void disabled:opacity-40"
                  aria-label="Play or pause"
                >
                  {isPlaying ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" />}
                </button>
                <button onClick={() => playRelativeTrack(1)} disabled={!tracks.length} className="text-muted hover:text-paper disabled:opacity-40" aria-label="Next track">
                  <SkipForward size={19} />
                </button>
              </div>
            </div>
          </div>
          <audio
            ref={audioRef}
            controls
            preload="none"
            className="mt-5 w-full accent-violet-400"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onError={() => current && setPlaybackError("This file could not be played. Try another track.")}
          />
          {playbackError && <p role="status" className="mt-2 text-xs text-red-300">{playbackError}</p>}
        </GlassCard>

        <GlassCard>
          <span className="eyebrow">Free to play</span>
          <div className="mt-5 flex h-12 items-end gap-1.5" aria-hidden="true">
            {[35, 65, 45, 82, 55, 72, 38, 90, 60, 78, 42, 68].map((height, index) => (
              <span key={index} className="flex-1 rounded-full bg-pulse-gradient" style={{ height: `${height}%` }} />
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted">
            Tracks come from Wikimedia Commons. Each track shows its creator and reuse license.
          </p>
        </GlassCard>
      </div>

      <label className="mb-5 flex items-center gap-2 rounded-xl border border-edge bg-surface px-3 py-2.5 sm:w-80">
        <Search size={16} className="text-muted" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search free music"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
        />
      </label>

      <GlassCard padding="sm" className="overflow-hidden p-0">
        <div className="grid grid-cols-[minmax(0,1fr)_44px] items-center gap-3 border-b border-edge px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-muted sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_140px_44px]">
          <span>Track</span><span className="hidden sm:block">Creator</span><span>License</span><span />
        </div>
        {loading && Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="h-[68px] animate-pulse border-b border-edge/60 bg-surface-2/50" />
        ))}
        {!loading && !error && tracks.map((track) => {
          const isCurrent = current?.id === track.id;
          const isLiked = liked.includes(track.id);
          return (
            <div key={track.id} className="grid grid-cols-[minmax(0,1fr)_44px] items-center gap-3 border-b border-edge/60 px-4 py-3 last:border-b-0 hover:bg-surface-2/50 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_140px_44px]">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  onClick={() => void playTrack(track)}
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${isCurrent ? "bg-pulse-gradient text-void" : "bg-violet-500/15 text-violet-300"}`}
                  aria-label={isCurrent ? "Pause track" : "Play track"}
                >
                  {isCurrent && isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                </button>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{track.title}</p>
                  <a href={track.sourceUrl} target="_blank" rel="noreferrer" className="text-[10px] text-muted hover:text-cyan-300">
                    Source & attribution
                  </a>
                </div>
              </div>
              <p className="hidden truncate text-xs text-muted sm:block">{track.artist}</p>
              <a
                href={track.licenseUrl ?? track.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="truncate text-xs text-cyan-300 hover:underline"
              >
                {track.license}
              </a>
              <button
                onClick={() => setLiked((currentLiked) => isLiked ? currentLiked.filter((id) => id !== track.id) : [...currentLiked, track.id])}
                aria-label={isLiked ? "Unlike track" : "Like track"}
                className={isLiked ? "text-violet-400" : "text-muted hover:text-paper"}
              >
                <Heart size={17} fill={isLiked ? "currentColor" : "none"} />
              </button>
            </div>
          );
        })}
        {!loading && error && (
          <div className="p-6 text-center">
            <p role="alert" className="text-sm text-red-300">{error}</p>
            <button onClick={() => setRetry((value) => value + 1)} className="btn-secondary mt-4 !px-4 !py-2 text-sm">Try again</button>
          </div>
        )}
        {!loading && !error && tracks.length === 0 && (
          <p className="p-6 text-center text-sm text-muted">No openly licensed audio found. Try a broader search.</p>
        )}
      </GlassCard>
    </AppLayout>
  );
}
