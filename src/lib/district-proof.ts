export interface DistrictPhotoProof {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface NeighborhoodSetupRow {
  neighborhood: string;
  buildingProfile: string;
  streetAndRuleConstraint: string;
  recommendedEquipment: string;
  avgSetupTime: string;
}

export interface DistrictFieldProof {
  districtSlug: string;
  districtName: string;
  operationalSummary: string;
  capacityAndRuleNote: string;
  photos: [DistrictPhotoProof, DistrictPhotoProof, DistrictPhotoProof];
  neighborhoodMatrix: NeighborhoodSetupRow[];
}

export const DISTRICT_FIELD_PROOF: Record<string, DistrictFieldProof> = {
  nilufer: {
    districtSlug: "nilufer",
    districtName: "Nilüfer",
    operationalSummary:
      "Nilüfer'deki çok bloklu rezidans ve sitelerin %90'ından fazlasında bina içi yolcu asansörüyle mobilya taşınması site yönetim planıyla yasaklanmıştır. 45–50 metre teleskopik dış cephe asansörlerimiz site otoparkı ve peyzaj sınırlarına zarar vermeden doğrudan balkon veya Fransız cama kurulur.",
    capacityAndRuleNote:
      "Nilüfer sitelerinde hafta sonu ve 09:00–18:00 taşınma saati kısıtları yaygın olduğundan ay sonu randevularınızı 2–4 gün önceden planlamanız önerilir; acil saatlik asansör taleplerinde aynı gün 30 dakikada sevk yapılır.",
    photos: [
      {
        src: "/images/references/bursa-mobil-asansor-kiralama-referans-1.jpg",
        alt: "Nilüfer Özlüce 12. kat site dış cephe kiralık asansör kurulumu",
        title: "Özlüce & 23 Nisan Yüksek Kat Site Kurulumu",
        caption: "Bina içi yük asansörü yasağı bulunan 12–15 katlı bloklarda peyzaj üstünden güvenli balkon erişimi.",
      },
      {
        src: "/images/references/yuksek-kat-esya-tasima-asansoru-referans-3.jpg",
        alt: "Nilüfer Balat rezidans 15. kat mobil eşya taşıma asansörü",
        title: "Balat & Ataevler 45–50m Teleskopik Erişim",
        caption: "400 kg sepet kapasiteli çift raylı bom sistemiyle büyük L koltuk ve beyaz eşya transferi.",
      },
      {
        src: "/images/references/bursa-asansorlu-nakliyat-uygulamalari-referans-4.jpg",
        alt: "Nilüfer Görükle ve Kayapa asansörlü evden eve nakliyat uygulaması",
        title: "Görükle & Kayapa Anahtar Teslim Ev Taşıma",
        caption: "Kapalı çelik kasa nakliye kamyonu, marangozlu demontaj ve dış cephe asansörü entegre operasyon.",
      },
    ],
    neighborhoodMatrix: [
      { neighborhood: "Özlüce & 29 Ekim", buildingProfile: "10–15 Katlı Güvenlikli Siteler", streetAndRuleConstraint: "Yolcu asansörü yük yasağı + peyzaj mesafesi", recommendedEquipment: "45–50m Yüksek Erişimli Teleskopik Asansör", avgSetupTime: "30–35 Dk" },
      { neighborhood: "Balat & Geçit Aksı", buildingProfile: "8–14 Katlı Lüks Rezidans & Dubleks", streetAndRuleConstraint: "Site otopark giriş yüksekliği & geniş balkon", recommendedEquipment: "48m Alman Raylı Mobil Eşya Asansörü", avgSetupTime: "30–40 Dk" },
      { neighborhood: "23 Nisan & Altınşehir", buildingProfile: "9–15 Katlı Modern Bloklar", streetAndRuleConstraint: "Mesai saati taşıma kuralı (09:00–18:00)", recommendedEquipment: "45m Hidrolik Dış Cephe Asansörü", avgSetupTime: "25–35 Dk" },
      { neighborhood: "Ataevler, İhsaniye & Beşevler", buildingProfile: "5–10 Katlı Apartman & Bitişik Nizam", streetAndRuleConstraint: "Cadde üstü park ve ağaç dalı açısı", recommendedEquipment: "32–38m Kompakt Şasili Mobil Asansör", avgSetupTime: "20–25 Dk" },
      { neighborhood: "Görükle & Dumlupınar", buildingProfile: "4–7 Katlı Öğrenci & Aile Apartmanları", streetAndRuleConstraint: "Dar merdiven sahanlığı & hızlı sirkülasyon", recommendedEquipment: "25–32m Seri Kurulum Saatlik Asansör", avgSetupTime: "15–20 Dk" },
      { neighborhood: "Kayapa, Hasanağa & Balkan", buildingProfile: "6–11 Katlı Yeni Konut Projeleri", streetAndRuleConstraint: "Sıfır bina ortak alan koruma zorunluluğu", recommendedEquipment: "38–45m Teleskopik Mobil Asansör", avgSetupTime: "25–30 Dk" },
    ],
  },
  osmangazi: {
    districtSlug: "osmangazi",
    districtName: "Osmangazi",
    operationalSummary:
      "Osmangazi hem Hamitler, Yunuseli ve Demirtaş gibi yüksek katlı yeni yerleşimleri hem de Dikkaldırım, Çekirge ve Altıparmak gibi dar sokaklı, yoğun trafikli mahalleleri barındırır. 3.5 ton kompakt şasili dar sokak araçlarımız trafiği kilitlemeden tek şerit payında kurulur.",
    capacityAndRuleNote:
      "Altıparmak, Çekirge ve Dikkaldırım gibi yoğun caddelerde sabah erken saat veya hafta sonu kurulumu trafik akışını kolaylaştırır; gece/mesai dışı ofis ve mağaza kurulumları 7/24 yapılır.",
    photos: [
      {
        src: "/images/references/gece-asansorlu-tasimacilik-bursa-referans-2.jpg",
        alt: "Osmangazi dar cadde 7/24 mobil dış cephe asansör kurulumu",
        title: "Çekirge & Altıparmak Dar Cadde Kurulumu",
        caption: "Trafiği aksatmayan kompakt şasili mobil asansörle hızlı yükleme ve indirme.",
      },
      {
        src: "/images/references/bursa-mobil-asansor-kiralama-referans-1.jpg",
        alt: "Osmangazi Yunuseli ve Hamitler yüksek kat kiralık asansör",
        title: "Hamitler & Yunuseli 12. Kat Site Taşıması",
        caption: "Yeni konut projelerinde bina içi asansörü çizmeden doğrudan balkondan kamyona aktarım.",
      },
      {
        src: "/images/references/bursa-asansorlu-nakliyat-uygulamalari-referans-4.jpg",
        alt: "Osmangazi Demirtaş marangozlu asansörlü evden eve nakliyat",
        title: "Demirtaş & Emek Komple Evden Eve Nakliyat",
        caption: "Balonlu ambalaj, marangoz montajı ve dış cephe asansörlü sıfır hasar ev taşıma.",
      },
    ],
    neighborhoodMatrix: [
      { neighborhood: "Hamitler & Güneştepe", buildingProfile: "8–14 Katlı Site Blokları", streetAndRuleConstraint: "Site içi otopark mesafesi & yönetim izni", recommendedEquipment: "45m Yüksek Erişimli Teleskopik Asansör", avgSetupTime: "25–35 Dk" },
      { neighborhood: "Yunuseli & Panayır", buildingProfile: "7–12 Katlı Yeni Siteler", streetAndRuleConstraint: "Bahçe duvarı üzerinden yatay bom uzanımı", recommendedEquipment: "38–45m Hidrolik Mobil Asansör", avgSetupTime: "25–30 Dk" },
      { neighborhood: "Dikkaldırım & Hüdavendigar", buildingProfile: "4–7 Katlı Bitişik Nizam Apartman", streetAndRuleConstraint: "Dar sokak + karşılıklı araç parkı", recommendedEquipment: "3.5 Ton Kompakt Dar Sokak Asansörü", avgSetupTime: "15–25 Dk" },
      { neighborhood: "Çekirge & Kükürtlü", buildingProfile: "5–9 Katlı Köklü Apartmanlar", streetAndRuleConstraint: "Eğimli cadde + çok dar bina içi merdiven", recommendedEquipment: "4 Hidrolik Denge Ayaklı Mobil Asansör", avgSetupTime: "20–30 Dk" },
      { neighborhood: "Emek & Geçit", buildingProfile: "5–10 Katlı Apartman & Cadde Üstü", streetAndRuleConstraint: "Elektrik teli açısı & yan cephe pencere girişi", recommendedEquipment: "32–38m Hassas Açılı Eşya Asansörü", avgSetupTime: "20–25 Dk" },
      { neighborhood: "Demirtaş (Cumhuriyet & Sakarya)", buildingProfile: "8–15 Katlı Yeni Rezidans Siteler", streetAndRuleConstraint: "Bina içi yük taşıma yasağı", recommendedEquipment: "45–50m Teleskopik Mobil Asansör", avgSetupTime: "30–35 Dk" },
    ],
  },
  yildirim: {
    districtSlug: "yildirim",
    districtName: "Yıldırım",
    operationalSummary:
      "Yıldırım'ın Uludağ eteklerine uzanan dik yokuşlu mahalleleri (Teleferik, Yeşilyayla, Mesken) ile Millet ve Erikli'deki yüksek katlı kentsel dönüşüm blokları farklı kurulum tekniği ister. Araçlarımızdaki 4 bağımsız hidrolik denge ayağı (outrigger) eğimli zeminde dahi tam terazi kurulum sağlar.",
    capacityAndRuleNote:
      "Dik eğimli veya dar Yıldırım sokaklarında WhatsApp'tan göndereceğiniz tek kare sokak fotoğrafıyla aracın duruş açısı 5 dakikada ücretsiz teyit edilir.",
    photos: [
      {
        src: "/images/references/yuksek-kat-esya-tasima-asansoru-referans-3.jpg",
        alt: "Yıldırım Millet Mahallesi yüksek kat eşya taşıma asansörü",
        title: "Millet & Erikli Yüksek Kat Kurulumu",
        caption: "Yeni site bloklarında 15. kata kadar sarsıntısız mobilya ve beyaz eşya çıkarımı.",
      },
      {
        src: "/images/references/bursa-mobil-asansor-kiralama-referans-1.jpg",
        alt: "Yıldırım eğimli sokakta hidrolik denge ayaklı kiralık asansör",
        title: "Teleferik & Mesken Eğimli Zemin Terazisi",
        caption: "4 bağımsız hidrolik ayakla yokuşlu sokaklarda milimetrik denge ve güvenli ray açısı.",
      },
      {
        src: "/images/references/gece-asansorlu-tasimacilik-bursa-referans-2.jpg",
        alt: "Yıldırım kentsel dönüşüm ve tadilat malzemesi taşıma asansörü",
        title: "Kentsel Dönüşüm & Evden Eve Operasyonu",
        caption: "Dar apartman merdivenlerine sokmadan doğrudan balkondan çelik kasa araca yükleme.",
      },
    ],
    neighborhoodMatrix: [
      { neighborhood: "Millet Mahallesi", buildingProfile: "8–14 Katlı Geniş Site Blokları", streetAndRuleConstraint: "Site yönetim kuralları & otopark yanaşması", recommendedEquipment: "45–50m Yüksek Kat Teleskopik Asansör", avgSetupTime: "25–35 Dk" },
      { neighborhood: "Erikli & Esenevler", buildingProfile: "6–11 Katlı Apartman ve Siteler", streetAndRuleConstraint: "Cadde üstü cephe & balkon korkuluk açısı", recommendedEquipment: "38–45m Mobil Dış Cephe Asansörü", avgSetupTime: "20–30 Dk" },
      { neighborhood: "Teleferik & Yeşilyayla", buildingProfile: "4–7 Katlı Yamaç Apartmanları", streetAndRuleConstraint: "Yüksek sokak eğimi + dar dönüş açısı", recommendedEquipment: "4 Hidrolik Denge Ayaklı Kompakt Asansör", avgSetupTime: "25–30 Dk" },
      { neighborhood: "Mesken & Ertuğrulgazi", buildingProfile: "5–9 Katlı Kooperatif & Dönüşüm Blokları", streetAndRuleConstraint: "Dar bina merdiveni & ağaçlı ön bahçe", recommendedEquipment: "32–38m Yatay Uzanımlı Mobil Asansör", avgSetupTime: "20–25 Dk" },
      { neighborhood: "Yavuzselim, Duaçınarı & Bağlaraltı", buildingProfile: "4–8 Katlı Bitişik Nizam Yapılar", streetAndRuleConstraint: "Tek şerit sokak genişliği & kablo kontrolü", recommendedEquipment: "3.5 Ton Dar Sokak Eşya Asansörü", avgSetupTime: "15–25 Dk" },
    ],
  },
  mudanya: {
    districtSlug: "mudanya",
    districtName: "Mudanya",
    operationalSummary:
      "Mudanya, Güzelyalı ve Burgaz sahil hattındaki poyraz rüzgarı ile Bademli ve Çağrışan villalarındaki geniş bahçe mesafeleri standart makinelerle aşılamaz. Rüzgar sensörlü, çift raylı Alman bomlu araçlarımız hem sahil apartmanlarında hem de bahçeli triplex villalarda yüksek stabilite sunar.",
    capacityAndRuleNote:
      "Yazlık göç dönemlerinde (Mayıs–Eylül) ve hafta sonlarında Mudanya–Güzelyalı hattında yoğunluk arttığı için 2–3 gün önceden rezervasyon önerilir; şiddetli poyrazda rüzgar güvenlik protokolü uygulanır.",
    photos: [
      {
        src: "/images/references/bursa-asansorlu-nakliyat-uygulamalari-referans-4.jpg",
        alt: "Mudanya Güzelyalı sahil apartmanı asansörlü evden eve nakliyat",
        title: "Güzelyalı & Burgaz Sahil Hattı Kurulumu",
        caption: "Rüzgar sensörlü çift raylı sistemle sahil apartmanlarında sarsıntısız balkon yüklemesi.",
      },
      {
        src: "/images/references/bursa-mobil-asansor-kiralama-referans-1.jpg",
        alt: "Mudanya Bademli villa terasına dış cephe kiralık asansör kurulumu",
        title: "Bademli & Çağrışan Villa Teras Erişimi",
        caption: "İç döner merdivenleri çizmeden bahçe mesafesini aşarak doğrudan üst kat terasına mobilya çıkarımı.",
      },
      {
        src: "/images/references/yuksek-kat-esya-tasima-asansoru-referans-3.jpg",
        alt: "Mudanya Halitpaşa eğimli sokak mobil eşya taşıma asansörü",
        title: "Halitpaşa & Yeni Mahalle Yamaç Siteleri",
        caption: "Deniz manzaralı eğimli bloklarda 4 noktalı hidrolik dengeleme ile 12. kata güvenli kurulum.",
      },
    ],
    neighborhoodMatrix: [
      { neighborhood: "Güzelyalı (Yalı, Siteler, Eğitim)", buildingProfile: "6–12 Katlı Sahil & Yamaç Blokları", streetAndRuleConstraint: "Sahil poyrazı + eğimli ara sokaklar", recommendedEquipment: "Rüzgar Sensörlü 45m Çift Raylı Asansör", avgSetupTime: "25–35 Dk" },
      { neighborhood: "Burgaz & Altıntaş", buildingProfile: "5–10 Katlı Yazlık/Kışlık Siteler", streetAndRuleConstraint: "Site otopark girişi & balkon tente açısı", recommendedEquipment: "38–45m Teleskopik Mobil Asansör", avgSetupTime: "25–30 Dk" },
      { neighborhood: "Bademli & Çağrışan", buildingProfile: "2–4 Katlı Dubleks/Tripleks Villalar", streetAndRuleConstraint: "Dar iç merdiven + geniş bahçe/havuz payı", recommendedEquipment: "Yüksek Yatay Uzanımlı Teleskopik Asansör", avgSetupTime: "20–30 Dk" },
      { neighborhood: "Halitpaşa & Ömerbey", buildingProfile: "5–9 Katlı Merkez Apartmanları", streetAndRuleConstraint: "Merkez trafik yoğunluğu & dar park cebi", recommendedEquipment: "32–38m Kompakt Mobil Eşya Asansörü", avgSetupTime: "20–25 Dk" },
      { neighborhood: "Yeni Mahalle & Mütareke", buildingProfile: "6–11 Katlı Yeni Konut Siteleri", streetAndRuleConstraint: "Yokuşlu zemin + bina asansörü yük yasağı", recommendedEquipment: "4 Hidrolik Ayaklı 45m Mobil Asansör", avgSetupTime: "25–35 Dk" },
    ],
  },
  gursu: {
    districtSlug: "gursu",
    districtName: "Gürsu",
    operationalSummary:
      "Gürsu'da Kurtuluş, Yenidoğan ve Zafer mahallelerindeki yeni yüksek katlı apartmanlar, Gürsu TOKİ konutları ve Gürsu OSB'deki işletmeler için hem saatlik dış cephe asansörü hem de marangozlu anahtar teslim evden eve nakliyat hizmeti sağlıyoruz.",
    capacityAndRuleNote:
      "Şehir dışından Gürsu'ya yük getiren nakliye kamyonlarına 25–30 dakika içinde operatörlü saatlik mobil asansör desteği verilir.",
    photos: [
      {
        src: "/images/references/bursa-mobil-asansor-kiralama-referans-1.jpg",
        alt: "Gürsu Yenidoğan ve Kurtuluş Mahallesi kiralık dış cephe asansörü",
        title: "Kurtuluş & Yenidoğan Yüksek Kat Kurulumu",
        caption: "Yeni apartmanlarda bina içi asansörü yormadan 15. kata kadar seri eşya çıkarımı.",
      },
      {
        src: "/images/references/bursa-asansorlu-nakliyat-uygulamalari-referans-4.jpg",
        alt: "Gürsu TOKİ asansörlü evden eve nakliyat ve mobilya taşıma",
        title: "Gürsu TOKİ & Zafer Mahallesi Ev Taşıma",
        caption: "Marangozlu mobilya kurulumu, balonlu ambalaj ve dış cephe asansörlü tam paket nakliyat.",
      },
      {
        src: "/images/references/gece-asansorlu-tasimacilik-bursa-referans-2.jpg",
        alt: "Gürsu OSB ve şantiye malzeme çıkarma asansörü",
        title: "Gürsu OSB & Ticari Kat Yüklemesi",
        caption: "Ofis ekipmanı, beyaz eşya bayileri ve tadilat malzemeleri için saatlik/günlük kiralama.",
      },
    ],
    neighborhoodMatrix: [
      { neighborhood: "Kurtuluş & İstiklal", buildingProfile: "5–10 Katlı Merkez Apartmanları", streetAndRuleConstraint: "Cadde üstü park alanı & balkon yanaşması", recommendedEquipment: "32–42m Mobil Eşya Taşıma Asansörü", avgSetupTime: "20–25 Dk" },
      { neighborhood: "Yenidoğan & Zafer", buildingProfile: "6–12 Katlı Yeni Konut Blokları", streetAndRuleConstraint: "Sıfır bina içi asansör koruma kuralı", recommendedEquipment: "45m Teleskopik Dış Cephe Asansörü", avgSetupTime: "25–30 Dk" },
      { neighborhood: "Gürsu TOKİ Konutları", buildingProfile: "8–15 Katlı Çok Bloklu Siteler", streetAndRuleConstraint: "Blok önü yürüme yolu mesafesi & rüzgar", recommendedEquipment: "45–50m Yüksek Erişimli Mobil Asansör", avgSetupTime: "30–35 Dk" },
      { neighborhood: "Gürsu OSB & Ticari Aks", buildingProfile: "2–5 Katlı İdari Bina & Showroom", streetAndRuleConstraint: "Paletli/hacimli ofis ve yapı malzemesi", recommendedEquipment: "400 kg Kapasiteli Seri Transfer Asansörü", avgSetupTime: "15–20 Dk" },
    ],
  },
  gemlik: {
    districtSlug: "gemlik",
    districtName: "Gemlik",
    operationalSummary:
      "Gemlik merkezdeki Eşref Dinçer, Hisar ve Dr. Ziya Kaya mahallelerinin eğimli yeni deprem yönetmeliği siteleri ile Kumla ve Kurşunlu sahil hattındaki dar balkonlu yazlık apartmanlarda 4 noktalı hidrolik denge sistemli mobil asansörlerimizle 7/24 hizmet veriyoruz.",
    capacityAndRuleNote:
      "Kumla ve Kurşunlu yazlık sezon açılış/kapanış dönemlerinde hem parça eşya hem komple ev taşıma talepleri yoğunlaştığından hafta sonu için erken randevu önerilir.",
    photos: [
      {
        src: "/images/references/yuksek-kat-esya-tasima-asansoru-referans-3.jpg",
        alt: "Gemlik Eşref Dinçer ve Hisar Mahallesi yüksek kat kiralık asansör",
        title: "Hisar & Eşref Dinçer Yamaç Siteleri",
        caption: "Gemlik'in yeni yamaç konutlarında hidrolik denge ayaklarıyla 12. kata güvenli erişim.",
      },
      {
        src: "/images/references/bursa-asansorlu-nakliyat-uygulamalari-referans-4.jpg",
        alt: "Gemlik Kumla ve Kurşunlu sahil asansörlü evden eve nakliyat",
        title: "Kumla & Kurşunlu Sahil Ev Taşımacılığı",
        caption: "Dar yazlık apartman merdivenlerine girmeden doğrudan balkondan kapalı kasa kamyona yükleme.",
      },
      {
        src: "/images/references/bursa-mobil-asansor-kiralama-referans-1.jpg",
        alt: "Gemlik Cumhuriyet Mahallesi saatlik dış cephe eşya asansörü",
        title: "Cumhuriyet & Umurbey Saatlik Kurulum",
        caption: "Mobilya, beyaz eşya ve cam balkon çıkarımı için operatör dahil hızlı kiralama.",
      },
    ],
    neighborhoodMatrix: [
      { neighborhood: "Eşref Dinçer & Hisar", buildingProfile: "6–12 Katlı Yeni Yamaç Siteleri", streetAndRuleConstraint: "Eğimli sokak + site içi bina asansörü yasağı", recommendedEquipment: "4 Hidrolik Ayaklı 45m Teleskopik Asansör", avgSetupTime: "25–35 Dk" },
      { neighborhood: "Cumhuriyet & Yeni Mahalle", buildingProfile: "6–10 Katlı Deniz Manzaralı Bloklar", streetAndRuleConstraint: "Körfez rüzgarı + otopark yanaşma açısı", recommendedEquipment: "38–45m Rüzgar Sensörlü Mobil Asansör", avgSetupTime: "25–30 Dk" },
      { neighborhood: "Kumla (Küçükkumla) Sahil", buildingProfile: "4–8 Katlı Yazlık/Kışlık Apartmanlar", streetAndRuleConstraint: "Çok dar bina içi merdiven & yaz trafiği", recommendedEquipment: "3.5 Ton Kompakt Sahil Hattı Asansörü", avgSetupTime: "20–25 Dk" },
      { neighborhood: "Kurşunlu & Gençali", buildingProfile: "3–6 Katlı Sahil Siteleri & Dubleks", streetAndRuleConstraint: "Bahçe mesafesi & balkon korkuluk hizası", recommendedEquipment: "32–38m Yatay Uzanımlı Eşya Asansörü", avgSetupTime: "20–25 Dk" },
      { neighborhood: "Dr. Ziya Kaya, Hamidiye & Umurbey", buildingProfile: "4–8 Katlı Merkez & Yamaç Yapıları", streetAndRuleConstraint: "Dar cadde park cebi & elektrik teli kontrolü", recommendedEquipment: "Kompakt Şasili Mobil Dış Cephe Asansörü", avgSetupTime: "15–25 Dk" },
    ],
  },
};
