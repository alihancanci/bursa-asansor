import { Metadata } from 'next';
import WorksPageClient from './WorksPageClient';
import { getCanonicalUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Bursa Evden Eve Asansör & Kiralık Asansör Çalışmalarımız',
  description: 'Bursa evden eve asansör ve 15. kata kadar kiralık asansör çalışmalarımız. Nilüfer, Mudanya, Osmangazi, Yıldırım, Gürsu ve Gemlik referansları: 0505 608 07 00.',
  alternates: {
    canonical: getCanonicalUrl('/calismalarimiz'),
  },
  openGraph: {
    title: 'Bursa Evden Eve Asansör & Kiralık Asansör Çalışmalarımız',
    description: 'Bursa evden eve asansör ve 15. kata kadar kiralık asansör çalışmalarımız. Nilüfer, Mudanya, Osmangazi, Yıldırım, Gürsu ve Gemlik referansları.',
    url: getCanonicalUrl('/calismalarimiz'),
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://bursakiralikasansor.com/calismalarimiz#webpage",
      "url": "https://bursakiralikasansor.com/calismalarimiz",
      "name": "Bursa Kiralık Asansör Çalışmalarımız ve Saha Referansları",
      "description": "Nilüfer, Mudanya, Osmangazi, Yıldırım, Gürsu ve Gemlik başta olmak üzere Bursa'da 15. kata kadar gerçekleştirdiğimiz mobil dış cephe asansörü kurulumları ve evden eve nakliyat operasyonları.",
      "isPartOf": { "@id": "https://bursakiralikasansor.com/#website" },
      "about": { "@id": "https://bursakiralikasansor.com/#organization" },
      "mainEntity": { "@id": "https://bursakiralikasansor.com/calismalarimiz#gallery" }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://bursakiralikasansor.com/calismalarimiz#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Bursa Kiralık Asansör",
          "item": "https://bursakiralikasansor.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Çalışmalarımız",
          "item": "https://bursakiralikasansor.com/calismalarimiz"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://bursakiralikasansor.com/calismalarimiz#gallery",
      "name": "Bursa Kiralık Asansör CNC Saha Kurulum Fotoğrafları",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "ImageObject",
            "@id": "https://bursakiralikasansor.com/calismalarimiz#image-nilufer",
            "name": "Nilüfer Kiralık Asansör Kurulumu — 12. Kat Dış Cephe Operasyonu",
            "caption": "Bursa Nilüfer bölgesinde yüksek katlı site cephesine kurulan operatörlü hidrolik mobil dış cephe eşya taşıma asansörü.",
            "contentUrl": "https://bursakiralikasansor.com/images/references/bursa-mobil-asansor-kiralama-referans-1.jpg",
            "url": "https://bursakiralikasansor.com/calismalarimiz",
            "creator": { "@id": "https://bursakiralikasansor.com/#organization" },
            "contentLocation": {
              "@type": "AdministrativeArea",
              "name": "Nilüfer",
              "sameAs": "https://www.wikidata.org/wiki/Q1001400",
              "containedInPlace": { "@type": "City", "name": "Bursa", "addressCountry": "TR" }
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "ImageObject",
            "@id": "https://bursakiralikasansor.com/calismalarimiz#image-osmangazi",
            "name": "Osmangazi 7/24 Gece Mobil Asansör Kiralama ve Taşıma",
            "caption": "Bursa Osmangazi ilçesinde cadde trafiğini aksatmadan gerçekleştirilen gece vardiyası dış cephe mobil asansörlü taşıma uygulaması.",
            "contentUrl": "https://bursakiralikasansor.com/images/references/gece-asansorlu-tasimacilik-bursa-referans-2.jpg",
            "url": "https://bursakiralikasansor.com/calismalarimiz",
            "creator": { "@id": "https://bursakiralikasansor.com/#organization" },
            "contentLocation": {
              "@type": "AdministrativeArea",
              "name": "Osmangazi",
              "sameAs": "https://www.wikidata.org/wiki/Q1001402",
              "containedInPlace": { "@type": "City", "name": "Bursa", "addressCountry": "TR" }
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "ImageObject",
            "@id": "https://bursakiralikasansor.com/calismalarimiz#image-yildirim",
            "name": "Yıldırım Yüksek Kat Eşya Taşıma Asansörü ve Evden Eve Nakliyat",
            "caption": "Bursa Yıldırım ilçesinde 4 noktalı hidrolik denge ayaklarıyla kurulan yüksek kat dış cephe eşya taşıma asansörü.",
            "contentUrl": "https://bursakiralikasansor.com/images/references/yuksek-kat-esya-tasima-asansoru-referans-3.jpg",
            "url": "https://bursakiralikasansor.com/calismalarimiz",
            "creator": { "@id": "https://bursakiralikasansor.com/#organization" },
            "contentLocation": {
              "@type": "AdministrativeArea",
              "name": "Yıldırım",
              "sameAs": "https://www.wikidata.org/wiki/Q1010006",
              "containedInPlace": { "@type": "City", "name": "Bursa", "addressCountry": "TR" }
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "ImageObject",
            "@id": "https://bursakiralikasansor.com/calismalarimiz#image-bursa-genel",
            "name": "Bursa Asansörlü Evden Eve Nakliyat ve 15. Kata Kadar Kiralık Asansör",
            "caption": "Bursa merkez, Mudanya, Gürsu ve Gemlik genelinde 7/24 operatörlü mobil dış cephe asansör kiralama ve evden eve nakliyat uygulaması.",
            "contentUrl": "https://bursakiralikasansor.com/images/references/bursa-asansorlu-nakliyat-uygulamalari-referans-4.jpg",
            "url": "https://bursakiralikasansor.com/calismalarimiz",
            "creator": { "@id": "https://bursakiralikasansor.com/#organization" },
            "contentLocation": {
              "@type": "City",
              "name": "Bursa",
              "addressCountry": "TR"
            }
          }
        }
      ]
    }
  ]
};

export default function WorksPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WorksPageClient />
    </>
  );
}
