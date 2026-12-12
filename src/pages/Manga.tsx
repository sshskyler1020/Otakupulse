import { AppLayout } from "../components/layout/AppLayout";
import { GlassCard } from "../components/ui/GlassCard";
import { Bookmark, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";

const MANGA = [
  { title: "Chainsaw Man", chapter: "Chapter 201", genre: "Action", accent: "from-red-700 to-orange-500" },
  { title: "Dandadan", chapter: "Chapter 188", genre: "Supernatural", accent: "from-fuchsia-700 to-pink-400" },
  { title: "Kagurabachi", chapter: "Chapter 82", genre: "Action", accent: "from-violet-800 to-blue-500" },
  { title: "The Apothecary Diaries", chapter: "Chapter 77", genre: "Mystery", accent: "from-emerald-700 to-lime-400" },
  { title: "Blue Box", chapter: "Chapter 201", genre: "Romance", accent: "from-sky-700 to-cyan-300" },
  { title: "The Summer Hikaru Died", chapter: "Chapter 54", genre: "Horror", accent: "from-slate-700 to-violet-500" },
];

export default function Manga() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [saved, setSaved] = useState<string[]>([]);
  const visible = useMemo(
    () => MANGA.filter((item) => (filter === "All" || item.genre === filter) && item.title.toLowerCase().includes(query.toLowerCase())),
    [query, filter]
  );

  return (
    <AppLayout title="Manga">
      <div className="mb-6 flex items-end justify-between rounded-3xl border border-edge bg-void-radial p-6 sm:p-8">
        <div>
          <span className="eyebrow">Your reading queue</span>
          <h2 className="mt-2 text-3xl font-bold">Pick up where you left off</h2>
          <p className="mt-2 text-sm text-muted">Chapters are synced to your reading list.</p>
        </div>
        <div className="hidden sm:block font-mono text-4xl font-bold text-cyan-300">6</div>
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
        {visible.map((item) => {
          const isSaved = saved.includes(item.title);
          return (
            <GlassCard key={item.title} padding="sm" className="overflow-hidden p-0">
              <div className={`relative aspect-[4/5] bg-gradient-to-br ${item.accent}`}>
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.18),transparent_45%)]" />
                <button
                  onClick={() => setSaved((current) => isSaved ? current.filter((title) => title !== item.title) : [...current, item.title])}
                  className="absolute right-3 top-3 rounded-lg border border-white/15 bg-black/35 p-2 text-white backdrop-blur"
                  aria-label={isSaved ? "Remove from saved" : "Save manga"}
                >
                  <Bookmark size={16} fill={isSaved ? "currentColor" : "none"} />
                </button>
                <span className="absolute bottom-3 left-3 right-3 font-display text-lg font-bold text-white drop-shadow">{item.title}</span>
              </div>
              <div className="p-4">
                <p className="font-mono text-xs text-cyan-300">{item.chapter}</p>
                <p className="mt-1 text-xs text-muted">{item.genre}</p>
                <a href={`https://www.viz.com/search?search=${encodeURIComponent(item.title)}`} target="_blank" rel="noreferrer" className="mt-3 inline-block text-xs font-medium text-violet-300 hover:text-violet-200">Read legally</a>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </AppLayout>
  );
}
