import { website } from "@/lib/nap";

/** Bot policy: contract §5.1 + lead decision 2026-11-29. Do not Disallow Google-Extended. */
export default function robots() {
  const allow = ["Googlebot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"];
  const disallow = ["GPTBot", "ClaudeBot"];
  return {
    rules: [
      ...allow.map((userAgent) => ({ userAgent, allow: "/" })),
      ...disallow.map((userAgent) => ({ userAgent, disallow: "/" })),
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${website}/sitemap.xml`,
  };
}
