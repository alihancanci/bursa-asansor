import { DISTRICTS, GOOGLE_MAPS_LINK, PHONE_NUMBER } from "@/data";

export const SITE_URL = "https://bursakiralikasansor.com";

export const OFFICIAL_SAME_AS = [
  GOOGLE_MAPS_LINK,
  "https://share.google/7NMadojGkWXunqIYz",
  "https://www.facebook.com/bursakiralikasansor",
  "https://www.instagram.com/bursaevdenevetasimaa/",
  "https://www.tiktok.com/@cnc.asansor",
];

export const OFFICIAL_ALTERNATE_NAMES = [
  "Bursa Kiralık Asansör CNC Asansör Kiralama",
  "Bursa Kiralık Asansör CNC",
  "Bursa CNC Asansör Kiralama",
];

interface OrganizationSchemaOptions {
  description?: string;
  image?: string;
  mainEntityOfPageId?: string;
  includeAreaServed?: boolean;
  includeContactPoint?: boolean;
  hasOfferCatalog?: Record<string, unknown>;
  knowsAbout?: string[];
}

export function getOrganizationSchema(options: OrganizationSchemaOptions = {}) {
  const cleanPhone = `+90${PHONE_NUMBER.replace(/\D/g, "").replace(/^0/, "")}`;

  return {
    "@type": ["Organization", "LocalBusiness", "MovingCompany"],
    "@id": `${SITE_URL}/#organization`,
    "name": "Bursa Kiralık Asansör CNC Evden Eve Nakliyat",
    "alternateName": OFFICIAL_ALTERNATE_NAMES,
    ...(options.description ? { "description": options.description } : {}),
    "url": SITE_URL,
    ...(options.mainEntityOfPageId
      ? { "mainEntityOfPage": { "@id": options.mainEntityOfPageId } }
      : {}),
    "logo": {
      "@type": "ImageObject",
      "url": `${SITE_URL}/icon.png`,
      "width": 512,
      "height": 512,
    },
    "image": options.image ?? `${SITE_URL}/opengraph.jpg`,
    "telephone": cleanPhone,
    "email": "info@bursakiralikasansor.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Nilüfer",
      "addressRegion": "Bursa",
      "addressCountry": "TR",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 40.1885,
      "longitude": 29.0610,
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        "opens": "00:00",
        "closes": "23:59",
      },
    ],
    ...(options.includeContactPoint
      ? {
          "contactPoint": [
            {
              "@type": "ContactPoint",
              "telephone": cleanPhone,
              "contactType": "customer service",
              "areaServed": {
                "@type": "City",
                "name": "Bursa",
                "addressCountry": "TR",
              },
              "availableLanguage": ["Turkish"],
              "hoursAvailable": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday",
                ],
                "opens": "00:00",
                "closes": "23:59",
              },
            },
          ],
        }
      : {}),
    ...(options.includeAreaServed
      ? {
          "areaServed": DISTRICTS.filter((d) => d.slug !== "bursa-merkez").map(
            (district) => ({
              "@type": "AdministrativeArea",
              "name": district.name,
              ...(district.wikidataId
                ? { "sameAs": `https://www.wikidata.org/wiki/${district.wikidataId}` }
                : {}),
              "containedInPlace": {
                "@type": "City",
                "name": "Bursa",
                "addressCountry": "TR",
              },
            })
          ),
        }
      : {}),
    ...(options.hasOfferCatalog ? { "hasOfferCatalog": options.hasOfferCatalog } : {}),
    ...(options.knowsAbout ? { "knowsAbout": options.knowsAbout } : {}),
    "sameAs": OFFICIAL_SAME_AS,
  };
}
