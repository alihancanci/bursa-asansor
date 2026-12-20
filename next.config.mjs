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
    const focusCoreDistricts = ["nilufer", "osmangazi", "yildirim", "mudanya", "gursu", "gemlik"];
    const outerKiralikDistricts = ["karacabey", "inegol", "orhangazi", "yenisehir", "iznik"];
    const outerAllDistricts = [
      "inegol", "orhangazi", "karacabey", "iznik", "yenisehir",
      "mustafakemalpasa", "kestel", "orhaneli", "keles", "harmancik", "buyukorhan"
    ];

    const directRedirects = [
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
        source: "/bursa-merkez-asansorlu-komple-ev-tasima",
        destination: "/bursa-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/bursa-merkez-sehir-ici-nakliye",
        destination: "/bursa-evden-eve-nakliyat",
        permanent: true,
      },
      {
        source: "/bursa-merkez-dis-cephe-esya-asansoru",
        destination: "/",
        permanent: true,
      },
      {
        source: "/bursa-merkez-asansorlu-nakliye-araci",
        destination: "/",
        permanent: true,
      },
      {
        source: "/bursa-merkez-mobilya-tasima-asansoru",
        destination: "/bursa-merkez-beyaz-esya-tasima-asansoru",
        permanent: true,
      },
      // 6 Merkez ilçede ev taşıma türevlerini tek ilçe nakliyat sayfasında topla
      ...focusCoreDistricts.flatMap((d) => [
        {
          source: `/${d}-evden-eve-asansorlu-nakliyat`,
          destination: `/${d}-evden-eve-nakliyat`,
          permanent: true,
        },
        {
          source: `/${d}-asansorlu-ev-tasima`,
          destination: `/${d}-evden-eve-nakliyat`,
          permanent: true,
        },
        {
          source: `/${d}-asansorlu-komple-ev-tasima`,
          destination: `/${d}-evden-eve-nakliyat`,
          permanent: true,
        },
        {
          source: `/${d}-sehir-ici-nakliye`,
          destination: `/${d}-evden-eve-nakliyat`,
          permanent: true,
        },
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
      // Dış ilçelerde yalnızca kiralık asansör hizmeti sunulur; evden eve nakliyat aramaları ana merkeze 301 yönlenir
      ...outerAllDistricts.flatMap((d) => [
        {
          source: `/${d}-evden-eve-nakliyat`,
          destination: "/bursa-evden-eve-nakliyat",
          permanent: true,
        },
        {
          source: `/${d}-evden-eve-asansorlu-nakliyat`,
          destination: "/bursa-evden-eve-nakliyat",
          permanent: true,
        },
        {
          source: `/${d}-asansorlu-ev-tasima`,
          destination: "/bursa-evden-eve-nakliyat",
          permanent: true,
        },
        {
          source: `/${d}-asansorlu-komple-ev-tasima`,
          destination: "/bursa-evden-eve-nakliyat",
          permanent: true,
        },
        {
          source: `/${d}-sehir-ici-nakliye`,
          destination: "/bursa-evden-eve-nakliyat",
          permanent: true,
        },
      ]),
      // 5 Dış kiralık asansör ilçesinde saatlik ve fiyat kopyalarını tek ana kiralik-asansor sayfasında konsolide et
      ...outerKiralikDistricts.flatMap((d) => [
        {
          source: `/${d}-saatlik-asansor-kiralama`,
          destination: `/${d}-kiralik-asansor`,
          permanent: true,
        },
        {
          source: `/${d}-kiralik-asansor-fiyatlari`,
          destination: `/${d}-kiralik-asansor`,
          permanent: true,
        },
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
        destination: d === "bursa-merkez" ? "/" : `/${d}-kiralik-asansor`,
        permanent: true,
      })),
    ];

    const redirectDestinationMap = new Map(
      directRedirects.map((r) => [r.source, r.destination]),
    );

    return [
      // Remove obsolete language prefixes in a single hop (no redirect chains)
      ...legacyLocaleRedirectPaths.map((path) => ({
        source: `/:locale(en|ru|ar)/${path}`,
        destination: redirectDestinationMap.get(`/${path}`) ?? `/${path}`,
        permanent: true,
      })),
      {
        source: "/:locale(en|ru|ar)",
        destination: "/",
        permanent: true,
      },
      {
        source: "/:locale(en|ru|ar)/bursa-merkez-kiralik-mobil-asansor",
        destination: "/",
        permanent: true,
      },
      {
        source: "/:locale(en|ru|ar)/:district(osmangazi|nilufer|yildirim|inegol|gemlik|gursu|mudanya|orhangazi|karacabey|iznik|mustafakemalpasa|yenisehir|kestel|orhaneli|keles|harmancik|buyukorhan)-kiralik-mobil-asansor",
        destination: "/:district-kiralik-asansor",
        permanent: true,
      },
      {
        source: "/ru/index.html",
        destination: "/",
        permanent: true,
      },
      ...directRedirects,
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
