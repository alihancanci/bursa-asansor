import type { Metadata } from 'next';
import Link from 'next/link';
import { getCanonicalUrl } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import CalculatorClient from './CalculatorClient';

export const metadata: Metadata = {
  title: {
    absolute: 'Asansör Uygunluk & Ev Taşıma Hacim Hesaplayıcı | Bursa',
  },
  description: 'Telefon veya kayıt istemeyen ücretsiz Bursa dış cephe asansör uygunluk, kaçıncı kat metre, ev eşyası hacmi (m³), koli ve nakliye kamyonu hesaplama aracı.',
  keywords: [
    'eşya taşıma asansörü hesaplama',
    'ev taşıma hacim hesaplama',
    'nakliyat m3 hesaplama',
    'asansörlü nakliyat kaçıncı kata çıkar',
    'ev taşıma koli hesaplama',
    'bursa kiralık asansör uygunluk',
    'bursa evden eve nakliyat araç boyutu'
  ],
  alternates: {
    canonical: getCanonicalUrl('/asansor-ve-tasinma-hesaplayici'),
  },
  openGraph: {
    title: 'Asansör Uygunluk & Ev Taşıma Hacim Hesaplayıcı | Bursa',
    description: 'Kayıt veya telefon numarası girmeden binanızın 15. kata dış cephe asansör uygunluğunu, tahmini eşya hacmini (m³), koli ve kamyon boyutunu anında hesaplayın.',
    url: getCanonicalUrl('/asansor-ve-tasinma-hesaplayici'),
    type: 'website',
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": "https://bursakiralikasansor.com/asansor-ve-tasinma-hesaplayici#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Ana Sayfa", "item": "https://bursakiralikasansor.com" },
        { "@type": "ListItem", "position": 2, "name": "Asansör & Taşınma Hesaplayıcı", "item": "https://bursakiralikasansor.com/asansor-ve-tasinma-hesaplayici" }
      ]
    },
    {
      "@type": "WebApplication",
      "@id": "https://bursakiralikasansor.com/asansor-ve-tasinma-hesaplayici#app",
      "name": "Bursa Dış Cephe Asansör Uygunluk ve Ev Taşıma Hacim (m³) Hesaplayıcı",
      "url": "https://bursakiralikasansor.com/asansor-ve-tasinma-hesaplayici",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "All",
      "inLanguage": "tr-TR",
      "description": "E-posta veya telefon numarası gerektirmeden bina kat yüksekliğine göre dış cephe mobil eşya taşıma asansörü uygunluğunu, kurulum süresini, ev eşyası hacmini (m³), koli sayısını ve uygun nakliye kamyonunu hesaplayan ücretsiz araç.",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "TRY"
      },
      "provider": {
        "@type": ["LocalBusiness", "MovingCompany"],
        "@id": "https://bursakiralikasansor.com/#organization",
        "name": "Bursa Kiralık Asansör CNC Evden Eve Nakliyat",
        "url": "https://bursakiralikasansor.com",
        "telephone": "+905056080700"
      }
    }
  ]
};

