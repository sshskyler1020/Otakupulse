import { AppLayout } from "../components/layout/AppLayout";
import { GlassCard } from "../components/ui/GlassCard";
import { Play, Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getJikanImage, getJikanTitle, useJikanCatalog } from "../lib/jikan";

export default function Anime() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(query.trim()), 450);
    return () => window.clearTimeout(timer);
  }, [query]);

  const { titles, loading, error } = useJikanCatalog("anime", search, retry);
  const visible = useMemo(
    () => filter === "All"
      ? titles
      : titles.filter((item) => item.genres.some((genre) => genre.name.toLowerCase() === filter.toLowerCase())),
    [titles, filter]
  );

  return (
    <AppLayout title="Anime">
      <div className="mb-6 overflow-hidden rounded-3xl border border-edge bg-void-radial">
        <div className="grid md:grid-cols-[1.2fr_.8fr] items-center gap-8 p-6 sm:p-8">
          <div>
            <span className="eyebrow">Jikan anime catalog</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold">Find your next series.</h2>
            <p className="mt-3 max-w-lg text-sm text-muted">Search anime, explore currently airing shows, and view ratings and details from MyAnimeList.</p>
          </div>
          <div className="hidden md:flex items-center justify-center gap-3 text-violet-300/80">
            <span className="h-20 w-20 rounded-2xl border border-violet-400/20 bg-violet-500/10 flex items-center justify-center"><Play size={28} /></span>
            <span className="h-14 w-14 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 flex items-center justify-center"><Play size={20} /></span>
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
        {loading && Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="glass-card aspect-[3/4] animate-pulse bg-surface-2" />
        ))}
        {!loading && !error && visible.map((item) => {
          const image = getJikanImage(item);
          return (
            <GlassCard key={item.mal_id} padding="sm" className="overflow-hidden p-0">
              <div className="relative aspect-[3/4] bg-gradient-to-br from-violet-800 to-cyan-700">
                {image && <img src={image} alt={getJikanTitle(item)} loading="lazy" className="h-full w-full object-cover" />}
                <span className="absolute left-3 top-3 rounded-md bg-black/60 px-2 py-1 text-[10px] font-mono text-white backdrop-blur">{item.type || "Anime"}</span>
                {item.score !== null && <span className="absolute bottom-3 right-3 rounded-md bg-black/60 px-2 py-1 text-xs font-mono text-white">★ {item.score.toFixed(1)}</span>}
              </div>
              <div className="p-4">
                <h3 className="line-clamp-2 min-h-10 font-display text-sm font-semibold">{getJikanTitle(item)}</h3>
                <p className="mt-1 text-xs text-muted">{item.episodes ? `${item.episodes} episodes` : "Episode count unknown"}</p>
                <a href={item.url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200">
                  View details <Play size={13} />
                </a>
              </div>
            </GlassCard>
          );
        })}
        {!loading && error && (
          <div className="col-span-full">
            <GlassCard className="text-center">
              <p className="text-sm text-red-300">{error}</p>
              <button onClick={() => setRetry((value) => value + 1)} className="btn-secondary mt-4 !px-4 !py-2 text-sm">Try again</button>
            </GlassCard>
          </div>
        )}
        {!loading && !error && visible.length === 0 && (
          <p className="col-span-full py-8 text-center text-sm text-muted">No anime found. Try another title or genre.</p>
        )}
      </div>
    </AppLayout>
  );
}
