import type { MetadataRoute } from "next";
import { DISTRICTS, SERVICES } from "@/data";
import { BLOG_POSTS, parseBlogDateToIso } from "@/data/blog";

const BASE_URL = "https://bursakiralikasansor.com";

// Gerçek son içerik güncellenme tarihleri (toplu sabit tarih yerine sayfa grubu bazlı gerçek değişiklik zamanı)
const LAST_MOD_TODAY = new Date("2026-12-27");
const LAST_MOD_SPECIALIST_EXPANSION = new Date("2026-12-20");
const LAST_MOD_OUTER_DISTRICTS = new Date("2026-12-18");

// 301 yönlendirmeli kopya slug listesi (hem sitemap hem generateStaticParams tarafından dışlanır)
export const REDIRECTED_DUPLICATE_SLUGS = [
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
];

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

export function isCanonicalServiceCombination(districtSlug: string, serviceSlug: string): boolean {
  const isFocusDistrict = FOCUS_DISTRICTS.includes(districtSlug);
  const isOuterKiralikDistrict = OUTER_KIRALIK_ASANSOR_DISTRICTS.includes(districtSlug);
  const allowedServices = districtSlug === "bursa-merkez"
    ? [...FOCUS_DISTRICT_SERVICES, ...BURSA_MERKEZ_B2B_SERVICES]
    : isFocusDistrict
    ? FOCUS_DISTRICT_SERVICES
    : isOuterKiralikDistrict
    ? ["kiralik-asansor"]
    : [];

  if (!allowedServices.includes(serviceSlug)) return false;
  const pageSlug = `${districtSlug}-${serviceSlug}`;
  return !REDIRECTED_DUPLICATE_SLUGS.includes(pageSlug);
}

/**
 * Herhangi bir ilçe + hizmet çiftini sitedeki tek kanonik, indekslenen ve
 * yönlendirmesiz (non-301) nihai URL'ye çözümler.
 */
export function getCanonicalServiceHref(districtSlug: string, serviceSlug: string): string {
  const isNakliyat = [
    "evden-eve-nakliyat",
    "evden-eve-asansorlu-nakliyat",
    "asansorlu-ev-tasima",
    "asansorlu-komple-ev-tasima",
    "sehir-ici-nakliye",
  ].includes(serviceSlug);

  if (isNakliyat) {
    if (FOCUS_DISTRICTS.includes(districtSlug) && districtSlug !== "bursa-merkez") {
      return `/${districtSlug}-evden-eve-nakliyat`;
    }
    return "/bursa-evden-eve-nakliyat";
  }

  if (districtSlug === "bursa-merkez") {
    if (serviceSlug === "kiralik-asansor") return "/";
    if (isCanonicalServiceCombination("bursa-merkez", serviceSlug)) {
      return `/bursa-merkez-${serviceSlug}`;
    }
    return "/";
  }

  if (FOCUS_DISTRICTS.includes(districtSlug)) {
    if (isCanonicalServiceCombination(districtSlug, serviceSlug)) {
      return `/${districtSlug}-${serviceSlug}`;
    }
    return `/${districtSlug}-kiralik-asansor`;
  }

  if (OUTER_KIRALIK_ASANSOR_DISTRICTS.includes(districtSlug)) {
    return `/${districtSlug}-kiralik-asansor`;
  }

  return "/";
}

export default function sitemap(): MetadataRoute.Sitemap {
  const latestBlogMod = BLOG_POSTS.reduce((latest, post) => {
    const d = new Date(post.updatedAt ? `${post.updatedAt}T12:00:00+03:00` : parseBlogDateToIso(post.date));
    return d > latest ? d : latest;
  }, new Date("2026-03-24"));

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: LAST_MOD_TODAY, changeFrequency: "daily", priority: 1.0 },
    { url: `${BASE_URL}/bursa-evden-eve-nakliyat`, lastModified: LAST_MOD_TODAY, changeFrequency: "daily", priority: 0.98 },
    { url: `${BASE_URL}/bursa-sehirler-arasi-evden-eve-nakliyat`, lastModified: LAST_MOD_TODAY, changeFrequency: "weekly", priority: 0.92 },
    { url: `${BASE_URL}/asansor-ve-tasinma-hesaplayici`, lastModified: LAST_MOD_TODAY, changeFrequency: "weekly", priority: 0.92 },
    { url: `${BASE_URL}/hizmet-bolgelerimiz`, lastModified: LAST_MOD_TODAY, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/hakkimizda`, lastModified: LAST_MOD_TODAY, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE_URL}/calismalarimiz`, lastModified: new Date("2026-12-20"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/blog`, lastModified: latestBlogMod, changeFrequency: "weekly", priority: 0.85 },
  ];

  // Blog posts — her yazı kendi gerçek yayın veya son içerik güncelleme tarihini taşır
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

    const postLastModified = post.updatedAt
      ? new Date(`${post.updatedAt}T12:00:00+03:00`)
      : new Date(parseBlogDateToIso(post.date));

    return {
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: postLastModified,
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

    for (const service of SERVICES) {
      if (!isCanonicalServiceCombination(district.slug, service.slug)) {
        continue;
      }

      const pageSlug = `${district.slug}-${service.slug}`;

      let pagePriority = isFocusDistrict ? 0.8 : isOuterKiralikDistrict ? 0.75 : 0.65;

      if (PRIMARY_AUTHORITY_SLUGS.includes(pageSlug)) {
        pagePriority = 0.98;
      } else if (SECONDARY_PRIORITY_SLUGS.includes(pageSlug)) {
        pagePriority = 0.90;
      }

      const recentlyUpdatedService =
        pageSlug === "bursa-merkez-kiralik-asansor-fiyatlari" ||
        service.slug === "evden-eve-nakliyat";

      const pageLastMod = recentlyUpdatedService
        ? LAST_MOD_TODAY
        : isOuterKiralikDistrict
        ? LAST_MOD_OUTER_DISTRICTS
        : LAST_MOD_SPECIALIST_EXPANSION;

      servicePages.push({
        url: `${BASE_URL}/${pageSlug}`,
        lastModified: pageLastMod,
        changeFrequency: PRIMARY_AUTHORITY_SLUGS.includes(pageSlug) ? "daily" as const : "weekly" as const,
        priority: pagePriority,
      });
    }
  }

  return [...staticPages, ...blogPages, ...servicePages];
}
