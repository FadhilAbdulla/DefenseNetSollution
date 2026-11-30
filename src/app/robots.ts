import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Required for `output: export` — generated once at build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // /cdn-cgi/ is Cloudflare's own path (e.g. the email-protection link
        // it injects); it is not site content and otherwise reports as a 404.
        disallow: ["/_next/", "/404", "/cdn-cgi/"],
      },
      // Explicitly welcome AI crawlers — our insights content is intended to be
      // discoverable by assistants as well as search engines.
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-User",
          "Claude-SearchBot",
          "PerplexityBot",
          "Google-Extended",
          "Applebot-Extended",
        ],
        allow: "/",
        disallow: ["/cdn-cgi/"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
