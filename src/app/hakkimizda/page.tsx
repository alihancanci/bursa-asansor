import { Metadata } from 'next';
import { getCanonicalUrl } from '@/lib/seo';
import { getOrganizationSchema } from '@/lib/schema';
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
      getOrganizationSchema({
        description: canonicalDescription,
        mainEntityOfPageId: "https://bursakiralikasansor.com/hakkimizda#webpage",
        includeAreaServed: true,
        knowsAbout: [
          "Bursa Kiralık Asansör",
          "Mobil Dış Cephe Asansörü Kiralama",
          "Bursa Evden Eve Nakliyat",
          "Bursa Asansörlü Evden Eve Nakliyat",
          "Saatlik Eşya Taşıma Asansörü",
          "İnşaat Cephe ve Malzeme Taşıma Asansörü"
        ],
      })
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
