import type { MetadataRoute } from "next";
import { DISTRICTS, SERVICES } from "@/data";
import { BLOG_POSTS } from "@/data/blog";

const BASE_URL = "https://bursakiralikasansor.com";

// Sabit tarihler: Google'ın lastModified sinyalini doğru okuması için
const SITE_LAST_UPDATED = new Date("2026-12-20");
const BLOG_LAST_UPDATED = new Date("2026-12-20");
const SERVICE_PAGES_UPDATED = new Date("2026-12-20");

// 6 Ana Hedef İlçe (Merkez + Yakın Çevre) + Bursa Merkez
export const FOCUS_DISTRICTS = [
  "bursa-merkez",
  "nilufer",
  "osmangazi",
  "yildirim",
  "mudanya",
  "gursu",
  "gemlik",
];

// Yalnızca tek ana kiralik-asansor sayfası indekslenecek 5 dış ilçe
export const OUTER_KIRALIK_ASANSOR_DISTRICTS = [
  "karacabey",
  "inegol",
  "orhangazi",
  "yenisehir",
  "iznik",
];

// Ana Hedef İlçelerde İndekslenecek Ticari Hizmetler
export const FOCUS_DISTRICT_SERVICES = [
  "kiralik-asansor",
  "saatlik-asansor-kiralama",
  "kiralik-asansor-fiyatlari",
  "evden-eve-nakliyat",
];

// Bursa Merkezde Şirketler, Ustalar ve Bireyler İçin İndekslenecek B2B & Özel Uzmanlık Hizmetleri (Tekil URL - 0 İlçe Çakışması)
export const BURSA_MERKEZ_B2B_SERVICES = [
  "insaat-cephe-asansoru",
  "insaat-malzemesi-tasima-asansoru",
  "moloz-indirme-asansoru",
  "cam-ve-pencere-tasima-asansoru",
  "beyaz-esya-tasima-asansoru",
  "yuksek-kat-esya-tasima-asansoru",
  "piyano-tasima-asansoru",
  "ofis-tasimaciligi",
  "parca-esya-tasima",
  "villa-tasimaciligi",
  "ceyiz-tasima",
];

