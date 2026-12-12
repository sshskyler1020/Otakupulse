import { useEffect, useState } from "react";

interface MetadataValue {
  value?: string;
}

interface CommonsAudioInfo {
  url: string;
  mime: string;
  extmetadata?: {
    Artist?: MetadataValue;
    LicenseShortName?: MetadataValue;
    LicenseUrl?: MetadataValue;
  };
}

interface CommonsPage {
  pageid: number;
  title: string;
  imageinfo?: CommonsAudioInfo[];
}

interface CommonsResponse {
  query?: {
    pages?: Record<string, CommonsPage>;
  };
}

export interface CommonsTrack {
  id: number;
  title: string;
  artist: string;
  audioUrl: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string | null;
}

function plainText(value: string | undefined, fallback: string) {
  const text = value?.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  return text || fallback;
}

function getDisplayTitle(fileTitle: string) {
  return fileTitle
    .replace(/^File:/i, "")
    .replace(/\.(mp3|ogg|oga|flac|wav|opus|m4a)$/i, "")
    .replace(/_/g, " ");
}

export function useCommonsMusic(query: string, retry: number) {
  const [tracks, setTracks] = useState<CommonsTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({
      action: "query",
      generator: "search",
      gsrnamespace: "6",
      gsrlimit: "24",
      gsrsearch: `${query.trim() || "music"} filetype:audio`,
      prop: "imageinfo",
      iiprop: "url|mime|extmetadata",
      format: "json",
      origin: "*",
    });

    setLoading(true);
    setError(null);

    fetch(`https://commons.wikimedia.org/w/api.php?${params}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Music catalog request failed (${response.status}). Please try again.`);
        }
        return (await response.json()) as CommonsResponse;
      })
      .then((response) => {
        const results = Object.values(response.query?.pages ?? {})
          .flatMap((page) => {
            const audio = page.imageinfo?.[0];
            const license = audio?.extmetadata?.LicenseShortName?.value;
            if (!audio || !audio.mime.startsWith("audio/") || !license) return [];

            return [{
              id: page.pageid,
              title: getDisplayTitle(page.title),
              artist: plainText(audio.extmetadata?.Artist?.value, "Unknown artist"),
              audioUrl: audio.url,
              sourceUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, "_"))}`,
              license,
              licenseUrl: audio.extmetadata?.LicenseUrl?.value ?? null,
            }];
          });
        setTracks(results);
      })
      .catch((cause: unknown) => {
        if (cause instanceof DOMException && cause.name === "AbortError") return;
        setError(cause instanceof Error ? cause.message : "Could not load music.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [query, retry]);

  return { tracks, loading, error };
}
