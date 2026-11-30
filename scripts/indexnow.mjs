/**
 *   npm run indexnow -- --dry-run /changed-page /another-page
 *   npm run indexnow -- /changed-page /another-page
 *   npm run indexnow -- --deployed      # changed pages since the last baseline (CI)
 *   npm run indexnow -- --deployed --all  # every live page once (backfill)
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { canonicalUrl, changedUrls, origin, submitUrls } from "./indexnow-lib.mjs";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const auto = args.includes("--deployed");
const all = args.includes("--all");
let urls;
let manifest;
if (auto) {
  const response = await fetch(`${origin}/indexnow-manifest.json`, { cache: "no-store", signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error("Production manifest is not deployed yet");
  manifest = await response.json();
  if (!manifest.pages || !/^[0-9a-f]{40}$/.test(manifest.revision)) throw new Error("Invalid production manifest");
  if (process.env.EXPECTED_REVISION && manifest.revision !== process.env.EXPECTED_REVISION)
    throw new Error("Canonical host is serving a different deployment; do not submit stale URLs");
  let previous;
  try {
    previous = JSON.parse(await readFile(".indexnow/state.json", "utf8"));
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  // Without a baseline, only an explicit --all submits; otherwise the first run
  // records the baseline instead of re-announcing every old page.
  urls = all ? Object.keys(manifest.pages).map(canonicalUrl) : previous ? changedUrls(previous.pages, manifest.pages) : [];
} else {
  const unknown = args.filter((a) => a.startsWith("--") && a !== "--dry-run");
  if (unknown.length) throw new Error(`Unknown options: ${unknown.join(", ")}`);
  urls = args.filter((a) => a !== "--dry-run").map(canonicalUrl);
  if (!urls.length) throw new Error("Usage: npm run indexnow -- [--dry-run] /page ... OR --deployed [--all]");
}
if (dryRun) {
  console.log(JSON.stringify({ dryRun: true, count: urls.length, urls: urls.slice(0, 20) }, null, 2));
} else {
  console.log(JSON.stringify(await submitUrls(urls)));
  if (manifest) {
    await mkdir(".indexnow", { recursive: true });
    await writeFile(".indexnow/state.json", JSON.stringify(manifest));
    console.log("Baseline saved. Submission is a notification, not guaranteed indexing.");
  }
}
