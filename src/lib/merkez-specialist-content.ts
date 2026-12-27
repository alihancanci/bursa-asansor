export interface MerkezSpecialistEntry {
  h1Main: string;
  h1Subtitle: string;
  heroLead: string;
  htmlContent: string;
}

export const MERKEZ_SPECIALIST_CONTENT: Record<string, MerkezSpecialistEntry> = {
  "saatlik-asansor-kiralama": {
    h1Main: "Saatlik Asansör Kiralama",
    h1Subtitle: "Bursa Geneli 2. – 15. Kat Operatörlü Hızlı Kurulum",
    heroLead:
      "Tek parça eşya çıkarımı, kendi aracıyla taşınan aileler ve Bursa dışından gelen nakliye firmaları için 25 dakikada kurulan, operatör dahil saatlik dış cephe asansörü.",
    htmlContent: `
      <p><strong>Bursa saatlik asansör kiralama</strong> hizmetimiz; komple nakliye paketi satın almak zorunda kalmadan yalnızca dış cephe yükleme veya indirme ihtiyacı olan bireysel müşteriler, esnaflar ve meslektaş nakliyeciler için tasarlanmıştır. Deneyimli operatörümüz aracı adresinize getirir, 20–30 dakika içinde balkon veya uygun pencereye kurar ve işiniz bittiği anda ek ücret çıkarmadan süreci tamamlar.</p>
      <h2>Bursa'da Saatlik Mobil Asansör Hangi Durumlarda Kiralanır?</h2>
      <ul>
        <li><strong>Şehir Dışından Bursa'ya Gelen Nakliye Araçları:</strong> İstanbul, Ankara, İzmir ve diğer illerden Bursa'ya ev eşyası getiren nakliye ekiplerine Nilüfer, Osmangazi, Yıldırım, Mudanya, Gürsu ve Gemlik'te dakik operatörlü asansör desteği sağlıyoruz.</li>
        <li><strong>Kendi Aracıyla Taşınanlar:</strong> Kamyonunu ve taşıma ekibini kendi ayarlayan müşterilerimiz, dar merdivenlerde eşya hasarını önlemek ve yükleme süresini 1–2 saate indirmek için saatlik kiralama yapar.</li>
        <li><strong>Tek Parça Ağır Eşya &amp; Usta Teslimatları:</strong> Bina içi asansöre veya merdiven dönüşüne sığmayan koltuk takımı, buzdolabı, cam balkon, çelik kapı ve tadilat malzemeleri tek seferlik/saatlik tarifeyle çıkarılır.</li>
      </ul>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Kiralama Tipi</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Erişim &amp; Kapasite</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Ortalama Süre</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Fiyatlandırma</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">Tek Parça / Eşya Çıkarma</td>
              <td class="p-3">2. – 15. Kat (400 kg sepet)</td>
              <td class="p-3">30 – 60 Dakika</td>
              <td class="p-3">Operatör Dahil Tek Sefer Tarifesi</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">1+1 / 2+1 / 3+1 Kamyon Yükleme-İndirme</td>
              <td class="p-3">2. – 15. Kat (45–50m bom)</td>
              <td class="p-3">1 – 3 Saat</td>
              <td class="p-3">Saatlik Sabit Operatörlü Tarife</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Yarım Gün / Günlük Esnaf &amp; Şantiye</td>
              <td class="p-3">2. – 15. Kat Kesintisiz</td>
              <td class="p-3">4 – 8 Saat</td>
              <td class="p-3">İndirimli B2B Mesai Tarifesi</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Genel ekipman parkurumuz için <a href="/" class="text-primary font-semibold hover:underline">Bursa kiralık asansör</a> ana sayfamızı, ücretlendirme kriterleri için <a href="/bursa-merkez-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Bursa kiralık asansör fiyatları</a> rehberimizi, ilçe bazlı hızlı ekipler için <a href="/nilufer-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Nilüfer saatlik asansör kiralama</a> ve <a href="/osmangazi-saatlik-asansor-kiralama" class="text-primary font-semibold hover:underline">Osmangazi saatlik asansör kiralama</a> sayfalarımızı inceleyebilirsiniz.</p>
    `,
  },

  "insaat-cephe-asansoru": {
    h1Main: "İnşaat Cephe Asansörü Kiralama",
    h1Subtitle: "Saatlik, Günlük ve Haftalık Şantiye Mobil Asansörü",
    heroLead:
      "Bursa'daki müteahhitler, dış cephe ve tadilat firmaları için sabit iskele kurulumuna gerek bırakmayan, 15. kata kadar operatörlü mobil şantiye cephe asansörü.",
    htmlContent: `
      <p><strong>Bursa inşaat cephe asansörü</strong> hizmetimiz; sabit kule veya cephe asansörü kurmanın maliyetli ve zaman alıcı olduğu kentsel dönüşüm binalarında, çatı aktarma işlerinde ve çok katlı şantiyelerde hızlı malzeme sevkiyatı sağlar. Sabit kurulum izni veya elektrik panosu bağlantısı gerektirmeden kendi araç üstü hidrolik motoruyla 25 dakikada çalışmaya başlar.</p>
      <h2>Günlük, Haftalık ve Proje Bazlı Şantiye Kiralama Avantajları</h2>
      <ul>
        <li><strong>Sabit Kurulum Maliyeti Yoktur:</strong> Binaya dübel atılmaz, cephe mantolamasına zarar verilmez; iş bitiminde araç toplanıp sahadan ayrılır.</li>
        <li><strong>400 Kg Geniş Sepet Kapasitesi:</strong> Paletli yapı kimyasalları, yalıtım levhaları, çatı kiremitleri, iskele aparatları ve doğrama kasaları tek seferde üst katlara ulaştırılır.</li>
        <li><strong>İSG Kurallarına Uygun Deneyimli Operatör:</strong> Şantiye sahasında makineyi yalnızca deneyimli operatörümüz yönetir; bina önü emniyet şeridi ve denge ayakları standart olarak kurulur.</li>
      </ul>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Şantiye Periyodu</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Uygun İş Kalemi</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Kat Erişimi</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Teklif Modeli</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">Saatlik / Yarım Gün</td>
              <td class="p-3">Tek tır veya kamyon şantiye malzeme boşaltımı</td>
              <td class="p-3">2. – 15. Kat</td>
              <td class="p-3">Operatör + Yakıt Dahil Saatlik</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Tam Gün Şantiye Mesaisi</td>
              <td class="p-3">Çatı aktarma, dış cephe yalıtım ve toplu daire sevkiyatı</td>
              <td class="p-3">2. – 15. Kat (45–50m)</td>
              <td class="p-3">Günlük Sabit Kurumsal Tarife</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Haftalık / Çok Günlü Proje</td>
              <td class="p-3">Site teslim öncesi ince inşaat ve kat dağıtımı</td>
              <td class="p-3">Tüm Bloklar</td>
              <td class="p-3">Proje Bazlı Özel İskontolu Teklif</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>İç mekan yapı malzemeleri için <a href="/bursa-merkez-insaat-malzemesi-tasima-asansoru" class="text-primary font-semibold hover:underline">Bursa inşaat malzemesi taşıma asansörü</a>, yıkım atıkları için <a href="/bursa-merkez-moloz-indirme-asansoru" class="text-primary font-semibold hover:underline">Bursa moloz indirme asansörü</a> ve tüm ekipman detayları için <a href="/" class="text-primary font-semibold hover:underline">Bursa kiralık asansör</a> ana sayfamızı ziyaret edebilirsiniz.</p>
    `,
  },

  "insaat-malzemesi-tasima-asansoru": {
    h1Main: "İnşaat Malzemesi Taşıma Asansörü",
    h1Subtitle: "Alçıpan, Seramik, Parke, Çelik Kapı ve Güneş Paneli Çıkarma",
    heroLead:
      "Bursa genelinde tadilat ustaları ve yapı market sevkiyatları için alçıpan, fayans, parke, mutfak dolabı ve güneş panellerini 15. kata hasarsız çıkaran mobil yük asansörü.",
    htmlContent: `
      <p><strong>Bursa inşaat malzemesi taşıma asansörü</strong> (ustalar arasında bilinen adıyla <strong>kiralık yük asansörü</strong>), ağır ve kırılgan yapı malzemelerinin merdivenlerden sırtta taşınması sırasında oluşan fireyi ve işçilik kaybını ortadan kaldırır. Bir tır veya kamyon dolusu parke, seramik ya da alçıpan, 4–5 işçinin tüm gün uğraşacağı süre yerine 1–2 saat içinde doğrudan ilgili katın balkonuna teslim edilir.</p>
      <h2>Hangi Yapı ve Tadilat Malzemelerini Katlara Çıkarıyoruz?</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Malzeme Grubu</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Örnek Ürünler</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Sepet Güvenlik Önlemi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">Kuru Yapı &amp; Zemin</td>
              <td class="p-3">Geniş boy alçıpan plakalar, laminat parke paketleri, büyük ebat granit ve seramik</td>
              <td class="p-3">Açılır yan kapaklı düz platform + köşe sabitleme</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Ahşap, Kapı &amp; Mutfak</td>
              <td class="p-3">Çelik kapı kasaları, yekpare mutfak tezgahı (çimstone/mermer), banyo ve mutfak dolapları</td>
              <td class="p-3">Çizilme önleyici kauçuk taban + spanzet kemer</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Çatı &amp; Enerji Sistemleri</td>
              <td class="p-3">Güneş paneli (solar panel), çatı membranı, kiremit, ısı pompası ve VRF klima üniteleri</td>
              <td class="p-3">15. kata ve teras parapet üstüne sarsıntısız erişim</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Bağlayıcı &amp; Harç Grubu</td>
              <td class="p-3">Torbalı kum, çimento, şap malzemesi, fayans yapıştırıcısı ve boya kovaları</td>
              <td class="p-3">Sefer başı dengeli ağırlık kontrolü (maks. 400 kg)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Bina içi yolcu asansörlerinin bozulmasını ve site yönetim cezalarını önleyen bu sistemle Nilüfer, Osmangazi, Yıldırım, Mudanya, Gürsu, Gemlik ve İnegöl dahil tüm Bursa'da hizmet veriyoruz. Doğrama işleri için <a href="/bursa-merkez-cam-ve-pencere-tasima-asansoru" class="text-primary font-semibold hover:underline">Bursa cam balkon ve pencere taşıma asansörü</a>, genel kiralama için <a href="/" class="text-primary font-semibold hover:underline">Bursa kiralık asansör</a> sayfamıza bakabilirsiniz.</p>
    `,
  },

  "moloz-indirme-asansoru": {
    h1Main: "Moloz İndirme Asansörü Kiralama",
    h1Subtitle: "Tadilat ve Yıkım Atıklarını Tozsuz & Hızlı İndirme",
    heroLead:
      "Daire ve ofis tadilatlarında apartman merdivenlerini ve bina asansörünü kirletmeden, çuvallı moloz ve söküm atıklarını doğrudan kamyona indiren dış cephe asansörü.",
    htmlContent: `
      <p><strong>Bursa moloz indirme asansörü</strong> hizmetimiz; banyo-mutfak yenileme, duvar kırma ve komple daire tadilatlarında komşularla yaşanan toz, gürültü ve merdiven çizilmesi sorunlarını kökten çözer. Çuvallanmış yıkım atıkları, sökülen eski mutfak dolapları, kapılar, küvetler ve parkeler balkon üzerinden doğrudan bina önündeki moloz kamyonuna veya konteynere indirilir.</p>
      <h2>Tadilatlarda Dış Cepheden Moloz İndirme Kuralları ve Süreci</h2>
      <ul>
        <li><strong>Çuvallı ve Güvenli Yükleme:</strong> Açık dökme moloz yerine dayanıklı moloz çuvalları veya kasalar halinde sepete yükleme yapılarak sokakta toz oluşumu engellenir.</li>
        <li><strong>Çift Yönlü Verim (Moloz İndir + Yeni Malzeme Çıkar):</strong> Aynı saatlik veya günlük kiralama süresi içinde hem yıkım çuvallarını aşağı indirebilir hem de yeni gelen seramik, kum, çimento ve alçıpanları yukarı çıkarabilirsiniz.</li>
        <li><strong>Site Yönetimi Dostu Operasyon:</strong> Özlüce, Balat, Ataevler, Bademli ve Hamitler gibi kuralları sıkı sitelerde ortak koridorlara hiç girilmediği için yönetimden tam onay alır.</li>
      </ul>
      <p>Yeni yapı malzemesi sevkiyatı için <a href="/bursa-merkez-insaat-malzemesi-tasima-asansoru" class="text-primary font-semibold hover:underline">Bursa inşaat malzemesi taşıma asansörü</a>, ücretlendirme detayları için <a href="/bursa-merkez-kiralik-asansor-fiyatlari" class="text-primary font-semibold hover:underline">Bursa kiralık asansör fiyatları</a> ve genel bilgi için <a href="/" class="text-primary font-semibold hover:underline">Bursa kiralık asansör</a> sayfamızı inceleyebilirsiniz.</p>
    `,
  },

  "cam-ve-pencere-tasima-asansoru": {
    h1Main: "Cam Balkon & Pencere Taşıma Asansörü",
    h1Subtitle: "Temperli Cam, PVC Doğrama ve Kış Bahçesi Dış Cephe Sevkiyatı",
    heroLead:
      "Bursa'daki cam balkon üreticileri, PVC doğrama atölyeleri ve cephe firmaları için büyük boy cam panelleri 15. kata sarsıntısız çıkaran operatörlü mobil asansör.",
    htmlContent: `
      <p><strong>Bursa cam balkon ve pencere taşıma asansörü</strong> hizmetimiz; merdiven boşluğundan dönmesi imkânsız olan geniş ebatlı ısıcam blokların, katlanır/giyotin cam balkon kasalarının, alüminyum doğramaların ve pergola/kış bahçesi profillerinin kırılma riski olmadan montaj katına ulaştırılmasını sağlar.</p>
      <h2>Cam ve Doğrama Ustaları Neden Mobil Asansörümüzü Tercih Ediyor?</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Ürün Grubu</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Taşıma Avantajı</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Kiralama Modeli</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">Katlanır &amp; Giyotin Cam Balkon</td>
              <td class="p-3">Montaj yapılacak balkona doğrudan dışarıdan sıfır yanaşma</td>
              <td class="p-3">Saatlik Hızlı Kurulum</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">PVC / Alüminyum Pencere &amp; Sürme Kapı</td>
              <td class="p-3">3–4 metrelik tek parça sürme kasaların merdivene girmeden çıkarımı</td>
              <td class="p-3">Saatlik / Yarım Gün</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Vitrin, Ofis Bölme &amp; Jumbo Cephe Camı</td>
              <td class="p-3">Yumuşak kalkış-duruşlu hidrolik fren ile sıfır titreşim</td>
              <td class="p-3">Operatörlü Özel Sevkiyat</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Düzenli montaj yapan Bursa cam balkon ve doğrama firmalarına öncelikli randevu sağlıyoruz. Diğer B2B çözümlerimiz için <a href="/bursa-merkez-insaat-malzemesi-tasima-asansoru" class="text-primary font-semibold hover:underline">inşaat malzemesi taşıma asansörü</a> ve <a href="/" class="text-primary font-semibold hover:underline">Bursa kiralık asansör</a> sayfalarımıza göz atabilirsiniz.</p>
    `,
  },

  "beyaz-esya-tasima-asansoru": {
    h1Main: "Beyaz Eşya & Mobilya Taşıma Asansörü",
    h1Subtitle: "Merdivenden Sığmayan Buzdolabı, L Koltuk ve Klima Çıkarma",
    heroLead:
      "Yeni aldığınız gardırop tipi buzdolabı, L koltuk takımı, masif yemek masası veya klima dış ünitesi apartman merdiveninden dönmüyorsa 30 dakikada balkondan dairenize çıkarıyoruz.",
    htmlContent: `
      <p><strong>Bursa beyaz eşya ve mobilya taşıma asansörü</strong> hizmetimiz; mağaza sevkiyat ekiplerinin <em>"merdivenden veya bina asansöründen sığmıyor, dış cephe asansörü çağırın"</em> diyerek bina girişinde bıraktığı büyük eşyalar için en hızlı çözümdür. 7/24 aktif filomuzla Nilüfer, Osmangazi, Yıldırım, Mudanya, Gürsu, Gemlik ve İnegöl'de aynı gün kurulum yapıyoruz.</p>
      <h2>Merdivenden Sığmayan Hangi Eşyalar İçin Kurulum Yapılır?</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Eşya Kategorisi</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Sık Karşılaşılan Sorun</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Dış Cephe Çözümümüz</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">XL / Gardırop Tipi (Amerikan) Buzdolabı</td>
              <td class="p-3">Kabin asansörüne sığmaz, dik taşınması gerekir</td>
              <td class="p-3">Sepette dik konumda sarsıntısız balkon teslimi</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Yekpare L Koltuk, Chester &amp; Masif Masa</td>
              <td class="p-3">Merdiven sahanlığından dönmez, kumaş/ahşap yıpranır</td>
              <td class="p-3">Ambalajı açılmadan geniş sepetle doğrudan salona giriş</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Çamaşır/Kurutma Makinesi, Klima &amp; Isı Pompası</td>
              <td class="p-3">Ağır gövde nedeniyle merdivende düşme ve bel sakatlığı riski</td>
              <td class="p-3">30 dakikada operatörlü güvenli çıkarma veya indirme</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>İsteğe bağlı olarak eşyanın mağazadan alınıp getirilmesi için nakliye aracı ve içeri alacak taşıma personeli de yönlendiriyoruz. Çok ağır özel yükler için <a href="/bursa-merkez-piyano-tasima-asansoru" class="text-primary font-semibold hover:underline">Bursa piyano ve çelik kasa taşıma asansörü</a>, birkaç parça eşya nakli için <a href="/bursa-merkez-parca-esya-tasima" class="text-primary font-semibold hover:underline">Bursa parça eşya taşıma</a> ve genel saatlik ücretler için <a href="/" class="text-primary font-semibold hover:underline">Bursa kiralık asansör</a> sayfamızı inceleyebilirsiniz.</p>
    `,
  },

  "ofis-tasimaciligi": {
    h1Main: "Ofis ve İş Yeri Taşımacılığı",
    h1Subtitle: "Plaza, Klinik, Muayenehane ve Kurumsal Büro Nakliyesi",
    heroLead:
      "Bursa'daki kurumsal şirketler, klinikler, muhasebe/hukuk büroları ve mağazalar için mesai kaybı yaşatmayan, dış cephe asansörlü ve marangozlu ofis taşıma hizmeti.",
    htmlContent: `
      <p><strong>Bursa ofis ve büro taşımacılığı</strong> hizmetimizde; iş akışınızın durmaması için taşımayı hafta sonu veya mesai saatleri dışında planlıyor, oda/departman etiketleme sistemiyle arşiv klasörlerinden sunucu ve bilgisayar donanımlarına kadar tüm demirbaşları karışıklık olmadan yeni iş yerinize kuruyoruz.</p>
      <h2>Bursa Kurumsal Ofis ve Klinik Taşıma Planlama Tablosu</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">İş Yeri Tipi</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Özel Hassasiyet &amp; Ekipman</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Zamanlama</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">Hukuk, Muhasebe &amp; Mühendislik Bürosu</td>
              <td class="p-3">Numaralı arşiv kolileme + makam/toplantı masası marangoz söküm-montajı</td>
              <td class="p-3">Aynı Gün (3–5 Saat)</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Diş Kliniği, Muayenehane &amp; Laboratuvar</td>
              <td class="p-3">Hassas medikal cihaz sabitleme + 15. kat dış cephe asansörü</td>
              <td class="p-3">Mesai Dışı / Hafta Sonu</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Plaza Katı &amp; Çok Departmanlı Şirket</td>
              <td class="p-3">Bina yolcu asansörünü meşgul etmeyen dış cephe kurulumu + çoklu kapalı kasa araç</td>
              <td class="p-3">Ücretsiz Yerinde Ekspertiz</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Ağır para kasaları ve hassas cihazlar için <a href="/bursa-merkez-piyano-tasima-asansoru" class="text-primary font-semibold hover:underline">çelik kasa ve ağır cihaz asansörü</a>, konut taşımaları için <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa evden eve nakliyat</a> sayfamızı ziyaret edebilirsiniz.</p>
    `,
  },

  "parca-esya-tasima": {
    h1Main: "Parça Eşya & Öğrenci Evi Taşıma",
    h1Subtitle: "Az Eşya, Görükle Öğrenci Evi ve Yazlık Eşya Nakliyesi",
    heroLead:
      "Komple ev kamyonu ücreti ödemeden; birkaç parça mobilya, beyaz eşya, bekar/öğrenci evi veya yazlık eşyalarınız için kapalı kasa araç, ekip ve asansörlü ekonomik nakliye.",
    htmlContent: `
      <p><strong>Bursa parça eşya taşıma</strong> ve <strong>az eşya nakliye</strong> hizmetimiz; yalnızca 1–5 parça eşyası olanların, Uludağ Üniversitesi / Görükle hattında taşınan öğrencilerin, bekâr veya 1+0/1+1 stüdyo daire sakinlerinin ve Mudanya/Güzelyalı/Kumla yazlıklarına kısmi eşya gönderen ailelerin bütçe dostu çözümüdür.</p>
      <h2>Parça Eşya ve Öğrenci Nakliyesinde Neler Sunuyoruz?</h2>
      <ul>
        <li><strong>İşe Uygun Araç ve Ekip Boyutu:</strong> Bir koltuk takımı ve buzdolabı için dev kamyon parası ödemezsiniz; eşya hacminize uygun boyutta kapalı kasa araç ve personel yönlendirilir.</li>
        <li><strong>Görükle, İhsaniye, Beşevler ve Millet Mah. Hızlı Servis:</strong> Öğrenci ve 1+1 konut hareketliliğinin yoğun olduğu bölgelerde aynı gün veya ertesi gün randevu imkânı sunuyoruz.</li>
        <li><strong>Gerektiğinde 15. Kat Mobil Asansör Desteği:</strong> Taşınacak parça eşya yüksek kattaysa ve bina asansörüne sığmıyorsa dış cephe mobil asansörümüz de operasyona dahil edilir.</li>
      </ul>
      <p>Taşınacak eşyalarınızın fotoğrafını ve iki adresin kat bilgisini WhatsApp'tan göndererek 5 dakikada net fiyat alabilirsiniz. Sadece makine gerekiyorsa <a href="/bursa-merkez-beyaz-esya-tasima-asansoru" class="text-primary font-semibold hover:underline">Bursa beyaz eşya ve mobilya taşıma asansörü</a>, düğün öncesi taşımalar için <a href="/bursa-merkez-ceyiz-tasima" class="text-primary font-semibold hover:underline">Bursa çeyiz taşıma</a> ve tam daire taşımaları için <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa evden eve nakliyat</a> sayfamıza göz atabilirsiniz.</p>
    `,
  },

  "yuksek-kat-esya-tasima-asansoru": {
    h1Main: "Yüksek Kat Eşya Taşıma Asansörü & Ev Taşıma Vinci",
    h1Subtitle: "10. – 15. Kat (45–50 Metre) Rezidans ve Site Kurulumu",
    heroLead:
      "Standart mobil asansörlerin yetişemediği 10. ile 15. kat arasındaki yüksek rezidanslarda, halk arasında ev taşıma vinci olarak da bilinen 45–50 metre teleskopik dış cephe asansörü.",
    htmlContent: `
      <p><strong>Bursa yüksek kat eşya taşıma asansörü</strong> ve halk dilindeki karşılığıyla <strong>Bursa ev taşıma vinci</strong> (<strong>eşya taşıma vinci</strong>) hizmetimiz; Nilüfer (Özlüce, Balat, 23 Nisan, Ataevler), Osmangazi (Yunuseli, Hamitler, Demirtaş), Yıldırım (Millet Mahallesi) ve Mudanya (Güzelyalı) bölgelerindeki 10 ila 15 katlı modern siteler için özel yüksek erişimli makine parkuru sunar. Standart 25–30 metrelik asansörler 8–9. katta sınırda kalırken, güçlendirilmiş teleskopik bomlu aracımız <strong>45–50 metreye (15. kata)</strong> güvenle ulaşır.</p>
      <h2>10–15. Kat Rezidans Kurulumlarında Teknik Güvenlik Standartlarımız</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Kat Aralığı</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Bom Uzunluğu</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Gerekli Bina Önü Payı</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Güvenlik Protokolü</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">8. – 11. Kat</td>
              <td class="p-3">32 – 38 Metre</td>
              <td class="p-3">Bina cephesinden 5–7 m yanaşma alanı</td>
              <td class="p-3">4 hidrolik denge ayağı + spanzet yük kilidi</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">12. – 15. Kat</td>
              <td class="p-3">45 – 50 Metre XL Bom</td>
              <td class="p-3">Peyzaj/otopark açı kontrolü (ücretsiz foto keşif)</td>
              <td class="p-3">Elektronik terazi + rüzgar kontrolü + yumuşak fren</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h2>Ev Taşıma Vinci ile Mobil Eşya Asansörü Aynı Şey mi?</h2>
      <p>Klasik kancalı inşaat vinçleri ev eşyası taşımaya uygun değildir; eşyayı askıda sallandırır ve balkona yanaştıramaz. Bizim kullandığımız sistem, ray üzerinde kayan kapalı/korkuluklu sepete sahip <strong>hidrolik teleskopik eşya taşıma asansörüdür</strong>. Detaylı karşılaştırma için <a href="/blog/asansor-vs-vinc-karsilastirma" class="text-primary font-semibold hover:underline">ev taşıma vinci ile mobil asansör farkı rehberimizi</a> okuyabilir, 2. kattan başlayan tüm saatlik kiralamalar için <a href="/" class="text-primary font-semibold hover:underline">Bursa kiralık asansör</a> ana sayfamıza ve <a href="/nilufer-kiralik-asansor" class="text-primary font-semibold hover:underline">Nilüfer kiralık asansör</a> sayfamıza dönebilirsiniz.</p>
    `,
  },

  "piyano-tasima-asansoru": {
    h1Main: "Piyano & Çelik Kasa Taşıma Asansörü",
    h1Subtitle: "Ağır, Hassas ve Yüksek Değerli Eşyalar İçin Sarsıntısız Transfer",
    heroLead:
      "Kuyruklu veya duvar piyanosu, çelik para kasası, sunucu kabini ve ağır medikal cihazların merdiven riski olmadan 15. kata kadar dış cepheden güvenli taşınması.",
    htmlContent: `
      <p><strong>Bursa piyano taşıma asansörü</strong> ve <strong>çelik kasa taşıma asansörü</strong> hizmetimiz; 150 kg ile 400 kg arasındaki yüksek ağırlığa sahip, iç mekanizması darbe veya eğime karşı hassas olan özel eşyalar için uygulanır. Bu tür yükleri dar apartman merdivenlerinden insan gücüyle indirmeye çalışmak hem telafisi güç maddi hasara hem de ciddi iş kazalarına yol açar.</p>
      <h2>Ağır ve Hassas Eşya Çıkarma Kapsam Tablosu</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Özel Yük Tipi</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Yaklaşık Ağırlık</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Koruma &amp; Yükleme Tekniği</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">Duvar (Konsol) &amp; Dijital Piyano</td>
              <td class="p-3">120 – 260 kg</td>
              <td class="p-3">Kalın keçe battaniye + patpat + yatay terazi sabitleme</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Kuyruklu / Salon Piyanosu</td>
              <td class="p-3">280 – 400 kg</td>
              <td class="p-3">Ayak/pedal koruyucu kızak + geniş balkon/pencere ön keşfi</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Çelik Para Kasası, Server &amp; Medikal Cihaz</td>
              <td class="p-3">150 – 400 kg</td>
              <td class="p-3">Transpalet/kriko destekli sepet yüklemesi + spanzet kilit</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Taşınacak piyano veya çelik kasanın etiket ağırlığını (veya model fotoğrafını) ve kat bilgisini WhatsApp'tan iletmeniz yeterlidir; operatörümüz sepet kapasitesi ve balkon açıklığını 5 dakikada teyit eder. Standart beyaz eşya çıkarımı için <a href="/bursa-merkez-beyaz-esya-tasima-asansoru" class="text-primary font-semibold hover:underline">beyaz eşya taşıma asansörü</a>, genel kiralama seçenekleri için <a href="/" class="text-primary font-semibold hover:underline">Bursa kiralık asansör</a> sayfamızı inceleyebilirsiniz.</p>
    `,
  },

  "villa-tasimaciligi": {
    h1Main: "Bursa Villa Taşımacılığı",
    h1Subtitle: "Bademli, Balat, Çağrışan ve Doburca Müstakil Ev & Dubleks Nakliyatı",
    heroLead:
      "Çok katlı villalar, bahçeli müstakil konutlar ve çatı dubleksleri için bahçe mesafesi aşan mobil asansör, çift marangoz, VIP ambalaj ve geniş çelik kasa araç filosu.",
    htmlContent: `
      <p><strong>Bursa villa taşımacılığı</strong>; standart apartman dairesi taşımalarından hem eşya hacmi (70–120 m³) hem de mimari erişim açısından ayrılır. Bademli, Çağrışan, Balat, Özlüce, Doburca, Çekirge, Geçit ve Mudanya sahil hattındaki müstakil villalarda iç ahşap/mermer dubleks merdivenler dar veya döner yapıda olduğu için, üst kat yatak odası ve salon mobilyalarını içeriden indirmek merdiven küpeştelerine zarar verir. Teleskopik dış cephe asansörümüz bahçe ve peyzaj mesafesini havadan aşarak doğrudan teras veya üst kat balkonuna kurulur.</p>
      <h2>Bursa VIP Villa ve Müstakil Konut Taşıma Planı</h2>
      <div class="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light">
        <table class="w-full text-left text-xs sm:text-sm my-0">
          <thead class="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
            <tr>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Operasyon Kalemi</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Villa Taşıma Standardımız</th>
              <th class="p-3 border-b border-slate-200 dark:border-white/10">Sağladığı Koruma</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-white/10">
            <tr>
              <td class="p-3 font-semibold">Ücretsiz Yerinde Ekspertiz</td>
              <td class="p-3">Taşınma öncesi bahçe mesafesi, eşya m³ hacmi ve araç planlaması</td>
              <td class="p-3">Taşınma günü eksik araç veya sürpriz fiyat riskini sıfırlar</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">VIP Ambalaj &amp; Çift Marangoz</td>
              <td class="p-3">Giyinme odası, lake/masif mobilya, avize, tablo ve bahçe mobilyası paketleme</td>
              <td class="p-3">Çift kat kraft + balonlu patpat + askılı tekstil kolileri</td>
            </tr>
            <tr>
              <td class="p-3 font-semibold">Yatay Erişimli Dış Cephe Asansörü</td>
              <td class="p-3">Bahçe duvarı veya peyzaj üzerinden 2. ve 3. kat terasına kurulum</td>
              <td class="p-3">Villa içi ahşap/cam merdivenlerde sıfır çizik</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Eşya hacminizi ön görmek için <a href="/asansor-ve-tasinma-hesaplayici" class="text-primary font-semibold hover:underline">ücretsiz m³ hacim hesaplayıcımızı</a> kullanabilir; bölgesel ekiplerimiz için <a href="/mudanya-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Mudanya &amp; Bademli evden eve nakliyat</a>, <a href="/nilufer-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Nilüfer &amp; Balat evden eve nakliyat</a> ve standart daire taşımaları için ana <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa evden eve nakliyat</a> sayfamızı inceleyebilirsiniz.</p>
    `,
  },

  "ceyiz-tasima": {
    h1Main: "Bursa Çeyiz Taşıma ve Yeni Ev Nakliyesi",
    h1Subtitle: "Düğün Öncesi Sıfır Eşya, Beyaz Eşya ve Mobilya Kurulumlu Taşıma",
    heroLead:
      "Yeni evlenen çiftlerin özenle hazırladığı çeyiz kolileri, sıfır beyaz eşyalar ve yatak/oturma odası takımları için hijyenik ambalajlı ve 15. kata kadar dış cephe asansörlü taşıma.",
    htmlContent: `
      <p><strong>Bursa çeyiz taşıma</strong> hizmetimiz; aile evinde biriktirilen çeyiz kolilerinin, kırılacak mutfak/porselen takımlarının ve mağazadan veya depodan alınan sıfır mobilya ile beyaz eşyaların tek organizasyonla yeni yuvanıza hasarsız yerleştirilmesini kapsar. Yeni teslim alınan dairelerde bina yönetimi yolcu asansörünü kapattığı veya dar merdivenler sıfır eşyayı çizme riski taşıdığı için dış cephe mobil asansörümüzle doğrudan balkondan kurulum yapıyoruz.</p>
      <h2>Asansörlü Çeyiz Taşıma Hizmetimizde Neler Dahil?</h2>
      <ul>
        <li><strong>Hijyenik Sıfır Ambalaj ve Askılı Dolap:</strong> Beyaz tekstil ürünleri, gelinlik/abiye kıyafetler, cam ve porselen kolileri temiz kapalı çelik kasa araçta, sarsıntı önleyici sabitlemeyle taşınır.</li>
        <li><strong>Marangozlu Yatak Odası &amp; Salon Kurulumu:</strong> Demonte veya yarı kurulu mobilyalarınız uzman marangozumuz tarafından yeni evinizde istediğiniz odaya monte edilir.</li>
        <li><strong>Bursa İçi ve Türkiye Geneli Çeyiz Sevkiyatı:</strong> Nilüfer, Osmangazi, Yıldırım, Mudanya, Gürsu ve Gemlik içi taşımaların yanı sıra farklı şehirlere gidecek çeyiz eşyaları için <a href="/bursa-sehirler-arasi-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa şehirler arası evden eve nakliyat</a> hattımızla da hizmet veriyoruz.</li>
      </ul>
      <p>Az sayıda çeyiz kolisi için <a href="/bursa-merkez-parca-esya-tasima" class="text-primary font-semibold hover:underline">Bursa parça eşya taşıma</a>, komple ev taşımaları için <a href="/bursa-evden-eve-nakliyat" class="text-primary font-semibold hover:underline">Bursa evden eve nakliyat</a> sayfamızdan bilgi alabilir, düğün tarihinize özel net saatli randevu oluşturabilirsiniz.</p>
    `,
  },
};
