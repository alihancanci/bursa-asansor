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

export default function WorksPage() {
  return <WorksPageClient />;
}
