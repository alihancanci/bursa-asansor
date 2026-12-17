/** @type {import('next').NextConfig} */
import { readFileSync } from "node:fs";

const legacyLocaleRedirectPaths = JSON.parse(
  readFileSync(new URL("./legacy-locale-redirect-paths.json", import.meta.url), "utf8"),
);

const nextConfig = {
  trailingSlash: false,
  images: {
    unoptimized: false,
  },
  // Vercel build-time optimizations (TypeScript)
  typescript: { ignoreBuildErrors: true },

  async redirects() {
    const districts = [
      "bursa-merkez", "osmangazi", "nilufer", "yildirim", "inegol",
      "gemlik", "gursu", "mudanya", "orhangazi", "karacabey",
      "iznik", "mustafakemalpasa", "yenisehir", "kestel", "orhaneli",
      "keles", "harmancik", "buyukorhan"
    ];
    return [
      // Remove obsolete language prefixes only when the Turkish destination
      // is a known current route. Unknown legacy URLs keep their 404 response.
      ...legacyLocaleRedirectPaths.map((path) => ({
        source: `/:locale(en|ru|ar)/${path}`,
        destination: `/${path}`,
        permanent: true,
      })),
      {
        source: "/:locale(en|ru|ar)",
        destination: "/",
        permanent: true,
      },
      {
        source: "/:locale(en|ru|ar)/:district(bursa-merkez|osmangazi|nilufer|yildirim|inegol|gemlik|gursu|mudanya|orhangazi|karacabey|iznik|mustafakemalpasa|yenisehir|kestel|orhaneli|keles|harmancik|buyukorhan)-kiralik-mobil-asansor",
        destination: "/:district-kiralik-asansor",
        permanent: true,
      },
      {
        source: "/ru/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/$",
        destination: "/",
        permanent: true,
      },
      {
        source: "/evden-eve-nakliye-bursa",
        destination: "/bursa-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/bursa-merkez-kiralik-asansor",
        destination: "/",
        permanent: true,
      },
      {
        source: "/bursa-merkez-evden-eve-nakliyat",
        destination: "/bursa-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/bursa-merkez-evden-eve-asansorlu-nakliyat",
        destination: "/bursa-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/bursa-merkez-asansorlu-ev-tasima",
        destination: "/bursa-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/mudanya-evden-eve-asansorlu-nakliyat",
        destination: "/mudanya-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/mudanya-asansorlu-ev-tasima",
        destination: "/mudanya-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/nilufer-evden-eve-asansorlu-nakliyat",
        destination: "/nilufer-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/nilufer-asansorlu-ev-tasima",
        destination: "/nilufer-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/osmangazi-evden-eve-asansorlu-nakliyat",
        destination: "/osmangazi-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/osmangazi-asansorlu-ev-tasima",
        destination: "/osmangazi-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/yildirim-evden-eve-asansorlu-nakliyat",
        destination: "/yildirim-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/yildirim-asansorlu-ev-tasima",
        destination: "/yildirim-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/gursu-evden-eve-asansorlu-nakliyat",
        destination: "/gursu-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/gursu-asansorlu-ev-tasima",
        destination: "/gursu-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/inegol-evden-eve-asansorlu-nakliyat",
        destination: "/inegol-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/gemlik-evden-eve-asansorlu-nakliyat",
        destination: "/gemlik-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/gemlik-asansorlu-ev-tasima",
        destination: "/gemlik-evden-eve-nakliyat",
        permanent: true,
      },
      ...["nilufer", "osmangazi", "yildirim", "mudanya", "gursu"].flatMap((d) => [
        {
          source: `/${d}-dis-cephe-esya-asansoru`,
          destination: `/${d}-kiralik-asansor`,
          permanent: true,
        },
        {
          source: `/${d}-mobilya-tasima-asansoru`,
          destination: `/${d}-kiralik-asansor`,
          permanent: true,
        },
      ]),
      ...districts.map((d) => ({
        source: `/${d}-kiralik-mobil-asansor`,
        destination: `/${d}-kiralik-asansor`,
        permanent: true,
      })),
      {
        source: '/:district-kiralik-mobil-asansor',
        destination: '/:district-kiralik-asansor',
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/evden-eve-nakliye-bursa",
        headers: [
          { key: "Content-Type", value: "text/html; charset=UTF-8" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
      {
        source: "/((?!yandex_8b02f2ef69ce4c35.html).*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/fonts/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/locations.kml",
        headers: [
          { key: "Content-Type", value: "application/vnd.google-earth.kml+xml" },
        ],
      },
    ];
  },
};

export default nextConfig;
