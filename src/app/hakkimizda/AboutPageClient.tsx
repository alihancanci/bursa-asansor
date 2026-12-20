"use client";

import Link from "next/link";
import { PHONE_NUMBER } from "@/data";
import { motion } from "framer-motion";
import { ShieldCheck, Clock, ArrowUpToLine, Users, Compass, Target, ExternalLink, MapPin } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";

export default function AboutPageClient() {
  const features = [
    {
      icon: Clock,
      title: "7/24 Kesintisiz Hizmet",
      description: "Bursa'nın tüm 17 ilçesine günün her saati operatörlü mobil asansör; 6 merkez ilçeye anahtar teslim nakliyat desteği sağlıyoruz."
    },
    {
      icon: ArrowUpToLine,
      title: "15. Kata Ulaşan Özmal Filo",
      description: "2. kattan 15. kata (45–50 metre, 400 kg sepet kapasitesi) güvenle uzanan, periyodik bakımlı teleskopik dış cephe asansörleri."
    },
    {
      icon: ShieldCheck,
      title: "Hasarsız Dış Cephe Transferi",
      description: "Dar apartman merdivenleri ve bina içi yolcu asansörü yasaklarına takılmadan, balkondan veya pencereden doğrudan araca yükleme."
    },
    {
      icon: Users,
      title: "Sertifikalı Operatör & Marangoz",
      description: "Her kiralamada makine operatörü fiyata dahildir; komple ev taşımalarında uzman marangoz ve hijyenik paketleme ekibi görev alır."
    }
  ];

  const entityFacts = [
    { label: "Resmi Marka Adı", value: "Bursa Kiralık Asansör CNC Evden Eve Nakliyat (Kısa Ad: Bursa Kiralık Asansör CNC)" },
    { label: "Operasyon Merkezi", value: "Nilüfer, Bursa, Türkiye" },
    { label: "Çalışma Saatleri", value: "7 Gün / 24 Saat Kesintisiz (Hafta Sonu ve Resmi Tatiller Dahil)" },
    { label: "Mobil Asansör Kapasitesi", value: "2. – 15. Kat (45–50 Metre Yükseklik) · 300–400 kg Sepet Kapasitesi · Operatör Dahil" },
    { label: "Kiralık Asansör Bölgesi", value: "Bursa'nın Tüm 17 İlçesi (Saatlik, Yarım Gün, Günlük ve Şantiye Kiralama)" },
    { label: "Evden Eve Nakliyat Bölgesi", value: "Nilüfer, Osmangazi, Yıldırım, Mudanya, Gürsu ve Gemlik (6 Merkez İlçe)" },
    { label: "Resmi İletişim & WhatsApp", value: `${PHONE_NUMBER} · info@bursakiralikasansor.com` },
  ];

  return (
    <div className="flex-1 bg-background pt-20">
      <Breadcrumbs items={[{ name: "Hakkımızda", path: "/hakkimizda" }]} />

      {/* Front-Loaded Entity Hero */}
      <section className="relative py-16 lg:py-24 overflow-hidden bg-slate-900 border-b-4 border-primary">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/references/bursa-mobil-asansor-kiralama-referans-1.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/85 to-slate-900/60" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/15 border border-primary/30 px-4 py-1.5 rounded-full text-primary text-xs sm:text-sm font-bold uppercase tracking-wider mb-5">
            <MapPin className="w-4 h-4" />
            Resmi Kurumsal Kimlik &amp; Hizmet Künyesi
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-6 leading-tight">
            Hakkımızda | <span className="text-primary">Bursa Kiralık Asansör CNC Evden Eve Nakliyat</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-3xl mx-auto leading-relaxed mb-8">
            <strong>Bursa Kiralık Asansör CNC Evden Eve Nakliyat</strong>; Nilüfer merkezli olarak Bursa&apos;nın 17 ilçesinde 15. kata (45–50 metre) ulaşan operatörlü mobil dış cephe asansörü kiralama ve 6 merkez ilçede (Nilüfer, Osmangazi, Yıldırım, Mudanya, Gürsu, Gemlik) marangozlu asansörlü evden eve nakliyat hizmeti sunan yerel taşımacılık işletmesidir.
          </p>
          <div className="max-w-xl mx-auto">
            <CTASection locationName="About Page Hero" />
          </div>
        </div>
      </section>

      {/*Biz Kimiz & Misyon/Vizyon */}
      <section className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <h2 className="text-3xl lg:text-4xl font-display font-black text-slate-900 dark:text-white mb-6">
              Biz Kimiz?
            </h2>
            <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed text-base">
              <p>
                <strong>Bursa Kiralık Asansör CNC Evden Eve Nakliyat</strong> olarak Bursa&apos;nın yüksek katlı sitelerinde, dar sokaklarında ve eğimli mahallelerinde klasik merdiven taşımacılığının yol açtığı eşya ve bina hasarlarını ortadan kaldırmak için kurulan özmal ekipmanlı yerel bir işletmeyiz.
              </p>
              <p>
                Aracı veya komisyoncu olmadan, kendi teleskopik dış cephe asansör filomuzla hem bireysel müşterilere ve inşaat/mobilya ustalarına <Link href="/" className="text-primary font-bold hover:underline">Bursa kiralık asansör</Link> (saatlik/günlük operatörlü kurulum) desteği veriyor hem de merkez ilçelerimizde kapalı çelik kasa araçlarımızla anahtar teslim <Link href="/bursa-evden-eve-nakliyat" className="text-primary font-bold hover:underline">Bursa evden eve nakliyat</Link> operasyonları yürütüyoruz.
              </p>
              <p>
                Gerçek saha kurulumlarımızı <Link href="/calismalarimiz" className="text-primary font-semibold hover:underline">Çalışmalarımız</Link> sayfasında, ilçe bazlı hizmet kapsamımızı <Link href="/hizmet-bolgelerimiz" className="text-primary font-semibold hover:underline">Hizmet Bölgelerimiz</Link> sayfasında, ücretlendirme kriterlerimizi ise <Link href="/bursa-merkez-kiralik-asansor-fiyatlari" className="text-primary font-semibold hover:underline">Bursa Kiralık Asansör Fiyatları</Link> rehberimizde şeffafça inceleyebilirsiniz.
              </p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }} className="grid gap-6 sm:grid-cols-2">
            <div className="bg-primary/5 dark:bg-primary/10 rounded-3xl p-8 border border-primary/15 hover:border-primary/30 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center mb-6 shadow-lg shadow-primary/30">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Misyonumuz</h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm">
                Bursa genelinde eşyalara ve bina ortak alanlarına sıfır zarar prensibiyle, zamanında kurulan güvenli dış cephe asansörlü taşıma hizmeti sunmak.
              </p>
            </div>
            <div className="bg-slate-100 dark:bg-slate-800/60 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-colors mt-0 sm:mt-8">
              <div className="w-12 h-12 rounded-2xl bg-secondary dark:bg-slate-700 text-white flex items-center justify-center mb-6 shadow-lg shadow-black/10">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Vizyonumuz</h3>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm">
                Bursa ve Güney Marmara&apos;da mobil dış cephe asansörü kiralama ile asansörlü evden eve nakliyat denildiğinde ilk başvurulan yerel referans marka olmak.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Structured Entity Home Fact Table ("Structured = Citable") */}
      <section className="pb-16 lg:pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 dark:text-white">
                Kurumsal İşletme Künyesi
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Doğrulanmış marka, kapasite, hizmet bölgesi ve resmi iletişim bilgilerimiz.
              </p>
            </div>
            <a
              href="https://maps.app.goo.gl/W5D6w9hQQ39QvVy29"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-primary hover:underline shrink-0"
            >
              Google İşletme Profili (5.0 ★) <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-left text-xs sm:text-sm">
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {entityFacts.map((row) => (
                  <tr key={row.label} className="hover:bg-slate-50 dark:hover:bg-slate-900/40 transition-colors">
                    <th scope="row" className="p-3.5 sm:p-4 font-bold text-slate-900 dark:text-white w-1/3 bg-slate-50/70 dark:bg-slate-900/50">
                      {row.label}
                    </th>
                    <td className="p-3.5 sm:p-4 text-slate-700 dark:text-slate-300">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Neden CNC */}
      <section className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-slate-900 dark:text-white mb-4">
              Neden <span className="text-primary">Bursa Kiralık Asansör CNC?</span>
            </h2>
            <p className="text-lg text-slate-700 dark:text-slate-400">
              Özmal makine parkurumuz ve şeffaf çalışma prensibimizle güveni standart olarak sunuyoruz.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all group border border-slate-100 dark:border-slate-700"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 sm:py-20 bg-[#071320] border-t-4 border-primary relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10 space-y-6">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white">
            Eşyalarınız CNC Güvencesinde
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Saatlik dış cephe asansörü kiralama veya anahtar teslim evden eve nakliyat için 7/24 doğrudan operatör hattımıza ulaşabilirsiniz.
          </p>
          <div className="max-w-xl mx-auto pt-2">
            <CTASection locationName="About Page Footer" />
          </div>
        </div>
      </section>
    </div>
  );
}
