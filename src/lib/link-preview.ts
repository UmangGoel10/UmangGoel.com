import { cacheLife } from "next/cache";

// Open Graph data for hover previews, read on the server and cached, so
// visitors never wait on (or reveal themselves to) the linked site.
// Adapted from aniketpawar.com's glimpse (MIT, Aniket Pawar).

export type LinkPreviewData = {
  href: string;
  host: string;
  title: string | null;
  description: string | null;
  image: string | null;
  favicon: string | null;
};

const META_TAG = /<meta\s[^>]*>/giu;
const LINK_TAG = /<link\s[^>]*>/giu;
const ATTRIBUTE = /([^\s=/>]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/gu;
const TITLE = /<title[^>]*>([^<]+)<\/title>/iu;

const decode = (value: string) =>
  value
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&#x27;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&")
    .trim();

function attributesOf(tag: string) {
  const attributes = new Map<string, string>();
  for (const [, name, double, single] of tag.matchAll(ATTRIBUTE)) attributes.set(name.toLowerCase(), double ?? single ?? "");
  return attributes;
}

export async function getLinkPreview(href: string): Promise<LinkPreviewData> {
  "use cache";

  const url = new URL(href);
  const fallback: LinkPreviewData = {
    href,
    host: url.hostname.replace(/^www\./u, ""),
    title: null,
    description: null,
    image: null,
    favicon: `${url.origin}/favicon.ico`,
  };

  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; LinkPreview/1.0)", Accept: "text/html" },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error(`${href} responded ${response.status}`);

    // The <head> is all we need.
    const html = (await response.text()).slice(0, 300_000);
    const resolve = (value: string | undefined) => {
      if (!value) return null;
      try {
        return new URL(value, response.url).href;
      } catch {
        return null;
      }
    };

    const meta = new Map<string, string>();
    for (const [tag] of html.matchAll(META_TAG)) {
      const attributes = attributesOf(tag);
      const key = (attributes.get("property") ?? attributes.get("name"))?.toLowerCase();
      const content = attributes.get("content");
      if (key && content && !meta.has(key)) meta.set(key, decode(content));
    }

    let icon: string | undefined;
    for (const [tag] of html.matchAll(LINK_TAG)) {
      const attributes = attributesOf(tag);
      const rel = attributes.get("rel")?.toLowerCase() ?? "";
      if (/(^|\s)(icon|apple-touch-icon)(\s|$)/u.test(rel) && attributes.get("href")) {
        icon = attributes.get("href");
        if (rel.includes("apple-touch-icon")) break;
      }
    }

    const pageTitle = html.match(TITLE)?.[1];
    cacheLife("days");
    return {
      ...fallback,
      title: meta.get("og:title") ?? (pageTitle ? decode(pageTitle) : null),
      description: meta.get("og:description") ?? meta.get("description") ?? null,
      image: resolve(meta.get("og:image") ?? meta.get("twitter:image")),
      favicon: resolve(icon) ?? fallback.favicon,
    };
  } catch {
    // Unreachable or blocked (LinkedIn refuses bots): show the host and favicon only.
    cacheLife("hours");
    return fallback;
  }
}

/** Fill gaps with known facts, for sites that refuse to share their metadata. */
export function withFallback(preview: LinkPreviewData, known: Partial<LinkPreviewData>): LinkPreviewData {
  return {
    ...preview,
    title: preview.title ?? known.title ?? null,
    description: preview.description ?? known.description ?? null,
    image: preview.image ?? known.image ?? null,
  };
}
