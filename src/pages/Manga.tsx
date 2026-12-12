import { AppLayout } from "../components/layout/AppLayout";
import { GlassCard } from "../components/ui/GlassCard";
import { Bookmark, Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getJikanImage, getJikanTitle, useJikanCatalog } from "../lib/jikan";

export default function Manga() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<number[]>([]);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setSearch(query.trim()), 450);
    return () => window.clearTimeout(timer);
  }, [query]);

  const { titles, loading, error } = useJikanCatalog("manga", search, retry);
  const visible = useMemo(
    () => filter === "All"
      ? titles
      : titles.filter((item) => item.genres.some((genre) => genre.name.toLowerCase() === filter.toLowerCase())),
    [titles, filter]
  );

  return (
    <AppLayout title="Manga">
      <div className="mb-6 flex items-end justify-between rounded-3xl border border-edge bg-void-radial p-6 sm:p-8">
        <div>
          <span className="eyebrow">Jikan manga catalog</span>
          <h2 className="mt-2 text-3xl font-bold">Discover your next read.</h2>
          <p className="mt-2 text-sm text-muted">Search manga, browse popular titles, and open the MyAnimeList details.</p>
        </div>
        <div className="hidden sm:block font-mono text-4xl font-bold text-cyan-300">{loading ? "…" : visible.length}</div>
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 rounded-xl border border-edge bg-surface px-3 py-2.5 sm:w-72">
          <Search size={16} className="text-muted" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search manga" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted" />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto">
          <SlidersHorizontal size={16} className="shrink-0 text-muted" />
          {["All", "Action", "Mystery", "Romance", "Horror"].map((genre) => (
            <button key={genre} onClick={() => setFilter(genre)} className={`shrink-0 rounded-full px-3 py-2 text-xs font-medium border ${filter === genre ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-300" : "border-edge text-muted hover:text-paper"}`}>{genre}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {loading && Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="glass-card aspect-[3/4] animate-pulse bg-surface-2" />
        ))}
        {!loading && !error && visible.map((item) => {
          const isSaved = saved.includes(item.mal_id);
          const image = getJikanImage(item);
          return (
            <GlassCard key={item.mal_id} padding="sm" className="overflow-hidden p-0">
              <div className="relative aspect-[3/4] bg-gradient-to-br from-fuchsia-800 to-cyan-700">
                {image && <img src={image} alt={getJikanTitle(item)} loading="lazy" className="h-full w-full object-cover" />}
                <button
                  onClick={() => setSaved((current) => isSaved ? current.filter((id) => id !== item.mal_id) : [...current, item.mal_id])}
                  className="absolute right-3 top-3 rounded-lg border border-white/15 bg-black/35 p-2 text-white backdrop-blur"
                  aria-label={isSaved ? "Remove from saved" : "Save manga"}
                >
                  <Bookmark size={16} fill={isSaved ? "currentColor" : "none"} />
                </button>
                <span className="absolute bottom-3 left-3 right-3 font-display text-lg font-bold text-white drop-shadow">{getJikanTitle(item)}</span>
              </div>
              <div className="p-4">
                <p className="font-mono text-xs text-cyan-300">{item.chapters ? `${item.chapters} chapters` : "Chapter count unknown"}{item.volumes ? ` · ${item.volumes} volumes` : ""}</p>
                <p className="mt-1 text-xs text-muted">{item.type || "Manga"}{item.score !== null ? ` · ★ ${item.score.toFixed(1)}` : ""}</p>
                <a href={item.url} target="_blank" rel="noreferrer" className="mt-3 inline-block text-xs font-medium text-violet-300 hover:text-violet-200">View details</a>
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
          <p className="col-span-full py-8 text-center text-sm text-muted">No manga found. Try another title or genre.</p>
        )}
      </div>
    </AppLayout>
  );
}
