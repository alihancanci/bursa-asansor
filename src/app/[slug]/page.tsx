import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DISTRICTS, SERVICES } from '@/data';
import { FOCUS_DISTRICTS, FOCUS_DISTRICT_SERVICES, BURSA_MERKEZ_B2B_SERVICES, OUTER_KIRALIK_ASANSOR_DISTRICTS, isCanonicalServiceCombination } from '@/app/sitemap';
import ServicePageClient from './ServicePageClient';

export const revalidate = 604800; // Sayfaları arka planda haftada 1 kez (7 gün) otomatik yenileyerek taze tutar.

type Props = {
  params: Promise<{ slug: string }>
}

// Yalnızca yönlendirilmeyen aktif/kanonik kombinasyonları build aşamasında önceden oluşturuyoruz;
// diğer olası kombinasyonlar ISR (revalidate) üzerinden gerektiğinde üretilir.
export async function generateStaticParams() {
  const params = [];

  for (const d of DISTRICTS) {
    for (const s of SERVICES) {
      if (isCanonicalServiceCombination(d.slug, s.slug)) {
        params.push({ slug: `${d.slug}-${s.slug}` });
      }
    }
  }

  return params;
}

// SEO: Her sayfa için eşsiz ve tam eşleşme (Exact-Match) Title + Meta Description
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug: paramsSlug } = await params;
  const fullSlug = paramsSlug || "";
  
  const service = [...SERVICES].sort((a, b) => b.slug.length - a.slug.length).find(s => fullSlug.endsWith(`-${s.slug}`));
  
  if (!service) {
    return {
      title: 'Sayfa Bulunamadı | Bursa Kiralık Asansör',
      robots: { index: false, follow: false },
    };
  }

  const districtSlugLength = fullSlug.length - service.slug.length - 1;
  const districtSlug = fullSlug.substring(0, districtSlugLength);
  const district = DISTRICTS.find(d => d.slug === districtSlug);

  if (!district) {
    return {
      title: 'Sayfa Bulunamadı | Bursa Kiralık Asansör',
      robots: { index: false, follow: false },
    };
  }

  // Google Politikalarıyla %100 Uyumlu, Tıklama (CTR) Odaklı Başlık Motoru (<60 karakter)
  let title = `${district.name} ${service.name} | Bursa Kiralık Asansör`;

  if (service.slug === "kiralik-asansor") {
    title = `${district.name} Kiralık Asansör | Mobil Asansör`;
  } else if (service.slug === "evden-eve-asansorlu-nakliyat" || service.slug === "evden-eve-nakliyat") {
    title = `${district.name} Evden Eve Nakliyat | Hızlı ve Güvenli Taşıma`;
  } else if (service.slug === "kiralik-asansor-fiyatlari") {
    title = `${district.name} Kiralık Asansör Fiyatları | En Uygun 2027`;
  } else if (service.slug === "saatlik-asansor-kiralama") {
    title = `${district.name} Saatlik Asansör Kiralama | En Uygun Fiyat`;
  } else if (service.slug === "parca-esya-tasima" || service.slug === "mobilya-tasima-asansoru" || service.slug === "beyaz-esya-tasima-asansoru") {
    title = `${district.name} ${service.name} | Hızlı ve Güvenli Taşıma`;
  } else {
    title = `${district.name} ${service.name} | En Uygun Fiyat & Hızlı Hizmet`;
  }

  const priorityDistricts = ["nilufer", "yildirim", "mudanya", "osmangazi", "gursu", "gemlik"];
  if (priorityDistricts.includes(district.slug)) {
    const districtServiceMetadata: Record<string, string> = {
      "kiralik-asansor": `${district.name} Kiralık Asansör | 7/24 Saatlik & Günlük Fiyat`,
      "evden-eve-nakliyat": `${district.name} Evden Eve Nakliyat | Asansörlü Ev Taşıma`,
      "evden-eve-asansorlu-nakliyat": `${district.name} Asansörlü Evden Eve Nakliyat`,
      "saatlik-asansor-kiralama": `${district.name} Saatlik Asansör Kiralama | 30 Dk Kurulum`,
      "kiralik-asansor-fiyatlari": `${district.name} Kiralık Asansör Fiyatları (2027 Saatlik)`,
    };
    const metadata = districtServiceMetadata[service.slug];
    if (metadata) {
      title = metadata;
    }
  }

  if (district.slug === "bursa-merkez") {
    const merkezB2BTitles: Record<string, string> = {
      "saatlik-asansor-kiralama": "Bursa Saatlik Asansör Kiralama | 30 Dk Operatörlü Kurulum",
      "kiralik-asansor-fiyatlari": "Bursa Kiralık Asansör Fiyatları 2027 | Saatlik & Günlük",
      "insaat-cephe-asansoru": "Bursa İnşaat Cephe Asansörü Kiralama | 15. Kata Kadar",
      "insaat-malzemesi-tasima-asansoru": "Bursa İnşaat Malzemesi Taşıma Asansörü Kiralama",
      "moloz-indirme-asansoru": "Bursa Moloz İndirme Asansörü Kiralama (Saatlik/Günlük)",
      "cam-ve-pencere-tasima-asansoru": "Bursa Cam Balkon & Pencere Taşıma Asansörü Kiralama",
      "beyaz-esya-tasima-asansoru": "Bursa Beyaz Eşya & Mobilya Taşıma Asansörü Kiralama",
      "yuksek-kat-esya-tasima-asansoru": "Bursa Yüksek Kat Eşya Asansörü & 15. Kat Ev Taşıma Vinci",
      "piyano-tasima-asansoru": "Bursa Piyano & Çelik Kasa Taşıma Asansörü (15. Kata Kadar)",
      "ofis-tasimaciligi": "Bursa Ofis ve Büro Taşımacılığı | Asansörlü Nakliyat",
      "parca-esya-tasima": "Bursa Parça Eşya & Öğrenci Evi Taşıma (Asansörlü Nakliye)",
      "villa-tasimaciligi": "Bursa Villa Taşımacılığı | Bademli & Balat VIP Nakliyat",
      "ceyiz-tasima": "Bursa Çeyiz Taşıma | Asansörlü & Kurulumlu Çeyiz Nakliyesi",
    };
    if (merkezB2BTitles[service.slug]) {
      title = merkezB2BTitles[service.slug];
    }
  }

  if (district.slug === "osmangazi") {
    const osmangaziTitles: Record<string, string> = {
      "kiralik-asansor": "Osmangazi Kiralık Asansör | 15. Kat & Saatlik Fiyat 2027",
      "evden-eve-nakliyat": "Osmangazi Evden Eve Nakliyat | Asansörlü Ev Taşıma",
      "saatlik-asansor-kiralama": "Osmangazi Saatlik Asansör Kiralama | 30 Dk Kurulum",
      "kiralik-asansor-fiyatlari": "Osmangazi Kiralık Asansör Fiyatları 2027 | Saatlik & Günlük",
    };
    if (osmangaziTitles[service.slug]) {
      title = osmangaziTitles[service.slug];
    }
  }

  if (district.slug === "mudanya") {
    const mudanyaTitles: Record<string, string> = {
      "kiralik-asansor": "Mudanya Kiralık Asansör | Güzelyalı & Bademli 7/24 Fiyat",
      "evden-eve-nakliyat": "Mudanya Evden Eve Nakliyat & Asansörlü Ev Taşıma",
      "saatlik-asansor-kiralama": "Mudanya Saatlik Asansör Kiralama | 15. Kata Kadar 7/24",
      "kiralik-asansor-fiyatlari": "Mudanya Kiralık Asansör Fiyatları 2027 | Saatlik & Günlük",
    };
    if (mudanyaTitles[service.slug]) {
      title = mudanyaTitles[service.slug];
    }
  }

  if (district.slug === "gemlik") {
    const gemlikTitles: Record<string, string> = {
      "kiralik-asansor": "Gemlik Kiralık Asansör & Asansör Kiralama (Kumla & Merkez)",
      "evden-eve-nakliyat": "Gemlik Evden Eve Nakliyat & Asansörlü Ev Taşıma",
      "saatlik-asansor-kiralama": "Gemlik Saatlik Asansör Kiralama | 15. Kata Kadar 7/24",
      "kiralik-asansor-fiyatlari": "Gemlik Kiralık Asansör Fiyatları 2027 | Saatlik & Günlük",
    };
    if (gemlikTitles[service.slug]) {
      title = gemlikTitles[service.slug];
    }
  }

  // 60 karakter limitini garanti altına al
  if (title.length > 60) {
    title = title.substring(0, 57) + "...";
  }

  // Dinamik açıklama (Max 155 karakter - Değer Teklifi + Ücretsiz Ekspertiz + CTA)
  const topHoods = district.neighborhoods.slice(0, 3).join(", ");
  let description = `${district.name} ${service.name} hizmeti. ${topHoods} geneli en uygun fiyat, hızlı ve güvenli taşıma. 7/24 randevu: 0505 608 07 00.`;
  
  if (service.slug === "kiralik-asansor") {
    const districtDescriptions: Record<string, string> = {
      "bursa-merkez": "Bursa kiralık asansör ve saatlik mobil asansör kiralama. Heykel, Çekirge, Demirtaş geneli 15. kata kadar güvenli taşıma: 0505 608 07 00.",
      nilufer: "Nilüfer kiralık asansör: Özlüce, Balat, Görükle, Ataevler'de 15. kata 30 dk operatörlü kurulum. Saatlik/günlük fiyat: 0505 608 07 00.",
      osmangazi: "Osmangazi kiralık asansör: Hamitler, Yunuseli, Çekirge, Emek'te 15. kata 30 dk operatörlü kurulum. Saatlik/günlük fiyat: 0505 608 07 00.",
      yildirim: "Yıldırım kiralık asansör: Millet, Erikli, Mesken, Teleferik'te 15. kata 30 dk operatörlü kurulum. Saatlik/günlük fiyat: 0505 608 07 00.",
      mudanya: "Mudanya kiralık asansör: Güzelyalı, Bademli, Burgaz, Halitpaşa'da 15. kata 30 dk operatörlü kurulum. Saatlik net fiyat: 0505 608 07 00.",
      gursu: "Gürsu kiralık asansör: Kurtuluş, Yenidoğan, Zafer ve TOKİ'de 15. kata 30 dk operatörlü kurulum. Saatlik/günlük fiyat: 0505 608 07 00.",
      inegol: "İnegöl kiralık asansör ve mobil dış cephe asansörü kiralama. Alanyurt, Kemalpaşa, Mesudiye ve Akhisar'da 15. kata kadar kurulum: 0505 608 07 00.",
      gemlik: "Gemlik kiralık asansör ve saatlik asansör kiralama. Kumla, Kurşunlu, Hisar ve Eşref Dinçer'de 15. kata kadar operatörlü taşıma: 0505 608 07 00.",
      karacabey: "Karacabey kiralık asansör ve mobil dış cephe asansörü kiralama. Emirsultan, Runguşpaşa, Yenice ve Esentepe'de 15. kata kadar kurulum: 0505 608 07 00.",
      iznik: "İznik kiralık asansör ve mobil dış cephe asansörü kiralama. Selçuk, Eşrefzade, Mahmut Çelebi ve Boyalıca'da 15. kata kadar kurulum: 0505 608 07 00.",
      yenisehir: "Yenişehir kiralık asansör ve mobil dış cephe asansörü kiralama. Yenigün, Kurtuluş ve Çayır mahallelerinde 15. kata kadar kurulum: 0505 608 07 00.",
      orhangazi: "Orhangazi kiralık asansör ve mobil dış cephe asansörü kiralama. Arapzade, Muradiye ve Hürriyet mahallelerinde 15. kata kadar kurulum: 0505 608 07 00.",
    };
    description = districtDescriptions[district.slug] ?? `${district.name} kiralık asansör ve saatlik mobil asansör kiralama. 15. kata kadar güvenli kurulum ve fiyat için arayın: 0505 608 07 00.`;
  } else if (district.slug === "bursa-merkez" && service.slug === "saatlik-asansor-kiralama") {
    description = "Bursa saatlik asansör kiralama: tek parça eşya, kendi aracıyla taşınanlar ve nakliyeciler için 15. kata 30 dk operatörlü kurulum: 0505 608 07 00.";
  } else if (district.slug === "bursa-merkez" && service.slug === "kiralik-asansor-fiyatlari") {
    description = "2027 Bursa kiralık asansör, mobil asansör ve eşya taşıma asansörü kiralama fiyatları. 15. kata operatör dahil saatlik/günlük teklif: 0505 608 07 00.";
  } else if (district.slug === "bursa-merkez" && BURSA_MERKEZ_B2B_SERVICES.includes(service.slug)) {
    const merkezB2BDescriptions: Record<string, string> = {
      "insaat-cephe-asansoru": "Bursa inşaat cephe asansörü kiralama. Şantiye, dış cephe tadilatı, parke, seramik ve alçıpan çıkarımı için 15. kata operatörlü kurulum: 0505 608 07 00.",
      "insaat-malzemesi-tasima-asansoru": "Bursa inşaat malzemesi taşıma asansörü kiralama. Şantiye, parke, seramik, alçıpan, güneş paneli ve çatı malzemeleri için 15. kata saatlik/günlük asansör.",
      "moloz-indirme-asansoru": "Bursa moloz indirme asansörü kiralama. Daire tadilatı ve kentsel dönüşümde 15. kata kadar çuvallı moloz ve yıkım malzemesi indirme: 0505 608 07 00.",
      "cam-ve-pencere-tasima-asansoru": "Bursa cam balkon ve pencere taşıma asansörü kiralama. PVC doğrama, kış bahçesi ve büyük cephe camlarını 15. kata sarsıntısız çıkarma: 0505 608 07 00.",
      "beyaz-esya-tasima-asansoru": "Bursa beyaz eşya ve mobilya taşıma asansörü. Merdivenden sığmayan buzdolabı, klima ve L koltuklar için saatlik dış cephe kurulumu: 0505 608 07 00.",
      "yuksek-kat-esya-tasima-asansoru": "Bursa yüksek kat eşya taşıma asansörü ve ev taşıma vinci: 10–15. kat (45-50m) rezidans ve sitelerde operatörlü dış cephe kurulumu: 0505 608 07 00.",
      "piyano-tasima-asansoru": "Bursa piyano taşıma asansörü ve çelik kasa çıkarma hizmeti. Kuyruklu/duvar piyanosu ve ağır cihazlar için 15. kata sarsıntısız transfer: 0505 608 07 00.",
      "ofis-tasimaciligi": "Bursa ofis, klinik ve büro taşımacılığı. Plaza, iş merkezi ve kurumsal firmalar için 15. kata kadar dış cephe asansörlü ofis nakliyesi: 0505 608 07 00.",
      "parca-esya-tasima": "Bursa parça eşya taşıma ve Görükle öğrenci evi nakliyesi. Az eşya, yazlık eşyası, tek koltuk ve beyaz eşya için ekonomik asansörlü taşıma: 0505 608 07 00.",
      "villa-tasimaciligi": "Bursa villa taşımacılığı: Bademli, Balat, Çağrışan ve Doburca'da bahçe aşan mobil asansör, çift marangoz ve VIP ambalajlı nakliyat: 0505 608 07 00.",
      "ceyiz-tasima": "Bursa çeyiz taşıma ve yeni ev nakliyesi. Düğün öncesi sıfır beyaz eşya, mobilya montajı ve çeyiz kolileri için 15. kat asansörlü taşıma: 0505 608 07 00.",
    };
    description = merkezB2BDescriptions[service.slug] ?? description;
  } else if (district.slug === "mudanya") {
    const mudanyaServiceDescriptions: Record<string, string> = {
      "evden-eve-nakliyat": "Mudanya evden eve nakliyat, asansörlü ev taşıma ve nakliye fiyatları. Güzelyalı, Bademli, Burgaz ve Halitpaşa'da marangozlu taşıma: 0505 608 07 00.",
      "evden-eve-asansorlu-nakliyat": "Mudanya asansörlü evden eve nakliyat. Güzelyalı, Burgaz ve Bademli'de 15. kata kadar dış cephe asansörlü güvenli ev taşıma: 0505 608 07 00.",
      "saatlik-asansor-kiralama": "Mudanya saatlik asansör kiralama ve günlük mobil asansör. Güzelyalı, Bademli, Burgaz ve Halitpaşa'da 30 dk'da operatörlü kurulum: 0505 608 07 00.",
      "kiralik-asansor-fiyatlari": "Mudanya kiralık asansör fiyatları ve saatlik kiralama ücretleri. Güzelyalı, Bademli, Burgaz'da 15. kata kadar net fiyat teklifi: 0505 608 07 00.",
    };
    description = mudanyaServiceDescriptions[service.slug] ?? description;
  } else if (district.slug === "gemlik") {
    const gemlikServiceDescriptions: Record<string, string> = {
      "evden-eve-nakliyat": "Gemlik evden eve nakliyat ve asansörlü ev taşıma. Kumla, Kurşunlu, Umurbey, Hisar ve Eşref Dinçer'de marangozlu nakliye fiyatı: 0505 608 07 00.",
      "saatlik-asansor-kiralama": "Gemlik saatlik asansör kiralama ve operatörlü dış cephe asansörü. Kumla, Hisar, Cumhuriyet ve Kurşunlu'da 15. kata kadar kurulum: 0505 608 07 00.",
      "kiralik-asansor-fiyatlari": "Gemlik kiralık asansör fiyatları 2027. Gemlik merkez, Kumla ve Kurşunlu'da saatlik/günlük mobil asansör kiralama ücretleri: 0505 608 07 00.",
    };
    description = gemlikServiceDescriptions[service.slug] ?? description;
  } else if (priorityDistricts.includes(district.slug) || district.slug === "bursa-merkez") {
    const nakliyatDistrictDescriptions: Record<string, string> = {
      nilufer: "Nilüfer evden eve nakliyat ve asansörlü ev taşıma. Özlüce, Balat, Ataevler, Görükle'de 15. kata marangozlu nakliye teklifi: 0505 608 07 00.",
      osmangazi: "Osmangazi evden eve nakliyat ve asansörlü ev taşıma. Hamitler, Yunuseli, Emek ve Çekirge'de 15. kata marangozlu nakliye: 0505 608 07 00.",
      yildirim: "Bursa Yıldırım evden eve nakliyat ve asansörlü ev taşıma. Millet, Erikli, Mesken ve Teleferik'te marangozlu nakliye fiyatı: 0505 608 07 00.",
      gursu: "Gürsu evden eve nakliyat ve asansörlü ev taşıma. Kurtuluş, Yenidoğan, Zafer ve TOKİ'de 15. kata marangozlu nakliye teklifi: 0505 608 07 00.",
    };
    const districtServiceDescriptions: Record<string, string> = {
      "evden-eve-nakliyat":
        nakliyatDistrictDescriptions[district.slug] ??
        `${district.name} evden eve nakliyat ve asansörlü ev taşıma. 15. kata dış cephe asansörlü, marangozlu nakliye teklifi: 0505 608 07 00.`,
      "evden-eve-asansorlu-nakliyat": `${district.name} asansörlü evden eve nakliyat. ${topHoods} mahallelerinde dış cephe asansörlü ev taşıma: 0505 608 07 00.`,
      "saatlik-asansor-kiralama": `${district.name} saatlik asansör kiralama ve operatörlü dış cephe asansörü. ${topHoods} genelinde 7/24 kurulum ve fiyat: 0505 608 07 00.`,
      "kiralik-asansor-fiyatlari": `${district.name} kiralık asansör fiyatları (2027). Saatlik ve günlük mobil asansör kiralama ücretleri için ücretsiz keşif: 0505 608 07 00.`,
    };
    description = districtServiceDescriptions[service.slug] ?? description;
  } else if (service.slug === "evden-eve-asansorlu-nakliyat" || service.slug === "evden-eve-nakliyat") {
    description = `${district.name} evden eve nakliyat ve asansörlü nakliye. 15. kata kadar dış cephe asansörü ve ücretsiz keşif desteği: 0505 608 07 00.`;
  }

  if (description.length > 155) {
    description = description.substring(0, 152) + "...";
  }

  // Uzak ilçeleri (İnegöl, Orhangazi, Kestel, Karacabey, Yenişehir vb.) ve zayıf kombinasyonları noindex yaparak
  // sitenin tüm otoritesini Bursa Merkez ve 6 Ana Hedef İlçenin (Mudanya, Nilüfer, Osmangazi, Yıldırım, Gürsu, Gemlik) sayfalarına odaklıyoruz.
  const isFocusDistrict = FOCUS_DISTRICTS.includes(district.slug);
  const isOuterKiralikDistrict = OUTER_KIRALIK_ASANSOR_DISTRICTS.includes(district.slug);
  const allowedServices = district.slug === "bursa-merkez"
    ? [...FOCUS_DISTRICT_SERVICES, ...BURSA_MERKEZ_B2B_SERVICES]
    : isFocusDistrict
    ? FOCUS_DISTRICT_SERVICES
    : isOuterKiralikDistrict
    ? ["kiralik-asansor"]
    : [];
  const isCannibalizingNakliyat =
    ["mudanya", "nilufer", "osmangazi", "yildirim", "gursu", "inegol", "gemlik"].includes(district.slug) &&
    ["evden-eve-asansorlu-nakliyat", "asansorlu-ev-tasima"].includes(service.slug);
  const shouldIndex = allowedServices.includes(service.slug) && !isCannibalizingNakliyat;

  return {
    title,
    description,
    robots: shouldIndex
      ? { index: true, follow: true, "max-image-preview": "large" }
      : { index: false, follow: true },
    alternates: {
      canonical: `https://bursakiralikasansor.com/${fullSlug}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://bursakiralikasansor.com/${fullSlug}`,
      siteName: "Bursa Kiralık Asansör CNC Evden Eve Nakliyat",
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    }
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug: paramsSlug } = await params;
  const fullSlug = paramsSlug || "";
  
  const service = [...SERVICES].sort((a, b) => b.slug.length - a.slug.length).find(s => fullSlug.endsWith(`-${s.slug}`));
  const districtSlugLength = service ? fullSlug.length - service.slug.length - 1 : 0;
  const districtSlug = service ? fullSlug.substring(0, districtSlugLength) : "";
  const district = DISTRICTS.find(d => d.slug === districtSlug);

  if (!district || !service) {
    notFound();
  }

  const isFocusDistrict = FOCUS_DISTRICTS.includes(district.slug);
  const isEvdenEveService = service.slug === "evden-eve-nakliyat";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // Sayfa ve hizmet işaretlemesi (İç otorite bağlantılarıyla)
      {
        "@type": "WebPage",
        "@id": `https://bursakiralikasansor.com/${fullSlug}#webpage`,
        "url": `https://bursakiralikasansor.com/${fullSlug}`,
        "name": `${district.name} ${service.name} | Bursa Kiralık Asansör CNC Evden Eve Nakliyat`,
        "relatedLink": isFocusDistrict
          ? [
              ...(isEvdenEveService ? ["https://bursakiralikasansor.com/bursa-evden-eve-nakliyat"] : []),
              `https://bursakiralikasansor.com/${district.slug === "bursa-merkez" ? "" : `${district.slug}-kiralik-asansor`}`,
              `https://bursakiralikasansor.com/${district.slug}-saatlik-asansor-kiralama`,
              `https://bursakiralikasansor.com/${district.slug}-kiralik-asansor-fiyatlari`,
              `https://bursakiralikasansor.com/${district.slug === "bursa-merkez" ? "bursa-evden-eve-nakliyat" : `${district.slug}-evden-eve-nakliyat`}`
            ]
          : [
              `https://bursakiralikasansor.com/${district.slug}-kiralik-asansor`,
              "https://bursakiralikasansor.com/",
              "https://bursakiralikasansor.com/bursa-merkez-kiralik-asansor-fiyatlari",
              "https://bursakiralikasansor.com/bursa-evden-eve-nakliyat"
            ]
      },
      // Sayfaya özgü hizmet bilgisi; işletme kimliği ana sayfadaki Organization kaydına bağlanır.
      {
        "@type": "Service",
        "@id": `https://bursakiralikasansor.com/${fullSlug}#service`,
        "name": `${district.name} ${service.name}`,
        "serviceType": isEvdenEveService
          ? "Asansörlü Evden Eve Nakliyat ve Ev Taşıma"
          : service.name,
        "description": isEvdenEveService
          ? `${district.name} evden eve nakliyat, marangozlu mobilya söküm-kurulumu, çift kat ambalajlama ve 15. kata kadar dış cephe asansörlü ev taşıma hizmetleri.`
          : isFocusDistrict
          ? `${district.name} kiralık asansör, saatlik asansör kiralama ve asansörlü evden eve nakliyat hizmetleri.`
          : `${district.name} kiralık asansör ve 15. kata kadar operatörlü mobil dış cephe asansörü kiralama hizmetleri.`,
        "provider": { "@id": `https://bursakiralikasansor.com/#organization` },
        "areaServed": [
          {
            "@type": district.slug === "bursa-merkez" ? "City" : "AdministrativeArea",
            "name": district.slug === "bursa-merkez" ? "Bursa" : district.name,
            ...(district.wikidataId ? { "sameAs": `https://www.wikidata.org/wiki/${district.wikidataId}` } : {}),
            ...(district.slug !== "bursa-merkez" ? {
              "containedInPlace": { "@type": "City", "name": "Bursa", "addressCountry": "TR" }
            } : {})
          },
          ...district.neighborhoods.map((hood) => ({
            "@type": "Place",
            "name": `${hood}, ${district.name}`,
            "containedInPlace": {
              "@type": "AdministrativeArea",
              "name": district.name
            }
          }))
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": `${district.name} Asansör Kiralama ve Nakliyat Çözümleri`,
          "itemListElement": isFocusDistrict
            ? [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": `${district.name} Kiralık Asansör & Mobil Asansör Kiralama`,
                    "url": district.slug === "bursa-merkez" ? "https://bursakiralikasansor.com/" : `https://bursakiralikasansor.com/${district.slug}-kiralik-asansor`
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": `${district.name} Saatlik Asansör Kiralama`,
                    "url": `https://bursakiralikasansor.com/${district.slug}-saatlik-asansor-kiralama`
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": `${district.name} Kiralık Asansör Fiyatları`,
                    "url": `https://bursakiralikasansor.com/${district.slug}-kiralik-asansor-fiyatlari`
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": `${district.name} Evden Eve Nakliyat & Asansörlü Ev Taşıma`,
                    "url": district.slug === "bursa-merkez" ? "https://bursakiralikasansor.com/bursa-evden-eve-nakliyat" : `https://bursakiralikasansor.com/${district.slug}-evden-eve-nakliyat`
                  }
                }
              ]
            : [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": `${district.name} Kiralık Asansör & Mobil Asansör Kiralama`,
                    "url": district.slug === "bursa-merkez" ? "https://bursakiralikasansor.com/" : `https://bursakiralikasansor.com/${district.slug}-kiralik-asansor`
                  }
                }
              ]
        }
      },
      // İşletme ana varlığı (#organization referansının sayfa içinde tam çözülmesi için)
      {
        "@type": ["LocalBusiness", "MovingCompany"],
        "@id": "https://bursakiralikasansor.com/#organization",
        "name": "Bursa Kiralık Asansör CNC Evden Eve Nakliyat",
        "url": "https://bursakiralikasansor.com",
        "logo": "https://bursakiralikasansor.com/icon.png",
        "telephone": "+905056080700",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Nilüfer",
          "addressRegion": "Bursa",
          "addressCountry": "TR"
        }
      },
      // Breadcrumb navigasyonu (Görsel HTML breadcrumb ile birebir senkronize)
      {
        "@type": "BreadcrumbList",
        "@id": `https://bursakiralikasansor.com/${fullSlug}#breadcrumb`,
        "itemListElement": district.slug === "bursa-merkez"
          ? [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Bursa Kiralık Asansör",
                "item": "https://bursakiralikasansor.com"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": service.name,
                "item": `https://bursakiralikasansor.com/${fullSlug}`
              }
            ]
          : isEvdenEveService
          ? [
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
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": `${district.name} Evden Eve Nakliyat`,
                "item": `https://bursakiralikasansor.com/${fullSlug}`
              }
            ]
          : [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Bursa Kiralık Asansör",
                "item": "https://bursakiralikasansor.com"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": `${district.name} Kiralık Asansör`,
                "item": `https://bursakiralikasansor.com/${district.slug}-kiralik-asansor`
              },
              ...(service.slug !== "kiralik-asansor" ? [
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": service.name,
                  "item": `https://bursakiralikasansor.com/${fullSlug}`
                }
              ] : [])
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
      <ServicePageClient />
    </>
  );
}
