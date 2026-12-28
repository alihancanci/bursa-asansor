export interface DistrictFaqItem {
  q: string;
  a: string;
}

const PRIORITY_DISTRICTS = ["nilufer", "yildirim", "mudanya", "osmangazi", "gursu", "gemlik"];
const DISTRICT_SEARCH_SERVICES = [
  "kiralik-asansor",
  "kiralik-asansor-fiyatlari",
  "evden-eve-nakliyat",
  "evden-eve-asansorlu-nakliyat",
  "saatlik-asansor-kiralama",
];

export function getDistrictFaqs(
  districtSlug: string,
  districtName: string,
  serviceSlug: string,
  fallbackFaqs: DistrictFaqItem[] = []
): DistrictFaqItem[] {
  const hasDistrictSearchContent =
    PRIORITY_DISTRICTS.includes(districtSlug) && DISTRICT_SEARCH_SERVICES.includes(serviceSlug);

  if (districtSlug === "bursa-merkez" && serviceSlug === "kiralik-asansor-fiyatlari") {
    return [
      {
        q: "2027 Bursa kiralık asansör ve eşya taşıma asansörü fiyatları neye göre hesaplanır?",
        a: "Bursa Kiralık Asansör CNC'de fiyat; kurulum yapılacak kat yüksekliği (2. kattan 15. kata kadar), kullanım süresi (tek parça, saatlik, yarım gün veya tam gün), hizmet verilecek ilçe ve taşınacak yük türüne göre belirlenir. Adres ve kat bilgisini 0505 608 07 00 WhatsApp hattından paylaştığınızda 5 dakikada net fiyat verilir.",
      },
      {
        q: "Mobil asansör kiralama fiyatına operatör ve kurulum dahil mi?",
        a: "Evet. Tüm saatlik ve günlük kiralamalarımızda deneyimli operatörümüz, aracın adrese gelmesi, 4 noktalı hidrolik denge kurulumu ve yakıt fiyata dahildir; iş bitiminde sürpriz ek ücret talep edilmez.",
      },
      {
        q: "Sadece tek parça koltuk, buzdolabı veya cam balkon için saatlik asansör kiralanabilir mi?",
        a: "Evet. Komple ev taşıma dışında merdivenden dönmeyen beyaz eşya, L koltuk, masif masa, çelik kapı, cam balkon ve parke/seramik çıkarımı için ekonomik tek seferlik veya saatlik kiralama yapıyoruz.",
      },
      {
        q: "Şehir dışından Bursa'ya gelen nakliye firmalarına saatlik asansör veriyor musunuz?",
        a: "Evet. Bursa dışından Nilüfer, Mudanya, Osmangazi, Yıldırım, Gürsu veya Gemlik'e yük getiren tüm nakliye firmalarına 7/24 operatör dahil saatlik mobil asansör desteği sağlıyoruz.",
      },
    ];
  }

  if (districtSlug === "mudanya" && serviceSlug === "evden-eve-nakliyat") {
    return [
      {
        q: "Mudanya evden eve nakliyat fiyatları 2027 yılında nasıl hesaplanır?",
        a: "Bursa Kiralık Asansör CNC olarak taşınacak dairenin veya villanın oda sayısı (1+1, 2+1, 3+1, 4+1), alınacak ve bırakılacak mahalleler (Güzelyalı, Bademli, Halitpaşa, Ömerbey vb.), kat durumu, dış cephe asansörü kurulumu ve marangoz/ambalaj kapsamına göre ücretsiz ekspertiz sonrası net ve sabit fiyat veriyoruz.",
      },
      {
        q: "Güzelyalı ve Bademli'deki sitelerde dış cephe asansörüyle ev taşıyor musunuz?",
        a: "Evet. Güzelyalı sahil sitelerinde bina asansörünü kullanmadan 15. kata kadar dış cepheden yükleme yapıyoruz. Bademli ve Çağrışan'daki bahçeli villalarda ise yatay erişimli teleskopik asansörümüzle bahçe duvarı mesafesini aşarak balkon ve teraslara doğrudan ulaşıyoruz.",
      },
      {
        q: "Mudanya'dan Bursa merkeze (Nilüfer, Osmangazi) veya şehir dışına nakliyat var mı?",
        a: "Evet. Mudanya içi taşınmaların yanı sıra Mudanya – Nilüfer – Osmangazi – Yıldırım arası ve şehirler arası marangozlu evden eve nakliyat hizmeti sunuyoruz. 7/24 bilgi için: 0505 608 07 00.",
      },
      {
        q: "Eşyaların paketlenmesi ve mobilya söküm-kurulumu hizmete dahil mi?",
        a: "Anahtar teslim Mudanya evden eve nakliyat paketimizde tüm mobilyaların marangozumuz tarafından sökülüp yeni adreste kurulması, beyaz eşya ve koltukların balonlu patpat naylonla ambalajlanması fiyata dahildir.",
      },
    ];
  }

  if (
    districtSlug === "mudanya" &&
    (serviceSlug === "kiralik-asansor" ||
      serviceSlug === "saatlik-asansor-kiralama" ||
      serviceSlug === "kiralik-asansor-fiyatlari")
  ) {
    return [
      {
        q: "Mudanya'da kiralık asansör kaçıncı kata kadar çıkıyor?",
        a: "Bursa Kiralık Asansör CNC'nin Mudanya ve Güzelyalı'da hizmet veren teleskopik mobil asansör filosu 2. kattan 15. kata (yaklaşık 45–50 metre yüksekliğe) ve 400 kg sepet kapasitesine kadar güvenli kurulum sağlamaktadır.",
      },
      {
        q: "Mudanya saatlik asansör kiralama ücretine operatör dahil mi?",
        a: "Evet. Saatlik veya günlük tüm mobil asansör kiralamalarımızda makineyi kullanan deneyimli uzman operatörümüz fiyata dahildir; kurulum 20–30 dakikada tamamlanır.",
      },
      {
        q: "Güzelyalı ve Mudanya sahilinde rüzgarlı (poyraz) havalarda asansör kurulur mu?",
        a: "Araçlarımızda rüzgar hızı kontrolü ve 4 noktalı hidrolik denge ayakları bulunur. Güvenli rüzgar limitleri dahilinde çelik ray sistemi balkona sabitlenerek sarsıntısız taşıma yapılır.",
      },
      {
        q: "Sadece tek parça koltuk, beyaz eşya, cam balkon veya inşaat malzemesi için asansör çağırabilir miyim?",
        a: "Evet. Komple ev taşıma dışında merdivenden sığmayan büyük mobilyalar, beyaz eşyalar, cam balkon panelleri, parke, seramik ve tadilat malzemeleri için 7/24 (0505 608 07 00) saatlik kiralama yapabilirsiniz.",
      },
    ];
  }

  if (districtSlug === "nilufer" && hasDistrictSearchContent) {
    if (serviceSlug === "kiralik-asansor-fiyatlari") {
      return [
        {
          q: "Nilüfer kiralık asansör fiyatı neye göre belirlenir?",
          a: "Bursa Kiralık Asansör CNC'de ücret mesafeye (Özlüce, Balat, Görükle, Ataevler, Kayapa vb.), çalışma süresine ve kurulacak kata (2–15. kat) göre değişir. Ücretsiz ekspertiz/keşif veya 0505 608 07 00 üzerinden cephe fotoğrafı ile net teklif veriyoruz.",
        },
        {
          q: "Nilüfer asansör kiralamada operatör ve taşıma ekibi fiyata dahil mi?",
          a: "Deneyimli operatör tüm asansör kiralamalarına dahildir. İhtiyaca göre yükleme/taşıma personeli ve kapalı kasa nakliye aracı da sağlayabiliriz.",
        },
        {
          q: "Nilüfer'de saatlik ve günlük asansör kiralama var mı?",
          a: "Evet. Mobil asansör saatlik veya günlük kiralanabilir. Komple evden eve taşıma için taşınmanın kapsamına göre ayrıca sabit fiyat teklifi hazırlıyoruz.",
        },
      ];
    }
    if (serviceSlug === "evden-eve-nakliyat") {
      return [
        {
          q: "Nilüfer evden eve nakliyat fiyatı neye göre belirlenir?",
          a: "Dairenin oda sayısı ve eşya hacmi (1+1, 2+1, 3+1, 4+1), eski ve yeni adresin kat durumu, iki adres arası mesafe, site otopark/peyzaj yanaşma koşulları ile marangoz, çift kat ambalaj ve dış cephe asansörü kapsamı birlikte değerlendirilir. Bursa Kiralık Asansör CNC olarak ücretsiz keşif veya WhatsApp ön değerlendirmesi sonrası değişmeyen sabit fiyat sunuyoruz.",
        },
        {
          q: "Özlüce, Balat ve 23 Nisan sitelerinde dış cephe asansörü kurulabilir mi?",
          a: "Evet. Site yönetiminin izin verdiği çalışma saatlerine uyarak, otopark giriş yüksekliği ve peyzaj mesafesini önceden kontrol ediyor; uygun cephelerde 15. kata kadar bina içi yolcu asansörünü kullanmadan doğrudan balkondan taşıma yapıyoruz.",
        },
        {
          q: "Taşıma personeli, marangoz ve nakliye aracı sağlıyor musunuz?",
          a: "Evet. Nilüfer komple evden eve nakliyat hizmetimizde kapalı çelik kasa nakliye kamyonu, çift kat patpat ambalajlı taşıma ekibi, mobilya söküm-kurulum marangozu ve mobil dış cephe asansörü tek paket halinde sağlanır. 7/24 iletişim: 0505 608 07 00.",
        },
      ];
    }
    return [
      {
        q: "Nilüfer'de asansör saatlik ve günlük kiralanıyor mu?",
        a: "Evet. Bursa Kiralık Asansör CNC olarak Nilüfer'in tüm mahallelerinde (Özlüce, Balat, Görükle, Beşevler, Ataevler, Kayapa) 7/24 saatlik ve günlük kiralama yapıyoruz; operatör kiralamaya dahildir.",
      },
      {
        q: "Nilüfer kiralık asansör kaçıncı kata kadar ulaşır?",
        a: "Teleskopik hidrolik mobil asansörlerimiz 2. kattan 15. kata (45–50 metre) kadar erişir; bina cephesi ve kurulum alanı önceden ücretsiz değerlendirilir.",
      },
      {
        q: "Taşıma personeli ve araç da sağlayabilir misiniz?",
        a: "İhtiyaca göre yükleme/taşıma personeli ve nakliye aracı da sağlayabiliyoruz. Evden eve taşıma için ayrıca taşınmanın kapsamına göre teklif veriyoruz. Bilgi için: 0505 608 07 00.",
      },
    ];
  }

  if (districtSlug === "osmangazi" && hasDistrictSearchContent) {
    if (serviceSlug === "evden-eve-nakliyat") {
      return [
        {
          q: "Osmangazi evden eve nakliyat fiyatı nasıl belirlenir?",
          a: "Bursa Kiralık Asansör CNC olarak Hamitler, Yunuseli, Emek, Çekirge ve Demirtaş dahil tüm mahallelerde eşya yoğunluğu, iki adres arası mesafe, kat yüksekliği ve asansör ihtiyacına göre ücretsiz keşif sonrası net fiyat veriyoruz.",
        },
        {
          q: "Osmangazi'nin dar sokaklarında asansörlü ev taşıma yapılabilir mi?",
          a: "Evet. Bitişik nizam apartmanların ve dar sokakların bulunduğu Çekirge, Altıparmak ve Dikkaldırım gibi bölgelerde kompakt şasili mobil asansörlerimizle kurulum uygunluğunu önceden kontrol edip güvenle taşıma yapıyoruz.",
        },
        {
          q: "Osmangazi ev taşımada marangoz ve ambalajlama dahil mi?",
          a: "Komple evden eve nakliyat paketimizde mobilya söküm-kurulumu, beyaz eşya bağlantıları ve balonlu naylon ambalajlama uzman ekibimiz tarafından yapılır. 7/24 bilgi: 0505 608 07 00.",
        },
      ];
    }
    return [
      {
        q: "Osmangazi'de dar sokaklara ve yüksek katlı sitelere kiralık asansör kurulur mu?",
        a: "Evet. Bursa Kiralık Asansör CNC olarak Hamitler, Yunuseli ve Demirtaş'taki yüksek sitelerde 15. kata kadar (45–50m), Çekirge ve Dikkaldırım gibi dar sokaklarda ise kompakt mobil asansörlerimizle kurulum yapıyoruz.",
      },
      {
        q: "Osmangazi kiralık asansör fiyatına operatör dahil mi?",
        a: "Evet. Saatlik ve günlük tüm kiralamalarda deneyimli operatörümüz ve kurulum fiyata dahildir. Cephe fotoğrafını 0505 608 07 00 WhatsApp hattına göndererek 5 dakikada teklif alabilirsiniz.",
      },
      {
        q: "Osmangazi'de tadilat malzemesi, moloz veya tek parça mobilya için saatlik asansör kiralanabilir mi?",
        a: "Evet. Ev taşımacılığı dışında alçıpan, seramik, parke, cam balkon, beyaz eşya ve çuvallı moloz indirme işleri için 7/24 saatlik kiralama yapıyoruz.",
      },
    ];
  }

  if (districtSlug === "yildirim" && hasDistrictSearchContent) {
    if (serviceSlug === "evden-eve-nakliyat") {
      return [
        {
          q: "Yıldırım evden eve nakliyat fiyatları 2027 yılında nasıl belirlenir?",
          a: "Bursa Kiralık Asansör CNC olarak dairenin oda sayısı (1+1, 2+1, 3+1, 4+1), eski ve yeni adresin kat yüksekliği, iki adres arasındaki mesafe (Millet, Erikli, Mesken, Teleferik, Ertuğrulgazi vb.), marangoz/ambalaj kapsamı ve dış cephe asansörü veya dar sokak kamyonet aktarması ihtiyacına göre ücretsiz keşif sonrası sabit fiyat sunuyoruz.",
        },
        {
          q: "Yıldırım'ın eğimli ve dar sokaklarında (Teleferik, Mollaarap, Emirsultan) ev taşıma nasıl yapılır?",
          a: "Dik yokuşlu sokaklarda 4 bağımsız hidrolik terazi ayağı ile mobil asansörümüzü tam dengeye alarak 15. kata kadar dış cepheden taşıma yapıyoruz. Büyük nakliye kamyonunun giremediği çok dar ara sokaklarda ise eşyalarınızı küçük boy kapalı kasa kamyonetimizle güvenle aktarıyoruz.",
        },
        {
          q: "Yıldırım evden eve nakliyat paketine mobilya söküm-kurulumu ve ambalajlama dahil mi?",
          a: "Evet. Anahtar teslim Yıldırım nakliye paketimizde gardırop, yatak odası ve yemek masalarının marangozumuzca sökülüp yeni evde kurulması, beyaz eşya ve koltukların çift kat balonlu patpat naylonla ambalajlanması fiyata dahildir.",
        },
        {
          q: "Evden eve nakliyat ile sadece kiralık asansör aynı hizmet mi?",
          a: "Hayır. Yalnızca operatörlü asansör kiralama sadece dış cephe makinesini ve operatörü kapsar. Komple Yıldırım evden eve nakliyat hizmetimizde ise kapalı çelik kasa kamyon, çift kat ambalajlama, usta marangoz, taşıma ekibi ve mobil asansör tek paket olarak sunulur. Bilgi: 0505 608 07 00.",
        },
      ];
    }
    return [
      {
        q: "Yıldırım'da dik yokuşlu sokaklarda mobil asansör kurulabilir mi?",
        a: "Evet. Bursa Kiralık Asansör CNC araçlarındaki 4 bağımsız hidrolik denge ayağı sayesinde Teleferik, Mesken, Yeşilyayla ve Ertuğrulgazi gibi eğimli sokaklarda teraziye alınarak güvenli kurulum yapılır.",
      },
      {
        q: "Yıldırım kiralık asansör kaçıncı kata kadar çıkar ve operatör dahil mi?",
        a: "Millet Mahallesi ve Erikli başta olmak üzere tüm Yıldırım mahallelerinde 15. kata (45–50 metre) kadar operatör dahil 7/24 saatlik ve günlük kiralama hizmeti veriyoruz.",
      },
      {
        q: "Yıldırım saatlik asansör kiralama fiyatı nasıl öğrenilir?",
        a: "Mahalle, kat, taşınacak yük ve bina cephesi fotoğrafını 0505 608 07 00 WhatsApp hattından ileterek ücretsiz uygunluk kontrolü ve net fiyat teklifi alabilirsiniz.",
      },
    ];
  }

  if (districtSlug === "gursu" && hasDistrictSearchContent) {
    if (serviceSlug === "evden-eve-nakliyat") {
      return [
        {
          q: "Gürsu evden eve nakliyat fiyatları nasıl belirlenir?",
          a: "Bursa Kiralık Asansör CNC olarak Kurtuluş, Yenidoğan, Zafer, İstiklal ve Gürsu TOKİ konutlarında oda sayısı, kat yüksekliği, asansör kurulumu ve mesafe bilgilerine göre ücretsiz keşif sonrası net teklif sunuyoruz.",
        },
        {
          q: "Gürsu'daki yeni apartman ve TOKİ binalarında dış cephe asansörü kurulur mu?",
          a: "Evet. Yeni binalarda bina içi asansöre zarar vermeden 15. kata kadar dış cephe mobil asansörümüzle balkon veya pencereden hızlı ve güvenli ev taşıması gerçekleştiriyoruz.",
        },
        {
          q: "Gürsu'dan Bursa merkez ilçelere veya şehir dışına taşıma yapıyor musunuz?",
          a: "Evet. Gürsu içi taşımaların yanı sıra Yıldırım, Osmangazi, Nilüfer ve şehirler arası marangozlu, ambalajlı evden eve nakliyat hizmeti veriyoruz. 7/24 hat: 0505 608 07 00.",
        },
      ];
    }
    return [
      {
        q: "Gürsu'da hangi mahallelere kiralık asansör gönderiyorsunuz?",
        a: "Bursa Kiralık Asansör CNC olarak Kurtuluş, Yenidoğan, Zafer, İstiklal, Adaköy, Gürsu TOKİ ve Gürsu OSB dahil tüm bölgelere 7/24 operatörlü mobil asansör gönderiyoruz.",
      },
      {
        q: "Gürsu kiralık asansör ücretine operatör ve kurulum dahil mi?",
        a: "Evet. Tüm saatlik ve günlük kiralamalarda deneyimli operatörümüz ve 15. kata kadar kurulum ücrete dahildir.",
      },
      {
        q: "Gürsu'da çeyiz, mobilya veya inşaat malzemesi için saatlik asansör kiralanabilir mi?",
        a: "Evet. Kısa süreli mobilya, beyaz eşya, cam balkon, parke ve şantiye malzemesi çıkarımı için 0505 608 07 00 üzerinden ekonomik saatlik kiralama yapabilirsiniz.",
      },
    ];
  }

  if (districtSlug === "gemlik" && hasDistrictSearchContent) {
    if (serviceSlug === "evden-eve-nakliyat") {
      return [
        {
          q: "Gemlik evden eve nakliyat fiyatları 2027 yılında nasıl hesaplanır?",
          a: "Bursa Kiralık Asansör CNC olarak Gemlik merkez, Kumla, Kurşunlu, Hisar, Umurbey ve Eşref Dinçer mahallelerinde oda sayısı, kat durumu, mesafe ve asansör ihtiyacına göre ücretsiz keşif sonrası sabit fiyat veriyoruz.",
        },
        {
          q: "Kumla ve Kurşunlu'daki yazlık veya sahil sitelerinde asansörlü taşıma yapıyor musunuz?",
          a: "Evet. Kumla ve Kurşunlu sahil hattındaki çok katlı apartmanlarda 15. kata kadar dış cephe asansörü kurarak dar merdivenlere girmeden hızlı ve hasarsız taşıma sağlıyoruz.",
        },
        {
          q: "Gemlik'ten Bursa merkeze (Nilüfer, Osmangazi) nakliyat hizmetiniz var mı?",
          a: "Evet. Gemlik içi ve Gemlik – Bursa merkez arası marangozlu, ambalajlı evden eve nakliyat ve parça eşya taşıma hizmeti sunuyoruz. 7/24 iletişim: 0505 608 07 00.",
        },
      ];
    }
    return [
      {
        q: "Gemlik ve Kumla'da kiralık asansör kaçıncı kata kadar ulaşır?",
        a: "Bursa Kiralık Asansör CNC filomuzdaki hidrolik teleskopik mobil asansörler Gemlik merkez, Kumla, Kurşunlu ve Hisar'da 2. kattan 15. kata (45–50 metre) kadar güvenle kurulum sağlar.",
      },
      {
        q: "Gemlik saatlik asansör kiralama ücretine operatör dahil mi?",
        a: "Evet. Saatlik ve günlük tüm kiralamalarda deneyimli operatörümüz ve 4 noktalı hidrolik denge kurulumu fiyata dahildir.",
      },
      {
        q: "Gemlik'te fiyat teklifi ve uygunluk kontrolü nasıl yapılır?",
        a: "Mahalle, kat yüksekliği, taşınacak yük ve mümkünse bina cephesi fotoğrafını 0505 608 07 00 WhatsApp hattından göndererek 5 dakikada net fiyat alabilirsiniz.",
      },
    ];
  }

  if (!hasDistrictSearchContent) {
    return fallbackFaqs;
  }

  if (serviceSlug === "kiralik-asansor-fiyatlari") {
    return [
      {
        q: `${districtName} kiralık asansör fiyatı neye göre hesaplanır?`,
        a: "Konum, kat, cephe ve kurulum koşulları, yükün türü ve miktarı ile kullanım süresi değerlendirilir.",
      },
      {
        q: "Fiyat teklifi için hangi bilgileri paylaşmalıyım?",
        a: "Mahalle veya adres, kat, yük bilgisi, tahmini süre ve talep edilen tarihi 0505 608 07 00 üzerinden iletin. Cephe fotoğrafı ön değerlendirmeyi kolaylaştırır.",
      },
      {
        q: "Saatlik asansör kiralama seçeneği var mı?",
        a: "Evet. İşin kapsamını ve tahmini süreyi iletip saatlik veya günlük kullanım seçenekleri için teklif alabilirsiniz.",
      },
    ];
  }

  if (serviceSlug === "evden-eve-nakliyat") {
    return [
      {
        q: `${districtName} evden eve nakliyat fiyatı neye göre belirlenir?`,
        a: "Eşya miktarı, iki adresin mesafesi, katlar, erişim koşulları, paketleme ve montaj ihtiyaçları birlikte değerlendirilir.",
      },
      {
        q: "Teklif almak için hangi bilgileri paylaşmalıyım?",
        a: "Alınacak ve bırakılacak adresleri, katları, eşya listesini veya fotoğraflarını ve taşınma tarihini paylaşın.",
      },
      {
        q: "Ev taşımada dış cephe asansörü kullanılabilir mi?",
        a: "Cephe erişimi, aracın duracağı alan ve çevredeki engeller uygunsa 15. kata kadar dış cephe asansörü kurulabilir.",
      },
    ];
  }

  if (serviceSlug === "evden-eve-asansorlu-nakliyat") {
    return [
      {
        q: "Asansörlü nakliyat her binada yapılabilir mi?",
        a: "Binanın cephesi, aracın kurulum alanı, balkon veya pencere erişimi ve çevredeki engeller önceden değerlendirilir.",
      },
      {
        q: "Fiyat teklifi için ne göndermeliyim?",
        a: "Mahalle veya adres, kat, taşınacak yükün türü ve miktarı, tarih ve cephe/sokak fotoğrafı paylaşın.",
      },
      {
        q: "Asansörlü nakliyat komple ev taşıma mıdır?",
        a: "İhtiyaca göre yalnızca operatörlü mobil asansör kiralayabilir veya araç, taşıma personeli ve marangoz dahil komple ev taşıma talep edebilirsiniz.",
      },
    ];
  }

  if (serviceSlug === "saatlik-asansor-kiralama") {
    return [
      {
        q: "Saatlik kiralama süresi ve ücreti nasıl belirlenir?",
        a: "Tahmini çalışma süresi, kat yüksekliği ve işin kapsamı paylaşılınca net fiyat ve kurulum bilgisi verilir.",
      },
      {
        q: "Saatlik asansör her adreste kurulabilir mi?",
        a: "Aracın duracağı alan, cephe erişimi ve çevredeki engeller cephe fotoğrafı veya ücretsiz keşifle önceden kontrol edilir.",
      },
      {
        q: "Teklif için hangi bilgileri paylaşmalıyım?",
        a: "Konum, kat, yük türü ve miktarı, tahmini süre, tarih ve varsa cephe fotoğrafını 0505 608 07 00 üzerinden iletin.",
      },
    ];
  }

  return [
    {
      q: "Mobil asansör her binaya kurulabilir mi?",
      a: "Binanın cephesine erişim, aracın durabileceği alan ve çevredeki engeller önceden kontrol edilir.",
    },
    {
      q: "Kiralık asansör fiyatı için hangi bilgiler gerekli?",
      a: "Adres veya mahalle, kat, yükün türü ve miktarı, tahmini kullanım süresi ve planlanan tarih fiyat değerlendirmesine yardımcı olur.",
    },
    {
      q: "Teklif almak için cephe fotoğrafı gönderebilir miyim?",
      a: "Evet. Sokak ve bina cephesinin güncel fotoğrafı kurulum uygunluğunu önceden değerlendirmeye yardımcı olur.",
    },
  ];
}
