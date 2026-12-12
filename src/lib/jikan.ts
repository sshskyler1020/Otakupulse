import { useEffect, useState } from "react";

export type JikanCatalog = "anime" | "manga";

export interface JikanTitle {
  mal_id: number;
  url: string;
  title: string;
  title_english: string | null;
  images: {
    webp?: { image_url?: string | null; large_image_url?: string | null };
    jpg?: { image_url?: string | null; large_image_url?: string | null };
  };
  synopsis: string | null;
  type: string | null;
  score: number | null;
  episodes?: number | null;
  chapters?: number | null;
  volumes?: number | null;
  genres: { mal_id: number; name: string }[];
}

interface JikanResponse {
  data: JikanTitle[];
}

const API_URL = "https://api.jikan.moe/v4";

export function useJikanCatalog(catalog: JikanCatalog, query: string, retry: number) {
  const [titles, setTitles] = useState<JikanTitle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ limit: "12", sfw: "true" });
    const search = query.trim();
    const endpoint = search ? catalog : `top/${catalog}`;

    if (search) {
      params.set("q", search);
    } else if (catalog === "anime") {
      params.set("filter", "airing");
    }

    setLoading(true);
    setError(null);

    fetch(`${API_URL}/${endpoint}?${params}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          if (response.status === 429) {
            throw new Error("Jikan is receiving too many requests. Wait a moment and try again.");
          }
          throw new Error(`Jikan request failed (${response.status}). Please try again.`);
        }
        return (await response.json()) as JikanResponse;
      })
      .then((response) => setTitles(response.data))
      .catch((cause: unknown) => {
        if (cause instanceof DOMException && cause.name === "AbortError") return;
        setError(cause instanceof Error ? cause.message : "Could not load catalog results.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [catalog, query, retry]);

  return { titles, loading, error };
}

export function getJikanImage(title: JikanTitle) {
  return title.images.webp?.large_image_url ?? title.images.jpg?.large_image_url ??
    title.images.webp?.image_url ?? title.images.jpg?.image_url ?? null;
}

export function getJikanTitle(title: JikanTitle) {
  return title.title_english || title.title;
}
