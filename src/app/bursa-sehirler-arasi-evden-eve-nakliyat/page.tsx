import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getCanonicalUrl } from '@/lib/seo';
import { CTASection } from '@/components/CTASection';
import { Testimonials } from '@/components/Testimonials';
import {
  ArrowRight,
  Boxes,
  Clock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Truck,
  Wrench,
} from 'lucide-react';

export const metadata: Metadata = {
  title: {
    absolute: 'Bursa Şehirler Arası Evden Eve Nakliyat | 81 İle Asansörlü',
  },
  description:
    'Bursa şehirler arası evden eve nakliyat: İstanbul, Ankara, İzmir ve 81 ile 15. kat asansörlü, marangozlu ve ambalajlı taşıma: 0505 608 07 00.',
  keywords: [
    'bursa şehirler arası evden eve nakliyat',
    'bursa şehirler arası nakliyat',
    'bursa istanbul evden eve nakliyat',
    'bursa ankara evden eve nakliyat',
    'bursa izmir evden eve nakliyat',
    'bursa antalya evden eve nakliyat',
    'şehirler arası asansörlü nakliyat bursa',
    'bursa dışından gelen nakliyeciye kiralık asansör',
  ],
  alternates: {
    canonical: getCanonicalUrl('/bursa-sehirler-arasi-evden-eve-nakliyat'),
  },
  openGraph: {
    title: 'Bursa Şehirler Arası Evden Eve Nakliyat | 81 İle Asansörlü',
    description:
      'Bursa çıkışlı ve Bursa varışlı tüm Türkiye (81 il) şehirler arası evden eve nakliyat, uzun yol ambalajı ve 15. kat dış cephe asansörü: 0505 608 07 00.',
    url: getCanonicalUrl('/bursa-sehirler-arasi-evden-eve-nakliyat'),
    type: 'website',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://bursakiralikasansor.com/bursa-sehirler-arasi-evden-eve-nakliyat#breadcrumb',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Ana Sayfa',
          item: 'https://bursakiralikasansor.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Bursa Evden Eve Nakliyat',
          item: 'https://bursakiralikasansor.com/bursa-evden-eve-nakliyat',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Bursa Şehirler Arası Evden Eve Nakliyat',
          item: 'https://bursakiralikasansor.com/bursa-sehirler-arasi-evden-eve-nakliyat',
        },
      ],
    },
    {
      '@type': ['LocalBusiness', 'MovingCompany'],
      '@id': 'https://bursakiralikasansor.com/#organization',
      name: 'Bursa Kiralık Asansör CNC Evden Eve Nakliyat',
      url: 'https://bursakiralikasansor.com',
      logo: 'https://bursakiralikasansor.com/icon.png',
      image: 'https://bursakiralikasansor.com/images/references/bursa-asansorlu-nakliyat-uygulamalari-referans-4.jpg',
      telephone: '+905056080700',
      email: 'info@bursakiralikasansor.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Nilüfer',
        addressRegion: 'Bursa',
        addressCountry: 'TR',
      },
    },
    {
      '@type': 'Service',
      '@id': 'https://bursakiralikasansor.com/bursa-sehirler-arasi-evden-eve-nakliyat#service',
      name: 'Bursa Şehirler Arası Evden Eve Nakliyat (81 İl)',
      serviceType: 'Şehirler Arası Asansörlü Evden Eve Nakliyat',
      url: 'https://bursakiralikasansor.com/bursa-sehirler-arasi-evden-eve-nakliyat',
      description:
        'Bursa çıkışlı ve Bursa varışlı Türkiye geneli 81 ile kapalı çelik kasa kamyon, uzun yol çift katmanlı ambalaj, marangoz ve 15. kat mobil dış cephe asansörlü şehirler arası evden eve nakliyat.',
      provider: { '@id': 'https://bursakiralikasansor.com/#organization' },
      areaServed: [
        { '@type': 'Country', name: 'Türkiye' },
        { '@type': 'City', name: 'Bursa', addressCountry: 'TR' },
        { '@type': 'City', name: 'İstanbul', addressCountry: 'TR' },
        { '@type': 'City', name: 'Ankara', addressCountry: 'TR' },
        { '@type': 'City', name: 'İzmir', addressCountry: 'TR' },
        { '@type': 'City', name: 'Antalya', addressCountry: 'TR' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Bursa Şehirler Arası Nakliyat ve Asansör Çözümleri',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: '81 İle Özel Araçlı Komple Şehirler Arası Ev Taşıma' },
          },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'Şehirler Arası Parça Eşya, Çeyiz ve Tayin/Atama Nakliyesi' },
          },
          {
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: 'İl Dışından Bursa\'ya Gelen Nakliyecilere Saatlik Kiralık Asansör' },
          },
        ],
      },
    },
  ],
};

