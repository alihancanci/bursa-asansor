import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/*"],
      },
      // Yapay Zeka (AI) Modelleri için VIP Geçiş İzni (GEO Taktik)
      {
        userAgent: [
          "OAI-SearchBot",
          "GPTBot",
          "ChatGPT-User",
          "Google-Extended",
          "Claude-SearchBot",
          "ClaudeBot",
          "Claude-Web",
          "PerplexityBot",
          "anthropic-ai",
          "OmgiliBot",
          "YandexBot",
          "Applebot",
          "Applebot-Extended",
          "Meta-ExternalAgent",
          "facebookexternalhit",
          "Bytespider",
          "cohere-ai"
        ],
        allow: "/",
      }
    ],
    sitemap: [
      "https://bursakiralikasansor.com/sitemap.xml"
    ],
  };
}
