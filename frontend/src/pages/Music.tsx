import { AppLayout } from "../components/layout/AppLayout";
import { GlassCard } from "../components/ui/GlassCard";
import { Heart, Pause, Play, Search, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { useMemo, useState } from "react";

const TRACKS = [
  { title: "Idol", artist: "YOASOBI", album: "Oshi no Ko", duration: "3:31", accent: "from-pink-700 to-fuchsia-400" },
  { title: "Shinunoga E-Wa", artist: "Fujii Kaze", album: "Help Ever Hurt Never", duration: "3:05", accent: "from-orange-700 to-amber-300" },
  { title: "Blinding Lights", artist: "The Weeknd", album: "After Hours", duration: "3:20", accent: "from-violet-800 to-blue-500" },
  { title: "A Cruel Angel's Thesis", artist: "Yoko Takahashi", album: "Evangelion", duration: "4:05", accent: "from-emerald-700 to-cyan-400" },
  { title: "Bling-Bang-Bang-Born", artist: "Creepy Nuts", album: "Mashle", duration: "2:49", accent: "from-red-700 to-orange-400" },
  { title: "Blue Bird", artist: "Ikimonogakari", album: "Naruto Shippuden", duration: "3:35", accent: "from-sky-700 to-indigo-400" },
];

export default function Music() {
  const [query, setQuery] = useState("");
  const [playing, setPlaying] = useState(TRACKS[0].title);
  const [liked, setLiked] = useState<string[]>([]);
  const visible = useMemo(() => TRACKS.filter((track) => `${track.title} ${track.artist}`.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <AppLayout title="Music">
      <div className="mb-6 grid gap-4 md:grid-cols-[1fr_280px]">
        <GlassCard className="bg-void-radial">
          <span className="eyebrow">Now playing</span>
          <div className="mt-4 flex items-center gap-5">
            <div className="h-24 w-24 shrink-0 rounded-2xl bg-gradient-to-br from-pink-700 to-fuchsia-400" />
            <div className="min-w-0">
              <h2 className="truncate text-2xl font-bold">{playing}</h2>
              <p className="mt-1 text-sm text-muted">{TRACKS.find((track) => track.title === playing)?.artist}</p>
              <div className="mt-4 flex items-center gap-3">
                <button className="text-muted hover:text-paper" aria-label="Previous"><SkipBack size={19} /></button>
                <button onClick={() => setPlaying("")} className="flex h-11 w-11 items-center justify-center rounded-full bg-pulse-gradient text-void" aria-label="Pause">
                  <Pause size={19} fill="currentColor" />
                </button>
                <button className="text-muted hover:text-paper" aria-label="Next"><SkipForward size={19} /></button>
              </div>
            </div>
          </div>
        </GlassCard>
        <GlassCard>
          <span className="eyebrow">Listening pulse</span>
          <div className="mt-5 flex h-12 items-end gap-1.5" aria-hidden="true">
            {[35, 65, 45, 82, 55, 72, 38, 90, 60, 78, 42, 68].map((height, index) => (
              <span key={index} className="flex-1 rounded-full bg-pulse-gradient" style={{ height: `${height}%` }} />
            ))}
          </div>
          <p className="mt-4 text-xs text-muted">2h 18m this week</p>
        </GlassCard>
      </div>

      <div className="mb-5 flex items-center gap-2 rounded-xl border border-edge bg-surface px-3 py-2.5 sm:w-72">
        <Search size={16} className="text-muted" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search songs or artists" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted" />
      </div>

      <GlassCard padding="sm" className="overflow-hidden p-0">
        <div className="grid grid-cols-[minmax(0,1fr)_60px_44px] sm:grid-cols-[minmax(0,1fr)_180px_80px_44px] items-center gap-3 border-b border-edge px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-muted">
          <span>Track</span><span className="hidden sm:block">Album</span><span>Time</span><span />
        </div>
        {visible.map((track) => {
          const isPlaying = playing === track.title;
          const isLiked = liked.includes(track.title);
          return (
            <div key={track.title} className="grid grid-cols-[minmax(0,1fr)_60px_44px] sm:grid-cols-[minmax(0,1fr)_180px_80px_44px] items-center gap-3 border-b border-edge/60 px-4 py-3 last:border-b-0 hover:bg-surface-2/50">
              <div className="flex min-w-0 items-center gap-3">
                <button onClick={() => setPlaying(isPlaying ? "" : track.title)} className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${track.accent}`} aria-label={isPlaying ? "Pause" : "Play"}>
                  {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                </button>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{track.title}</p>
                  <p className="truncate text-xs text-muted">{track.artist}</p>
                </div>
              </div>
              <span className="hidden truncate text-xs text-muted sm:block">{track.album}</span>
              <span className="font-mono text-xs text-muted">{track.duration}</span>
              <button onClick={() => setLiked((current) => isLiked ? current.filter((title) => title !== track.title) : [...current, track.title])} aria-label={isLiked ? "Unlike" : "Like"} className={isLiked ? "text-violet-400" : "text-muted hover:text-paper"}>
                <Heart size={17} fill={isLiked ? "currentColor" : "none"} />
              </button>
            </div>
          );
        })}
      </GlassCard>
    </AppLayout>
  );
}