const INTERCITY_WHATSAPP_TEXT =
  'Merhaba, Bursa şehirler arası evden eve nakliyat için çıkış/varış ili, oda sayısı ve kat bilgimle net fiyat teklifi alabilir miyim?';

const corridorRows = [
  {
    region: 'Marmara Bölgesi Hatları',
    cities: 'İstanbul (Avrupa & Anadolu), Kocaeli, Yalova, Balıkesir, Çanakkale, Sakarya, Tekirdağ, Edirne',
    delivery: 'Aynı Gün Yükleme & Teslimat',
    scope: '15. Kat Asansör + Marangoz + Kapalı Çelik Kasa',
  },
  {
    region: 'İç Anadolu Bölgesi Hatları',
    cities: 'Ankara, Eskişehir, Konya, Kayseri, Sivas, Afyonkarahisar ve çevre iller',
    delivery: 'Aynı Gün / Ertesi Sabah Teslimat',
    scope: 'Uzun Yol Çift Kat Ambalaj + Sabitlemeli İstif',
  },
  {
    region: 'Ege & Akdeniz Bölgesi Hatları',
    cities: 'İzmir, Manisa, Aydın, Muğla (Bodrum/Fethiye/Marmaris), Antalya, Isparta, Mersin, Adana',
    delivery: '24 Saat İçinde Planlı Teslimat',
    scope: 'Yazlık / Villa & Komple Ev + Marangoz Montaj',
  },
  {
    region: 'Karadeniz, Doğu & Güneydoğu (81 İl)',
    cities: 'Samsun, Trabzon, Ordu, Gaziantep, Şanlıurfa, Diyarbakır, Malatya, Erzurum, Van ve tüm Türkiye',
    delivery: 'Mesafeye Göre 24 – 48 Saat',
    scope: 'Tayin/Atama Özel Paketi + Uzun Yol Sabitlemeli Transfer',
  },
];

export default function BursaSehirlerArasiNakliyatPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        {/* Breadcrumb */}
        <nav
          aria-label="Konum"
          className="bg-[#0b1626] border-b border-white/10 text-xs text-slate-400 py-3"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-primary transition-colors">
              Ana Sayfa
            </Link>
            <span>/</span>
            <Link
              href="/bursa-evden-eve-nakliyat"
              className="hover:text-primary transition-colors"
            >
              Bursa Evden Eve Nakliyat
            </Link>
            <span>/</span>
            <span className="text-slate-200 font-medium">
              Bursa Şehirler Arası Evden Eve Nakliyat
            </span>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="bg-gradient-to-b from-[#0b1626] via-[#071320] to-[#0b1626] py-14 md:py-20 border-b-4 border-primary/40 text-white relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="inline-flex items-center gap-2 bg-primary/15 border border-primary/30 px-4 py-1.5 rounded-full text-primary text-xs sm:text-sm font-bold uppercase tracking-widest mb-6">
              <Sparkles className="w-4 h-4" />
              Bursa Çıkışlı &amp; Bursa Varışlı · Türkiye Geneli 81 İl
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-6 leading-tight tracking-tight">
              Bursa <span className="text-primary">Şehirler Arası</span> Evden Eve Nakliyat
            </h1>

            <p className="text-slate-300 text-base sm:text-lg md:text-xl leading-relaxed mb-8 max-w-3xl mx-auto">
              Bursa&apos;dan Türkiye&apos;nin 81 iline veya farklı şehirlerden Bursa&apos;ya taşınırken; 15. kata ulaşan özmal dış cephe asansörümüz, uzun yol sarsıntısına dayanıklı çift katmanlı ambalaj sistemimiz ve marangozlu ekibimizle önceden konuşulan net ve sabit fiyatlı taşımacılık sunuyoruz.
            </p>

            <div className="max-w-xl mx-auto">
              <CTASection
                locationName="Bursa Şehirler Arası Nakliyat Hero"
                whatsappText={INTERCITY_WHATSAPP_TEXT}
              />
            </div>
            <p className="mt-4 text-xs sm:text-sm text-emerald-300 font-semibold">
              ✓ Çıkış/varış şehri + oda sayısı + kat bilginizi WhatsApp&apos;tan yazın, 5 dakikada net sabit fiyat alın.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
          {/* Uzun Yol Diferansiyelleri */}
          <section>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-3">
                Uzun Yolda Eşya Hasarını Nasıl Sıfırlıyoruz?
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
                Şehirler arası nakliyat, yüzlerce kilometrelik yol titreşimi nedeniyle şehir içi taşımadan çok daha sıkı istif ve ambalaj disiplini gerektirir.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Boxes,
                  title: 'Uzun Yol Çift Katmanlı Ambalaj',
                  desc: 'Yüzlerce kilometrelik fren ve viraj sarsıntısına karşı mobilya ve beyaz eşyalar kalın balonlu patpat + kraft kağıt + köşe koruyucu bariyerlerle paketlenir.',
                },
                {
                  icon: Truck,
                  title: 'Spanzet Kilitli Çelik Kasa İstif',
                  desc: 'Kapalı çelik kasa araçlarımızın iç yan duvarlarındaki bağlama raylarına her eşya bloğu spanzet kemerlerle sabitlenir; yolda devrilme veya sürtünme yaşanmaz.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Bursa Ayağında Özmal 15. Kat Asansör',
                  desc: 'Bursa yükleme veya boşaltma adresinizde dışarıdan asansör aramazsınız; kendi 45–50m mobil asansörümüzle merdivene hiç girmeden balkondan transfer yaparız.',
                },
                {
                  icon: Wrench,
                  title: 'Söküm ve Varış İli Montaj Garantisi',
                  desc: 'Gardırop, yatak odası, yemek masası ve beyaz eşyalar uzman marangozumuzca sökülür; varış şehrindeki yeni evinizde eksiksiz kurularak teslim edilir.',
                },
                {
                  icon: Clock,
                  title: 'Kamu Tayin, Atama & Yazlık Planlaması',
                  desc: 'Memur, asker, polis, öğretmen ve sağlık personeli tayin dönemlerinde faturalı, net tarih taahhütlü Türkiye geneli sevkiyat planı uygulanır.',
                },
                {
                  icon: MapPin,
                  title: 'Aktarmasız Özel Araç veya Parça Seçeneği',
                  desc: 'Komple ev eşyalarınız başka yüklerle karıştırılmadan doğrudan size tahsis edilen araçla gider; az eşya ve çeyiz için ekonomik planlı hat seçeneği sunulur.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-50 dark:bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 81 İl Koridor Tablosu */}
          <section className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-slate-700 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-3">
                Bursa Çıkışlı ve Varışlı Türkiye Geneli (81 İl) Taşıma Hatlarımız
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                <strong>Bursa şehirler arası evden eve nakliyat</strong> operasyonlarımızda Nilüfer, Osmangazi, Yıldırım, Mudanya, Gürsu ve Gemlik başta olmak üzere Bursa&apos;dan Türkiye&apos;nin tamamına ve 81 ilden Bursa&apos;ya karşılıklı sefer düzenliyoruz. Bursa il sınırları içindeki taşınmalarınız için{' '}
                <Link
                  href="/bursa-evden-eve-nakliyat"
                  className="text-primary font-bold hover:underline"
                >
                  Bursa evden eve nakliyat
                </Link>{' '}
                sayfamızı inceleyebilir, yola çıkacak eşya hacminizi önceden görmek için{' '}
                <Link
                  href="/asansor-ve-tasinma-hesaplayici"
                  className="text-primary font-bold hover:underline"
                >
                  ücretsiz ev taşıma hacim (m³) hesaplayıcımızı
                </Link>{' '}
                kullanabilirsiniz.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white font-bold">
                  <tr>
                    <th className="p-3.5 border-b border-slate-200 dark:border-slate-700">
                      Bölge &amp; Hat Grubu
                    </th>
                    <th className="p-3.5 border-b border-slate-200 dark:border-slate-700">
                      Başlıca İller (Çift Yönlü)
                    </th>
                    <th className="p-3.5 border-b border-slate-200 dark:border-slate-700">
                      Teslimat Süresi
                    </th>
                    <th className="p-3.5 border-b border-slate-200 dark:border-slate-700">
                      Hizmet Kapsamı
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-slate-700 dark:text-slate-300">
                  {corridorRows.map((row) => (
                    <tr key={row.region}>
                      <td className="p-3.5 font-bold text-slate-900 dark:text-white">
                        {row.region}
                      </td>
                      <td className="p-3.5">{row.cities}</td>
                      <td className="p-3.5 font-semibold text-emerald-600 dark:text-emerald-400">
                        {row.delivery}
                      </td>
                      <td className="p-3.5">{row.scope}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  81 İl İçin WhatsApp&apos;tan 5 Dakikada Net &amp; Sabit Fiyat Alın
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong>1) Çıkış ve varış il/ilçesini</strong>, <strong>2) Oda sayınızı (1+1, 2+1, 3+1, villa veya çeyiz/parça eşya)</strong> ve <strong>3) Her iki adresteki kat durumunu</strong> WhatsApp&apos;tan iletin; yakıt, otoyol/köprü, marangoz ve asansör dahil tek sabit fiyat paylaşalım.
                </p>
              </div>
              <div className="w-full lg:w-auto lg:min-w-[340px] shrink-0">
                <CTASection
                  locationName="Bursa Şehirler Arası Nakliyat Tablo"
                  whatsappText={INTERCITY_WHATSAPP_TEXT}
                />
              </div>
            </div>
          </section>

          {/* B2B Meslektaş Modülü: Şehir Dışından Bursa'ya Gelen Nakliyecilere Asansör */}
          <section className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700">
              <Image
                src="/images/references/yuksek-kat-esya-tasima-asansoru-referans-3.jpg"
                alt="Şehir dışından Bursa'ya gelen nakliye firmalarına 15. kat saatlik kiralık dış cephe asansörü"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-lg uppercase tracking-wider">
                Meslektaş &amp; B2B Destek Hattı
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                Şehir Dışından Bursa&apos;ya Gelen Nakliye Firmalarına 7/24 Kiralık Asansör
              </h2>
              <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                İstanbul, Ankara, İzmir veya Türkiye&apos;nin herhangi bir ilinden Bursa&apos;ya ev eşyası getiren nakliyat firmalarına; sabah erken saatler dahil <strong>Bursa&apos;nın tüm 17 ilçesinde</strong> 15. kata (45–50m) ulaşan operatörlü saatlik dış cephe asansörü yönlendiriyoruz. Kamyonunuz Bursa&apos;ya girmeden konumu paylaşmanız yeterlidir; tam indirme saatinde bina önünde kurulu oluruz.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 bg-primary hover:bg-orange-600 text-white font-bold px-5 py-3 rounded-xl text-sm transition-colors"
                >
                  Bursa Kiralık Asansör Detayları <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/bursa-merkez-saatlik-asansor-kiralama"
                  className="inline-flex items-center gap-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-900 dark:text-white font-bold px-5 py-3 rounded-xl text-sm transition-colors"
                >
                  Saatlik Kiralama Koşulları
                </Link>
              </div>
            </div>
          </section>

          {/* Yorumlar */}
          <div className="-mx-4 sm:-mx-6 lg:-mx-8">
            <Testimonials />
          </div>

          {/* Görünür HTML Soru-Cevap (Google Politikasına Uygun - FAQPage JSON-LD Olmadan) */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-6 text-center">
              Bursa Şehirler Arası Nakliyat Hakkında Sık Sorulan Sorular
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: 'Bursa şehirler arası evden eve nakliyat fiyatları neye göre hesaplanır?',
                  a: 'Ücretlendirme; Bursa ile varış şehri arasındaki kilometre mesafesi (yakıt ve otoyol/köprü giderleri), eşyanın kapladığı hacim (1+1, 2+1, 3+1 veya villa), her iki adresteki kat yüksekliği ve dış cephe asansörü ihtiyacına göre belirlenir. Taşıma öncesi verdiğimiz fiyat nettir, sonradan sürpriz ek ücret çıkarılmaz.',
                },
                {
                  q: 'Gidilen şehirde de dış cephe eşya taşıma asansörü kuruluyor mu?',
                  a: 'Evet. Bursa ayağında kendi özmal 15. kat mobil asansör filomuzu kullanıyoruz; varış ilinde yüksek kat veya bina asansörü yasağı varsa 81 ildeki çözüm ortağı mobil asansör ağımızla koordineli dış cephe kurulumu sağlıyoruz.',
                },
                {
                  q: 'Şehirler arası parça eşya veya çeyiz taşıma yapıyor musunuz?',
                  a: 'Evet. Komple ev dışında düğün öncesi çeyiz eşyaları, öğrenci eşyası veya yazlık mobilya gönderimleri için Bursa çeyiz taşıma ve parça eşya planlamamız mevcuttur.',
                },
                {
                  q: 'Kaç gün önceden şehirler arası nakliyat randevusu almalıyım?',
                  a: 'İstanbul, Ankara, İzmir gibi yakın hatlarda 2–3 gün, diğer bölgelerde ve yaz/tayin sezonunda 5–7 gün önceden rezervasyon yapmanız istediğiniz gün ve saat için araç tahsisini garanti altına alır.',
                },
              ].map((faq) => (
                <div
                  key={faq.q}
                  className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700"
                >
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* İlgili Uzmanlık Sayfaları (İç Link Ağı) */}
          <section className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              İlgili Bursa Nakliyat ve Asansör Hizmetlerimiz
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm font-semibold">
              <Link href="/bursa-evden-eve-nakliyat" className="text-primary hover:underline">
                → Bursa Evden Eve Nakliyat (Şehir İçi)
              </Link>
              <Link href="/bursa-merkez-villa-tasimaciligi" className="text-slate-700 dark:text-slate-200 hover:text-primary">
                → Bursa Villa Taşımacılığı
              </Link>
              <Link href="/bursa-merkez-ceyiz-tasima" className="text-slate-700 dark:text-slate-200 hover:text-primary">
                → Bursa Çeyiz Taşıma
              </Link>
              <Link href="/bursa-merkez-parca-esya-tasima" className="text-slate-700 dark:text-slate-200 hover:text-primary">
                → Bursa Parça Eşya &amp; Öğrenci Taşıma
              </Link>
              <Link href="/bursa-merkez-ofis-tasimaciligi" className="text-slate-700 dark:text-slate-200 hover:text-primary">
                → Bursa Ofis ve İş Yeri Taşımacılığı
              </Link>
              <Link href="/nilufer-evden-eve-nakliyat" className="text-slate-700 dark:text-slate-200 hover:text-primary">
                → Nilüfer Evden Eve Nakliyat
              </Link>
            </div>
          </section>

          {/* Bottom CTA */}
          <section className="bg-gradient-to-br from-[#071320] to-[#0f233a] rounded-3xl p-8 sm:p-12 text-center text-white border-2 border-primary/40 shadow-2xl">
            <div className="max-w-2xl mx-auto space-y-6">
              <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                Bursa&apos;dan 81 İle Güvenli ve Sabit Fiyatlı Yolculuk
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Yol mesafesini ve eşya listesini paylaşın, komisyonsuz özmal araç ve asansör filomuzla net teklifinizi 5 dakikada oluşturalım.
              </p>
              <div className="max-w-xl mx-auto pt-2">
                <CTASection
                  locationName="Bursa Şehirler Arası Nakliyat Footer CTA"
                  whatsappText={INTERCITY_WHATSAPP_TEXT}
                />
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
