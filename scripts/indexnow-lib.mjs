import { createHash } from "node:crypto";

// Public by design: IndexNow verifies ownership by fetching /<key>.txt.
export const origin = "https://defensenetsolutions.com";
export const host = "defensenetsolutions.com";
export const key = "ad4138f437b75b2c42663e635d2e6413";

export function canonicalUrl(value) {
  const url = new URL(value, origin);
  if (url.origin !== origin || url.username || url.password || url.search || url.hash)
    throw new Error(`Only canonical, query-free defensenetsolutions.com URLs are allowed: ${value}`);
  return url.href;
}

export function contentHash(html) {
  const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? html;
  // Ignore the shared header, footer and scripts, so publishing one article
  // does not mark every page (whose footer lists the latest advisories) as changed.
  const main = body.replace(/<(script|style|nav|header|footer)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
  const text = main.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const links = [...main.matchAll(/href="([^"]+)"/g)].map((m) => m[1]).sort();
  const title = html.match(/<title>(.*?)<\/title>/)?.[1] ?? "";
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "";
  return createHash("sha256").update(JSON.stringify({ text, links, title, description })).digest("hex");
}

export function changedUrls(previous, current) {
  return [...new Set([...Object.keys(previous), ...Object.keys(current)])]
    .filter((url) => previous[url] !== current[url])
    .map(canonicalUrl);
}

export async function submitUrls(urls, request = fetch) {
  const urlList = [...new Set(urls.map(canonicalUrl))];
  if (!urlList.length) return { count: 0 };
  if (urlList.length > 10000) throw new Error("IndexNow batch exceeds 10,000 URLs");
  const keyLocation = `${origin}/${key}.txt`;
  const verification = await request(keyLocation, { redirect: "error", signal: AbortSignal.timeout(30000) });
  if (!verification.ok || (await verification.text()).trim() !== key)
    throw new Error("IndexNow key is not live on the canonical host; deploy first");
  const response = await request("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
    signal: AbortSignal.timeout(30000),
  });
  // 200 = accepted, 202 = accepted while key verification is pending.
  if (![200, 202].includes(response.status))
    throw new Error(`IndexNow returned HTTP ${response.status}; state was not advanced. Retry later for 429/5xx.`);
  return { count: urlList.length, status: response.status };
}