export default function CalculatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-slate-50 dark:bg-[#071320] pt-20 pb-20">
        <Breadcrumbs items={[{ name: "Asansör & Taşınma Hesaplayıcı", path: "/asansor-ve-tasinma-hesaplayici" }]} />

        {/* Front-Loaded Header */}
        <section className="bg-gradient-to-b from-[#0b1626] via-[#071320] to-[#0b1626] py-12 sm:py-16 border-b-4 border-primary/40 text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
              ✓ Tamamen Ücretsiz · Telefon veya E-Posta Zorunluluğu Yok
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white leading-tight mb-4">
              Dış Cephe Asansör Uygunluk &amp; <span className="text-primary">Ev Taşıma Hacim (m³) Hesaplayıcı</span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-3xl leading-relaxed">
              Hiçbir iletişim formu doldurmadan binanızın <strong>2. kattan 15. kata (45–50m)</strong> mobil eşya taşıma asansörüne uygunluğunu, tahmini kurulum süresini, evinizin <strong>m³ eşya hacmini</strong>, gereken <strong>koli adedini</strong> ve <strong>kapalı kasa kamyon boyutunu</strong> saniyeler içinde hesaplayın.
            </p>
          </div>
        </section>

        {/* Interactive Calculator */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
          <CalculatorClient />
        </div>

        {/* Server-Rendered Citable Reference Tables & Direct 40-60w Answer Blocks */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-12">
          <section className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 dark:text-white mb-2">
                Daire Tipine Göre Standart Eşya Hacmi (m³), Koli ve Araç Tablosu
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                Bursa şehir içi taşınmalarda konut büyüklüğüne göre ortalama eşya hacmi, önerilen paketleme kolisi sayısı, kapalı çelik kasa nakliye kamyonu sınıfı ve dış cephe asansörlü çalışma süreleri aşağıdadır.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white font-bold">
                  <tr>
                    <th className="p-3.5 border-b border-slate-200 dark:border-slate-700">Konut Tipi</th>
                    <th className="p-3.5 border-b border-slate-200 dark:border-slate-700">Ortalama Hacim</th>
                    <th className="p-3.5 border-b border-slate-200 dark:border-slate-700">Koli &amp; Askılı Koli</th>
                    <th className="p-3.5 border-b border-slate-200 dark:border-slate-700">Önerilen Nakliye Aracı</th>
                    <th className="p-3.5 border-b border-slate-200 dark:border-slate-700">Asansörlü Süre</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-slate-700 dark:text-slate-300">
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white">1+1 Daire / Öğrenci Evi</td>
                    <td className="p-3.5">14 – 20 m³</td>
                    <td className="p-3.5">15 – 22 Koli + 2 Askılı</td>
                    <td className="p-3.5">18–22 m³ Kapalı Kasa Kamyonet</td>
                    <td className="p-3.5">2 – 3 Saat</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white">2+1 Standart Daire</td>
                    <td className="p-3.5">24 – 34 m³</td>
                    <td className="p-3.5">25 – 35 Koli + 3 Askılı</td>
                    <td className="p-3.5">32–36 m³ Orta Boy Çelik Kasa Kamyon</td>
                    <td className="p-3.5">3 – 4.5 Saat</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white">3+1 Aile Dairesi</td>
                    <td className="p-3.5">38 – 48 m³</td>
                    <td className="p-3.5">40 – 55 Koli + 4 Askılı</td>
                    <td className="p-3.5">45–50 m³ Uzun Şasi 6 Teker Kamyon</td>
                    <td className="p-3.5">4 – 6 Saat</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white">4+1 Dubleks / Villa</td>
                    <td className="p-3.5">55 – 75+ m³</td>
                    <td className="p-3.5">60 – 85 Koli + 6 Askılı</td>
                    <td className="p-3.5">60+ m³ 10 Teker Kamyon veya Çift Araç</td>
                    <td className="p-3.5">6 – 8 Saat</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="grid md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white mb-3">
                Dış Cephe Eşya Taşıma Asansörü Hangi Binalara Kurulabilir?
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Dış cephe mobil eşya taşıma asansörü; 2. kattan 15. kata (45–50 metre) kadar, aracın bina cephesine 4–8 metre mesafede yanaşabildiği, yukarıda yüksek gerilim teli veya sık ağaç dalı engeli bulunmayan balkonlu ya da geniş çift kanat/Fransız pencereli tüm binalara 20–40 dakikada kurulabilir. Saatlik kiralama için <Link href="/" className="text-primary font-bold hover:underline">Bursa kiralık asansör</Link> ana sayfamızı inceleyebilirsiniz.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800/90 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700">
              <h2 className="text-lg sm:text-xl font-display font-bold text-slate-900 dark:text-white mb-3">
                Evden Eve Nakliyatta Eşya Hacmi (m³) Neden Önemlidir?
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                Eşya hacmi (m³), taşınma günü eşyalarınızın tek seferde ve üst üste ezilmeden sığacağı kapalı çelik kasa kamyon boyutunu, görevlendirilecek taşıma personeli sayısını ve paketleme malzemesi miktarını belirler. Nilüfer, Osmangazi, Yıldırım, Mudanya, Gürsu ve Gemlik&apos;te anahtar teslim taşıma için <Link href="/bursa-evden-eve-nakliyat" className="text-primary font-bold hover:underline">Bursa evden eve nakliyat</Link> sayfamızdan sabit teklif alabilirsiniz.
              </p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
