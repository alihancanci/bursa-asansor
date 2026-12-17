import { Metadata } from 'next';
import { DISTRICTS } from '@/data';
import HomePageClient from './HomePageClient';

export const metadata: Metadata = {
  title: 'Bursa Kiralık Asansör | Asansör Kiralama Fiyatları 7/24',
  description: 'Bursa kiralık asansör ve asansör kiralama fiyatları: 15. kata kadar mobil eşya taşıma asansörü, operatör dahil 30 dk kurulum, 7/24. Ara: 0505 608 07 00.',
  alternates: {
    canonical: 'https://bursakiralikasansor.com/',
  },
  openGraph: {
    title: 'Bursa Kiralık Asansör | Asansör Kiralama Fiyatları 7/24',
    description: 'Bursa kiralık asansör ve asansör kiralama fiyatları: 15. kata kadar mobil eşya taşıma asansörü, operatör dahil 30 dk kurulum, 7/24. Ara: 0505 608 07 00.',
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
      {
        "@type": ["Organization", "LocalBusiness", "MovingCompany"],
        "@id": "https://bursakiralikasansor.com/#organization",
        "name": "Bursa Kiralık Asansör CNC Evden Eve Nakliyat",
        "url": "https://bursakiralikasansor.com",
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
            "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
            "opens": "00:00",
            "closes": "23:59"
          }
        ],
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": "+905056080700",
            "contactType": "customer service",
            "areaServed": { "@type": "City", "name": "Bursa", "addressCountry": "TR" },
            "availableLanguage": ["Turkish"],
            "hoursAvailable": {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
              "opens": "00:00",
              "closes": "23:59"
            }
          }
        ],
        "areaServed": DISTRICTS.filter((district) => district.slug !== "bursa-merkez").map((district) => ({
          "@type": "AdministrativeArea",
          "name": district.name,
          ...(district.wikidataId ? { "sameAs": `https://www.wikidata.org/wiki/${district.wikidataId}` } : {}),
          "containedInPlace": { "@type": "City", "name": "Bursa", "addressCountry": "TR" }
        })),
        "hasOfferCatalog": {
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
        "knowsAbout": [
          "Asansörlü Nakliyat", "Mobil Asansör Kiralama", "Dar Sokak Asansörü",
          "Evden Eve Nakliyat Bursa", "İnşaat Asansörü", "Eşya Taşıma Asansörü",
          "Ev Taşıma Asansörü", "Bursa Asansör Kiralama Fiyatları"
        ],
        "sameAs": [
          "https://maps.app.goo.gl/W5D6w9hQQ39QvVy29",
          "https://share.google/7NMadojGkWXunqIYz",
          "https://www.facebook.com/bursakiralikasansor"
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://bursakiralikasansor.com/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Bursa'da kiralık asansör kaçıncı kata kadar çıkar?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Bursa Kiralık Asansör CNC filomuzdaki hidrolik teleskopik mobil dış cephe asansörleri 2. kattan 15. kata (yaklaşık 45–50 metre yüksekliğe) ve 400 kg sepet kapasitesine kadar güvenli kurulum sağlar."
            }
          },
          {
            "@type": "Question",
            "name": "Bursa kiralık asansör fiyatları nasıl belirlenir ve operatör dahil mi?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Fiyatlar kurulacak kat yüksekliği, ilçe/mahalle mesafesi, çalışma süresi (saatlik veya günlük) ve yük türüne göre belirlenir. Tüm kiralamalarda sertifikalı operatör ve kurulum fiyata dahildir. 7/24 net fiyat için +90 505 608 07 00 numarasından ulaşabilirsiniz."
            }
          },
          {
            "@type": "Question",
            "name": "Bursa'nın hangi ilçelerinde 7/24 kiralık asansör ve nakliyat hizmeti veriyorsunuz?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nilüfer, Osmangazi, Yıldırım, Mudanya, Gürsu ve Gemlik öncelikli olmak üzere Bursa'nın tüm 17 ilçesinde 7/24 operatörlü mobil asansör kiralama ve asansörlü evden eve nakliyat hizmeti sunuyoruz."
            }
          },
          {
            "@type": "Question",
            "name": "Sadece asansör mü kiralanıyor, evden eve nakliyat hizmeti de var mı?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Her iki hizmet de sunulmaktadır. Yalnızca saatlik/günlük operatörlü mobil asansör kiralayabileceğiniz gibi, kapalı çelik kasa kamyon, taşıma personeli ve marangoz dahil komple asansörlü evden eve nakliyat hizmeti de alabilirsiniz."
            }
          }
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
      <HomePageClient />
    </>
  );
}
