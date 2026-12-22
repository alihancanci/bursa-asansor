import { Metadata } from 'next';
import { DISTRICTS } from '@/data';
import { getCanonicalUrl } from '@/lib/seo';
import AboutPageClient from './AboutPageClient';

export const metadata: Metadata = {
  title: 'Hakkımızda | Bursa Kiralık Asansör CNC Evden Eve Nakliyat',
  description: 'Bursa Kiralık Asansör CNC Evden Eve Nakliyat kurumsal kimliği: Nilüfer merkezli, 17 ilçede 15. kata mobil kiralık asansör ve 6 merkez ilçede ev taşıma.',
  alternates: {
    canonical: getCanonicalUrl('/hakkimizda'),
  },
  openGraph: {
    title: 'Hakkımızda | Bursa Kiralık Asansör CNC Evden Eve Nakliyat',
    description: 'Nilüfer merkezli Bursa Kiralık Asansör CNC Evden Eve Nakliyat: 17 ilçede 7/24 operatörlü mobil dış cephe asansörü ve 6 merkez ilçede evden eve nakliyat.',
    url: getCanonicalUrl('/hakkimizda'),
    type: 'website',
  },
};

export default function AboutPage() {
  const canonicalDescription =
    "Bursa Kiralık Asansör CNC Evden Eve Nakliyat; Nilüfer merkezli olarak Bursa'nın 17 ilçesinde 15. kata (45–50 metre) ulaşan operatörlü mobil dış cephe asansörü kiralama ve 6 merkez ilçede (Nilüfer, Osmangazi, Yıldırım, Mudanya, Gürsu, Gemlik) marangozlu asansörlü evden eve nakliyat hizmeti sunan yerel taşımacılık işletmesidir.";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://bursakiralikasansor.com/hakkimizda#webpage",
        "url": "https://bursakiralikasansor.com/hakkimizda",
        "name": "Hakkımızda — Bursa Kiralık Asansör CNC Evden Eve Nakliyat",
        "description": canonicalDescription,
        "inLanguage": "tr-TR",
        "isPartOf": { "@id": "https://bursakiralikasansor.com/#website" },
        "mainEntity": { "@id": "https://bursakiralikasansor.com/#organization" }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://bursakiralikasansor.com/hakkimizda#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Ana Sayfa",
            "item": "https://bursakiralikasansor.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Hakkımızda",
            "item": "https://bursakiralikasansor.com/hakkimizda"
          }
        ]
      },
      {
        "@type": ["Organization", "LocalBusiness", "MovingCompany"],
        "@id": "https://bursakiralikasansor.com/#organization",
        "name": "Bursa Kiralık Asansör CNC Evden Eve Nakliyat",
        "alternateName": [
          "Bursa Kiralık Asansör CNC Asansör Kiralama",
          "Bursa Kiralık Asansör CNC",
          "Bursa CNC Asansör Kiralama"
        ],
        "description": canonicalDescription,
        "url": "https://bursakiralikasansor.com",
        "mainEntityOfPage": { "@id": "https://bursakiralikasansor.com/hakkimizda#webpage" },
        "logo": {
          "@type": "ImageObject",
          "url": "https://bursakiralikasansor.com/icon.png",
          "width": 512,
          "height": 512
        },
        "image": "https://bursakiralikasansor.com/opengraph.jpg",
        "telephone": "+905056080700",
        "email": "info@bursakiralikasansor.com",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Nilüfer",
          "addressRegion": "Bursa",
          "addressCountry": "TR"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 40.1885,
          "longitude": 29.0610
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            "opens": "00:00",
            "closes": "23:59"
          }
        ],
        "areaServed": DISTRICTS.filter((d) => d.slug !== "bursa-merkez").map((district) => ({
          "@type": "AdministrativeArea",
          "name": district.name,
          ...(district.wikidataId ? { "sameAs": `https://www.wikidata.org/wiki/${district.wikidataId}` } : {}),
          "containedInPlace": { "@type": "City", "name": "Bursa", "addressCountry": "TR" }
        })),
        "knowsAbout": [
          "Bursa Kiralık Asansör",
          "Mobil Dış Cephe Asansörü Kiralama",
          "Bursa Evden Eve Nakliyat",
          "Bursa Asansörlü Evden Eve Nakliyat",
          "Saatlik Eşya Taşıma Asansörü",
          "İnşaat Cephe ve Malzeme Taşıma Asansörü"
        ],
        "sameAs": [
          "https://maps.app.goo.gl/W5D6w9hQQ39QvVy29",
          "https://share.google/7NMadojGkWXunqIYz",
          "https://www.facebook.com/bursakiralikasansor",
          "https://www.instagram.com/bursaevdenevetasimaa/",
          "https://www.tiktok.com/@cnc.asansor"
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutPageClient />
    </>
  );
}
