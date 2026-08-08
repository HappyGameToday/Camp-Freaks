export interface WikipediaSummary {
  title: string;
  extract: string;
  thumbnailUrl: string | null;
  pageUrl: string;
}

// ImageNet class names are sometimes several comma-separated synonyms
// (e.g. "long-horned beetle, longicorn, longicorn beetle") — the first is
// the canonical one and the best Wikipedia lookup candidate.
export async function getWikipediaSummary(rawTitle: string): Promise<WikipediaSummary | null> {
  const title = rawTitle.split(",")[0].trim();
  if (!title) return null;

  try {
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
    );
    if (!res.ok) return null;

    const data = await res.json();
    if (data.type === "disambiguation" || !data.extract) return null;

    return {
      title: data.title,
      extract: data.extract,
      thumbnailUrl: data.thumbnail?.source ?? null,
      pageUrl:
        data.content_urls?.desktop?.page ??
        `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`,
    };
  } catch {
    return null;
  }
}
