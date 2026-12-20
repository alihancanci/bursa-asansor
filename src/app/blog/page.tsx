import { Metadata } from 'next';
import BlogIndexClient from './BlogIndexClient';

import { getCanonicalUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Asansör Kiralama Tüyoları & Blog | Bursa Kiralık Asansör CNC',
  description: 'Taşınırken nelere dikkat edilmeli? Kiralık asansör fiyatları nasıl belirlenir? Hepsi ve daha fazlası uzman makalelerimizle blog bölümünde.',
  alternates: {
    canonical: getCanonicalUrl('/blog'),
  },
  openGraph: {
    title: 'Asansör Kiralama Tüyoları & Blog | Bursa Kiralık Asansör CNC',
    description: 'Taşınırken nelere dikkat edilmeli? Kiralık asansör fiyatları nasıl belirlenir?',
    url: getCanonicalUrl('/blog'),
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": "https://bursakiralikasansor.com/blog#blog",
      "url": "https://bursakiralikasansor.com/blog",
      "name": "Asansör Kiralama Tüyoları & Taşınma Rehberi Blogu",
      "publisher": { "@id": "https://bursakiralikasansor.com/#organization" }
    },
    {
      "@type": ["LocalBusiness", "MovingCompany"],
      "@id": "https://bursakiralikasansor.com/#organization",
      "name": "Bursa Kiralık Asansör CNC Evden Eve Nakliyat",
      "url": "https://bursakiralikasansor.com",
      "telephone": "+905056080700",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Nilüfer",
        "addressRegion": "Bursa",
        "addressCountry": "TR"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://bursakiralikasansor.com/blog#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://bursakiralikasansor.com" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://bursakiralikasansor.com/blog" }
      ]
    }
  ]
};

export default function BlogIndex() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogIndexClient />
    </>
  );
}
