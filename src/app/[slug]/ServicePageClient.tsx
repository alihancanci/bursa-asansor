"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { DISTRICTS, PHONE_NUMBER, SERVICES, WHATSAPP_LINK, USPS } from "@/data";
import { CTASection } from "@/components/CTASection";
import { FeaturesBar } from "@/components/FeaturesBar";
import { Testimonials } from "@/components/Testimonials";
import { ChevronRight, ArrowRight, CheckCircle2, Phone, MessageCircle, AlertTriangle, MapPin, Truck, UserCheck, Zap, Building2, ShieldCheck, Star } from "lucide-react";
import { getDistrictFaqs } from "@/lib/district-faqs";
import { DISTRICT_FIELD_PROOF } from "@/lib/district-proof";
import { MERKEZ_SPECIALIST_CONTENT } from "@/lib/merkez-specialist-content";
import { REVIEWS } from "@/data/reviews";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import { getCanonicalServiceHref } from "@/app/sitemap";

export default function ServicePageClient() {
  const { t } = useTranslation();
  const params = useParams<{ slug: string }>();
  const fullSlug = params.slug || "";

  const service = [...SERVICES].sort((a, b) => b.slug.length - a.slug.length).find(s => fullSlug.endsWith(`-${s.slug}`));

  if (!service) {
    return <PageNotFound404 slug={fullSlug} />;
  }

  const districtSlugLength = fullSlug.length - service.slug.length - 1;
  const districtSlug = fullSlug.substring(0, districtSlugLength);

  const district = DISTRICTS.find(d => d.slug === districtSlug);

  if (!district) {
    return <PageNotFound404 slug={fullSlug} />;
  }

  const serviceName = t(`services.${service.slug}.name`, service.name);
  const serviceShortDesc = t(`services.${service.slug}.shortDesc`, service.shortDesc);
  const serviceTemplate = t(`services.${service.slug}.template`, service.template);
  const priorityDistricts = ["nilufer", "yildirim", "mudanya", "osmangazi", "gursu", "gemlik"];
  const districtServiceSlugs = ["kiralik-asansor", "kiralik-asansor-fiyatlari", "evden-eve-nakliyat", "evden-eve-asansorlu-nakliyat", "saatlik-asansor-kiralama"];
  const hasDistrictSearchContent = priorityDistricts.includes(district.slug) && districtServiceSlugs.includes(service.slug);
  const fieldProof = DISTRICT_FIELD_PROOF[district.slug];
  const merkezSpecialist = district.slug === "bursa-merkez" ? MERKEZ_SPECIALIST_CONTENT[service.slug] : undefined;
  const localDistrictReviews = REVIEWS.filter(
    (r) => r.districtSlug === district.slug || r.district === district.name
  ).slice(0, 4);
  const isEvdenEveService = service.slug === "evden-eve-nakliyat";
  const isB2BService = [
    "insaat-cephe-asansoru",
    "insaat-malzemesi-tasima-asansoru",
    "moloz-indirme-asansoru",
    "cam-ve-pencere-tasima-asansoru",
    "ofis-tasimaciligi",
  ].includes(service.slug);

  const topNeighborhoods = district.neighborhoods.slice(0, 3);
  const neighborhoodStr = topNeighborhoods.join(", ");
  const localNeighborhoods = district.neighborhoods.slice(0, 5).join(", ");

  const hash = fullSlug.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const selectedNeighborhoods = district.neighborhoods
    .slice()
    .sort((a, b) => (hash % a.length) - (hash % b.length))
    .slice(0, 5);

  let htmlContent = serviceTemplate
    .replace(/{district}/g, district.name)
    .replace(/{neighborhoods}/g, selectedNeighborhoods.join(", "));

  if (district.slug === "mudanya" && service.slug === "evden-eve-nakliyat") {
    htmlContent = `<p><strong>Mudanya evden eve nakliyat</strong> ve <strong>Mudanya asansörlü ev taşıma</strong> operasyonlarımızda; Güzelyalı (Yalı, Eğitim, Siteler, Burgaz), Bademli, Çağrışan, Halitpaşa, Ömerbey, Yeni Mahalle ve Trilye hattındaki apartman, yazlık ve villalar için çift kat patpat ambalajlı, marangozlu ve dış cephe asansörlü anahtar teslim taşımacılık sunuyoruz. Mudanya sahil şeridinin rüzgar (poyraz) dinamiklerini, eğimli sokaklarını ve site yönetim kurallarını bilen yerel saha ekibimizle eşyalarınızı bina merdivenlerine hiç sokmadan doğrudan balkondan kapalı çelik kasalı araçlarımıza aktarıyoruz.</p>
      <h2>Mudanya Evden Eve Nakliyat Süreci Nasıl İşler?</h2>
      <ul>
        <li><strong>Ücretsiz Ekspertiz ve Cephe Analizi:</strong> Alınacak ve bırakılacak mahalle/adres, kat sayısı, bina cephesi, bahçe/istinat duvarı mesafesi ve eşya hacmi (1+1 yazlıktan 4+1 Bademli villasına kadar) önceden incelenir.</li>
        <li><strong>Birinci Sınıf Ambalajlama &amp; Marangozlu Demontaj:</strong> Koltuk takımları, beyaz eşyalar, cam vitrinler ve yatak odası mobilyaları balonlu patpat naylon, kraft kağıt ve streç filmle paketlenir; gardırop ve yemek masaları uzman marangozumuz tarafından sökülüp yeni evinizde kurulur.</li>
        <li><strong>15. Kata Kadar Dış Cephe Asansörlü Yükleme:</strong> Dar apartman merdivenlerinde eşya çizilmesini ve site yönetimlerinin bina asansörü yasaklarını aşmak için 45-50 metre (15. kat) erişimli mobil asansörümüz balkona veya uygun pencereye kurulur.</li>
        <li><strong>Mudanya İçi, Bursa Merkez ve Şehirler Arası Transfer:</strong> Mudanya – Nilüfer – Osmangazi arası şehir içi taşınmaların yanı sıra İstanbul – Mudanya / Güzelyalı yazlık ve kalıcı konut taşımalarında da sabit fiyat teklifiyle hizmet veriyoruz.</li>
      </ul>
      <h2>Mudanya Ev Taşıma ve Villa Nakliyat Planlama Tablosu</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Konut Tipi (Mudanya)</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Ekip &amp; Marangoz</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Asansör &amp; Araç</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Ortalama Süre</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">1+1 / 2+1 Yazlık &amp; Daire (Güzelyalı / Burgaz)</td>
              <td class="p-3">3-4 Kişilik Ekip + Marangoz</td>
              <td class="p-3">Mobil Asansör + Orta Boy Kapalı Kasa</td>
              <td class="p-3">3 – 4 Saat</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">3+1 Apartman / Site Dairesi (Halitpaşa / Ömerbey)</td>
              <td class="p-3">4-5 Kişilik Ekip + Marangoz</td>
              <td class="p-3">15. Kat Mobil Asansör + Büyük Kamyon</td>
              <td class="p-3">4 – 6 Saat</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">4+1 &amp; Müstakil Villa (Bademli / Çağrışan)</td>
              <td class="p-3">5-6 Kişilik VIP Ekip + Çift Marangoz</td>
              <td class="p-3">Yatay Erişimli Asansör + XL Çelik Kasa</td>
              <td class="p-3">6 – 8 Saat</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Yalnızca dış cephe asansörü kiralamak istiyorsanız <a href="/mudanya-kiralik-asansor" class="text-primary font-semibold hover:underline">Mudanya kiralık asansör</a> ve <a href="/mudanya-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Mudanya saatlik asansör kiralama</a> sayfalarımızı inceleyebilir, güncel ücretlendirme kriterleri için <a href="/mudanya-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Mudanya kiralık asansör fiyatları</a> rehberimize göz atabilirsiniz.</p>
      <h2>Kumyaka, Trilye ve Bademli'de Neme Dayanıklı Ambalaj &amp; Villa Taşıma</h2>
      <p>Mudanya sahil hattındaki <strong>Kumyaka, Trilye, Güzelyalı ve Burgaz</strong> konutlarında eşyalarınızı deniz nemine karşı streç film ve çift katmanlı balonlu naylonla koruyarak paketliyoruz. <strong>Bademli ve Çağrışan</strong> müstakil villalarında ise ev eşyasının yanı sıra bahçe mobilyaları, teras ve garaj eşyaları dahil planlama yapıyoruz.</p>
      <p>Özel kapsamlı taşımalarınız için <a href="/bursa-merkez-villa-tasimaciligi" class="text-primary font-semibold hover:underline">Bursa villa taşımacılığı</a>, İstanbul ⇄ Mudanya/Güzelyalı dahil 81 il taşımalarınız için <a href="/bursa-sehirler-arasi-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa şehirler arası evden eve nakliyat</a>, yazlık kısmi eşyalar için <a href="/bursa-merkez-parca-esya-tasima" class="text-primary font-semibold hover:underline">Bursa parça eşya taşıma</a> ve Bursa geneli paketlerimiz için <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa evden eve nakliyat</a> sayfalarımızı inceleyebilirsiniz.</p>
      <h2>Mudanya Evden Eve Nakliyat Fiyatları Nasıl Belirlenir? (2027)</h2>
      <p><strong>Mudanya evden eve nakliyat fiyatları</strong>; taşınacak konutun oda sayısına (1+1 yazlık daireden 4+1 müstakil villaya kadar), eski ve yeni adresin kat durumuna, dış cephe mobil asansörü kurulumuna ve güzergah mesafesine (Mudanya içi, Mudanya ⇄ Nilüfer / Osmangazi / Yıldırım veya İstanbul hattı) göre hesaplanır. Ücretsiz yerinde keşif veya WhatsApp üzerinden oda/cephe fotoğrafı sonrasında paylaştığımız fiyat sabittir; taşınma günü sonradan ek masraf çıkarılmaz.</p>`;
  } else if (district.slug === "mudanya" && service.slug === "kiralik-asansor") {
    htmlContent = `<p><strong>Mudanya kiralık asansör</strong> ve <strong>Mudanya asansör kiralama</strong> hizmetimizde, Güzelyalı'dan Bademli'ye, Halitpaşa'dan Ömerbey ve Burgaz'a kadar tüm mahallelerde <strong>15. kata (yaklaşık 45-50 metreye) kadar</strong> deneyimli operatör dahil mobil dış cephe asansörü kiralıyoruz. Ev eşyası, beyaz eşya, koltuk takımı, cam balkon, inşaat/tadilat malzemesi ve güneş paneli çıkarımı için saatlik veya günlük kiralama yapabilirsiniz.</p>
      <h2>Mudanya'da Neden Dış Cephe Mobil Asansör Kiralanmalı?</h2>
      <ul>
        <li><strong>Güzelyalı ve Sahil Sitelerinde Bina Asansörü Koruması:</strong> Güzelyalı Yalı, Eğitim, Siteler ve Burgaz mahallelerindeki çok katlı sitelerde bina içi yolcu asansörüyle yük taşımak yönetim kuralları gereği yasaktır. Mobil asansörümüz ortak alanlara hiç girmeden doğrudan balkondan yükleme sağlar.</li>
        <li><strong>Bademli &amp; Çağrışan Villalarında Yatay Bahçe Aşımı:</strong> Yol ile bina cephesi arasında bahçe, peyzaj alanı veya istinat duvarı bulunan Bademli villalarında, teleskopik bomlu araçlarımız yatay mesafeyi havadan aşarak teras ve üst kat balkonlarına güvenle ulaşır.</li>
        <li><strong>Poyraz Rüzgar Sensörü ve Eğimli Sokak Terazisi:</strong> Mudanya sahil hattının sert poyrazına ve Halitpaşa/Ömerbey'in eğimli sokaklarına karşı 4 noktalı hidrolik denge ayaklarımız (outrigger) elektronik teraziyle sabitlenir, rüzgar hızı anlık ölçülür.</li>
      </ul>
      <h2>Mudanya Kiralık Asansör Fiyatı Nasıl Belirlenir?</h2>
      <p>Kiralama ücreti; adresin bulunduğu mahalleye, kurulacak kata, çalışma süresine (saatlik veya günlük) ve taşınacak yükün niteliğine göre hesaplanır. Operatör hizmeti kiralama ücretine dahildir. Anahtar teslim komple taşınma talepleriniz için <a href="/mudanya-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Mudanya evden eve nakliyat</a> sayfamızdan, kısa süreli işlemler için <a href="/mudanya-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Mudanya saatlik asansör kiralama</a> sayfamızdan bilgi alabilirsiniz.</p>`;
  } else if (district.slug === "mudanya" && service.slug === "saatlik-asansor-kiralama") {
    htmlContent = `<p><strong>Mudanya saatlik asansör kiralama</strong> hizmetimiz; Güzelyalı, Burgaz, Halitpaşa, Ömerbey, Yeni Mahalle ve Bademli'de kısa süreli dış cephe yükleme veya indirme ihtiyacı olan bireysel müşteriler, şehir dışından gelen nakliyeciler ve esnaflar için en ekonomik çözümdür. <strong>Operatör ücrete dahildir</strong> ve aracımız 20-30 dakika içinde kurularak 15. kata kadar çalışmaya başlar.</p>
      <h2>Mudanya'da Saatlik Asansör Kiralama Kimler İçin Uygundur?</h2>
      <ul>
        <li><strong>Şehir Dışından Mudanya'ya Gelen Nakliye Firmaları:</strong> İstanbul, Ankara, İzmir veya diğer illerden Mudanya ve Güzelyalı'ya ev eşyası getiren meslektaşlarımıza, yerel operatörlü saatlik mobil asansör desteği sağlıyoruz.</li>
        <li><strong>Kendi İmkanıyla Ev Taşıyanlar:</strong> Aracını ve taşıma ekibini kendi ayarlayan müşterilerimiz, dar apartman merdivenlerinde eşya yıpranmasını önlemek için saatlik asansör kiralayabilir.</li>
        <li><strong>Mobilya, Beyaz Eşya, Cam Balkon ve Tadilat Ustaları:</strong> Merdivenden dönmeyen L koltuk, buzdolabı, çelik kapı, cam balkon panelleri, parke, seramik ve alçıpan sevkiyatlarında tek parça veya saatlik kurulum yapılır.</li>
      </ul>
      <p>Güncel ücretlendirme detayları için <a href="/mudanya-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Mudanya kiralık asansör fiyatları</a> sayfamızı, komple ev taşıma hizmeti için <a href="/mudanya-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Mudanya evden eve nakliyat</a> sayfamızı ziyaret edebilirsiniz.</p>`;
  } else if (district.slug === "mudanya" && service.slug === "kiralik-asansor-fiyatlari") {
    htmlContent = `<p><strong>Mudanya kiralık asansör fiyatları</strong>; kurulum yapılacak mahalle (Güzelyalı, Bademli, Halitpaşa, Ömerbey, Burgaz, Trilye vb.), kaçıncı kata çıkılacağı (2. kattan 15. kata kadar), kullanım süresi (saatlik, yarım gün veya tam gün) ve taşınacak malzemenin ağırlığına göre belirlenir. Şeffaf fiyat politikamız gereği <strong>deneyimli operatör ve kurulum ücrete dahildir</strong>; iş bitiminde sürpriz ek ücret talep edilmez.</p>
      <h2>2027 Mudanya Asansör Kiralama Fiyatını Etkileyen 4 Kriter</h2>
      <ul>
        <li><strong>Kat Yüksekliği (2. Kat – 15. Kat):</strong> 2 ile 7. kat arasındaki standart kurulumlar ile 10–15. kat (45-50 metre) yüksek erişimli teleskopik araç kurulumları farklı makine parkuru gerektirir.</li>
        <li><strong>Çalışma Süresi (Tek Parça / Saatlik / Günlük):</strong> Tek bir koltuk takımı veya beyaz eşya çıkarma işlemi ile tam gün süren inşaat/mobilya sevkiyatı arasında süre bazlı avantajlı tarife uygulanır.</li>
        <li><strong>Cephe ve Yanaşma Mesafesi:</strong> Aracın binaya doğrudan yanaşabildiği sokaklar ile Bademli/Güzelyalı gibi bahçe mesafesi aşılması gereken cepheler WhatsApp üzerinden gönderilen fotoğrafla 5 dakikada ücretsiz değerlendirilir.</li>
        <li><strong>Hizmet Kapsamı (Sadece Asansör vs. Komple Nakliyat):</strong> Yalnızca operatörlü asansör kiralama ile <a href="/mudanya-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Mudanya evden eve nakliyat</a> (kamyon + taşıma ekibi + ambalaj + marangoz) ayrı olarak fiyatlandırılır.</li>
      </ul>`;
  } else if (district.slug === "gemlik" && (service.slug === "kiralik-asansor" || service.slug === "saatlik-asansor-kiralama" || service.slug === "kiralik-asansor-fiyatlari")) {
    htmlContent = `<p><strong>Gemlik kiralık asansör</strong>, <strong>Gemlik saatlik asansör kiralama</strong> ve <strong>Gemlik kiralık asansör fiyatları</strong> taleplerinizde; Hisar, Eşref Dinçer, Balıkpazarı, Cumhuriyet, Demirsubaşı, Osmaniye, <strong>Kumla (Küçükkumla)</strong>, <strong>Kurşunlu</strong> ve <strong>Umurbey</strong> mahallelerinde <strong>15. kata (45-50 metreye) kadar</strong> deneyimli operatör dahil mobil dış cephe asansörü kiralıyoruz. Bursa merkez konuşlu filomuzla Gemlik ve sahil hattına hızla ulaşıyor; ev eşyası, beyaz eşya, mobilya, cam balkon ve inşaat malzemelerini dar merdivenlere sokmadan balkondan taşıyoruz.</p>
      <h2>Gemlik, Kumla ve Kurşunlu'da Neden Mobil Asansör Kiralanmalı?</h2>
      <ul>
        <li><strong>Hisar ve Umurbey Yamaç Sitelerinde Yüksek Kat Erişimi:</strong> Gemlik'in deprem yönetmeliğine uygun yeni yapılan Hisar, Cihatlı ve Umurbey toplu konut/site projelerinde bina içi yolcu asansörünü kullanmadan 15. kata kadar güvenli dış cephe kurulumu sağlıyoruz.</li>
        <li><strong>Kumla &amp; Kurşunlu Yazlık Dairelerde Hızlı Taşıma:</strong> Yazlık sezon geçişlerinde dar apartman merdivenlerinde eşya çizilmesini önlemek için 25 dakikada kurulan teleskopik asansörümüzle 2-3 saatte yükleme/indirme yapıyoruz.</li>
        <li><strong>Eğimli Sokak Terazisi ve Körfez Rüzgar Sensörü:</strong> Gemlik'in yokuşlu sokaklarına ve körfez rüzgarına karşı 4 noktalı hidrolik denge ayaklarımız (outrigger) elektronik teraziyle sabitlenir; operatörümüz rüzgar hızını anlık kontrol eder.</li>
      </ul>
      <p>Komple anahtar teslim taşınma için <a href="/gemlik-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Gemlik evden eve nakliyat</a> sayfamızı, saatlik kurulumlar için <a href="/gemlik-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Gemlik saatlik asansör kiralama</a> ve <a href="/gemlik-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Gemlik kiralık asansör fiyatları</a> sayfalarımızı inceleyebilirsiniz.</p>`;
  } else if (district.slug === "gemlik" && service.slug === "evden-eve-nakliyat") {
    htmlContent = `<p><strong>Gemlik evden eve nakliyat</strong> ve <strong>Gemlik asansörlü ev taşıma</strong> operasyonlarımızda; Hisar, Eşref Dinçer, Cumhuriyet, Balıkpazarı, Umurbey, <strong>Kumla</strong> ve <strong>Kurşunlu</strong> mahallelerindeki apartman, site ve yazlık konutlar için çift kat ambalajlı, uzman marangozlu ve 15. kata kadar dış cephe asansörlü komple nakliyat sunuyoruz.</p>
      <h2>Gemlik Ev Taşıma Sürecimizde Neler Dahil?</h2>
      <ul>
        <li><strong>Bursa Merkez – Gemlik – Kumla Koordineli Filo:</strong> Gemlik içi taşınmaların yanı sıra Gemlik – Nilüfer – Osmangazi – Yıldırım – Mudanya arası taşınmalarda kendi kapalı çelik kasa araçlarımız ve mobil asansörümüzle tek elden hizmet veriyoruz.</li>
        <li><strong>Marangozlu Demontaj/Montaj &amp; Patpat Ambalaj:</strong> Gardırop, yatak odası, yemek masası ve beyaz eşyalarınız uzman marangozumuz tarafından sökülür, çift katmanlı balonlu naylonla paketlenir ve yeni evinizde kurulur.</li>
        <li><strong>15. Kata Kadar Dış Cephe Asansörlü Yükleme:</strong> Eşyalarınız bina merdivenlerine veya dar site koridorlarına hiç girmeden doğrudan balkondan kapalı kasa kamyonumuza indirilir ve yeni adresinizde balkondan dairenize çıkarılır.</li>
      </ul>
      <p>Sadece operatörlü dış cephe asansörü kiralamak istiyorsanız <a href="/gemlik-kiralik-asansor" class="text-primary font-semibold hover:underline">Gemlik kiralık asansör</a> ve <a href="/gemlik-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Gemlik kiralık asansör fiyatları</a> sayfalarımıza göz atabilirsiniz.</p>
      <h2>Gemlik, Kumla ve Kurşunlu Ev Taşıma Planlama Tablosu</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Konut &amp; Bölge (Gemlik)</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Ekip &amp; Marangoz</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Asansör &amp; Araç</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Ortalama Süre</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">1+1 / 2+1 Yazlık &amp; Daire (Kumla, Kurşunlu)</td>
              <td class="p-3">3–4 Kişilik Ekip + Marangoz</td>
              <td class="p-3">Mobil Asansör + Orta Boy Kapalı Kasa</td>
              <td class="p-3">3 – 4 Saat</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">3+1 Site &amp; Merkez Daire (Hisar, Eşref Dinçer)</td>
              <td class="p-3">4–5 Kişilik Ekip + Marangoz</td>
              <td class="p-3">15. Kat Teleskopik Asansör + Büyük Kamyon</td>
              <td class="p-3">4 – 6 Saat</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">4+1 &amp; Müstakil Konut (Umurbey, Cihatlı)</td>
              <td class="p-3">5–6 Kişilik VIP Ekip + Çift Marangoz</td>
              <td class="p-3">45–50m Mobil Asansör + XL Çelik Kasa</td>
              <td class="p-3">5 – 7 Saat</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Yazlık az eşya gönderimleri için <a href="/bursa-merkez-parca-esya-tasima" class="text-primary font-semibold hover:underline">Bursa parça eşya taşıma</a>, Türkiye geneli 81 il taşınmaları için <a href="/bursa-sehirler-arasi-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa şehirler arası evden eve nakliyat</a> ve il geneli detaylar için <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa evden eve nakliyat</a> sayfalarımızı inceleyebilirsiniz.</p>`;
  } else if (district.slug === "nilufer" && service.slug === "kiralik-asansor") {
    htmlContent = `<p><strong>Nilüfer kiralık asansör</strong> ve <strong>Nilüfer asansör kiralama</strong> hizmetimizde; Özlüce, Balat, 23 Nisan, Ataevler, Beşevler, Görükle, İhsaniye, Ertuğrul, Altınşehir, Yüzüncüyıl ve Kayapa mahallelerindeki modern sitelerde <strong>15. kata (45-50 metre) kadar</strong> deneyimli operatörlü dış cephe mobil asansörü kuruyoruz. Nilüfer'deki site yönetimlerinin bina içi yolcu asansörü yasaklarına takılmadan ev eşyası, mobilya, beyaz eşya, cam balkon ve tadilat malzemelerinizi doğrudan balkondan taşıyoruz.</p>
      <h2>Nilüfer Yüksek Katlı Sitelerde Dış Cephe Asansör Kurulumu</h2>
      <ul>
        <li><strong>Özlüce, Balat ve 23 Nisan Rezidans Kriterleri:</strong> Site içi otopark giriş yükseklikleri, peyzaj alanları ve blok önü mesafeleri önceden incelenir; yeşil alana ve zemin taşlarına zarar vermeyen kompakt hidrolik araçlarla kurulum yapılır.</li>
        <li><strong>Görükle Öğrenci &amp; 1+1 Daire Hızlı Kurulum:</strong> Görükle, Dumlupınar ve Kurtuluş bölgelerinde tek parça beyaz eşya, koltuk veya 1+1 daire eşyaları için ekonomik saatlik asansör kiralama sunuyoruz.</li>
        <li><strong>15. Kata Kadar Sarsıntısız Teleskopik Bom:</strong> Ataevler, Beşevler ve İhsaniye'deki yüksek katlı bloklarda 400 kg taşıma kapasiteli sepetimizle eşyalar merdiven duvarlarına sürtmeden güvenle indirilir veya çıkarılır.</li>
      </ul>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Nilüfer Bölgesi</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Tipik Bina Yapısı</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Önerilen Asansör</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Kurulum Süresi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">Özlüce, Balat, 23 Nisan</td>
              <td class="p-3">8 – 15 Katlı Modern Siteler</td>
              <td class="p-3">45-50m Teleskopik Hidrolik</td>
              <td class="p-3">30 – 40 Dakika</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Ataevler, İhsaniye, Beşevler</td>
              <td class="p-3">5 – 10 Katlı Site &amp; Apartman</td>
              <td class="p-3">32-40m Kompakt Mobil Asansör</td>
              <td class="p-3">20 – 30 Dakika</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Görükle, Kayapa, Hasanağa</td>
              <td class="p-3">3 – 7 Katlı Rezidans &amp; Blok</td>
              <td class="p-3">Hızlı Saatlik Mobil Asansör</td>
              <td class="p-3">15 – 25 Dakika</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Saatlik kurulum detayları için <a href="/nilufer-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Nilüfer saatlik asansör kiralama</a>, güncel ücretlendirme için <a href="/nilufer-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Nilüfer kiralık asansör fiyatları</a> ve anahtar teslim taşıma için <a href="/nilufer-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Nilüfer evden eve nakliyat</a> sayfamızı inceleyebilirsiniz.</p>`;
  } else if (district.slug === "nilufer" && service.slug === "evden-eve-nakliyat") {
    htmlContent = `<p><strong>Nilüfer evden eve nakliyat</strong> ve <strong>Nilüfer asansörlü ev taşıma</strong> operasyonlarımızda; Özlüce, Balat, Odunluk, Ertuğrul, 23 Nisan, Ataevler, Beşevler, İhsaniye, Altınşehir, Fethiye, Görükle, Kayapa ve Balkan mahallelerindeki site, rezidans ve villalarda çift kat patpat ambalajlı, marangozlu ve 15. kata kadar özmal dış cephe asansörlü taşıma sunuyoruz.</p>
      <h2>Nilüfer Evden Eve Nakliyat Operasyonumuz Nasıl Planlanır?</h2>
      <ul>
        <li><strong>Site Yönetimi ve Çalışma Saati Uyumu:</strong> Nilüfer sitelerinin belirlediği taşınma saatlerine (genellikle 09:00–18:00) ve site yönetim izin süreçlerine uyum sağlanır; bina içi yolcu asansörü ve ortak koridorlar meşgul edilmeden doğrudan balkondan yükleme yapılır.</li>
        <li><strong>Çift Katmanlı Ambalaj ve Usta Marangoz:</strong> Mobilyalarınız, ankastre/beyaz eşyalarınız ve cam yüzeyler balonlu patpat naylon + kraft kağıtla sarılır; gardırop ve üniteler marangozumuz tarafından sökülüp yeni evinizde kurulur.</li>
        <li><strong>Özmal 15. Kat Mobil Asansör Avantajı:</strong> Aracı komisyoncu olmadan kendi mobil asansör filomuz ve kapalı çelik kasa kamyonlarımızla aynı gün içinde 3–5 saatte komple taşınma tamamlanır.</li>
      </ul>
      <h2>Nilüfer Ev Taşıma ve Asansörlü Nakliyat Planlama Tablosu</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Konut &amp; Bölge (Nilüfer)</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Ekip &amp; Marangoz</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Asansör &amp; Araç</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Ortalama Süre</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">1+1 / 2+1 Daire (Görükle, Beşevler, Kayapa)</td>
              <td class="p-3">3–4 Kişilik Ekip + Marangoz</td>
              <td class="p-3">Mobil Asansör + Orta Boy Kapalı Kasa</td>
              <td class="p-3">3 – 4 Saat</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">3+1 Site Dairesi (Ataevler, İhsaniye, 23 Nisan)</td>
              <td class="p-3">4–5 Kişilik Ekip + Marangoz</td>
              <td class="p-3">15. Kat Teleskopik Asansör + Büyük Kamyon</td>
              <td class="p-3">4 – 6 Saat</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">4+1 &amp; Villa (Özlüce, Balat, Odunluk, Balkan)</td>
              <td class="p-3">5–6 Kişilik VIP Ekip + Çift Marangoz</td>
              <td class="p-3">45–50m / Yatay Erişimli Asansör + XL Çelik Kasa</td>
              <td class="p-3">6 – 8 Saat</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Nilüfer Özel Kapsamlı Taşımacılık Çözümlerimiz</h2>
      <p>Özlüce ve Balat'taki müstakil konutlar için <a href="/bursa-merkez-villa-tasimaciligi" class="text-primary font-semibold hover:underline">Bursa villa taşımacılığı</a>, Görükle öğrenci ve 1+1 daireler için <a href="/bursa-merkez-parca-esya-tasima" class="text-primary font-semibold hover:underline">Bursa parça eşya taşıma</a>, Odunluk ve FSM çevresi iş yerleri için <a href="/bursa-merkez-ofis-tasimaciligi" class="text-primary font-semibold hover:underline">Bursa ofis taşımacılığı</a> ve Türkiye geneli 81 il taşınmaları için <a href="/bursa-sehirler-arasi-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa şehirler arası evden eve nakliyat</a> sayfalarımızı inceleyebilirsiniz.</p>
      <p>Sadece dış cephe asansörü kiralamak isterseniz <a href="/nilufer-kiralik-asansor" class="text-primary font-semibold hover:underline">Nilüfer kiralık asansör</a> ve <a href="/nilufer-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Nilüfer kiralık asansör fiyatları</a> sayfalarımızı, il geneli nakliyat detayları için <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa evden eve nakliyat</a> sayfamızı ziyaret edebilirsiniz.</p>
      <h2>Nilüfer Evden Eve Nakliyat Fiyatları Nasıl Belirlenir? (2027)</h2>
      <p><strong>Nilüfer evden eve nakliyat fiyatları</strong>; dairenin oda sayısına ve eşya hacmine (1+1, 2+1, 3+1, 4+1 veya müstakil konut), eski ve yeni adresin kat yüksekliğine, iki nokta arasındaki mesafeye ve site kurulum koşullarına (açık otopark/peyzaj yanaşma mesafesi ile izin verilen taşınma saatleri) göre hesaplanır. Ücretsiz keşif veya WhatsApp üzerinden iletilen oda ve bina cephesi bilgileriyle marangoz, çift kat ambalaj, kapalı çelik kasa kamyon ve 15. kata kadar dış cephe asansörü dahil net ve sabit fiyat teklifi sunulur.</p>`;
  } else if (district.slug === "nilufer" && (service.slug === "saatlik-asansor-kiralama" || service.slug === "kiralik-asansor-fiyatlari")) {
    htmlContent = `<p><strong>Nilüfer saatlik asansör kiralama</strong> ve <strong>Nilüfer kiralık asansör fiyatları</strong>; kurulum yapılacak mahalle (Özlüce, Balat, Ataevler, Beşevler, Görükle, İhsaniye vb.), kat yüksekliği (2. kattan 15. kata kadar), çalışma süresi ve taşınacak yük türüne göre belirlenir. <strong>Deneyimli operatör ve kurulum kiralama bedeline dahildir.</strong></p>
      <h2>Nilüfer'de Saatlik ve Günlük Asansör Kiralama Kullanım Alanları</h2>
      <ul>
        <li><strong>Şehir Dışından Nilüfer'e Gelen Nakliye Firmaları:</strong> Farklı illerden Özlüce, Balat veya Ataevler'e yük getiren meslektaşlarımıza 25 dakikada adrese ulaşan operatörlü saatlik mobil asansör desteği veriyoruz.</li>
        <li><strong>Tek Parça Mobilya ve Beyaz Eşya Çıkarma:</strong> Merdivenden veya site asansöründen sığmayan gardırop tipi buzdolabı, L koltuk, piyano ve masif yemek masaları için tek seferlik/saatlik kurulum yapılır.</li>
        <li><strong>Tadilat, Cam Balkon ve Parke Sevkiyatı:</strong> Üst kat daire tadilatlarında parke, seramik, cam balkon panelleri ve çuvallı moloz indirme işlemleri bina asansörünü kirletmeden dış cepheden yapılır.</li>
      </ul>
      <p>WhatsApp üzerinden bina cephesi fotoğrafı ve kat bilginizi göndererek 5 dakikada net fiyat alabilirsiniz. Komple taşıma için <a href="/nilufer-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Nilüfer evden eve nakliyat</a>, genel bilgi için <a href="/nilufer-kiralik-asansor" class="text-primary font-semibold hover:underline">Nilüfer kiralık asansör</a> sayfamıza göz atabilirsiniz.</p>`;
  } else if (district.slug === "osmangazi" && service.slug === "kiralik-asansor") {
    htmlContent = `<p><strong>Osmangazi kiralık asansör</strong> ve <strong>Osmangazi asansör kiralama</strong> hizmetimizde; Hamitler, Yunuseli, Emek, Geçit, Dikkaldırım, Hüdavendigar, Çekirge, Kükürtlü, Demirtaş, Panayır ve Altıparmak mahallelerinde <strong>dar sokaklara ve bitişik nizam apartmanlara uyumlu</strong> 15. kata kadar mobil dış cephe asansörü kiralıyoruz.</p>
      <h2>Osmangazi Dar Sokak ve Yoğun Caddelerde Güvenli Kurulum</h2>
      <ul>
        <li><strong>Kompakt Şasili Dar Sokak Araçları:</strong> Çekirge, Kükürtlü, Altıparmak, Muradiye ve Çarşamba gibi dar ve tek yönlü sokaklara rahatlıkla girebilen 3.5 ton kompakt şasili mobil asansörlerimizle trafiği tıkamadan 25 dakikada kurulum yapıyoruz.</li>
        <li><strong>Hamitler, Yunuseli ve Demirtaş Yeni Siteleri:</strong> Osmangazi'nin hızla gelişen Hamitler, Yunuseli, Emek ve Demirtaş bölgelerindeki yüksek katlı bloklarda 45-50 metre (15. kat) teleskopik erişim sunuyoruz.</li>
        <li><strong>Havai Hat ve Ağaç Kontrolü:</strong> Eski yerleşim sokaklarındaki elektrik/internet kabloları ve ağaç dalları deneyimli operatörümüz tarafından kurulum öncesi kontrol edilerek güvenli yanaşma açısı belirlenir.</li>
      </ul>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Osmangazi Bölgesi</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Sokak &amp; Bina Özelliği</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Kullanılan Ekipman</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Kurulum Süresi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">Hamitler, Yunuseli, Demirtaş</td>
              <td class="p-3">6 – 14 Katlı Yeni Siteler</td>
              <td class="p-3">45-50m Teleskopik Asansör</td>
              <td class="p-3">25 – 35 Dakika</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Dikkaldırım, Hüdavendigar, Emek</td>
              <td class="p-3">4 – 8 Katlı Bitişik Nizam</td>
              <td class="p-3">Kompakt Mobil Asansör</td>
              <td class="p-3">20 – 30 Dakika</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Çekirge, Kükürtlü, Altıparmak</td>
              <td class="p-3">Dar &amp; Eğimli Sokaklar</td>
              <td class="p-3">3.5 Ton Dar Şasi + Hidrolik Terazi</td>
              <td class="p-3">25 – 35 Dakika</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Saatlik kiralama için <a href="/osmangazi-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Osmangazi saatlik asansör kiralama</a>, fiyat detayları için <a href="/osmangazi-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Osmangazi kiralık asansör fiyatları</a> ve komple ev taşıma için <a href="/osmangazi-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Osmangazi evden eve nakliyat</a> sayfalarımıza bakabilirsiniz.</p>`;
  } else if (district.slug === "osmangazi" && service.slug === "evden-eve-nakliyat") {
    htmlContent = `<p><strong>Osmangazi evden eve nakliyat</strong> ve <strong>Osmangazi asansörlü ev taşıma</strong> hizmetimizde; Hamitler, Yunuseli, Emek, Geçit, Demirtaş, Dikkaldırım, Hüdavendigar, Çekirge, Kükürtlü, Soğanlı, Küçükbalıklı ve Altıparmak mahallelerinde çift kat patpat ambalajlı, marangozlu ve 15. kata kadar dış cephe asansörlü anahtar teslim taşımacılık sağlıyoruz.</p>
      <h2>Osmangazi'de Hasarsız Evden Eve Nakliyat Avantajlarımız</h2>
      <ul>
        <li><strong>Dar Merdivenlere Son:</strong> Osmangazi'nin eski ve bitişik nizam apartmanlarında dar merdiven boşlukları mobilya ve duvar hasarının başlıca sebebidir. 3.5 ton kompakt şasili dış cephe asansörümüzle eşyalar doğrudan balkondan kapalı çelik kasa aracımıza aktarılır.</li>
        <li><strong>Marangozlu Söküm-Kurulum &amp; Patpat Paketleme:</strong> Beyaz eşya, koltuk takımı, yemek masası ve gardıroplar uzman ekibimizle çift katmanlı balonlu naylon ve kraft kağıtla ambalajlanır; yeni adresinizde odalarınıza yerleştirilip monte edilir.</li>
        <li><strong>Osmangazi İçi ve Tüm Bursa'ya Sabit Fiyat:</strong> Ücretsiz keşif veya WhatsApp video ekspertizi sonrasında belirlenen tutar sabittir; taşınma günü sürpriz ek ücret çıkmaz.</li>
      </ul>
      <h2>Osmangazi Ev Taşıma ve Asansörlü Nakliyat Planlama Tablosu</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Konut &amp; Bölge (Osmangazi)</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Ekip &amp; Marangoz</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Asansör &amp; Araç</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Ortalama Süre</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">1+1 / 2+1 Daire (Çekirge, Kükürtlü, Dikkaldırım)</td>
              <td class="p-3">3–4 Kişilik Ekip + Marangoz</td>
              <td class="p-3">Kompakt Dar Şasi Asansör + Kapalı Kasa</td>
              <td class="p-3">3 – 4 Saat</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">3+1 Site Dairesi (Hamitler, Yunuseli, Emek)</td>
              <td class="p-3">4–5 Kişilik Ekip + Marangoz</td>
              <td class="p-3">15. Kat Teleskopik Asansör + Büyük Kamyon</td>
              <td class="p-3">4 – 6 Saat</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">4+1 &amp; Yüksek Kat (Demirtaş, Geçit, Soğanlı)</td>
              <td class="p-3">5–6 Kişilik VIP Ekip + Çift Marangoz</td>
              <td class="p-3">45–50m Mobil Asansör + XL Çelik Kasa</td>
              <td class="p-3">5 – 7 Saat</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Yalnızca operatörlü asansör kiralamak için <a href="/osmangazi-kiralik-asansor" class="text-primary font-semibold hover:underline">Osmangazi kiralık asansör</a>, ücretlendirme kriterleri için <a href="/osmangazi-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Osmangazi kiralık asansör fiyatları</a> ve il geneli hizmetimiz için <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa evden eve nakliyat</a> sayfamızı inceleyebilirsiniz.</p>`;
  } else if (district.slug === "osmangazi" && (service.slug === "saatlik-asansor-kiralama" || service.slug === "kiralik-asansor-fiyatlari")) {
    htmlContent = `<p><strong>Osmangazi saatlik asansör kiralama</strong> ve <strong>Osmangazi kiralık asansör fiyatları</strong>; Hamitler, Yunuseli, Emek, Demirtaş, Çekirge ve Dikkaldırım başta olmak üzere tüm mahallelerde kat yüksekliği (2–15. kat), çalışma süresi ve sokak yanaşma durumuna göre şeffaf şekilde hesaplanır. <strong>Deneyimli operatör fiyata dahildir.</strong></p>
      <h2>Osmangazi'de Saatlik Asansör Kiralama Neleri Kapsar?</h2>
      <ul>
        <li><strong>Kentsel Dönüşüm ve Tadilat Lojistiği:</strong> Dikkaldırım, Soğanlı, Altıparmak ve Çekirge'deki daire tadilatlarında parke, fayans, alçıpan, pencere doğrama çıkarımı ve çuvallı moloz indirme için saatlik/günlük kiralama.</li>
        <li><strong>Nakliye Firmalarına Operatörlü Destek:</strong> Osmangazi'ye şehir dışından yük getiren nakliyeciler için bekleme yaptırmadan hızlı kurulum.</li>
        <li><strong>Mobilya &amp; Beyaz Eşya Teslimatı:</strong> Apartman merdiveninden dönmeyen büyük buzdolabı, L koltuk ve çelik kapıların 30-45 dakikada üst kata çıkarılması.</li>
      </ul>
      <p>Bina cephesi fotoğrafı ve kat bilginizi WhatsApp'tan paylaşarak 5 dakikada net teklif alabilirsiniz. Detaylar için <a href="/osmangazi-kiralik-asansor" class="text-primary font-semibold hover:underline">Osmangazi kiralık asansör</a> ve <a href="/osmangazi-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Osmangazi evden eve nakliyat</a> sayfalarımıza göz atın.</p>`;
  } else if (district.slug === "yildirim" && service.slug === "kiralik-asansor") {
    htmlContent = `<p><strong>Yıldırım kiralık asansör</strong> ve <strong>Yıldırım asansör kiralama</strong> hizmetimizde; Millet Mahallesi, Erikli, Ertuğrulgazi, Mesken, Teleferik, Esenevler, Bağlaraltı, Yavuzselim, Duaçınarı, Şükraniye ve Yeşilyayla mahallelerinde <strong>15. kata kadar</strong> eğimli araziye tam uyumlu hidrolik mobil asansör kiralıyoruz.</p>
      <h2>Yıldırım'ın Yokuşlu Sokaklarına ve Yüksek Sitelerine Özel Teknoloji</h2>
      <ul>
        <li><strong>4 Bağımsız Hidrolik Terazi Ayakları:</strong> Teleferik, Yeşilyayla, Namazgah, Mollaarap ve Mesken gibi yamaç ve eğimli sokaklarda 4 noktalı hidrolik denge ayaklarımız (outrigger) aracı tam teraziye alarak kayma riskini sıfırlar.</li>
        <li><strong>Millet Mahallesi &amp; Erikli Yüksek Blokları:</strong> Yıldırım'ın en yoğun yeni konut bölgeleri olan Millet, Erikli, Esenevler ve Yunusemre'deki çok katlı sitelerde 45-50 metre (15. kat) teleskopik erişim sağlıyoruz.</li>
        <li><strong>Dar Spiral Merdivenlerde Hasarsız Çözüm:</strong> Eski apartmanların dar merdiven boşluklarına hiç girmeden koltuk, beyaz eşya, mobilya ve inşaat malzemelerini doğrudan balkondan taşıyoruz.</li>
      </ul>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Yıldırım Bölgesi</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Arazi &amp; Bina Tipi</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Asansör Konfigürasyonu</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Kurulum Süresi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">Millet Mah., Erikli, Esenevler</td>
              <td class="p-3">7 – 15 Katlı Siteler</td>
              <td class="p-3">45-50m Yüksek Erişimli Bom</td>
              <td class="p-3">25 – 35 Dakika</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Teleferik, Mesken, Yeşilyayla</td>
              <td class="p-3">Dik Yokuşlu &amp; Eğimli Sokak</td>
              <td class="p-3">Hidrolik Terazili Dar Şasi</td>
              <td class="p-3">25 – 35 Dakika</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Ertuğrulgazi, Yavuzselim, Bağlaraltı</td>
              <td class="p-3">4 – 7 Katlı Apartmanlar</td>
              <td class="p-3">Kompakt Saatlik Mobil Asansör</td>
              <td class="p-3">20 – 30 Dakika</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Kısa süreli işler için <a href="/yildirim-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Yıldırım saatlik asansör kiralama</a>, fiyat bilgileri için <a href="/yildirim-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Yıldırım kiralık asansör fiyatları</a> ve komple taşınma için <a href="/yildirim-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Yıldırım evden eve nakliyat</a> sayfamızı inceleyebilirsiniz.</p>`;
  } else if (district.slug === "yildirim" && service.slug === "evden-eve-nakliyat") {
    htmlContent = `<p><strong>Bursa Yıldırım evden eve nakliyat</strong>, <strong>Yıldırım ev taşıma</strong> ve <strong>Yıldırım nakliye</strong> operasyonlarımızda; Millet Mahallesi, Erikli, Ertuğrulgazi, Mesken, Teleferik, Esenevler, Bağlaraltı, Yavuzselim, Şükraniye, Yeşilyayla ve Duaçınarı genelinde özmal dış cephe asansörü, marangozlu montaj ekibi ve kapalı çelik kasa kamyonlarla çift kat ambalajlı komple taşımacılık sunuyoruz.</p>
      <h2>Yıldırım Evden Eve Nakliyat Süreci Nasıl İşler?</h2>
      <ul>
        <li><strong>Ücretsiz Cephe ve Eğim Keşfi:</strong> Yıldırım'ın eğimli veya dar sokaklı mahallelerinde aracın duracağı nokta ve balkon yanaşma açısı taşınma öncesi ücretsiz olarak teyit edilir; 4 noktalı hidrolik denge ayaklarımızla tam terazi kurulur.</li>
        <li><strong>Tam Ambalajlama ve Marangozluk:</strong> Tüm beyaz eşya ve mobilyalar darbe emici patpat naylonlarla sarılır; gardırop ve üniteler marangozumuz tarafından sökülüp yeni evinizde kurulur.</li>
        <li><strong>Hızlı ve Sabit Fiyatlı Taşınma:</strong> Dış cephe asansörü sayesinde 3+1 bir dairenin yükleme ve indirme süresi yarıya iner, dar merdiven kaynaklı çarpma ve çizilme riski en aza indirilir.</li>
      </ul>
      <h2>Yıldırım Ev Taşıma ve Nakliye Planlama Tablosu</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Konut &amp; Bölge (Yıldırım)</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Ekip &amp; Marangoz</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Asansör &amp; Araç</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Ortalama Süre</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">1+1 / 2+1 Daire (Teleferik, Mesken, Yeşilyayla)</td>
              <td class="p-3">3–4 Kişilik Ekip + Marangoz</td>
              <td class="p-3">Hidrolik Terazili Dar Şasi + Kapalı Kasa</td>
              <td class="p-3">3 – 4 Saat</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">3+1 Site Dairesi (Millet Mah., Erikli, Esenevler)</td>
              <td class="p-3">4–5 Kişilik Ekip + Marangoz</td>
              <td class="p-3">15. Kat Mobil Asansör + Büyük Kamyon</td>
              <td class="p-3">4 – 6 Saat</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">4+1 &amp; Geniş Daire (Ertuğrulgazi, Bağlaraltı)</td>
              <td class="p-3">5–6 Kişilik VIP Ekip + Çift Marangoz</td>
              <td class="p-3">45–50m Mobil Asansör + XL Çelik Kasa</td>
              <td class="p-3">5 – 7 Saat</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Yalnızca operatörlü dış cephe asansörü kiralamak istiyorsanız <a href="/yildirim-kiralik-asansor" class="text-primary font-semibold hover:underline">Yıldırım kiralık asansör</a> ve <a href="/yildirim-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Yıldırım kiralık asansör fiyatları</a> sayfalarımıza, şehir geneli paketlerimiz için <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa asansörlü evden eve nakliyat</a> ana merkez sayfamıza bakabilirsiniz.</p>
      <h2>Yıldırım'ın Dar ve Yokuşlu Mahallelerinde Aktarma &amp; Kamyonet Çözümü</h2>
      <p><strong>Emirsultan, Mollaarap, Yiğitler, Cumalıkızık, Zümrütevler ve Arabayatağı</strong> gibi Uludağ eteklerindeki dar veya eğimli sokaklarda büyük nakliye kamyonunun bina önüne girmesi her zaman mümkün olmayabilir. Bu adreslerde eşyalarınızı küçük boy kapalı kasa kamyonetimizle güvenle aktarıyor; uygun cephelerde ise 4 noktalı hidrolik denge ayaklarına sahip mobil dış cephe asansörümüzü kurarak özenli taşıma sağlıyoruz.</p>
      <h2>Yıldırım Evden Eve Nakliyat Fiyatları Nasıl Belirlenir? (2027)</h2>
      <p><strong>Yıldırım evden eve nakliyat fiyatları</strong>; dairenin oda sayısına (1+1, 2+1, 3+1, 4+1), alınacak ve bırakılacak mahalleler arasındaki mesafeye, kat yüksekliğine ve sokağın araç erişim planına göre hesaplanır. Millet Mahallesi ve Erikli'deki yüksek katlı sitelerde 15. kat teleskopik dış cephe kurulumu yapılırken; Teleferik, Mollaarap ve Yeşilyayla gibi dik yokuşlu veya dar sokaklarda kamyonet aktarması gerekip gerekmediği önceden değerlendirilir. Net ve değişmeyen teklif için iki adresin konumunu, kat bilgisini, eşya kapsamını ve sokak/cephe fotoğrafını WhatsApp hattımızdan paylaşmanız yeterlidir.</p>
      <h2>Yıldırım Şehirler Arası, Parça Eşya ve Çeyiz Nakliyesi</h2>
      <p>Yıldırım çıkışlı İstanbul, Ankara, İzmir ve Türkiye geneli 81 il taşınmalarınız için <a href="/bursa-sehirler-arasi-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa şehirler arası evden eve nakliyat</a>, birkaç parça mobilya veya beyaz eşya için <a href="/bursa-merkez-parca-esya-tasima" class="text-primary font-semibold hover:underline">Bursa parça eşya taşıma</a> ve düğün öncesi yeni ev kurulumları için <a href="/bursa-merkez-ceyiz-tasima" class="text-primary font-semibold hover:underline">Bursa çeyiz taşıma</a> sayfalarımızı inceleyebilirsiniz.</p>`;
  } else if (district.slug === "yildirim" && (service.slug === "saatlik-asansor-kiralama" || service.slug === "kiralik-asansor-fiyatlari")) {
    htmlContent = `<p><strong>Yıldırım saatlik asansör kiralama</strong> ve <strong>Yıldırım kiralık asansör fiyatları</strong>; Millet, Erikli, Mesken, Teleferik, Ertuğrulgazi ve tüm Yıldırım mahallelerinde kat yüksekliğine, kiralama süresine (tek parça, saatlik veya günlük) ve sokak erişimine göre netleştirilir. <strong>Operatör hizmeti fiyata dahildir.</strong></p>
      <h2>Yıldırım'da Saatlik Asansör Kiralama Kimlere Avantaj Sağlar?</h2>
      <ul>
        <li><strong>Kendi Aracıyla Taşınan Aileler:</strong> Nakliye kamyonunu kendisi ayarlayan müşterilerimiz sadece dış cephe asansörünü saatlik kiralayarak merdiven işçiliğinden ve hasar riskinden kurtulur.</li>
        <li><strong>İnşaat, Mobilya ve Cam Balkon Ustaları:</strong> Yıldırım'daki şantiye ve kentsel dönüşüm projelerinde alçıpan, seramik, cam balkon ve çuvallı moloz transferi için saatlik/günlük ekonomik kiralama yapılır.</li>
        <li><strong>Şehirler Arası Nakliye Ekipleri:</strong> İl dışından Yıldırım'a gelen nakliye araçlarına 25-30 dakikada operatörlü mobil asansör desteği sağlanır.</li>
      </ul>
      <p>Detaylı bilgi için <a href="/yildirim-kiralik-asansor" class="text-primary font-semibold hover:underline">Yıldırım kiralık asansör</a> ve <a href="/yildirim-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Yıldırım evden eve nakliyat</a> sayfalarımızı inceleyebilirsiniz.</p>`;
  } else if (district.slug === "gursu" && service.slug === "kiralik-asansor") {
    htmlContent = `<p><strong>Gürsu kiralık asansör</strong> ve <strong>Gürsu asansör kiralama</strong> hizmetimizde; Kurtuluş, Yenidoğan, Zafer, İstiklal, Adaköy ve Gürsu TOKİ/yeni konut projelerinde <strong>15. kata kadar</strong> deneyimli operatör dahil dış cephe mobil asansörü kuruyoruz. Ev eşyası, mobilya, beyaz eşya ve inşaat malzemelerinizi hızlı ve hasarsız şekilde üst katlara çıkarıyoruz.</p>
      <h2>Gürsu'da Mobil Asansör Kiralama Avantajları</h2>
      <ul>
        <li><strong>Kurtuluş, Yenidoğan ve Zafer Yeni Konutları:</strong> Gürsu'da hızla artan çok katlı yeni apartman ve sitelerde, bina içi sıfır asansörlere zarar vermeden doğrudan balkondan yükleme yapılır.</li>
        <li><strong>Gürsu OSB ve Esnafa B2B Destek:</strong> Sanayi bölgesi ve ilçe merkezindeki mobilya, beyaz eşya, PVC doğrama ve tadilat ustalarına saatlik veya günlük hızlı kurulum sağlıyoruz.</li>
        <li><strong>25 Dakikada Adrese Ulaşım:</strong> Ankara Yolu ve doğu aksına yakın konuşlu filomuzla Gürsu'daki tüm mahallelere aynı gün, acil durumlarda 25-30 dakikada ulaşıyoruz.</li>
      </ul>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Gürsu Bölgesi</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Hizmet Odağı</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Erişim Kapasitesi</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Kiralama Modeli</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">Kurtuluş &amp; Yenidoğan Mah.</td>
              <td class="p-3">Ev Taşıma &amp; Yeni Daire Yerleşimi</td>
              <td class="p-3">2. – 15. Kat (45-50m)</td>
              <td class="p-3">Saatlik / Komple Nakliyat</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Zafer &amp; İstiklal Mah.</td>
              <td class="p-3">Mobilya, Beyaz Eşya &amp; Tadilat</td>
              <td class="p-3">2. – 12. Kat (400 kg)</td>
              <td class="p-3">Tek Sefer / Saatlik</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Gürsu TOKİ &amp; Çevre Projeler</td>
              <td class="p-3">Site Taşınması &amp; Malzeme Çıkarma</td>
              <td class="p-3">15. Kata Kadar Teleskopik</td>
              <td class="p-3">Saatlik / Günlük</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Saatlik kurulum için <a href="/gursu-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Gürsu saatlik asansör kiralama</a>, güncel ücretlendirme için <a href="/gursu-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Gürsu kiralık asansör fiyatları</a> ve komple ev taşıma için <a href="/gursu-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Gürsu evden eve nakliyat</a> sayfalarımızı inceleyebilirsiniz.</p>`;
  } else if (district.slug === "gursu" && service.slug === "evden-eve-nakliyat") {
    htmlContent = `<p><strong>Gürsu evden eve nakliyat</strong> ve <strong>Gürsu asansörlü ev taşıma</strong> hizmetimizde; Kurtuluş, Yenidoğan, Zafer, İstiklal ve tüm Gürsu mahallelerinde marangozlu, çift kat patpat ambalajlı ve 15. kata kadar dış cephe asansörlü komple ev taşımacılığı sunuyoruz.</p>
      <h2>Gürsu Evden Eve Nakliyat Hizmet Kapsamımız</h2>
      <ul>
        <li><strong>Gürsu İçi ve Bursa Geneli Koordineli Taşıma:</strong> Gürsu'dan Yıldırım, Osmangazi, Nilüfer, Kestel ve Mudanya'ya veya şehir dışından Gürsu'ya taşınmalarda özmal kapalı kasa araçlarımız ve mobil asansörümüzle tek elden hizmet veriyoruz.</li>
        <li><strong>Yeni Binalarda Dış Cephe Koruması:</strong> Yeni teslim alınan apartmanlarda duvar ve bina asansörü yıpranma riskini dış cephe mobil asansörümüzle önlüyoruz.</li>
        <li><strong>Marangozlu Montaj ve Sabit Fiyat:</strong> Gardırop, yatak odası ve yemek masalarınız uzman marangozumuzca sökülüp kurulur; keşifte belirlenen tutar dışında ekstra ücret talep edilmez.</li>
      </ul>
      <p>Yalnızca asansör kiralamak için <a href="/gursu-kiralik-asansor" class="text-primary font-semibold hover:underline">Gürsu kiralık asansör</a>, fiyat kriterleri için <a href="/gursu-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Gürsu kiralık asansör fiyatları</a> ve il geneli hizmetimiz için <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa evden eve nakliyat</a> sayfamızı ziyaret edebilirsiniz.</p>
      <h2>Gürsu Ev Taşıma ve Asansörlü Nakliyat Planlama Tablosu</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Konut &amp; Bölge (Gürsu)</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Ekip &amp; Marangoz</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Asansör &amp; Araç</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Ortalama Süre</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">1+1 / 2+1 Daire (Zafer, İstiklal Mah.)</td>
              <td class="p-3">3–4 Kişilik Ekip + Marangoz</td>
              <td class="p-3">Mobil Asansör + Orta Boy Kapalı Kasa</td>
              <td class="p-3">3 – 4 Saat</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">3+1 Yeni Site Dairesi (Kurtuluş, Yenidoğan)</td>
              <td class="p-3">4–5 Kişilik Ekip + Marangoz</td>
              <td class="p-3">15. Kat Teleskopik Asansör + Büyük Kamyon</td>
              <td class="p-3">4 – 6 Saat</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">TOKİ &amp; Geniş Konutlar (Gürsu TOKİ, Adaköy)</td>
              <td class="p-3">5–6 Kişilik Ekip + Çift Marangoz</td>
              <td class="p-3">45–50m Mobil Asansör + XL Çelik Kasa</td>
              <td class="p-3">5 – 7 Saat</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Düğün öncesi yeni daire kurulumları için <a href="/bursa-merkez-ceyiz-tasima" class="text-primary font-semibold hover:underline">Bursa çeyiz taşıma</a>, Türkiye geneli 81 il taşınmaları için <a href="/bursa-sehirler-arasi-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa şehirler arası evden eve nakliyat</a> ve az eşya için <a href="/bursa-merkez-parca-esya-tasima" class="text-primary font-semibold hover:underline">Bursa parça eşya taşıma</a> sayfalarımıza göz atabilirsiniz.</p>`;
  } else if (district.slug === "gursu" && (service.slug === "saatlik-asansor-kiralama" || service.slug === "kiralik-asansor-fiyatlari")) {
    htmlContent = `<p><strong>Gürsu saatlik asansör kiralama</strong> ve <strong>Gürsu kiralık asansör fiyatları</strong>; Kurtuluş, Yenidoğan, Zafer ve İstiklal mahallelerinde kurulacak kat yüksekliği (2–15. kat), çalışma süresi ve taşınacak eşya/malzeme hacmine göre şeffaf olarak belirlenir. <strong>Operatör ve kurulum kiralama bedeline dahildir.</strong></p>
      <h2>Gürsu'da Saatlik Kiralama ile Hangi İşler Yapılır?</h2>
      <ul>
        <li><strong>Ev Eşyası ve Çeyiz Çıkarma:</strong> Yeni ev kuran çiftlerin çeyiz, beyaz eşya ve mobilya teslimatlarında tek seferlik veya saatlik ekonomik dış cephe asansörü.</li>
        <li><strong>İnşaat ve Tadilat Malzemeleri:</strong> Alçıpan, parke, seramik, cam balkon ve çuvallı moloz indirme işlemlerinde iş gücünden ve zamandan tasarruf.</li>
        <li><strong>Komşu İlçelerden Gelen Nakliyecilere Destek:</strong> Gürsu'ya şehir dışından yük getiren nakliye firmalarına 25 dakikada operatörlü mobil asansör temini.</li>
      </ul>
      <p>Net fiyat almak için WhatsApp'tan bina cephesi ve kat bilginizi paylaşabilirsiniz. İlgili sayfalar: <a href="/gursu-kiralik-asansor" class="text-primary font-semibold hover:underline">Gürsu kiralık asansör</a> ve <a href="/gursu-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Gürsu evden eve nakliyat</a>.</p>`;
  } else if (district.slug === "bursa-merkez" && service.slug === "kiralik-asansor-fiyatlari") {
    htmlContent = `<p><strong>2027 Bursa kiralık asansör fiyatları</strong>, <strong>mobil asansör kiralama fiyatları</strong> ve <strong>eşya taşıma asansörü kiralama fiyatları</strong>; kurulum yapılacak kat yüksekliğine (2. kattan 15. kata kadar), çalışma süresine (tek parça, saatlik, yarım gün veya tam gün), hizmet verilen ilçeye (Nilüfer, Mudanya, Osmangazi, Yıldırım, Gürsu, Gemlik) ve taşınacak yükün niteliğine göre şeffaf şekilde belirlenir. <strong>Deneyimli operatör, makine kurulumu ve yakıt kiralama ücretine dahildir;</strong> iş bitiminde sürpriz ek maliyet çıkarılmaz.</p>
      <h2>2027 Bursa Mobil &amp; Eşya Taşıma Asansörü Kiralama Modelleri</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Kiralama Modeli</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Kat &amp; Erişim</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Kullanım Alanı</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Ücrete Dahil Olanlar</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">Tek Parça / Kısa Süreli</td>
              <td class="p-3">2. – 15. Kat</td>
              <td class="p-3">Buzdolabı, L koltuk, piyano, cam balkon, çelik kapı</td>
              <td class="p-3">Operatör + 25 Dk Kurulum</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Saatlik Asansör Kiralama</td>
              <td class="p-3">2. – 15. Kat (45-50m)</td>
              <td class="p-3">1+1 / 2+1 / 3+1 ev taşıma, nakliyecilere destek</td>
              <td class="p-3">Operatör + Kurulum + Yakıt</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Yarım Gün / Tam Gün (B2B)</td>
              <td class="p-3">2. – 15. Kat (400 kg)</td>
              <td class="p-3">İnşaat malzemesi, alçıpan, parke, seramik, moloz indirme</td>
              <td class="p-3">Tam Gün Operatör + Kesintisiz Çalışma</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Komple Asansörlü Nakliyat</td>
              <td class="p-3">Tüm Katlar</td>
              <td class="p-3">Ambalajlı, marangozlu, kamyon + ekip dahil anahtar teslim ev taşıma</td>
              <td class="p-3">Asansör + Kamyon + Ekip + Marangoz</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Bursa Taşıma Asansörü Kiralama Fiyatını Belirleyen 4 Temel Kriter</h2>
      <ul>
        <li><strong>Kat Yüksekliği (2–6. Kat vs. 12–15. Kat):</strong> 2 ile 7. kat arasındaki standart kurulumlar ile 10–15. kat (45-50 metre) yüksek erişimli teleskopik araçlarımız farklı bom konfigürasyonu gerektirir.</li>
        <li><strong>Çalışma Süresi ve Yük Tipi:</strong> Kendi nakliye aracını ayarlayan bireyler veya şehir dışından Bursa'ya gelen nakliye firmaları için saatlik tarife uygulanır; inşaat ve tadilat ustalarına tam gün avantajlı kurumsal tarife sunulur.</li>
        <li><strong>İlçe ve Bina Cephe Uygunluğu:</strong> WhatsApp üzerinden bina cephesi ve sokak fotoğrafını paylaştığınızda operatörümüz ağaç, tel veya bahçe mesafesini 5 dakikada ücretsiz değerlendirip net fiyat iletir.</li>
        <li><strong>Sadece Asansör vs. Komple Evden Eve Nakliyat:</strong> Yalnızca operatörlü dış cephe asansörü kiralamak en ekonomik seçenektir. Kamyon, taşıma ekibi ve marangoz da gerekiyorsa <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa evden eve nakliyat</a> sayfamızdan komple teklif alabilirsiniz.</li>
      </ul>
      <h2>Bursa Sahasından 3 Gerçek Kurulum ve Teklif Örneği</h2>
      <p>Sabit tarife tablosu yerine her işin katına ve süresine göre net fiyat veriyoruz. Bursa'da en sık yaptığımız 3 kurulum tipinin sahada nasıl fiyatlandırıldığını aşağıda görebilirsiniz:</p>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Gerçek İş Örneği</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Konum &amp; Kat</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Sahadaki Süre</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Uygulanan Teklif Modeli</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">Tek Parça XL Buzdolabı &amp; L Koltuk Çıkarma</td>
              <td class="p-3">Nilüfer Özlüce · 11. Kat Site</td>
              <td class="p-3">30 dk kurulum + 25 dk çıkarma</td>
              <td class="p-3">Operatör + Yakıt Dahil Tek Sefer Tarifesi</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">İl Dışından Gelen 3+1 Ev Kamyonu Boşaltma</td>
              <td class="p-3">Osmangazi Hamitler · 8. Kat</td>
              <td class="p-3">25 dk kurulum + ~2 saat çalışma</td>
              <td class="p-3">Operatör Dahil Saatlik Sabit Tarife</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Tadilat Moloz İndirme + Seramik/Cam Balkon Çıkarma</td>
              <td class="p-3">Mudanya Güzelyalı · 9. Kat</td>
              <td class="p-3">4 Saat (Yarım Gün) / 8 Saat (Tam Gün)</td>
              <td class="p-3">İndirimli Esnaf &amp; Şantiye Mesai Tarifesi</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><strong>5 Dakikada Net Fiyat İçin WhatsApp'tan Göndermeniz Yeterli 3 Bilgi:</strong> 1) Mahalle/ilçe konumu, 2) Kurulacak kat ve taşınacak eşya/malzeme bilgisi, 3) Aracın duracağı bina cephesinin gündüz çekilmiş bir fotoğrafı.</p>
      <h2>İlçelere Göre Kiralık Asansör Fiyat ve Saatlik Kiralama Sayfaları</h2>
      <p>Bulunduğunuz ilçeye özel fiyatlandırma kriterlerini inceleyin: <a href="/nilufer-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Nilüfer kiralık asansör fiyatları</a>, <a href="/osmangazi-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Osmangazi kiralık asansör fiyatları</a>, <a href="/yildirim-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Yıldırım kiralık asansör fiyatları</a>, <a href="/mudanya-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Mudanya kiralık asansör fiyatları</a>, <a href="/gursu-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Gürsu kiralık asansör fiyatları</a> ve <a href="/gemlik-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Gemlik kiralık asansör fiyatları</a>.</p>
      <p>Kısa süreli tek parça eşya veya malzeme çıkarımı için saatlik seçeneklerimiz: <a href="/nilufer-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Nilüfer saatlik asansör</a>, <a href="/osmangazi-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Osmangazi saatlik asansör</a>, <a href="/yildirim-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Yıldırım saatlik asansör</a>, <a href="/mudanya-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Mudanya saatlik asansör</a>, <a href="/gursu-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Gürsu saatlik asansör</a>, <a href="/gemlik-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Gemlik saatlik asansör</a> ve doğu aksında <a href="/inegol-kiralik-asansor" class="text-primary font-semibold hover:underline">İnegöl kiralık asansör</a>. Bina yönetimi kuralları için <a href="/blog/tasinirken-asansor-zorunlu-mu" class="text-primary font-semibold hover:underline">apartman asansöründe eşya taşıma yasağı rehberimize</a> göz atabilirsiniz.</p>`;
  } else if (district.slug === "karacabey" && service.slug === "kiralik-asansor") {
    htmlContent = `<p><strong>Karacabey kiralık asansör</strong> ve <strong>Karacabey mobil asansör kiralama</strong> taleplerinizde; Emirsultan, Runguşpaşa, Tabaklar, Yenice, Esentepe ve Bayramdere başta olmak üzere ilçe genelinde <strong>15. kata kadar</strong> operatör dahil dış cephe asansörü kiralama hizmeti sunuyoruz.</p>
      <h2>Karacabey'de Dış Cephe Mobil Asansör Kiralama Kapsamı</h2>
      <ul>
        <li><strong>Ev Eşyası ve Mobilya Transferi:</strong> Dar apartman merdivenlerinden veya bina içi asansörden geçmeyen koltuk takımı, gardırop ve beyaz eşyaların doğrudan balkon ya da uygun pencereden güvenli şekilde indirilmesi ve çıkarılması.</li>
        <li><strong>Tadilat ve Yapı Malzemesi Çıkarımı:</strong> Üst kat daire tadilatlarında parke, seramik, alçıpan, cam balkon ve çuvallı moloz transferinde dış cepheden pratik kullanım.</li>
        <li><strong>Operatör Dahil Kurulum:</strong> Kiralama hizmetine makineyi kullanan operatör dahildir; kurulum öncesinde sokak genişliği, yanaşma alanı ve çevredeki engeller değerlendirilir.</li>
      </ul>
      <h2>Karacabey Kiralık Asansör Fiyatı ve Randevu</h2>
      <p>Kiralama ücreti; mahalle/mesafe, kurulacak kat yüksekliği, taşınacak yükün niteliği ve çalışma süresine göre belirlenir. Adres, kat ve bina cephesi fotoğrafını WhatsApp üzerinden paylaşarak uygunluk ve net fiyat teklifi alabilirsiniz. Komple taşıma desteği için <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa evden eve nakliyat</a>, genel ücret kriterleri için <a href="/bursa-merkez-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Bursa kiralık asansör fiyatları</a> sayfamızı inceleyebilirsiniz.</p>`;
  } else if (district.slug === "inegol" && service.slug === "kiralik-asansor") {
    htmlContent = `<p><strong>İnegöl kiralık asansör</strong> ve <strong>İnegöl mobil asansör kiralama</strong> hizmetimizde; Alanyurt, Mesudiye, Kemalpaşa, Mahmudiye, Hamidiye, Yenice ve Akhisar mahallelerinde <strong>15. kata kadar</strong> operatörlü dış cephe asansörü kiralama desteği sunuyoruz.</p>
      <h2>İnegöl'de Mobil Asansör Hangi İhtiyaçlarda Tercih Edilir?</h2>
      <ul>
        <li><strong>Ev Taşıma ve Büyük Mobilya Teslimatı:</strong> Apartman merdiven boşluklarına sığmayan koltuk takımı, yemek masası, gardırop ve beyaz eşyaların bina ortak alanlarına zarar vermeden doğrudan balkondan taşınması.</li>
        <li><strong>Nakliye Ekiplerine ve Bireysel Taşınmalara Destek:</strong> Kendi taşıma aracını ayarlayan müşteriler veya şehir dışından İnegöl'e yük getiren nakliyeciler için operatörlü dış cephe asansörü temini.</li>
        <li><strong>Tadilat ve Malzeme Sevkiyatı:</strong> Üst katlara cam balkon, PVC doğrama, parke, seramik ve alçıpan gibi malzemelerin düzenli şekilde çıkarılması.</li>
      </ul>
      <h2>İnegöl Kiralık Asansör Fiyatı Nasıl Netleştirilir?</h2>
      <p>Ücretlendirme; kurulacak kat, çalışma süresi, mesafe ve taşınacak yük bilgisine göre yapılır. Bina cephesi fotoğrafı ve kat bilginizi WhatsApp hattımızdan ileterek kurulum uygunluğunu ve net fiyatı önceden öğrenebilirsiniz. İlgili sayfalar: <a href="/bursa-merkez-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Bursa kiralık asansör fiyatları</a> ve <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa evden eve nakliyat</a>.</p>`;
  } else if (district.slug === "orhangazi" && service.slug === "kiralik-asansor") {
    htmlContent = `<p><strong>Orhangazi kiralık asansör</strong> ve <strong>Orhangazi asansör kiralama</strong> hizmetimizde; Arapzade, Muradiye, Fatih, Hürriyet, Gedelek ve Yenisölöz çevresindeki çok katlı binalarda <strong>15. kata kadar</strong> operatör dahil mobil dış cephe asansörü kiralıyoruz.</p>
      <h2>Orhangazi'de Dış Cephe Asansörü Kullanmanın Avantajları</h2>
      <ul>
        <li><strong>Bina İçi Asansör ve Merdiven Koruması:</strong> Site ve apartman yönetimlerinin yük taşıma kısıtlarına takılmadan, eşyaların doğrudan balkon veya uygun pencereden aktarılması.</li>
        <li><strong>Tek Parça ve Komple Yükleme Seçenekleri:</strong> Sadece tek bir beyaz eşya/mobilya çıkarımından tam daire yüklemesine ve tadilat malzemesi sevkiyatına kadar ihtiyaca göre planlama.</li>
        <li><strong>Ön Değerlendirme ile Güvenli Kurulum:</strong> Randevu öncesi adres, kat ve bina cephesi fotoğrafı incelenerek aracın duracağı alan ve balkon erişimi netleştirilir.</li>
      </ul>
      <h2>Orhangazi Kiralık Asansör Teklifi İçin Gerekli Bilgiler</h2>
      <p>Net fiyat teklifi; mahalle, kat sayısı, çalışma süresi ve taşınacak yük türüne göre belirlenir. WhatsApp veya telefon üzerinden adres ve cephe fotoğrafı paylaşarak aynı gün planlama ve fiyat bilgisi alabilirsiniz. Ayrıca <a href="/gemlik-kiralik-asansor" class="text-primary font-semibold hover:underline">Gemlik kiralık asansör</a> ve <a href="/bursa-merkez-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Bursa kiralık asansör fiyatları</a> sayfalarımızı inceleyebilirsiniz.</p>`;
  } else if (district.slug === "yenisehir" && service.slug === "kiralik-asansor") {
    htmlContent = `<p><strong>Yenişehir kiralık asansör</strong> ve <strong>Yenişehir mobil asansör kiralama</strong> taleplerinizde; Yenigün, Kurtuluş, Çayır, Tabakhane, Ulucami ve Yolören mahallelerinde <strong>15. kata kadar</strong> operatörlü dış cephe asansörü kiralama hizmeti veriyoruz.</p>
      <h2>Yenişehir'de Kiralık Mobil Asansör Kullanım Alanları</h2>
      <ul>
        <li><strong>Apartman ve Site Taşınmaları:</strong> Merdivenden indirilmesi zor ve çizilme riski yüksek mobilya, yatak odası takımı ve beyaz eşyaların dış cepheden güvenli şekilde taşınması.</li>
        <li><strong>Kendi Aracıyla Taşınanlar İçin Operatörlü Destek:</strong> Nakliye kamyonunu kendisi organize eden aileler veya il dışından gelen taşıyıcılar için yalnızca dış cephe asansörü kiralama imkânı.</li>
        <li><strong>İnşaat ve Daire Tadilatı:</strong> Üst katlara seramik, parke, alçıpan, pencere doğrama ve benzeri yapı malzemelerinin çıkarılması.</li>
      </ul>
      <h2>Yenişehir Kiralık Asansör Fiyatı Nasıl Belirlenir?</h2>
      <p>Fiyatlandırma; mesafe, kat yüksekliği, tahmini çalışma süresi ve yük kapsamına göre hesaplanır. Kurulum uygunluğunu teyit etmek ve net fiyat almak için mahalle, kat ve bina cephesi fotoğrafını WhatsApp'tan paylaşabilirsiniz. Genel detaylar için <a href="/bursa-merkez-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Bursa kiralık asansör fiyatları</a> ve <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa evden eve nakliyat</a> sayfalarımıza göz atabilirsiniz.</p>`;
  } else if (district.slug === "iznik" && service.slug === "kiralik-asansor") {
    htmlContent = `<p><strong>İznik kiralık asansör</strong> ve <strong>İznik mobil asansör kiralama</strong> hizmetimizde; Selçuk Mahallesi, Eşrefzade, Mahmut Çelebi, Sur Dışı, Boyalıca ve Elbeyli çevresindeki konut ve iş yerleri için <strong>15. kata kadar</strong> operatör dahil dış cephe asansörü kiralama desteği sunuyoruz.</p>
      <h2>İznik'te Dış Cephe Asansörü Kurulumunda Nelere Dikkat Edilir?</h2>
      <ul>
        <li><strong>Sokak Genişliği ve Yanaşma Kontrolü:</strong> İznik merkez ve göl çevresindeki dar sokaklı veya bahçeli binalarda, aracın konumlanacağı alan ve balkon/pencere açıklığı randevu öncesinde cephe fotoğrafı üzerinden değerlendirilir.</li>
        <li><strong>Ev Eşyası, Beyaz Eşya ve Yazlık Taşıma:</strong> Merdivenlerden dönmeyen büyük mobilyalar ve beyaz eşyalar bina içine hasar vermeden doğrudan dış cepheden taşınır.</li>
        <li><strong>Tadilat ve Malzeme Transferi:</strong> Üst kat daire tadilatlarında parke, fayans, cam balkon ve yapı malzemelerinin çıkarılmasında zaman ve iş gücü tasarrufu sağlar.</li>
      </ul>
      <h2>İznik Kiralık Asansör Fiyatı ve İletişim</h2>
      <p>Ücret; adres/mesafe, kat sayısı, çalışma süresi ve taşınacak yükün türüne göre belirlenir. Mahalle, kat ve cephe fotoğrafınızı WhatsApp üzerinden göndererek uygunluk ve net fiyat bilgisi alabilirsiniz. Ayrıca <a href="/bursa-merkez-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Bursa kiralık asansör fiyatları</a> ve <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa evden eve nakliyat</a> sayfalarımızı inceleyebilirsiniz.</p>`;
  } else if (merkezSpecialist) {
    htmlContent = merkezSpecialist.htmlContent;
  } else if (hasDistrictSearchContent && service.slug === "evden-eve-nakliyat") {
    htmlContent = `<p>${district.name} evden eve nakliyat talebinizde taşınacak eşya miktarı, iki adres arasındaki mesafe, katlar ve bina erişimi değerlendirilir. Evden eve taşıma için süre bazlı asansör kiralaması yerine, taşınmanın kapsamına göre ayrıca fiyat teklifi hazırlanır. Ücretsiz ekspertiz ve keşif ile ihtiyaç duyulan nakliye aracı, taşıma personeli ve asansör planlanır.</p>
      <h2>${district.name} ev taşıma teklifi için gerekli bilgiler</h2>
      <ul><li>Alınacak ve bırakılacak mahalle veya adresler</li><li>Kat ve bina içi asansör bilgisi</li><li>Oda sayısı ya da eşya listesi; büyük parçaların fotoğrafı</li><li>Taşınma tarihi ve paketleme/montaj ihtiyacı</li><li>Asansör gerekiyorsa bina cephesi ve aracın duracağı alanın fotoğrafı</li></ul>
      <p>${district.name}’in ${localNeighborhoods} ve diğer mahallelerinde hizmet veriyoruz. Ücretsiz ekspertiz/keşif sırasında adres, kat ve taşınma kapsamı incelenir; fiyat mesafe, süre ve kat bilgilerine göre belirlenir. Asansör kurulumu gerekiyorsa cephe ve zemin uygunluğu önceden teyit edilir.</p>`;
  } else if (hasDistrictSearchContent && service.slug === "evden-eve-asansorlu-nakliyat") {
    htmlContent = `<p>${district.name} asansörlü nakliyat hizmetinde büyük eşyalar, bina koşulları elveriyorsa dış cephe mobil asansörüyle balkon veya uygun pencereden taşınabilir. Operatör kiralamaya dahildir. İhtiyacınıza göre taşıma personeli ve nakliye aracı da sağlanabilir. Komple evden eve taşıma için süre bazlı kiralama yerine taşınma kapsamına göre ayrıca teklif hazırlanır.</p>
      <h2>Asansörlü nakliyat kurulumu nasıl değerlendirilir?</h2>
      <p>Aracın bina önünde durabileceği alan, cepheye erişim, balkon veya pencere açıklığı, çevredeki ağaç ve kablolar ile taşınacak yükün ölçüleri kontrol edilir. ${district.name}’in tüm mahallelerinde ücretsiz ekspertiz/keşif yapıyoruz. Teklif; mesafe, çalışma süresi ve kata göre belirlenir. Adresiniz, kat ve yük bilgisiyle birlikte mümkünse sokak/cephe fotoğrafını paylaşın.</p>`;
  } else if (hasDistrictSearchContent && service.slug === "saatlik-asansor-kiralama") {
    htmlContent = `<p>${district.name}’de mobil asansör saatlik veya günlük kiralanabilir. Operatör kiralama hizmetine dahildir. İhtiyaca göre yükleme/taşıma personeli ve nakliye aracı da sağlayabiliyoruz. Evden eve taşıma taleplerinde ise süre bazlı kiralama yerine taşınmanın kapsamına göre ayrıca fiyat verilir.</p>
      <h2>${district.name} asansör kiralama fiyatı nasıl belirlenir?</h2>
      <p>Ücret; hizmet verilecek mesafeye, tahmini çalışma süresine ve kata göre değişir. Bu nedenle sabit fiyat listesi yayımlamıyoruz. Ücretsiz ekspertiz ve keşif ile adresi, cepheyi ve ihtiyacınız olan hizmet kapsamını değerlendirip size özel teklif hazırlıyoruz.</p>
      <p>${localNeighborhoods} ve ${district.name}’in diğer mahallelerinde teklif ve ücretsiz keşif için adres, kat ve taşınacak eşya bilgilerini iletin.</p>`;
  } else if (hasDistrictSearchContent && service.slug === "kiralik-asansor-fiyatlari") {
    htmlContent = `<p>${district.name} kiralık asansör fiyatı sabit değildir; hizmet verilecek mesafeye, çalışma süresine ve kata göre değişir. Bu nedenle web sitemizde sabit fiyat yayımlamıyoruz. Ücretsiz ekspertiz ve keşif sırasında işin koşullarını değerlendirip size özel fiyat teklifi sunuyoruz.</p>
      <h2>${district.name} asansör kiralama teklifine neler dahil?</h2>
      <ul><li>Saatlik veya günlük asansör kiralama seçenekleri</li><li>Operatör hizmeti kiralama ücretine dahildir</li><li>İhtiyaca göre yükleme/taşıma personeli ve nakliye aracı</li><li>Ücretsiz ekspertiz ve keşif</li></ul>
      <p>Evden eve taşınma hizmetinde süre bazlı kiralama yerine taşınmanın kapsamına göre ayrıca fiyat verilir. ${localNeighborhoods} ve ${district.name}’in diğer mahallelerinde teklif için adres, kat, eşya ve taşınma bilgilerinizi paylaşabilirsiniz.</p>`;
  } else if (hasDistrictSearchContent && service.slug === "kiralik-asansor") {
    htmlContent = `<p>${district.name} kiralık asansör hizmetimizde operatör kiralama ücretine dahildir. Asansör saatlik veya günlük kiralanabilir. Evden eve taşınma taleplerinde süre bazlı asansör kiralaması yerine, taşınmanın kapsamına göre ayrıca fiyat teklifi hazırlanır.</p>
      <p>${localNeighborhoods} ve ${district.name}’in diğer mahallelerinde hizmet veriyoruz. Ücretsiz ekspertiz ve keşif ile bina cephesini, kurulum alanını ve taşıma ihtiyacınızı değerlendiriyoruz. İhtiyaca göre yükleme/taşıma personeli ve nakliye aracı da sağlanabilir.</p>
      <h2>${district.name} kiralık asansör fiyatı nasıl belirlenir?</h2>
      <p>Ücret; mesafeye, çalışma süresine ve kata göre değiştiğinden sitede sabit fiyat veremiyoruz. Size uygun teklifi hazırlayabilmemiz için mahalle veya adres, kat, taşınacak eşya ve planlanan tarih bilgilerini iletin. Keşif ve ekspertiz ücretsizdir.</p>`;
  }

  if (hasDistrictSearchContent && ["kiralik-asansor-fiyatlari", "saatlik-asansor-kiralama"].includes(service.slug)) {
    const localSetupNotes: Record<string, string> = {
      yildirim: "Yıldırım'da eğimli ya da dar sokaklı bir adreste, asansör aracının güvenle durabileceği alan ve bina cephesine erişim ayrıca değerlendirilir. Teklif isterken açık adresi, katı ve sokak/cephe fotoğrafını paylaşın.",
      nilufer: "Nilüfer'de site veya apartman içindeki taşımalarda yönetimin izin ve çalışma saati koşullarını önceden öğrenin. Adres, kat, cephe fotoğrafı ve planlanan tarih; kurulum uygunluğu ile fiyatın değerlendirilmesini kolaylaştırır.",
      osmangazi: "Osmangazi'de yoğun cadde veya dar sokak üzerindeki adreslerde aracın duracağı alanı önceden değerlendirmek gerekir. Mahalle/adres, kat ve bina cephesinin fotoğrafını ileterek kurulum alanı ile fiyat hakkında bilgi isteyin.",
      mudanya: "Mudanya'da mahalleye göre sokak ve bina cephesi koşulları değişebilir. Güzelyalı, Burgaz, Bademli veya başka bir adresteki talebiniz için konumu, katı ve aracın yaklaşacağı alanın fotoğrafını paylaşın.",
      inegol: "İnegöl'de Alanyurt, Ertuğrulgazi, Kemalpaşa veya Mobilya OSB bölgesindeki taleplerinizde; taşınacak mobilya/eşya miktarını, katı ve bina cephesinin fotoğrafını WhatsApp üzerinden paylaşarak 5 dakikada net fiyat alabilirsiniz.",
      gemlik: "Gemlik'te Kumla, Umurbey, Hisar veya sahil mahallelerindeki eğimli sokaklar ve yazlık siteler için bina cephesi fotoğrafını, kat bilgisini ve çalışma süresini paylaşarak hızlı fiyat teklifi isteyin.",
      yenisehir: "Yenişehir merkez mahalleleri ve yeni konut sitelerindeki asansör veya ev taşıma talepleriniz için mahalle, kat ve taşınacak yük bilgisini ileterek net fiyat alabilirsiniz.",
      orhangazi: "Orhangazi Arapzade, Hürriyet, Muradiye ve Camikebir mahallelerindeki apartman ve iş yerleri için kat yüksekliği ve cephe fotoğrafını paylaşarak kurulum uygunluğunu hemen öğrenin."
    };
    const localSetupNote = localSetupNotes[district.slug];

    if (localSetupNote) {
      htmlContent += `<h2>${district.name} adresinde kurulum için hangi bilgiler gerekir?</h2><p>${localSetupNote}</p>`;
    }
  }

  if (district.slug === "osmangazi" && service.slug === "kiralik-asansor-fiyatlari") {
    htmlContent += `<p>Osmangazi'de saatlik veya günlük kullanım için <a href="/osmangazi-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Osmangazi saatlik asansör kiralama</a> seçeneklerine de bakabilirsiniz. Kurulum uygunluğu adres, cephe ve aracın durabileceği alana göre teyit edilir.</p>`;
  }

  // 5 Ana İlçe + Bursa Merkez için Semt Bazlı Odak & İlçe İçi Çapraz Güçlendirme (Silo) Bloğu
  if (priorityDistricts.includes(district.slug) || district.slug === "bursa-merkez") {
    const hoodHighlights: Record<string, string> = {
      mudanya: "Güzelyalı, Burgaz, Bademli, Halitpaşa, Ömerbey ve Çağrışan mahallelerinde site içi ve sahil şeridi binalara uygun 15. kata kadar dış cephe asansör kurulumu yapıyoruz.",
      nilufer: "Özlüce, Balat, Görükle, İhsaniye, Ataevler, Beşevler, Ertuğrul ve Altınşehir'deki yüksek katlı modern sitelerde bina asansörünü meşgul etmeden dış cepheden hızlı taşıma sağlıyoruz.",
      osmangazi: "Hamitler, Yunuseli, Emek, Geçit, Dikkaldırım, Çekirge ve Demirtaş bölgelerinde dar sokaklara ve yoğun caddelere uyumlu mobil asansör filomuzla hizmet veriyoruz.",
      yildirim: "Millet, Erikli, Ertuğrulgazi, Mesken, Teleferik ve Esenevler mahallelerinde eğimli sokak koşullarına uygun denge ayaklarıyla güvenli asansör kurulumu gerçekleştiriyoruz.",
      gursu: "Kurtuluş, Yenidoğan, Zafer ve İstiklal mahallelerindeki apartman ve sitelerde ev eşyası, mobilya ve yapı malzemesi taşımacılığı için saatlik veya günlük asansör kiralama sunuyoruz.",
      inegol: "Ertuğrulgazi, Kemalpaşa, Alanyurt, Yeniceköy, Mahmudiye, Orhaniye, Mesudiye ve Akhisar mahalleleri ile İnegöl Mobilya OSB'de 15. kata kadar operatörlü mobil asansör ve evden eve nakliyat hizmeti veriyoruz.",
      gemlik: "Kumla, Umurbey, Kurşunlu, Hisar, Eşref Dinçer, Balıkpazarı ve Cumhuriyet mahallelerinde sahil ve yamaç sitelerine uygun 15. kata kadar dış cephe asansör kiralama ve nakliyat sağlıyoruz.",
      yenisehir: "Yenigün, Çayır, Kurtuluş, Yüzüncüyıl, Ulucami ve Hidirbali mahallelerindeki apartman ve sitelerde asansörlü evden eve nakliyat ve saatlik mobil asansör kurulumu yapıyoruz.",
      orhangazi: "Arapzade, Hürriyet, Muradiye, Camikebir ve Tekke mahallelerinde 15. kata kadar dış cephe eşya taşıma asansörü kiralama ve asansörlü ev taşıma desteği sunuyoruz.",
      "bursa-merkez": "Heykel, Setbaşı, Altıparmak, Çekirge, Kükürtlü ve Muradiye başta olmak üzere Bursa merkezdeki tüm mahallelere 7/24 operatörlü mobil asansör yönlendiriyoruz."
    };

    const hoodText = hoodHighlights[district.slug] || "";

    const districtBlogMap: Record<string, { slug: string; title: string }> = {
      nilufer: { slug: "nilufer-kiralik-asansor-yuksek-kat-nakliyat", title: "Nilüfer Yüksek Katlı Sitelerde Asansör Kurulum Rehberi" },
      osmangazi: { slug: "osmangazi-kiralik-asansor-dar-sokak-tasima", title: "Osmangazi Dar Sokak ve Yoğun Caddelerde Asansörlü Taşıma Rehberi" },
      yildirim: { slug: "yildirim-kiralik-asansor-egimli-arazi-nakliyat", title: "Yıldırım Eğimli Sokaklarda Güvenli Asansör Kurulum Rehberi" },
      mudanya: { slug: "mudanya-kiralik-asansor-guzelyali-nakliyat", title: "Mudanya & Güzelyalı Sahil Hattı Asansörlü Taşımacılık Rehberi" },
      gursu: { slug: "gursu-kiralik-asansor-evden-eve-nakliyat-rehberi", title: "Gürsu Kiralık Asansör ve Evden Eve Nakliyat Rehberi" },
    };
    const blogGuide = districtBlogMap[district.slug];
    const blogLinkHtml = blogGuide
      ? `<li class="sm:col-span-2 pt-1 border-t border-slate-200/60 dark:border-white/10">📖 <a href="/blog/${blogGuide.slug}" class="text-primary font-semibold hover:underline">${blogGuide.title}</a></li>`
      : "";

    const districtEngineeringSpecs: Record<string, string> = {
      mudanya: "Mudanya'nın Güzelyalı, Burgaz ve Bademli bölgelerindeki eğimli sahil sokaklarında ve rüzgar alan cephelerde, aracımızın 4 noktalı hidrolik denge ayakları eğim açısına göre teraziye alınır ve rüzgar sensörü kontrolüyle güvenli taşıma yapılır.",
      nilufer: "Nilüfer'in Özlüce, Balat, Ataevler ve Görükle mahallelerindeki 10-15 katlı modern sitelerde, site otopark giriş yüksekliği ve peyzaj alanı mesafesi dikkate alınarak 45-50 metre teleskopik raylı asansörlerimizle bina asansörünü hiç meşgul etmeden doğrudan balkondan yükleme yapılır.",
      osmangazi: "Osmangazi'nin Hamitler, Yunuseli, Emek ve Dikkaldırım gibi yoğun cadde ve bitişik nizam apartmanlarının bulunduğu sokaklarda, trafiği aksatmayan kompakt şasili mobil asansör araçlarımızla 25-30 dakikada kurulum tamamlanır.",
      yildirim: "Yıldırım'ın Millet, Erikli, Teleferik ve Esenevler mahallelerindeki dar veya yokuşlu sokak yapısına uygun manevra kabiliyeti yüksek araçlarımızla, dar merdiven boşluklarında eşya çizilme riskini tamamen ortadan kaldırıyoruz.",
      gursu: "Gürsu'nun Kurtuluş, Yenidoğan ve Zafer mahallelerindeki yeni konut projelerinde ve çok katlı apartmanlarda hem evden eve nakliyat hem de mobilya, beyaz eşya ve inşaat malzemesi çıkarımı için hızlı saatlik/günlük kurulum sağlıyoruz.",
      inegol: "İnegöl'ün mobilya sevkiyat trafiğine ve Alanyurt/Ertuğrulgazi'deki yüksek katlı site mimarisine uygun geniş sepetli (400 kg kapasiteli) teleskopik asansörlerimizle; büyük koltuk takımları, masif mobilyalar ve ev eşyaları çizilmeden balkondan taşınır.",
      gemlik: "Gemlik merkez, Hisar ve Kumla sahil hattındaki rüzgarlı ve eğimli sokaklarda 4 noktalı hidrolik denge ayaklarımızla tam terazi kurulumu yapıyor; yazlık ve kışlık daire taşımalarını 2-3 saatte tamamlıyoruz.",
      yenisehir: "Yenişehir'deki çok katlı apartmanlarda, TOKİ konutlarında ve dar merdivenli binalarda dış cephe mobil asansörümüzle eşyaları bina içine sokmadan doğrudan balkondan kapalı kasa araçlarımıza aktarıyoruz.",
      orhangazi: "Orhangazi merkez mahallelerinde ve Göl Yolu çevresindeki konut ile iş yerlerinde; ev eşyası, beyaz eşya, cam balkon ve inşaat malzemesi çıkarımı için 25 dakikada güvenli dış cephe kurulumu gerçekleştiriyoruz.",
      "bursa-merkez": "Bursa merkezdeki tarihi ve yoğun yapılaşmalı mahallelerde sokak genişliğine uygun araç seçimiyle 15. kata kadar hasarsız dış cephe erişimi sunuyoruz."
    };
    const engSpecText = districtEngineeringSpecs[district.slug] || "";

    if (isEvdenEveService) {
      htmlContent += `
        <h2>${district.name} Mahallelerinde Asansörlü Evden Eve Nakliyat ve Ev Taşıma</h2>
        <p>${hoodText}</p>
        <p>${engSpecText}</p>
        <div class="my-6 p-5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10">
          <h3 class="text-base font-bold mb-3">${district.name} Ev Taşıma &amp; İlgili Hizmet Bağlantıları</h3>
          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm list-none pl-0">
            <li>👉 <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa Evden Eve Nakliyat (Ana Merkez)</a></li>
            <li>👉 <a href="${getCanonicalServiceHref(district.slug, "kiralik-asansor")}" class="text-primary font-semibold hover:underline">${district.name} Kiralık Asansör (Sadece Asansör)</a></li>
            <li>👉 <a href="/bursa-sehirler-arasi-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa Şehirler Arası Evden Eve Nakliyat</a></li>
            <li>👉 <a href="/asansor-ve-tasinma-hesaplayici" class="text-primary font-semibold hover:underline">${district.name} Eşya Hacmi (m³) &amp; Asansör Hesaplayıcı</a></li>
            ${blogLinkHtml}
          </ul>
        </div>
      `;
    } else {
      htmlContent += `
        <h2>${district.name} Mahallelerinde Kiralık Asansör ve Evden Eve Nakliyat</h2>
        <p>${hoodText}</p>
        <p>${engSpecText}</p>
        <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
          <table class="w-full text-left text-xs sm:text-sm my-0">
            <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
              <tr>
                <th class="p-3 border-b border-slate-200 dark:border-white/10">${district.name} Kat Aralığı</th>
                <th class="p-3 border-b border-slate-200 dark:border-white/10">Ortalama Kurulum</th>
                <th class="p-3 border-b border-slate-200 dark:border-white/10">Kiralama Seçeneği</th>
                <th class="p-3 border-b border-slate-200 dark:border-white/10">Hizmet Kapsamı</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 dark:divide-white/10">
              <tr>
                <td class="p-3 font-semibold">2. – 6. Kat</td>
                <td class="p-3">20 – 30 Dk</td>
                <td class="p-3">Saatlik / Günlük</td>
                <td class="p-3">Operatör + Kurulum Dahil</td>
              </tr>
              <tr>
                <td class="p-3 font-semibold">7. – 11. Kat</td>
                <td class="p-3">30 – 40 Dk</td>
                <td class="p-3">Saatlik / Günlük</td>
                <td class="p-3">Operatör + Kurulum Dahil</td>
              </tr>
              <tr>
                <td class="p-3 font-semibold">12. – 15. Kat (45-50m)</td>
                <td class="p-3">40 – 45 Dk</td>
                <td class="p-3">Saatlik / Komple Taşıma</td>
                <td class="p-3">Uzman Operatör + Ücretsiz Keşif</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="my-6 p-5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10">
          <h3 class="text-base font-bold mb-3">${district.name} Hızlı Hizmet & Fiyat Bağlantıları</h3>
          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm list-none pl-0">
            <li>👉 <a href="${getCanonicalServiceHref(district.slug, "kiralik-asansor")}" class="text-primary font-semibold hover:underline">${district.name} Kiralık Asansör</a></li>
            <li>👉 <a href="${getCanonicalServiceHref(district.slug, "saatlik-asansor-kiralama")}" class="text-primary font-semibold hover:underline">${district.name} Saatlik Asansör Kiralama</a></li>
            <li>👉 <a href="${getCanonicalServiceHref(district.slug, "kiralik-asansor-fiyatlari")}" class="text-primary font-semibold hover:underline">${district.name} Kiralık Asansör Fiyatları</a></li>
            <li>👉 <a href="${getCanonicalServiceHref(district.slug, "evden-eve-nakliyat")}" class="text-primary font-semibold hover:underline">${district.name} Evden Eve Nakliyat</a></li>
            ${blogLinkHtml}
          </ul>
        </div>
      `;
    }
  }

  const targetedFaqs = getDistrictFaqs(district.slug, district.name, service.slug, service.faqs);

  // İlçe içi çapraz otorite akışı (Ana buton kendi sitemizdeki indekslenen tamamlayıcı hizmet sayfasına gider)
  const isFocusDistrict = ["bursa-merkez", "nilufer", "osmangazi", "yildirim", "mudanya", "gursu", "gemlik"].includes(district.slug);
  const isNakliyat = service.slug.includes("nakliyat") || service.slug.includes("tasima") || service.slug.includes("ev-tasima");
  const internalCrossHref = isNakliyat
    ? getCanonicalServiceHref(district.slug, "kiralik-asansor")
    : getCanonicalServiceHref(district.slug, "evden-eve-nakliyat");

  const internalCrossLabel = isNakliyat
    ? `${district.name} Kiralık Asansör & Saatlik Kiralama`
    : `${district.name} Evden Eve Nakliyat & Ev Taşıma`;

  const vipBadge = isNakliyat
    ? `${district.name} 15. Kata Kadar Mobil Asansör Parkuru`
    : `${district.name} Anahtar Teslim Ev Taşıma Çözümü`;

  const vipTitle = isNakliyat
    ? `${district.name} Kiralık Asansör & Saatlik Dış Cephe Kurulumu`
    : `${district.name} Evden Eve Nakliyat & Marangozlu Komple Taşıma`;

  const vipDescription = isNakliyat
    ? `${district.name} bölgesinde komple nakliyat dışında yalnızca saatlik veya günlük operatörlü dış cephe asansörü kiralamak istiyorsanız, 15. kata (45-50m) ulaşan kendi araç filomuzla 25 dakikada yanınızdayız.`
    : `${district.name} bölgesinde sadece mobil asansör değil; kapalı çelik kasa kamyon, birinci sınıf balonlu ambalajlama ve marangozlu demontaj/montaj dahil anahtar teslim ev taşıma hizmetimizle yanınızdayız.`;

  return (
    <>
      {/* Breadcrumb strip — Hizmete göre senkronize Silo PageRank Aktarımı */}
      <nav aria-label="Konum" className="bg-gray-100 dark:bg-navy border-b border-gray-300 dark:border-white/10 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 text-sm text-gray-600 dark:text-slate-400">
          <Link href="/" className="hover:text-primary underline underline-offset-2 transition-colors">{t('nav.home', 'Ana Sayfa')}</Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          {service.slug === 'kiralik-asansor' ? (
            <span className="text-gray-900 dark:text-white font-semibold">{district.name} Kiralık Asansör</span>
          ) : district.slug === 'bursa-merkez' ? (
            <span className="text-gray-900 dark:text-white font-semibold" aria-current="page">
              {merkezSpecialist ? merkezSpecialist.h1Main : serviceName}
            </span>
          ) : isEvdenEveService ? (
            <>
              <Link 
                href="/bursa-evden-eve-nakliyat" 
                className="hover:text-primary underline underline-offset-2 font-medium transition-colors"
                title="Bursa Evden Eve Nakliyat Ana Sayfası"
              >
                Bursa Evden Eve Nakliyat
              </Link>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
              <span className="text-gray-900 dark:text-white font-semibold" aria-current="page">{district.name} Evden Eve Nakliyat</span>
            </>
          ) : (
            <>
              <Link 
                href={`/${district.slug}-kiralik-asansor`} 
                className="hover:text-primary underline underline-offset-2 font-medium transition-colors"
                title={`${district.name} Kiralık Asansör Ana Sayfası`}
              >
                {district.name} Kiralık Asansör
              </Link>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
              <span className="text-gray-900 dark:text-white font-semibold" aria-current="page">{serviceName}</span>
            </>
          )}
        </div>
      </nav>

      {/* Page Hero */}
      <div className="bg-[#071320] py-12 md:py-16 border-b-4 border-primary/40 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/images/service-abstract.webp"
            alt={`${district.name} ${serviceName} - Bursa Kiralık Asansör`}
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-white leading-tight mb-4">
            {merkezSpecialist ? (
              <>
                {merkezSpecialist.h1Main.startsWith("Bursa ") ? (
                  <>Bursa <span className="text-primary">{merkezSpecialist.h1Main.replace(/^Bursa\s+/, "")}</span></>
                ) : (
                  <>Bursa <span className="text-primary">{merkezSpecialist.h1Main}</span></>
                )}
                <span className="block text-2xl sm:text-3xl font-semibold text-slate-300 mt-2 leading-snug">
                  {merkezSpecialist.h1Subtitle}
                </span>
              </>
            ) : (
              <>
                {district.slug === "bursa-merkez" ? "Bursa" : district.name}{" "}
                <span className="text-primary">{service.slug === 'kiralik-asansor' ? 'Kiralık Asansör' : serviceName}</span>
                <span className="block text-2xl sm:text-3xl font-semibold text-slate-300 mt-2 leading-snug">{neighborhoodStr} ve çevresi</span>
              </>
            )}
          </h1>
          <p className="text-xl text-slate-200 leading-relaxed max-w-2xl mb-8">
            {merkezSpecialist
              ? merkezSpecialist.heroLead
              : isEvdenEveService
              ? `${district.name} asansörlü evden eve nakliyat: kapalı çelik kasa kamyon, usta marangoz, çift kat patpat ambalaj ve 15. kata kadar dış cephe asansörüyle anahtar teslim ev taşıma.`
              : service.slug === 'kiralik-asansor' 
              ? `${district.name} için mobil dış cephe asansörü kiralama. Kurulum uygunluğu; adres, bina cephesi, kat ve taşınacak yüke göre değerlendirilir.`
              : serviceShortDesc}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-lg">
            <a 
              href={`tel:${PHONE_NUMBER.replace(/\D/g, '')}`} 
              onClick={() => trackPhoneClick(`${district.name} Hero`)}
              className="flex-1 bg-primary hover:bg-orange-600 focus:ring-4 focus:ring-primary/50 focus:outline-none text-white font-extrabold text-lg px-6 py-4 rounded-2xl flex items-center justify-center gap-3 transition-colors shadow-xl"
            >
              <Phone className="w-6 h-6" /> {t('common.call_now', 'Hemen Ara')}
            </a>
            <a 
              href={`https://wa.me/905056080700?text=${encodeURIComponent(
                isEvdenEveService
                  ? `Merhaba, ${district.name} evden eve nakliyat hizmeti için oda sayısı ve kat bilgimle net fiyat teklifi almak istiyorum.`
                  : `Merhaba, ${district.name} bölgesinde kiralık asansör / nakliyat hizmeti hakkında fiyat ve uygunluk bilgisi almak istiyorum.`
              )}`} 
              onClick={() => trackWhatsAppClick(`${district.name} Hero`)}
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex-1 bg-green-600 hover:bg-green-500 focus:ring-4 focus:ring-green-500/50 focus:outline-none text-white font-extrabold text-lg px-6 py-4 rounded-2xl flex items-center justify-center gap-3 transition-colors shadow-xl"
            >
              <MessageCircle className="w-6 h-6" /> {t('common.whatsapp_message', 'WhatsApp')}
            </a>
          </div>
        </div>
      </div>
      
      {/* AI & Quick Contact Visibility Row */}
      <div className="bg-gray-50 dark:bg-navy-dark border-b border-gray-200 dark:border-white/5 py-4 px-4 sm:px-6 relative z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-3 md:gap-8 text-center md:text-left">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-bold text-gray-600 dark:text-slate-400 uppercase tracking-wider">{district.name} Hizmet Hattı</span>
          </div>
          <p className="text-xl sm:text-2xl font-display font-black text-secondary dark:text-white flex items-center gap-3">
            <Phone className="w-6 h-6 text-primary" />
            <a href={`tel:${PHONE_NUMBER.replace(/\D/g, '')}`} className="hover:text-primary transition-colors">
              0505 608 07 00
            </a>
          </p>
          <div className="hidden md:block h-6 w-px bg-gray-300 dark:bg-white/10" />
          <p className="text-base font-semibold text-primary">
            {hasDistrictSearchContent ? "Uygunluk ve fiyat bilgisi için arayın" : "Hemen Ara, 5 Dakikada Fiyat Al!"}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Main Content Column */}
          <div className="lg:col-span-2">
            <h2 className="sr-only">Hizmet Özellikleri</h2>
            <FeaturesBar />

            {/* Prose content */}
            <div className="prose prose-lg max-w-none mb-12 text-[#334155] dark:text-slate-300 prose-headings:text-[#0f172a] dark:prose-headings:text-white prose-strong:text-[#0f172a] dark:prose-strong:text-white prose-a:text-primary hover:prose-a:text-orange-600">
              <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
            </div>

            {hasDistrictSearchContent && (
              <nav aria-label={`${district.name} hizmet bağlantıları`} className="mb-12 rounded-2xl border border-gray-200 dark:border-white/10 p-5">
                <h2 className="text-lg font-bold mb-3">{district.name} için hizmet seçenekleri</h2>
                <ul className="flex flex-wrap gap-x-5 gap-y-2">
                  {service.slug !== "evden-eve-nakliyat" && <li><Link className="text-primary underline underline-offset-4" href={`/${district.slug}-evden-eve-nakliyat`}>{district.name} evden eve nakliyat</Link></li>}
                  {service.slug !== "saatlik-asansor-kiralama" && <li><Link className="text-primary underline underline-offset-4" href={`/${district.slug}-saatlik-asansor-kiralama`}>{district.name} saatlik asansör kiralama</Link></li>}
                  {service.slug !== "kiralik-asansor" && <li><Link className="text-primary underline underline-offset-4" href={`/${district.slug}-kiralik-asansor`}>{district.name} kiralık asansör</Link></li>}
                  {service.slug !== "kiralik-asansor-fiyatlari" && <li><Link className="text-primary underline underline-offset-4" href={`/${district.slug}-kiralik-asansor-fiyatlari`}>{district.name} kiralık asansör fiyatları</Link></li>}
                  <li><Link className="text-emerald-600 dark:text-emerald-400 font-semibold underline underline-offset-4" href="/asansor-ve-tasinma-hesaplayici">Ücretsiz {district.name} Asansör &amp; m³ Hesaplayıcı</Link></li>
                </ul>
              </nav>
            )}

            {/* Anti-Doorway Local Proof: Neighborhood Setup Matrix + 3 District Field Photos */}
            {fieldProof && (
              <section className="mb-14 space-y-8">
                <div className="rounded-3xl bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-slate-700 p-6 sm:p-8 shadow-sm space-y-5">
                  <div>
                    <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-primary mb-1.5">
                      {district.name} Mahalle &amp; Bina Analizi
                    </span>
                    <h2 className="text-2xl font-display font-bold text-[#0f172a] dark:text-white mb-2">
                      {district.name} Mahallelerine Göre Dış Cephe Asansör ve Taşıma Rehberi
                    </h2>
                    <p className="text-sm sm:text-base text-[#334155] dark:text-slate-300 leading-relaxed">
                      {fieldProof.operationalSummary}
                    </p>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white font-bold">
                        <tr>
                          <th className="p-3 border-b border-slate-200 dark:border-slate-700">Mahalle / Bölge</th>
                          <th className="p-3 border-b border-slate-200 dark:border-slate-700">Bina &amp; Kat Yapısı</th>
                          <th className="p-3 border-b border-slate-200 dark:border-slate-700">Sokak &amp; Yönetim Kısıtı</th>
                          <th className="p-3 border-b border-slate-200 dark:border-slate-700">Önerilen Ekipman</th>
                          <th className="p-3 border-b border-slate-200 dark:border-slate-700">Kurulum</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-slate-700 dark:text-slate-300">
                        {fieldProof.neighborhoodMatrix.map((row) => (
                          <tr key={row.neighborhood}>
                            <td className="p-3 font-bold text-slate-900 dark:text-white">{row.neighborhood}</td>
                            <td className="p-3">{row.buildingProfile}</td>
                            <td className="p-3">{row.streetAndRuleConstraint}</td>
                            <td className="p-3">{row.recommendedEquipment}</td>
                            <td className="p-3 font-semibold text-primary whitespace-nowrap">{row.avgSetupTime}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 text-xs sm:text-sm text-slate-800 dark:text-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p>
                      <strong>Saha Planlama Notu:</strong> {fieldProof.capacityAndRuleNote}
                    </p>
                    <Link
                      href="/asansor-ve-tasinma-hesaplayici"
                      className="shrink-0 inline-flex items-center gap-1 font-bold text-primary hover:underline"
                    >
                      Kat &amp; m³ Hesapla <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-display font-bold text-[#0f172a] dark:text-white mb-4">
                    {district.name} Sahasından Gerçek Kurulum ve Taşıma Kareleri
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {fieldProof.photos.map((photo) => (
                      <figure
                        key={photo.title}
                        className="overflow-hidden rounded-2xl bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col"
                      >
                        <div className="aspect-[4/3] relative overflow-hidden">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 100vw, 33vw"
                          />
                        </div>
                        <figcaption className="p-4 flex-1 flex flex-col justify-between">
                          <div className="font-bold text-sm text-slate-900 dark:text-white mb-1">{photo.title}</div>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{photo.caption}</p>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Dedicated B2B / Contractor Commercial Path */}
            {isB2BService && (
              <section className="mb-14 rounded-3xl bg-[#071320] text-white p-6 sm:p-8 border-2 border-primary/40 space-y-4">
                <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  <Building2 className="w-4 h-4" />
                  Şantiye, Usta &amp; Kurumsal Kiralama Hattı
                </div>
                <h2 className="text-xl sm:text-2xl font-display font-bold text-white">
                  Ustalara, Cam/Doğrama Firmalarına ve Şantiyelere Özel Günlük &amp; Haftalık Tarife
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  Konut taşımalarından ayrı olarak; inşaat şantiyeleri, cam balkon/PVC montaj ekipleri, parke-seramik ustaları ve mesai dışı (akşam/hafta sonu) plaza-ofis taşımaları için <strong>deneyimli operatör dahil yarım gün, tam gün ve haftalık kurumsal kiralama</strong> planlaması yapıyoruz.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={`https://wa.me/90${PHONE_NUMBER.replace(/\D/g, "").replace(/^0/, "")}?text=${encodeURIComponent(`Merhaba, ${service.name} için şantiye/kurumsal günlük-saatlik kiralama teklifi almak istiyorum.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick(`B2B ${service.slug}`)}
                    className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold px-5 py-3 rounded-xl text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" /> Kurumsal WhatsApp Teklifi Al
                  </a>
                  <a
                    href={`tel:${PHONE_NUMBER.replace(/\D/g, "")}`}
                    onClick={() => trackPhoneClick(`B2B ${service.slug}`)}
                    className="inline-flex items-center gap-2 bg-primary hover:bg-orange-600 text-white font-bold px-5 py-3 rounded-xl text-sm transition-colors"
                  >
                    <Phone className="w-4 h-4" /> Şantiye Planlama: {PHONE_NUMBER}
                  </a>
                </div>
              </section>
            )}

            {/* Dynamic Local Content */}
            {service.slug === "kiralik-asansor" && district.localNote && (
              <div className="bg-[#eff6ff] dark:bg-[#1e3a5f]/40 border border-[#bfdbfe] dark:border-[#1e3a5f] rounded-2xl p-6 mb-12 flex flex-col sm:flex-row gap-5 items-start">
                <div className="h-12 w-12 shrink-0 bg-[#dbeafe] dark:bg-[#1e3a5f] rounded-full flex items-center justify-center text-[#2563eb] dark:text-[#60a5fa]">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1e293b] dark:text-white mb-2">{district.name} Bölgesine Özel Not</h3>
                  <p className="text-[#334155] dark:text-slate-200 leading-relaxed font-medium">{t(`districts.${district.slug}.localNote`, district.localNote)}</p>
                </div>
              </div>
            )}

            {/* District Specific Context (SEO) */}
            {service.slug === "kiralik-asansor" && district.seoParagraph && (
              <div className="mb-12 p-6 md:p-8 bg-[#fff7ed] dark:bg-[#1e293b] border-l-4 border-primary rounded-r-2xl shadow-sm">
                <h3 className="text-xl md:text-2xl font-display font-bold text-[#0f172a] dark:text-white mb-4 flex items-center gap-2">
                  <span className="text-primary">{district.name}</span> <span className="text-[#0f172a] dark:text-white">{t('service_page.special_solutions', 'Bölgesine Özel Çözümler')}</span>
                </h3>
                <p className="text-[#334155] dark:text-slate-300 leading-relaxed text-lg">{district.seoParagraph}</p>
              </div>
            )}

            {/* İlçe İçi Çapraz Hizmet Kartı */}
            <section className="mb-14 p-6 md:p-8 bg-gradient-to-br from-slate-900 via-slate-900 to-[#071320] text-white border-2 border-primary/30 rounded-3xl shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <ShieldCheck className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider border border-primary/30">
                    <ShieldCheck className="w-4 h-4" />
                    {vipBadge}
                  </div>
                  <span className="text-xs font-semibold text-slate-300">
                    7/24 Çağrı Hattı: <a href={`tel:${PHONE_NUMBER.replace(/[^0-9+]/g, "")}`} className="text-white hover:text-primary font-bold">0505 608 07 00</a>
                  </span>
                </div>
                
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white mb-3">
                  {vipTitle}
                </h3>
                
                <p className="text-slate-200 leading-relaxed mb-6 text-sm sm:text-base">
                  {vipDescription}{' '}
                  {district.name} bölgesinde anahtar teslim taşınma ve dış cephe asansör desteği için Bursa Kiralık Asansör CNC uzman ekibimizi tercih edebilirsiniz.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-2">
                  <Link
                    href={internalCrossHref}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-orange-600 text-white font-extrabold px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-primary/20 text-sm"
                  >
                    <span>{internalCrossLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={isNakliyat ? "/bursa-evden-eve-nakliyat" : "/bursa-merkez-kiralik-asansor-fiyatlari"}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-3.5 rounded-xl transition-all border border-white/10 text-sm"
                  >
                    <span>{isNakliyat ? "Bursa Evden Eve Nakliyat Paketleri" : "2027 Kiralık Asansör Fiyatları"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </section>

            {/* Neighborhoods Context Box (SEO Otoritesi) */}
            <section className="mb-14 p-6 md:p-8 bg-[#f8fafc] dark:bg-[#0f172a] border-2 border-dashed border-[#cbd5e1] dark:border-[#334155] rounded-2xl shadow-sm">
              <h2 className="text-xl md:text-2xl font-display font-bold text-[#0f172a] dark:text-white mb-3 flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                {isEvdenEveService
                  ? `${district.name} Evden Eve Nakliyat Hizmet Mahallelerimiz`
                  : `${district.name} Asansör Kiralama ve Nakliyat Mahallelerimiz`}
              </h2>
              <p className="text-[#334155] dark:text-slate-300 leading-relaxed mb-5">
                {isEvdenEveService
                  ? `${district.name} genelindeki tüm mahallelerde marangozlu, çift kat ambalajlı ve dış cephe asansörlü evden eve nakliyat hizmeti sunuyoruz. Oda sayısı, iki adres arası mesafe ve kat durumuna göre sabit fiyat teklifi hazırlanır.`
                  : hasDistrictSearchContent
                  ? `${district.name} için hizmet talebi bu mahallelerden alınabilir. Asansörün adrese kurulup kurulamayacağı; cepheye erişim, aracın durabileceği alan, kat ve yük bilgisine göre teyit edilir.`
                  : `${district.name} ve çevresindeki adresler için kiralama talebi oluşturabilirsiniz. Kurulum uygunluğu adres ve bina koşulları incelendikten sonra netleştirilir.`}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {district.neighborhoods.map((n) => (
                  <div key={n} className="flex items-center gap-2 p-2.5 bg-white dark:bg-navy border border-gray-200 dark:border-white/10 rounded-xl text-xs sm:text-sm font-semibold text-gray-800 dark:text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span className="truncate">{district.name} {n}</span>
                  </div>
                ))}
              </div>
              <p className="text-[#334155] dark:text-slate-300 leading-relaxed mt-5 italic text-sm border-t border-gray-200 dark:border-white/10 pt-4">
                Teklif için mahalle veya konum, kat sayısı, taşınacak eşyanın türü ve planlanan tarih bilgilerini paylaşın. Cephe ya da sokak fotoğrafı ön değerlendirmeye yardımcı olur.
              </p>
            </section>

            {/* Local Perspective */}
            <section className="mb-14 p-6 md:p-10 bg-secondary dark:bg-navy-light rounded-[2rem] text-white relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 p-8 opacity-10"><CheckCircle2 className="w-32 h-32" /></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-display font-bold mb-6">
                  {t('service_page.why_us', 'Neden', { district: district.name })} {district.name}&apos;de {t('service_page.why_us_suffix', 'Bizimle Çalışmalısınız?')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {USPS.map((usp, idx) => {
                    const Icon = { Truck, UserCheck, Zap, Building2 }[usp.icon] || MapPin;
                    return (
                      <div key={idx} className="flex gap-4 items-start bg-white/5 p-4 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                        <div className="p-2 bg-primary/20 rounded-lg text-primary">
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-bold text-lg mb-1">{usp.title}</h4>
                          <p className="text-sm text-gray-200 dark:text-slate-300 leading-relaxed">{usp.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Service Rules */}
            <section className="mb-14">
              <h2 className="text-2xl font-display font-bold text-[#0f172a] dark:text-white mb-5 pb-3 border-b-2 border-gray-200 dark:border-white/10">{t('service_page.service_rules', 'Hizmet Kurallarımız')}</h2>
              <ul className="space-y-4">
                  {(hasDistrictSearchContent ? [
                    { title: "Adres ve kurulum uygunluğu", desc: "Bina cephesi, aracın duracağı alan ve çevredeki engeller önceden değerlendirilir." },
                    { title: "Kat ve yük bilgisi", desc: "Kat, eşyanın türü ve yaklaşık ölçüleri uygun ekipman ve teklif değerlendirmesine yardımcı olur." },
                    { title: "Randevu planı", desc: "Talep edilen tarih ve tahmini çalışma süresini paylaşarak müsaitlik bilgisi alın." },
                  ] : [
                    { title: t('features.f1_title', "Asansör uygunluğu"), desc: t('features.f1_desc', "Kurulum imkânı adres, cephe ve çalışma alanı incelendikten sonra teyit edilir.") },
                    { title: "Operatörlü kullanım", desc: "Kiralama ve operatör kapsamını teklif sırasında netleştirin." },
                    { title: "Kurulum alanı", desc: "Sokak erişimi, araç konumu ve çevredeki engeller kurulum kararını etkiler." },
                  ]).map(r => (
                    <li key={r.title} className="flex items-start gap-4 p-5 bg-[#f8fafc] dark:bg-[#1e293b] border-2 border-[#cbd5e1] dark:border-[#334155] rounded-2xl">
                      <CheckCircle2 className="w-7 h-7 text-primary shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-[#0f172a] dark:text-white text-base mb-1">{r.title}</div>
                        <div className="text-[#334155] dark:text-slate-300">{r.desc}</div>
                      </div>
                    </li>
                  ))}
              </ul>
            </section>

            {/* FAQs */}
            <section className="mb-14">
              <h2 className="text-2xl font-display font-bold text-[#0f172a] dark:text-white mb-5 pb-3 border-b-2 border-[#e2e8f0] dark:border-white/10">{t('common.faq', 'Sıkça Sorulan Sorular')}</h2>
              <div className="space-y-4">
                {targetedFaqs.map((faq, idx) => {
                  const q = hasDistrictSearchContent ? faq.q : t(`services.${service.slug}.faqs.${idx}.q`, faq.q);
                  const a = hasDistrictSearchContent ? faq.a : t(`services.${service.slug}.faqs.${idx}.a`, faq.a);
                  return (
                    <div key={idx} className="bg-[#f8fafc] dark:bg-[#1e293b] border-2 border-[#cbd5e1] dark:border-[#334155] rounded-2xl p-6">
                      <h3 className="text-base font-bold text-[#0f172a] dark:text-white mb-2">{q}</h3>
                      <p className="text-[#334155] dark:text-slate-300 leading-relaxed">{a}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            
            {/* District-Specific Customer Reviews (Anti-Doorway Local Social Proof) */}
            {localDistrictReviews.length > 0 && (
              <section className="mb-14">
                <h2 className="text-2xl font-display font-bold text-[#0f172a] dark:text-white mb-5 pb-3 border-b-2 border-[#e2e8f0] dark:border-white/10">
                  {district.name} Bölgesi Müşteri Deneyimleri
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {localDistrictReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-slate-700 rounded-2xl p-5 flex flex-col justify-between shadow-xs"
                    >
                      <div>
                        <div className="flex items-center gap-1 mb-2.5">
                          {Array.from({ length: rev.rating }, (_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <p className="text-sm text-slate-700 dark:text-slate-300 italic leading-relaxed mb-4">
                          &quot;{rev.text}&quot;
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-100 dark:border-slate-700">
                        <span className="font-bold text-slate-900 dark:text-white">{rev.name}</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary font-semibold">
                          {rev.district}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Testimonials (Review Schema Sinyalini Doğrulamak İçin) */}
            <section className="mb-14">
              <Testimonials />
            </section>

            {/* Bottom CTA */}
            <div className="bg-gradient-to-br from-navy to-secondary rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl mb-12">
              <div className="relative z-10">
                <h2 className="text-3xl font-display font-bold text-white mb-4">{t('cta.title', 'Hemen Fiyat Alın')}</h2>
                <p className="text-slate-200 mb-8 max-w-xl mx-auto">
                  {isEvdenEveService
                    ? `${district.name} evden eve nakliyat ve asansörlü ev taşıma talepleriniz için oda ve kat bilginizi iletin, 5 dakika içinde sürprizsiz net fiyat alın.`
                    : `${district.name} ${t('cta.district_desc', 'bölgesindeki asansör talepleriniz için 5 dakika içinde net fiyat ve araç durum bilgisi alın.')}`}
                </p>
                <CTASection className="justify-center max-w-2xl mx-auto" locationName={`${district.name} Bottom`} />
              </div>
            </div>

            {/* Ninja SEO: Geo-Targeted Neighbor Graph */}
            <section className="mt-8 pt-8 border-t border-gray-200 dark:border-white/10">
              <h3 className="text-xl font-display font-bold text-[#0f172a] dark:text-white mb-6 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                {district.name} {t('service_page.nearby_locations', 'Yakınındaki Diğer Hizmet Noktalarımız')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {DISTRICTS
                  .filter(d => d.slug !== district.slug && ["mudanya", "nilufer", "osmangazi", "yildirim", "gursu", "gemlik"].includes(d.slug))
                  .map(d => ({
                    ...d,
                    distance: Math.sqrt(Math.pow(d.latitude - district.latitude, 2) + Math.pow(d.longitude - district.longitude, 2))
                  }))
                  .sort((a, b) => a.distance - b.distance)
                  .slice(0, 4)
                  .map(neighbor => {
                    const isCoreService = ["kiralik-asansor", "saatlik-asansor-kiralama", "kiralik-asansor-fiyatlari", "evden-eve-nakliyat"].includes(service.slug);
                    const neighborServiceSlug = isCoreService ? service.slug : "kiralik-asansor";
                    const neighborServiceLabel = isCoreService ? serviceName : "Kiralık Mobil Asansör";
                    return (
                    <Link 
                      key={neighbor.slug} 
                      href={`/${neighbor.slug}-${neighborServiceSlug}`}
                      className="group p-4 bg-white dark:bg-[#1e293b] border border-gray-200 dark:border-white/10 rounded-2xl hover:border-primary dark:hover:border-primary transition-all shadow-sm flex items-center justify-between"
                    >
                      <div>
                        <div className="font-bold text-[#0f172a] dark:text-white group-hover:text-primary transition-colors">{neighbor.name}</div>
                        <div className="text-sm text-gray-500 dark:text-slate-400">{neighborServiceLabel}</div>
                      </div>
                      <ArrowRight className="h-5 w-5 text-gray-300 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </Link>
                    );
                  })
                }
              </div>
            </section>

            {/* Ninja SEO: Map Entity Stacking (Google Iframe Hack) */}
            <section className="mt-8 pt-8 border-t border-gray-200 dark:border-white/10">
              <h3 className="text-xl font-display font-bold text-[#0f172a] dark:text-white mb-6 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                {district.name} {serviceName} Haritası
              </h3>
              <div className="w-full h-[400px] rounded-2xl overflow-hidden border-4 border-[#e2e8f0] dark:border-[#334155] shadow-lg">
                <iframe
                  title={`${district.name} ${serviceName} Haritası`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(district.name + " " + serviceName)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                ></iframe>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="sticky top-24 bg-[#071320] rounded-2xl p-6 border-2 border-primary/30 shadow-2xl">
              <h3 className="font-display font-bold text-lg text-white mb-1">{t('common.quick_contact', 'Hızlı İletişim')}</h3>
              <p className="text-slate-300 text-sm mb-5">{district.name} {t('common.quick_contact_desc', 'bölgesinde uygun fiyata profesyonel hizmet.')}</p>
              <div className="space-y-3">
                <a 
                  href={`tel:${PHONE_NUMBER.replace(/\D/g, '')}`} 
                  onClick={() => trackPhoneClick(`${district.name} Sidebar`)}
                  className="w-full bg-primary hover:bg-orange-600 focus:ring-4 focus:ring-primary/40 focus:outline-none text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors text-base"
                >
                  <Phone className="w-5 h-5" /> {PHONE_NUMBER}
                </a>
                <a 
                  href={WHATSAPP_LINK} 
                  onClick={() => trackWhatsAppClick(`${district.name} Sidebar`)}
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full bg-green-600 hover:bg-green-500 focus:ring-4 focus:ring-green-500/40 focus:outline-none text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-colors text-base"
                >
                  <MessageCircle className="w-5 h-5" /> {t('common.whatsapp_message_short', "WhatsApp'tan Yaz")}
                </a>
              </div>
              <div className="mt-5 text-center text-xs text-slate-500 border-t border-white/10 pt-4">{t('common.fast_pricing_info', '5 dakika içinde net fiyat ve araç durum bilgisi')}</div>
            </div>

            <div className="bg-white dark:bg-navy-light rounded-2xl p-5 border-2 border-gray-200 dark:border-white/10">
              <h3 className="font-display font-bold text-base text-gray-900 dark:text-white mb-4 pb-3 border-b-2 border-gray-200 dark:border-white/10">
                {isFocusDistrict ? `${district.name} ${t('service_page.other_services', 'Diğer Hizmetler')}` : "Bursa Ana Hizmetlerimiz"}
              </h3>
              <ul className="space-y-2">
                {isFocusDistrict ? (
                  SERVICES.filter(s => s.slug !== service.slug && (
                    ["kiralik-asansor", "saatlik-asansor-kiralama", "kiralik-asansor-fiyatlari", "evden-eve-nakliyat"].includes(s.slug) ||
                    (district.slug === "bursa-merkez" && ["insaat-cephe-asansoru", "insaat-malzemesi-tasima-asansoru", "moloz-indirme-asansoru", "cam-ve-pencere-tasima-asansoru", "beyaz-esya-tasima-asansoru", "ofis-tasimaciligi", "parca-esya-tasima"].includes(s.slug))
                  )).map(s => {
                    const pageSlug = `${district.slug}-${s.slug}`;
                    let targetHref = `/${pageSlug}`;
                    if (pageSlug === "bursa-merkez-kiralik-asansor") {
                      targetHref = "/";
                    } else if (pageSlug === "bursa-merkez-evden-eve-nakliyat") {
                      targetHref = "/bursa-evden-eve-nakliyat";
                    }
                    return (
                    <li key={s.slug}>
                      <Link href={targetHref} className="flex items-center justify-between group py-1.5 text-gray-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium">
                        <span className="truncate pr-4">{t(`services.${s.slug}.name`, s.name)}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                      </Link>
                    </li>
                    );
                  })
                ) : (
                  [
                    { href: "/", label: "Bursa Kiralık Asansör" },
                    { href: "/bursa-merkez-kiralik-asansor-fiyatlari", label: "Kiralık Asansör Fiyatları" },
                    { href: "/bursa-merkez-saatlik-asansor-kiralama", label: "Saatlik Asansör Kiralama" },
                    { href: "/bursa-evden-eve-nakliyat", label: "Bursa Evden Eve Nakliyat" },
                    { href: "/hizmet-bolgelerimiz", label: "Tüm Hizmet Bölgelerimiz" },
                  ].map(item => (
                    <li key={item.href}>
                      <Link href={item.href} className="flex items-center justify-between group py-1.5 text-gray-700 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors text-sm font-medium">
                        <span className="truncate pr-4">{item.label}</span>
                        <ArrowRight className="h-4 w-4 shrink-0 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-primary" />
                      </Link>
                    </li>
                  ))
                )}
              </ul>
            </div>

            <div className="bg-white dark:bg-navy-light rounded-2xl p-5 border-2 border-gray-200 dark:border-white/10">
              <h3 className="font-display font-bold text-base text-gray-900 dark:text-white mb-4 pb-3 border-b-2 border-gray-200 dark:border-white/10">{t('service_page.nearby_districts', 'Öncelikli Hizmet İlçelerimiz')}</h3>
              <div className="flex flex-wrap gap-2">
                {DISTRICTS.filter(d => d.slug !== district.slug && ["mudanya", "nilufer", "osmangazi", "yildirim", "gursu", "gemlik"].includes(d.slug)).map(d => (
                  <Link key={d.slug} href={getCanonicalServiceHref(d.slug, service.slug)} className="inline-block px-3 py-1.5 bg-gray-50 dark:bg-navy border-2 border-gray-200 dark:border-white/10 hover:bg-primary hover:border-primary text-xs font-semibold rounded-lg text-gray-700 dark:text-slate-300 hover:text-white transition-colors">{d.name}</Link>
                ))}
                <Link href="/" className="inline-block px-3 py-1.5 bg-primary/10 border-2 border-primary/30 text-xs font-semibold rounded-lg text-primary hover:bg-primary hover:text-white transition-colors">{t('common.view_all', 'Ana Sayfa')}</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function PageNotFound404({}: { slug: string }) {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-24 text-center">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
        <AlertTriangle className="w-10 h-10 text-primary" />
      </div>
      <h1 className="text-5xl font-display font-black text-secondary dark:text-white mb-4">404</h1>
      <p className="text-xl font-semibold text-slate-700 dark:text-slate-300 mb-2">Sayfa Bulunamadı</p>
      <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md">Aradığınız sayfa mevcut değil veya taşınmış olabilir.</p>
      <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-orange-600 transition-colors">Ana Sayfaya Dön</Link>
    </div>
  );
}
