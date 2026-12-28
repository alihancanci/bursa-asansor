export interface CustomerReview {
  id: number;
  name: string;
  district: string;
  districtSlug?: string;
  rating: number;
  text: string;
}

// Google İşletme Profilimizde (Bursa Kiralık Asansör CNC Asansör Kiralama) yer alan gerçek yazılı müşteri yorumları
export const GOOGLE_TOTAL_REVIEW_COUNT = 29;
export const GOOGLE_AVERAGE_RATING = "5.0";

export const REVIEWS: CustomerReview[] = [
  {
    id: 1,
    name: "Hividar A.",
    district: "Mudanya · Google Yorumu",
    districtSlug: "mudanya",
    rating: 5,
    text: "Mudanya'ya taşınırken çok yardımcı oldular. Daha önce bir evden eve firması yüzüstü bıraktığı için açıkçası biraz tedirgindim ama çok iyi hizmet aldım. 5. kata taşındık ilk kez asansörlü taşınma deneyimi yaşadım; hassas eşyalarımda özellikle dikkatli davrandılar, daha önce elle taşımada yaşanan çizik sorunları asansörlü taşımada hiç olmadı hem de çok hızlı bitti. Mobilyaların kurulmasında yardımcı oldular. Bursa’da taşınma sürecinde olan, asansörlü nakliyat arayan herkese gönül rahatlığıyla tavsiye ederim.",
  },
  {
    id: 2,
    name: "Hamdi Y.",
    district: "Google İşletme Yorumu",
    rating: 5,
    text: "Çok titiz çalışıyorlar eşyalarımız zarar görmedi geçen yıl başka birine taşıttırdık bütün eşyalarımız çizildi bu arkadaşlar işlerinde çok başarılı.",
  },
  {
    id: 3,
    name: "Nehir Ç.",
    district: "Google İşletme Yorumu",
    rating: 5,
    text: "Eşyaları özenle yerleştiriyorlar. Hem güvenilir hem güler yüzlü buldum çalışanları. Bir daha taşınırsam yine burayı tercih ederim… (umarım artık taşınmam)",
  },
  {
    id: 4,
    name: "Serhat D.",
    district: "Google İşletme Yorumu",
    rating: 5,
    text: "Hiç tereddüt etmeden güvenle çalışabileceğiniz bir firma. İlgi alaka işçilik her şey çok güzel. Gidip başka yerlerde kandırılmayın eşyalarınız ortada kalmasın.",
  },
  {
    id: 5,
    name: "İrem A.",
    district: "Google İşletme Yorumu",
    rating: 5,
    text: "Oldukça ilgili, güler yüzlü ve profesyonel bir hizmet sundular. İşlerini zamanında ve özenli bir şekilde gerçekleştirdiler. Gönül rahatlığıyla tavsiye ederim.",
  },
  {
    id: 6,
    name: "Eslem G.",
    district: "Google İşletme Yorumu",
    rating: 5,
    text: "Evim taşınırken arkadaşımın tavsiyesi ile burasını buldum çok memnun kaldım hiçbir eşyam zarar görmeden taşınma gerçekleşti çok teşekkür ederiz herkese tavsiye ederim.",
  },
  {
    id: 7,
    name: "Alihan Ç.",
    district: "Mudanya · Google Yorumu",
    districtSlug: "mudanya",
    rating: 5,
    text: "Bursa Mudanya'daki 3. kat daireme taşınırken evden eve asansörlü nakliyat hizmeti aldık. Dar sokak olmasına rağmen operatör arkadaş çok tecrübeliydi, aracı çok rahat yanaştırdı. Eşyalarımız söz verildiği tarih ve saatte özenle taşındı. Beyaz eşya, mobilya gibi parça eşya taşıma ve saatlik asansör kiralama gibi ihtiyacı olan herkese gönül rahatlığıyla tavsiye ederim.",
  },
  {
    id: 8,
    name: "Mehmet D.",
    district: "Google İşletme Yorumu",
    rating: 5,
    text: "Çok memnun kaldım güler yüzlüler işimizi hakkıyla çok güzel bi şekilde hallettiler ellerine sağlık.",
  },
  {
    id: 9,
    name: "Enes Ö.",
    district: "Google İşletme Yorumu",
    rating: 5,
    text: "Gerçekten çok başarılı bir taşıma şirketi kıvırcık saçlı beyefendi çok yardımcı oldu teşekkür ederiz tavsiye ederim.",
  },
  {
    id: 10,
    name: "Selçuk Ş.",
    district: "Google İşletme Yorumu",
    rating: 5,
    text: "Firma çalışanları öyle bi taşıdılar ki, Taşıyıcı 3 filminde bile böyle hızlı taşımamışlardır :))",
  },
  {
    id: 11,
    name: "Barış A.",
    district: "Google İşletme Yorumu",
    rating: 5,
    text: "Mükemmel ev taşıma sorunsuz ve hızlı en güzeli de güler yüz :)",
  },
  {
    id: 12,
    name: "Orhan U.",
    district: "Google İşletme Yorumu",
    rating: 5,
    text: "Nakliye piyasasında fazlasıyla nazik, işlevsel.",
  },
  {
    id: 13,
    name: "Furkan K.",
    district: "Google İşletme Yorumu",
    rating: 5,
    text: "Son derece profesyonel çalışma.",
  },
  {
    id: 14,
    name: "Aykut",
    district: "Google İşletme Yorumu",
    rating: 5,
    text: "Çok ilgili bi firma 👍🏻",
  },
  {
    id: 15,
    name: "Batuhan D.",
    district: "Google İşletme Yorumu",
    rating: 5,
    text: "Tavsiye ederim.",
  },
];
