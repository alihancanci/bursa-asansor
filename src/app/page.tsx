import { Metadata } from 'next';
import { getOrganizationSchema } from '@/lib/schema';
import HomePageClient from './HomePageClient';

export const metadata: Metadata = {
  title: 'Bursa Kiralık Asansör & Eşya Taşıma Asansörü Fiyatları',
  description: 'Bursa kiralık asansör, eşya ve ev taşıma asansörü kiralama fiyatları: 15. kata operatör dahil 30 dk kurulum, 7/24 sabit teklif. Hemen ara: 0505 608 07 00.',
  alternates: {
    canonical: 'https://bursakiralikasansor.com/',
  },
  openGraph: {
    title: 'Bursa Kiralık Asansör & Eşya Taşıma Asansörü Fiyatları',
    description: 'Bursa kiralık asansör, eşya ve ev taşıma asansörü kiralama fiyatları: 15. kata operatör dahil 30 dk kurulum, 7/24 sabit teklif. Hemen ara: 0505 608 07 00.',
    url: 'https://bursakiralikasansor.com/',
  }
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://bursakiralikasansor.com/#website",
        "url": "https://bursakiralikasansor.com",
        "name": "Bursa Kiralık Asansör CNC",
        "description": "Bursa Kiralık Asansör CNC Evden Eve Nakliyat Hizmetleri",
        "publisher": {
          "@id": "https://bursakiralikasansor.com/#organization"
        }
      },
      getOrganizationSchema({
        includeContactPoint: true,
        includeAreaServed: true,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          "name": "Bursa Asansör ve Nakliyat Hizmetleri",
          "itemListElement": [
            {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Kiralık Mobil Asansör"}},
            {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Evden Eve Asansörlü Nakliyat"}},
            {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "İnşaat Cephe Asansörü"}},
            {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Saatlik Asansör Kiralama"}},
            {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Ofis Taşımacılığı"}},
            {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Moloz İndirme Asansörü"}}
          ]
        },
        knowsAbout: [
          "Asansörlü Nakliyat", "Mobil Asansör Kiralama", "Dar Sokak Asansörü",
          "Evden Eve Nakliyat Bursa", "İnşaat Asansörü", "Eşya Taşıma Asansörü",
          "Ev Taşıma Asansörü", "Bursa Asansör Kiralama Fiyatları"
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
      <HomePageClient />
    </>
  );
}