// Diğer İlçelerde Sadece Gerçekten Aranan 4 Çekirdek Hizmet İndekslenir
export const CORE_SERVICES_ALL_DISTRICTS = [
  "kiralik-asansor",
  "saatlik-asansor-kiralama",
  "kiralik-asansor-fiyatlari",
  "evden-eve-nakliyat",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: SITE_LAST_UPDATED, changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE_URL}/bursa-evden-eve-nakliyat`, lastModified: SITE_LAST_UPDATED, changeFrequency: "daily", priority: 0.98 },
    { url: `${BASE_URL}/bursa-sehirler-arasi-evden-eve-nakliyat`, lastModified: SITE_LAST_UPDATED, changeFrequency: "weekly", priority: 0.92 },
    { url: `${BASE_URL}/asansor-ve-tasinma-hesaplayici`, lastModified: SITE_LAST_UPDATED, changeFrequency: "weekly", priority: 0.92 },
    { url: `${BASE_URL}/hizmet-bolgelerimiz`, lastModified: SITE_LAST_UPDATED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/hakkimizda`, lastModified: SITE_LAST_UPDATED, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE_URL}/calismalarimiz`, lastModified: new Date("2026-12-17"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/blog`, lastModified: BLOG_LAST_UPDATED, changeFrequency: "weekly", priority: 0.85 },
  ];

  // Blog posts
  const blogPages: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => {
    const isMajorDistrictBlog = [
      "nilufer-kiralik-asansor-yuksek-kat-nakliyat",
      "osmangazi-kiralik-asansor-dar-sokak-tasima",
      "yildirim-kiralik-asansor-egimli-arazi-nakliyat",
      "mudanya-kiralik-asansor-guzelyali-nakliyat",
      "gursu-kiralik-asansor-evden-eve-nakliyat-rehberi",
      "tasinirken-asansor-zorunlu-mu",
      "asansorlu-evden-eve-nakliyat"
    ].includes(post.slug);

    return {
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: BLOG_LAST_UPDATED,
      changeFrequency: "weekly" as const,
      priority: isMajorDistrictBlog ? 0.88 : 0.75,
    };
  });

  // 6 Ana İlçe En Yüksek Otorite Sayfaları
  const PRIMARY_AUTHORITY_SLUGS = [
    "nilufer-kiralik-asansor",
    "osmangazi-kiralik-asansor",
    "yildirim-kiralik-asansor",
    "mudanya-kiralik-asansor",
    "gursu-kiralik-asansor",
    "gemlik-kiralik-asansor",
  ];

  const SECONDARY_PRIORITY_SLUGS = [
    "bursa-merkez-kiralik-asansor-fiyatlari",
    "nilufer-kiralik-asansor-fiyatlari",
    "osmangazi-kiralik-asansor-fiyatlari",
    "yildirim-kiralik-asansor-fiyatlari",
    "mudanya-kiralik-asansor-fiyatlari",
    "gursu-kiralik-asansor-fiyatlari",
    "gemlik-kiralik-asansor-fiyatlari",
    "nilufer-saatlik-asansor-kiralama",
    "osmangazi-saatlik-asansor-kiralama",
    "yildirim-saatlik-asansor-kiralama",
    "mudanya-saatlik-asansor-kiralama",
    "gursu-saatlik-asansor-kiralama",
    "gemlik-saatlik-asansor-kiralama",
    "nilufer-evden-eve-nakliyat",
    "osmangazi-evden-eve-nakliyat",
    "yildirim-evden-eve-nakliyat",
    "mudanya-evden-eve-nakliyat",
    "gursu-evden-eve-nakliyat",
    "gemlik-evden-eve-nakliyat",
  ];

  // Sadece gerçek arama değeri olan kombinasyonları sitemap'e dahil et
  const servicePages: MetadataRoute.Sitemap = [];
  for (const district of DISTRICTS) {
    const isFocusDistrict = FOCUS_DISTRICTS.includes(district.slug);
    const isOuterKiralikDistrict = OUTER_KIRALIK_ASANSOR_DISTRICTS.includes(district.slug);
    const allowedServices = district.slug === "bursa-merkez"
      ? [...FOCUS_DISTRICT_SERVICES, ...BURSA_MERKEZ_B2B_SERVICES]
      : isFocusDistrict
      ? FOCUS_DISTRICT_SERVICES
      : isOuterKiralikDistrict
      ? ["kiralik-asansor"]
      : [];

    for (const service of SERVICES) {
      if (!allowedServices.includes(service.slug)) {
        continue; // Zayıf / aranmayan kombinasyonları sitemap'e koyma
      }

      const pageSlug = `${district.slug}-${service.slug}`;

      // bursa-merkez ve ilçe kopya sayfaları ana otorite sayfalarına 301 yönlendirildiği için sitemap e ekleme
      if (
        [
          "bursa-merkez-kiralik-asansor",
          "bursa-merkez-evden-eve-nakliyat",
          "bursa-merkez-evden-eve-asansorlu-nakliyat",
          "bursa-merkez-asansorlu-ev-tasima",
          "mudanya-evden-eve-asansorlu-nakliyat",
          "mudanya-asansorlu-ev-tasima",
          "nilufer-evden-eve-asansorlu-nakliyat",
          "nilufer-asansorlu-ev-tasima",
          "osmangazi-evden-eve-asansorlu-nakliyat",
          "osmangazi-asansorlu-ev-tasima",
          "yildirim-evden-eve-asansorlu-nakliyat",
          "yildirim-asansorlu-ev-tasima",
          "gursu-evden-eve-asansorlu-nakliyat",
          "gursu-asansorlu-ev-tasima",
          "inegol-evden-eve-asansorlu-nakliyat",
          "gemlik-evden-eve-asansorlu-nakliyat",
          "gemlik-asansorlu-ev-tasima",
        ].includes(pageSlug)
      ) {
        continue;
      }

      let pagePriority = isFocusDistrict ? 0.8 : isOuterKiralikDistrict ? 0.75 : 0.65;

      if (PRIMARY_AUTHORITY_SLUGS.includes(pageSlug)) {
        pagePriority = 0.98;
      } else if (SECONDARY_PRIORITY_SLUGS.includes(pageSlug)) {
        pagePriority = 0.90;
      }

      servicePages.push({
        url: `${BASE_URL}/${pageSlug}`,
        lastModified: SERVICE_PAGES_UPDATED,
        changeFrequency: PRIMARY_AUTHORITY_SLUGS.includes(pageSlug) ? "daily" as const : "weekly" as const,
        priority: pagePriority,
      });
    }
  }

  return [...staticPages, ...blogPages, ...servicePages];
}
