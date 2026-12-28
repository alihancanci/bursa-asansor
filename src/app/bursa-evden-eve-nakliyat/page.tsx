import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getCanonicalUrl } from '@/lib/seo';
import { getOrganizationSchema } from '@/lib/schema';
import { CTASection } from '@/components/CTASection';
import { Testimonials } from '@/components/Testimonials';
import { 
  CheckCircle, 
  Star, 
  Clock, 
  ShieldCheck, 
  Truck, 
  ArrowRight, 
  Sparkles, 
  Boxes, 
  Wrench, 
  MapPin 
} from 'lucide-react';

export const metadata: Metadata = {
  title: {
    absolute: 'Bursa Evden Eve Nakliyat | Asansörlü Ev Taşıma | CNC',
  },
  description: 'Bursa evden eve nakliyat ve asansörlü ev taşıma hizmeti: Nilüfer, Mudanya, Osmangazi, Yıldırım genelinde 15. kata asansör, marangoz ve ambalaj: 0505 608 07 00.',
  keywords: [
    'bursa evden eve nakliyat',
    'bursa asansörlü nakliyat',
    'bursa asansörlü evden eve nakliyat',
    'asansörlü taşımacılık fiyatları bursa',
    'bursa evden eve asansör',
    'bursa asansörlü taşımacılık',
    'bursa ev taşıma',
    'nilüfer evden eve nakliyat',
    'osmangazi evden eve nakliyat',
    'mudanya evden eve nakliyat',
    'gemlik evden eve nakliyat'
  ],
  alternates: {
    canonical: getCanonicalUrl('/bursa-evden-eve-nakliyat'),
  },
  openGraph: {
    title: 'Bursa Evden Eve Nakliyat | Asansörlü Ev Taşıma | CNC',
    description: 'Bursa genelinde 15. kata kadar dış cephe asansörlü, marangozlu ve patpat ambalajlı evden eve nakliyat. Ücretsiz keşif ve net fiyat: 0505 608 07 00.',
    url: getCanonicalUrl('/bursa-evden-eve-nakliyat'),
    type: 'website',
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": "https://bursakiralikasansor.com/bursa-evden-eve-nakliyat#breadcrumb",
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
          "name": "Bursa Evden Eve Nakliyat",
          "item": "https://bursakiralikasansor.com/bursa-evden-eve-nakliyat"
        }
      ]
    },
    getOrganizationSchema({
      image: "https://bursakiralikasansor.com/images/references/bursa-asansorlu-nakliyat-uygulamalari-referans-4.jpg",
    }),
    {
      "@type": "Service",
      "@id": "https://bursakiralikasansor.com/bursa-evden-eve-nakliyat#service",
      "name": "Bursa Evden Eve Nakliyat ve Asansörlü Ev Taşıma",
      "serviceType": "Asansörlü Evden Eve Nakliyat",
      "url": "https://bursakiralikasansor.com/bursa-evden-eve-nakliyat",
      "description": "Nilüfer, Osmangazi, Yıldırım, Mudanya, Gürsu ve Gemlik genelinde 15. kata kadar özmal dış cephe asansörlü, marangozlu ve hijyenik ambalajlı evden eve nakliyat hizmeti.",
      "image": "https://bursakiralikasansor.com/images/references/bursa-asansorlu-nakliyat-uygulamalari-referans-4.jpg",
      "provider": { "@id": "https://bursakiralikasansor.com/#organization" },
      "areaServed": [
        { "@type": "City", "name": "Bursa", "addressCountry": "TR" },
        { "@type": "AdministrativeArea", "name": "Nilüfer", "containedInPlace": { "@type": "City", "name": "Bursa" } },
        { "@type": "AdministrativeArea", "name": "Osmangazi", "containedInPlace": { "@type": "City", "name": "Bursa" } },
        { "@type": "AdministrativeArea", "name": "Yıldırım", "containedInPlace": { "@type": "City", "name": "Bursa" } },
        { "@type": "AdministrativeArea", "name": "Mudanya", "containedInPlace": { "@type": "City", "name": "Bursa" } },
        { "@type": "AdministrativeArea", "name": "Gürsu", "containedInPlace": { "@type": "City", "name": "Bursa" } },
        { "@type": "AdministrativeArea", "name": "Gemlik", "containedInPlace": { "@type": "City", "name": "Bursa" } }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Bursa Asansörlü Evden Eve Nakliyat Paketleri",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Sadece Operatörlü Mobil Asansör Kiralama (2–15. Kat)" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "1+1 / 2+1 Asansörlü Ev Taşıma Paketi" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "3+1 Asansörlü Evden Eve Nakliyat Paketi" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "4+1 Daire & Villa VIP Taşımacılık Paketi" } }
        ]
      }
    }
  ]
};

