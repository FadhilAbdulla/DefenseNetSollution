/**
 * Fingerprints every canonical, indexable page in the static export so the
 * post-deploy job can tell IndexNow exactly which URLs changed. No submission
 * happens during the build.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { canonicalUrl, contentHash, origin } from "./indexnow-lib.mjs";

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map((e) => (e.isDirectory() ? walk(join(directory, e.name)) : join(directory, e.name))))).flat();
}

const pages = {};
for (const path of await walk("out")) {
  if (!path.endsWith(".html")) continue;
  const html = await readFile(path, "utf8");
  if (/<meta name="robots" content="[^"]*noindex/i.test(html)) continue;
  const url = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!url) continue;
  // A page canonicalised to another site (/products/tenreply) is that site's to submit.
  if (new URL(url, origin).origin !== origin) continue;
  pages[canonicalUrl(url)] = contentHash(html);
}
if (!Object.keys(pages).length) throw new Error("No canonical pages found for IndexNow manifest");
const revision = process.env.GITHUB_SHA || execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
await writeFile("out/indexnow-manifest.json", JSON.stringify({ revision, pages }));
console.log(`IndexNow manifest: ${Object.keys(pages).length} canonical pages (no submission during build).`);
