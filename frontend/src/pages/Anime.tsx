import { AppLayout } from "../components/layout/AppLayout";
import { GlassCard } from "../components/ui/GlassCard";
import { Play, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";

const ANIME = [
  { title: "Frieren: Beyond Journey's End", meta: "Episode 18", format: "TV", genre: "Fantasy", score: "9.2", accent: "from-violet-600 to-fuchsia-500" },
  { title: "Solo Leveling", meta: "Episode 9", format: "TV", genre: "Action", score: "8.7", accent: "from-cyan-700 to-blue-500" },
  { title: "The Apothecary Diaries", meta: "Episode 11", format: "TV", genre: "Mystery", score: "8.9", accent: "from-emerald-700 to-teal-400" },
  { title: "Dandadan", meta: "Episode 7", format: "TV", genre: "Supernatural", score: "8.6", accent: "from-pink-700 to-orange-400" },
  { title: "Orb: On the Movements of the Earth", meta: "Episode 4", format: "TV", genre: "Drama", score: "8.5", accent: "from-amber-700 to-yellow-400" },
  { title: "Blue Lock", meta: "Episode 13", format: "TV", genre: "Sports", score: "8.1", accent: "from-blue-700 to-cyan-400" },
];

export default function Anime() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const visible = useMemo(
    () =>
      ANIME.filter(
        (item) =>
          (filter === "All" || item.genre === filter) &&
          item.title.toLowerCase().includes(query.toLowerCase())
      ),
    [query, filter]
  );

  return (
    <AppLayout title="Anime">
      <div className="mb-6 overflow-hidden rounded-3xl border border-edge bg-void-radial">
        <div className="grid md:grid-cols-[1.2fr_.8fr] items-end gap-8 p-6 sm:p-8">
          <div>
            <span className="eyebrow">Continue watching</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold">Frieren: Beyond Journey's End</h2>
            <p className="mt-3 max-w-lg text-sm text-muted">Continue from episode 18. An elven mage's journey through memories, magic, and the passage of time.</p>
            <a
              href="https://www.crunchyroll.com/search?q=Frieren%20Beyond%20Journey's%20End"
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-5"
            >
              <Play size={17} fill="currentColor" /> Continue episode
            </a>
          </div>
          <div className="hidden md:block rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-600/40 via-fuchsia-500/20 to-cyan-400/20 p-8 aspect-[16/10]">
            <div className="h-full rounded-xl border border-white/10 bg-black/20 flex items-end p-4">
              <div className="w-full">
                <div className="h-1.5 rounded-full bg-white/15">
                  <div className="h-full w-[68%] rounded-full bg-pulse-gradient" />
                </div>
                <div className="mt-2 flex justify-between font-mono text-[10px] text-white/70">
                  <span>18:42</span><span>27:30</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 rounded-xl border border-edge bg-surface px-3 py-2.5 sm:w-72">
          <Search size={16} className="text-muted" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search anime" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted" />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto">
          <SlidersHorizontal size={16} className="shrink-0 text-muted" />
          {["All", "Fantasy", "Action", "Mystery", "Drama"].map((genre) => (
            <button key={genre} onClick={() => setFilter(genre)} className={`shrink-0 rounded-full px-3 py-2 text-xs font-medium border ${filter === genre ? "border-violet-400/50 bg-violet-500/15 text-violet-300" : "border-edge text-muted hover:text-paper"}`}>
              {genre}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {visible.map((item) => (
          <GlassCard key={item.title} padding="sm" className="overflow-hidden p-0">
            <div className={`relative aspect-[16/11] bg-gradient-to-br ${item.accent}`}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,.25),transparent_28%)]" />
              <span className="absolute left-3 top-3 rounded-md bg-black/40 px-2 py-1 text-[10px] font-mono text-white backdrop-blur">{item.format}</span>
              <span className="absolute bottom-3 right-3 rounded-md bg-black/50 px-2 py-1 text-xs font-mono text-white">{item.score}</span>
            </div>
            <div className="p-4">
              <h3 className="line-clamp-2 min-h-10 font-display text-sm font-semibold">{item.title}</h3>
              <p className="mt-1 text-xs text-muted">{item.meta}</p>
              <a href={`https://www.crunchyroll.com/search?q=${encodeURIComponent(item.title)}`} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200">
                <Play size={13} fill="currentColor" /> Watch now
              </a>
            </div>
          </GlassCard>
        ))}
      </div>
    </AppLayout>
  );
}