const EVDEN_EVE_WHATSAPP_TEXT = "Merhaba, Bursa asansörlü evden eve nakliyat için oda/kat bilgimle 5 dakikada net fiyat teklifi alabilir miyim?";

const districtLinks = [
  { name: 'Nilüfer', slug: 'nilufer', summary: 'Özlüce, Balat, Ataevler, 23 Nisan ve Görükle yüksek katlı site taşımaları.' },
  { name: 'Osmangazi', slug: 'osmangazi', summary: 'Hamitler, Yunuseli, Demirtaş yeni siteleri ve Çekirge/Dikkaldırım dar sokak nakliyatı.' },
  { name: 'Yıldırım', slug: 'yildirim', summary: 'Millet, Erikli, Mesken ve Teleferik eğimli sokaklarda hidrolik terazili ev taşıma.' },
  { name: 'Mudanya', slug: 'mudanya', summary: 'Güzelyalı, Bademli, Burgaz, Halitpaşa ve Trilye sahil apartmanı, yazlık ve villa nakliyatı.' },
  { name: 'Gürsu', slug: 'gursu', summary: 'Kurtuluş, Yenidoğan, Zafer ve Gürsu TOKİ konutlarında dış cephe asansörlü taşıma.' },
  { name: 'Gemlik', slug: 'gemlik', summary: 'Hisar, Eşref Dinçer, Kumla ve Kurşunlu sahil hattı marangozlu evden eve nakliyat.' },
];

const sahaPhotos = [
  {
    src: '/images/references/bursa-mobil-asansor-kiralama-referans-1.jpg',
    alt: 'Nilüfer 12. kat dış cephe asansörlü evden eve nakliyat kurulumu',
    title: 'Nilüfer Yüksek Kat Asansörlü Ev Taşıma',
    desc: 'Özlüce ve Balat sitelerinde bina içi asansörü kullanmadan dış cepheden güvenli nakliyat.',
  },
  {
    src: '/images/references/gece-asansorlu-tasimacilik-bursa-referans-2.jpg',
    alt: 'Osmangazi gece vardiyası mobil asansörlü evden eve taşımacılık',
    title: 'Osmangazi 7/24 Dar Sokak Nakliyatı',
    desc: 'Trafiği aksatmadan kompakt mobil asansörlerimizle hızlı ve sessiz taşıma.',
  },
  {
    src: '/images/references/yuksek-kat-esya-tasima-asansoru-referans-3.jpg',
    alt: 'Yıldırım yüksek kat dış cephe eşya taşıma asansörü ve evden eve nakliyat',
    title: 'Yıldırım Eğimli Sokak & Yüksek Kat Çözümü',
    desc: '4 noktalı hidrolik denge sistemiyle 15. kata kadar sarsıntısız mobilya transferi.',
  },
  {
    src: '/images/references/bursa-asansorlu-nakliyat-uygulamalari-referans-4.jpg',
    alt: 'Bursa Mudanya ve Gürsu asansörlü evden eve nakliyat uygulaması',
    title: 'Mudanya & Gürsu Anahtar Teslim Nakliyat',
    desc: 'Marangozlu mobilya söküm-kurulumu, balonlu ambalaj ve kapalı çelik kasa araç.',
  },
];

export default function BursaEvdenEveNakliyatPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
        {/* Breadcrumb Navigation */}
        <div className="bg-[#0b1626] border-b border-white/10 text-xs text-slate-400 py-3">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2">
            <Link href="/" className="hover:text-primary transition-colors">Ana Sayfa</Link>
            <span>/</span>
            <span className="text-slate-200 font-medium">Bursa Evden Eve Nakliyat</span>
          </div>
        </div>

        {/* Hero Section */}
        <section className="bg-gradient-to-b from-[#0b1626] via-[#071320] to-[#0b1626] py-16 md:py-20 border-b-4 border-primary/40 text-white relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="inline-flex items-center gap-2 bg-primary/15 border border-primary/30 px-4 py-1.5 rounded-full text-primary text-xs sm:text-sm font-bold uppercase tracking-widest mb-6">
              <Sparkles className="w-4 h-4" />
              Bursa Geneli 7/24 VIP Taşımacılık
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-white mb-6 leading-tight tracking-tight">
              Bursa Asansörlü Evden Eve <span className="text-primary">Nakliyat</span> &amp; Evden Eve Asansör
            </h1>

            <p className="text-slate-300 text-base sm:text-lg md:text-xl leading-relaxed mb-8 max-w-3xl mx-auto font-normal">
              <strong className="text-white font-semibold">Bursa asansörlü evden eve nakliyat</strong> ve <strong className="text-white font-semibold">Bursa evden eve asansör</strong> hizmetimizde; Nilüfer, Osmangazi, Yıldırım, Mudanya, Gürsu ve Gemlik genelinde 15. kata (45–50m) ulaşan kendi dış cephe asansör filomuz, usta marangozumuz, çift kat patpat ambalajımız ve kapalı çelik kasa araçlarımızla eşyalarınızı aynı gün güvenle yeni evinize taşıyoruz.
            </p>

            <div className="max-w-xl mx-auto">
              <CTASection locationName="Bursa Evden Eve Nakliyat Hero" whatsappText={EVDEN_EVE_WHATSAPP_TEXT} />
            </div>
            <p className="mt-4 text-xs sm:text-sm text-emerald-300 font-semibold">
              ✓ Oda sayısı + kat + mahalle bilginizi WhatsApp&apos;tan yazın, 5 dakikada sürprizsiz sabit fiyat alın.
            </p>
          </div>
        </section>

        {/* Content Body */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">

          {/* Differentiators / Features */}
          <section>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-3">
                Neden Bursa Evden Eve Nakliyat Hizmetimizi Tercih Etmelisiniz?
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
                Merdiven boşluklarında çarpmaya, kırılmaya ve sürpriz maliyetlere son veriyoruz.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Truck,
                  title: 'Özmal Mobil Asansör Filosu',
                  desc: 'Aracı komisyoncu olmadan, Bursa Kiralık Asansör CNC güvencesiyle 15. kata kadar çıkan kendi teleskopik hidrolik asansörlerimizle yükleme yapıyoruz.'
                },
                {
                  icon: ShieldCheck,
                  title: 'Çift Kat Patpat Ambalaj & Dış Cephe Koruma',
                  desc: 'Tüm eşyalarınız çok katmanlı havalı balonlu naylonlarla sarılır. Merdiven darlığından etkilenmeden doğrudan balkondan veya pencereden araca aktarılır.'
                },
                {
                  icon: Wrench,
                  title: 'Usta Marangoz Desteği',
                  desc: 'Gardırop, modüler mobilyalar ve üniteler uzman marangozumuz tarafından itina ile demonte edilir, yeni evinizde istediğiniz odaya milimetrik kurulur.'
                },
                {
                  icon: Boxes,
                  title: 'Hijyenik ve Özel Kolileme',
                  desc: 'Askılı kıyafet kolileri, kırılacak porselenler için özel petek ambalajlar ve sıfır hijyenik ambalaj battaniyeleri kullanılır.'
                },
                {
                  icon: Clock,
                  title: '7/24 Kesintisiz Hizmet',
                  desc: 'Hafta sonu, resmi tatil veya ay sonu fark etmeksizin; Nilüfer, Osmangazi, Yıldırım ve tüm Bursa genelinde dilediğiniz gün ve saatte taşıma yapıyoruz.'
                },
                {
                  icon: Star,
                  title: 'Net Planlama ve Sabit Fiyat',
                  desc: 'Keşif sonrası belirlenen hizmet şartları ve mutabakat dahilinde sabit fiyat sunulur. Taşınma günü sürpriz veya ek masraf çıkarılmaz.'
                }
              ].map((f, i) => (
                <div 
                  key={i} 
                  className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200/70 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-orange-50 dark:bg-primary/10 flex items-center justify-center text-primary mb-4">
                      <f.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{f.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Detailed Editorial Section with Organic Backlink */}
          <section className="bg-white dark:bg-slate-800 rounded-3xl p-8 sm:p-10 border border-slate-200/80 dark:border-slate-700 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Bursa Asansörlü Evden Eve Nakliyat ve Taşımacılık Fiyatları (2027)
            </h2>

            <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-300 leading-relaxed space-y-4 text-base">
              <p>
                <strong>Bursa evden eve nakliyat</strong> ve <strong>Bursa evden eve taşımacılık</strong> süreçlerinde Nilüfer&apos;in yüksek katlı siteleri, Mudanya ve Güzelyalı&apos;nın sahil apartmanları ile Osmangazi ve Yıldırım&apos;ın dar sokakları dış cephe mobil asansörü gerektirir. Merdivenden sırtta taşıma hem apartman duvarlarında hasara hem de eşyaların sürtünerek çizilmesine yol açarken, <strong>Bursa evden eve asansör</strong> sistemimiz eşyalarınızı doğrudan balkondan kapalı çelik kasa nakliye kamyonumuza indirir.
              </p>
              <p>
                <strong>Asansörlü taşımacılık fiyatları Bursa</strong> genelinde; taşınacak evin oda sayısına (1+1, 2+1, 3+1, 4+1 veya villa), iki adres arasındaki ilçe/mahalle mesafesine, kaçıncı kata (2. kattan 15. kata kadar) asansör kurulacağına ve marangozlu ambalaj kapsamına göre belirlenir. Yalnızca dış cephe asansörü kiralamak isteyen müşterilerimiz için <Link href="/" className="text-primary font-bold hover:underline">Bursa kiralık asansör</Link> ve <Link href="/bursa-merkez-kiralik-asansor-fiyatlari" className="text-primary font-bold hover:underline">Bursa kiralık asansör fiyatları</Link> saatlik/günlük seçeneklerimiz; komple anahtar teslim ev taşıma arayan müşterilerimiz için ise <strong>Bursa Kiralık Asansör CNC</strong> uzman ekibimizle tam paket nakliyat çözümlerimiz mevcuttur.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white font-bold">
                  <tr>
                    <th className="p-3.5 border-b border-slate-200 dark:border-slate-700">Hizmet &amp; Konut Tipi</th>
                    <th className="p-3.5 border-b border-slate-200 dark:border-slate-700">Dış Cephe Asansörü</th>
                    <th className="p-3.5 border-b border-slate-200 dark:border-slate-700">Personel &amp; Marangoz</th>
                    <th className="p-3.5 border-b border-slate-200 dark:border-slate-700">Ortalama Süre</th>
                    <th className="p-3.5 border-b border-slate-200 dark:border-slate-700">Teklif &amp; Fiyatlandırma</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-slate-700 dark:text-slate-300">
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white">Sadece Mobil Asansör Kiralama</td>
                    <td className="p-3.5">2. – 15. Kat (45-50m) + Operatör</td>
                    <td className="p-3.5">Operatör Dahil (Saatlik / Günlük)</td>
                    <td className="p-3.5">1 – 3 Saat</td>
                    <td className="p-3.5 font-semibold text-primary">Kat &amp; Süreye Göre Sabit Tarife</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white">1+1 / 2+1 Asansörlü Ev Taşıma</td>
                    <td className="p-3.5">Çift Yönlü Mobil Asansör</td>
                    <td className="p-3.5">3-4 Kişilik Ekip + Usta Marangoz</td>
                    <td className="p-3.5">3 – 4 Saat</td>
                    <td className="p-3.5 font-semibold text-emerald-600 dark:text-emerald-400">WhatsApp ile 5 Dk&apos;da Net Fiyat</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white">3+1 Asansörlü Evden Eve Nakliyat</td>
                    <td className="p-3.5">15. Kat Teleskopik Asansör</td>
                    <td className="p-3.5">4-5 Kişilik Ekip + Marangoz + Ambalaj</td>
                    <td className="p-3.5">4 – 6 Saat</td>
                    <td className="p-3.5 font-semibold text-emerald-600 dark:text-emerald-400">Ücretsiz Video/Foto Keşif + Sabit Paket</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900 dark:text-white">4+1 Daire &amp; Villa Taşımacılığı</td>
                    <td className="p-3.5">Yüksek/Yatay Erişimli Asansör</td>
                    <td className="p-3.5">5-6 Kişilik VIP Ekip + Çift Marangoz</td>
                    <td className="p-3.5">6 – 8 Saat</td>
                    <td className="p-3.5 font-semibold text-emerald-600 dark:text-emerald-400">Ücretsiz Yerinde Keşif &amp; Sabit Fiyat</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/10 border border-emerald-500/30 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  WhatsApp ile 5 Dakikada Net &amp; Sabit Fiyat Teklifi Alın
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  Telefonda tahmini rakam verip taşınma günü ek ücret çıkaran komisyoncuların aksine; <strong>1) Oda sayınızı</strong>, <strong>2) İki adresin ilçe/kat bilgisini</strong> ve varsa <strong>3) Bina dış cephe fotoğrafını</strong> WhatsApp&apos;tan iletin, 5 dakika içinde değişmeyen net rakamınızı paylaşalım.
                </p>
              </div>
              <div className="w-full lg:w-auto lg:min-w-[340px] shrink-0">
                <CTASection locationName="Bursa Evden Eve Nakliyat Fiyat Tablosu" whatsappText={EVDEN_EVE_WHATSAPP_TEXT} />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  Ücretsiz Yerinde Keşif
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  15. Kata Kadar Mobil Asansör
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  Sabit Fiyat &amp; VIP Güvence
                </span>
              </div>
              <Link
                href="/asansor-ve-tasinma-hesaplayici"
                className="inline-flex items-center gap-1.5 text-primary font-bold hover:underline"
              >
                Ücretsiz Eşya Hacmi (m³) &amp; Asansör Uygunluk Hesapla <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* 5-Step Moving Process */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-8 text-center">
              Adım Adım Taşınma Süreci
            </h2>

            <div className="space-y-4">
              {[
                {
                  step: '01',
                  title: 'Ücretsiz Keşif ve Taşıma Planlaması',
                  text: 'Dairenizin katı, sokak genişliği, asansörün yanaşma cephesi ve eşya yoğunluğu yerinde veya video ile incelenir. Karşılıklı hizmet şartları ve mutabakat oluşturulur.'
                },
                {
                  step: '02',
                  title: 'Özel Hijyenik Ambalajlama',
                  text: 'Taşınma sabahı mobilyalarınız kraft kağıt ve balonlu naylonlarla kat kat paketlenir. Beyaz eşyalar darbe emici koruyucularla sarılır.'
                },
                {
                  step: '03',
                  title: 'Dış Cephe Asansörlü Yükleme',
                  text: 'Hidrolik mobil asansörümüz balkona veya uygun pencereye yanaşarak eşyaları doğrudan kapalı çelik kasa nakliye aracına transfer eder.'
                },
                {
                  step: '04',
                  title: 'Güvenli Transfer ve Yeni Adrese Kurulum',
                  text: 'Yeni evinizde aynı asansörlü sistemle eşyalar yukarı çıkarılır; odalara yerleştirilir ve marangozumuz montaj işlemlerini tamamlar.'
                },
                {
                  step: '05',
                  title: 'Kontrol ve Eksiksiz Teslimat',
                  text: 'Tüm mobilya ve beyaz eşyalar kontrol edilerek hasarsız şekilde teslim edilir. Kararlaştırılan mutabakat bedeli dışında hiçbir ekstra talep edilmez.'
                }
              ].map((item) => (
                <div 
                  key={item.step}
                  className="flex flex-col sm:flex-row gap-4 p-5 sm:p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/80 dark:border-slate-700 items-start"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary text-white font-black flex items-center justify-center text-lg shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">{item.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Gerçek Saha Fotoğrafları (E-E-A-T Görsel Kanıt) */}
          <section>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2">
                  Bursa Asansörlü Nakliyat Çalışmalarımızdan Kareler
                </h2>
                <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
                  Nilüfer, Osmangazi, Yıldırım, Mudanya ve Gürsu sahasında gerçekleştirdiğimiz gerçek dış cephe kurulumları.
                </p>
              </div>
              <Link
                href="/calismalarimiz"
                className="shrink-0 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
              >
                Tüm Çalışmalarımız <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {sahaPhotos.map((photo) => (
                <div
                  key={photo.src}
                  className="overflow-hidden rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm group"
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-1">
                      {photo.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {photo.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Bursa Districts Grid */}
          <section>
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-2">
                6 Merkez İlçede Asansörlü Evden Eve Nakliyat
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                Öncelikli hizmet bölgelerimizin ilçe bazlı asansörlü nakliyat ve kiralık asansör sayfalarını inceleyebilirsiniz.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {districtLinks.map((d) => (
                <div
                  key={d.slug}
                  className="p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xs flex flex-col justify-between gap-2.5"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm">
                      <MapPin className="w-4 h-4 text-primary shrink-0" />
                      <Link href={`/${d.slug}-evden-eve-nakliyat`} className="hover:text-primary transition-colors">
                        {d.name} Evden Eve Nakliyat
                      </Link>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {d.summary}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1 text-xs font-semibold pt-2 border-t border-slate-100 dark:border-slate-700/70">
                    <Link href={`/${d.slug}-evden-eve-nakliyat`} className="text-primary hover:underline">
                      → {d.name} Evden Eve Nakliyat &amp; Fiyatlar
                    </Link>
                    <Link href={`/${d.slug}-kiralik-asansor`} className="text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
                      → {d.name} Kiralık Asansör
                    </Link>
                    <Link href={`/${d.slug}-saatlik-asansor-kiralama`} className="text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
                      → {d.name} Saatlik Asansör
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Özel Nakliyat Uzmanlık Alanlarımız (Hub-to-Spoke İç Linkleme - 0 Çakışma) */}
            <div className="mt-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
                Özel Kapsamlı Taşımacılık Çözümlerimiz
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
                <strong>Bursa şehir içi nakliye</strong>, özenli ambalajlı ve marangozlu standart daire taşımalarımızın yanı sıra farklı konut tipleri ve Türkiye geneli seferler için özel ekiplerimizle hizmet veriyoruz:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs sm:text-sm font-semibold">
                <Link
                  href="/bursa-sehirler-arasi-evden-eve-nakliyat"
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-primary text-slate-900 dark:text-white hover:text-primary transition-colors flex items-center justify-between"
                >
                  <span>Bursa Şehirler Arası Nakliyat (81 İl)</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </Link>
                <Link
                  href="/bursa-merkez-villa-tasimaciligi"
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-primary text-slate-900 dark:text-white hover:text-primary transition-colors flex items-center justify-between"
                >
                  <span>Bursa Villa Taşımacılığı (Bademli/Balat)</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </Link>
                <Link
                  href="/bursa-merkez-ceyiz-tasima"
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-primary text-slate-900 dark:text-white hover:text-primary transition-colors flex items-center justify-between"
                >
                  <span>Bursa Çeyiz Taşıma &amp; Kurulum</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </Link>
                <Link
                  href="/bursa-merkez-ofis-tasimaciligi"
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-primary text-slate-900 dark:text-white hover:text-primary transition-colors flex items-center justify-between"
                >
                  <span>Ofis, Klinik &amp; Büro Taşımacılığı</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </Link>
                <Link
                  href="/bursa-merkez-parca-esya-tasima"
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-primary text-slate-900 dark:text-white hover:text-primary transition-colors flex items-center justify-between"
                >
                  <span>Parça Eşya &amp; Öğrenci Evi Taşıma</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </Link>
                <Link
                  href="/bursa-merkez-piyano-tasima-asansoru"
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-primary text-slate-900 dark:text-white hover:text-primary transition-colors flex items-center justify-between"
                >
                  <span>Piyano &amp; Çelik Kasa Taşıma</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </Link>
              </div>
            </div>
          </section>

          {/* Müşteri Yorumları (Doğrulanmış Sosyal Kanıt) */}
          <div className="-mx-4 sm:-mx-6 lg:-mx-8">
            <Testimonials />
          </div>

          {/* SSS Section */}
          <section>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-6 text-center">
              Sıkça Sorulan Sorular
            </h2>

            <div className="space-y-4">
              {[
                {
                  q: 'Bursa evden eve nakliyat fiyatları nasıl belirlenir?',
                  a: 'Fiyatlar eşyaların oda sayısı (1+1, 2+1, 3+1), kat yüksekliği, binaların asansör kurulum durumu ve iki adres arası mesafeye göre hesaplanır. Net ve sabit fiyat için 0505 608 07 00 numaramızdan ücretsiz keşif alabilirsiniz.'
                },
                {
                  q: 'Bursa\'da hangi ilçelerde asansörlü evden eve nakliyat yapıyorsunuz?',
                  a: 'Nilüfer, Osmangazi, Yıldırım, Mudanya, Gürsu ve Gemlik ilçelerinde kapalı çelik kasa araç, marangoz ve ambalaj dahil komple asansörlü evden eve nakliyat yapıyoruz. İnegöl, Karacabey, Orhangazi, Yenişehir ve İznik gibi dış ilçelerde ise 15. kata kadar operatörlü mobil dış cephe asansörü kiralama desteği sunuyoruz.'
                },
                {
                  q: 'Taşınma günü ekstra bir masraf çıkar mı?',
                  a: 'Kesinlikle hayır. Yapılan keşif ve karşılıklı taşıma planlaması mutabakatında belirtilen rakam sabittir. Eşya yükleme sonrasında ek bir ücret talep edilmez.'
                },
                {
                  q: 'Hangi katlara kadar asansörlü taşıma yapabiliyorsunuz?',
                  a: 'Bursa genelinde 15. kata kadar (yaklaşık 45-50 metre) hidrolik teleskopik mobil asansörlerimizle hizmet sunmaktayız.'
                }
              ].map((faq, i) => (
                <div 
                  key={i}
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

          {/* Sadece Asansör Kiralama Yönlendirme Kartı */}
          <section>
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-left">
                <div className="inline-flex items-center gap-2 bg-orange-500/10 text-primary text-xs font-bold px-3 py-1 rounded-lg">
                  <ShieldCheck className="w-4 h-4" />
                  Saatlik &amp; Günlük Mobil Asansör Desteği
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  Sadece Dış Cephe Asansörü mü Lazım?
                </h2>
                <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                  Kendi nakliye aracınız veya taşıma ekibiniz varsa, <strong>Bursa Kiralık Asansör CNC</strong> üzerinden 15. kata kadar operatör dahil saatlik ya da günlük mobil asansör kiralayabilirsiniz. 7/24 çağrı hattı: <strong>0505 608 07 00</strong>.
                </p>
              </div>
              <Link
                href="/bursa-merkez-kiralik-asansor-fiyatlari"
                className="shrink-0 inline-flex items-center gap-2 bg-slate-900 hover:bg-black text-white dark:bg-primary dark:hover:bg-orange-600 font-bold px-6 py-3.5 rounded-xl transition-all shadow-md text-sm sm:text-base"
              >
                <span>Kiralık Asansör Fiyatları</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* CTA Box */}
          <section className="bg-gradient-to-br from-[#071320] to-[#0f233a] rounded-3xl p-8 sm:p-12 text-center text-white border-2 border-primary/40 relative overflow-hidden shadow-2xl">
            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <span className="inline-block bg-primary/20 text-primary border border-primary/30 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                7/24 Kesintisiz Hat
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                Bursa&apos;da Sorunsuz Taşınmanın En Güvenilir Yolu
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Eşyalarınızı riske atmayın. Bursa Kiralık Asansör uzmanlığıyla bugün ücretsiz keşif randevusu oluşturun.
              </p>
              <div className="max-w-xl mx-auto pt-2">
                <CTASection locationName="Bursa Evden Eve Nakliyat Footer CTA" whatsappText={EVDEN_EVE_WHATSAPP_TEXT} />
              </div>
            </div>
          </section>

        </div>
      </div>
    </>
  );
}
