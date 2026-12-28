"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState, Suspense } from "react";
import { CTASection } from "@/components/CTASection";
import { SearchFilter } from "@/components/SearchFilter";
import { FeaturesBar } from "@/components/FeaturesBar";
import dynamic from "next/dynamic";
const ServiceMap = dynamic(() => import("@/components/ServiceMap"), { ssr: false, loading: () => <div className="h-[500px] w-full bg-slate-100 animate-pulse rounded-3xl" /> });
/* eslint-disable @typescript-eslint/no-explicit-any */
const Testimonials = dynamic(() => import("@/components/Testimonials").then(m => m.Testimonials as any));
const FaqSection = dynamic(() => import("@/components/FaqSection").then(m => m.FaqSection as any));
const ReferencesGallery = dynamic(() => import("@/components/ReferencesGallery").then(m => m.ReferencesGallery as any));
/* eslint-enable @typescript-eslint/no-explicit-any */
import { DISTRICTS, GOOGLE_MAPS_LINK, SERVICES } from "@/data";
import { ArrowRight, CheckCircle2, ArrowUpToLine, Home as HomeIcon, Sofa, Truck, HardHat, Package, Phone, ShieldCheck, ExternalLink, Star } from "lucide-react";

export default function HomePageClient() {
  const { t } = useTranslation();
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const mapSentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (shouldLoadMap) return;
    const el = mapSentinelRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setTimeout(() => setShouldLoadMap(true), 0);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoadMap(true);
          obs.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [shouldLoadMap]);

  const getServiceIcon = (slug: string) => {
    if (slug.includes('evden-eve') || slug.includes('ofis')) return HomeIcon;
    if (slug.includes('esya') || slug.includes('mobilya') || slug.includes('beyaz')) return Sofa;
    if (slug.includes('nakliyat') || slug.includes('nakliye') || slug.includes('kamyon')) return Truck;
    if (slug.includes('insaat') || slug.includes('moloz') || slug.includes('tuğla')) return HardHat;
    if (slug.includes('asansor')) return ArrowUpToLine;
    return Package;
  };

  return (
    <>
      <section className="relative pt-24 pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-bg.png"
            alt={t('hero.image_alt', 'Bursa Kiralık Asansör ve Mobil Asansör Hizmetleri - 7/24 Güvenli Taşıma')}
            className="w-full h-full object-cover"
            fill
            priority
            quality={60}
            sizes="100vw"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-primary/30 text-primary mb-6 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-semibold tracking-wide">{t('home.active_in_all', 'Bursa ve Tüm İlçelerinde Aktif')}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-white leading-[1.2] mb-6">
                {t('hero.title1', "Bursa")} <span className="text-gradient">{t('hero.title2', "Kiralık Asansör")}</span> <br />
                {t('hero.title3', "15. Kata Mobil Eşya Taşıma Asansörü")}
              </h1>

              <p className="text-lg sm:text-xl text-slate-100/90 mb-10 leading-relaxed max-w-2xl">
                {t('hero.subtitle', "Bursa kiralık asansör ve saatlik eşya taşıma asansörü kiralama hizmetiyle 15. kata kadar 30 dakikada güvenli kurulum. Nilüfer, Osmangazi, Yıldırım, Mudanya ve Gürsu başta olmak üzere tüm Bursa'da 7/24 operatörlü, sabit fiyat ve ücretsiz keşif.")}
              </p>

              <CTASection className="max-w-xl" />

              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/95 px-4 py-2.5 text-sm font-bold text-slate-900 shadow-sm hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                aria-label="Google İşletme Profilimizi açın: 5 üzerinden 5.0 yıldız, 29 yorum"
              >
                <span className="inline-flex text-amber-500" aria-hidden="true">
                  {Array.from({ length: 5 }, (_, index) => <Star key={index} className="h-4 w-4 fill-current" />)}
                </span>
                <span>Google’da 5.0 / 5 · 29 yorum</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              </a>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-300 font-medium">
                <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> {t('features.f2_title', '7/24 Hizmet')}</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> {t('features.f1_title', '15. Kata Kadar')}</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> {t('features.f3_title', 'Uzman Operatör')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="px-4 sm:px-6 lg:px-8 relative z-20">
        <SearchFilter />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only">Hizmet Özelliklerimiz</h2>
        <FeaturesBar />
      </div>

      {/* Öncelikli hizmet ilçeleri */}
      <section className="py-12 bg-white dark:bg-navy border-b border-border dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-2">
                Bursa geneli · Haftanın her günü 7/24
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-secondary dark:text-white">
                Öncelikli Asansör Kiralama Bölgelerimiz
              </h2>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 mt-2 md:mt-0 max-w-md">
              Öncelikli hizmet ilçelerimiz Nilüfer, Mudanya, Osmangazi, Yıldırım, Gürsu ve Gemlik’tir. Bursa merkez konuşlu araç filomuzla 15. kata kadar hızlı kurulum sağlıyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                slug: "nilufer",
                name: "Nilüfer",
                title: "Nilüfer Kiralık Asansör",
                desc: "Özlüce, Balat, Görükle, İhsaniye ve çevresinde adrese göre kurulum değerlendirmesi.",
                hoods: ["Özlüce", "Balat", "Görükle", "İhsaniye"],
                slugPrefix: "nilufer"
              },
              {
                slug: "mudanya",
                name: "Mudanya",
                title: "Mudanya Kiralık Asansör",
                desc: "Güzelyalı, Burgaz, Bademli, Halitpaşa ve çevresinde adrese göre kurulum değerlendirmesi.",
                hoods: ["Güzelyalı", "Burgaz", "Bademli", "Halitpaşa"],
                slugPrefix: "mudanya"
              },
              {
                slug: "osmangazi",
                name: "Osmangazi",
                title: "Osmangazi Kiralık Asansör",
                desc: "Hamitler, Yunuseli, Dikkaldırım, Çekirge ve çevresinde adrese göre kurulum değerlendirmesi.",
                hoods: ["Hamitler", "Yunuseli", "Dikkaldırım", "Çekirge"],
                slugPrefix: "osmangazi"
              },
              {
                slug: "yildirim",
                name: "Yıldırım",
                title: "Yıldırım Kiralık Asansör",
                desc: "Millet, Teleferik, Ertuğrulgazi, Mesken ve çevresinde adrese göre kurulum değerlendirmesi.",
                hoods: ["Millet Mah.", "Teleferik", "Ertuğrulgazi", "Mesken"],
                slugPrefix: "yildirim"
              },
              {
                slug: "gursu",
                name: "Gürsu",
                title: "Gürsu Kiralık Asansör",
                desc: "Kurtuluş, Yenidoğan, İstiklal, Zafer ve çevresinde adrese göre kurulum değerlendirmesi.",
                hoods: ["Kurtuluş", "Yenidoğan", "İstiklal", "Zafer"],
                slugPrefix: "gursu"
              },
              {
                slug: "gemlik",
                name: "Gemlik",
                title: "Gemlik Kiralık Asansör",
                desc: "Hisar, Eşref Dinçer, Kumla, Kurşunlu ve Umurbey'de 15. kata kadar dış cephe kurulumu.",
                hoods: ["Gemlik Merkez", "Kumla", "Kurşunlu", "Umurbey"],
                slugPrefix: "gemlik"
              }
            ].map((d) => (
              <div key={d.slug} className="bg-slate-50 dark:bg-navy-light/60 border border-slate-200 dark:border-white/10 rounded-2xl p-5 hover:border-primary transition-all flex flex-col justify-between group shadow-sm hover:shadow-md">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-lg uppercase">
                      {d.name}
                    </span>
                    <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">15. Kata Kadar</span>
                  </div>
                  <h3 className="text-lg font-bold text-secondary dark:text-white mb-2 group-hover:text-primary transition-colors">
                    <Link href={`/${d.slugPrefix}-kiralik-asansor`}>{d.title}</Link>
                  </h3>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                    {d.desc}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {d.hoods.map(h => (
                      <span key={h} className="text-[11px] bg-white dark:bg-navy px-2 py-0.5 rounded border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 font-medium">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <Link href={`/${d.slugPrefix}-kiralik-asansor`} className="text-primary hover:underline flex items-center gap-1">
                    Asansör Kirala <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link href={`/${d.slugPrefix}-kiralik-asansor-fiyatlari`} className="text-slate-700 dark:text-slate-300 hover:text-primary transition-colors">
                    Fiyatlar
                  </Link>
                  <Link href={`/${d.slugPrefix}-evden-eve-nakliyat`} title={`${d.name} Evden Eve Nakliyat`} className="text-slate-700 dark:text-slate-300 hover:text-primary transition-colors">
                    {d.name} Evden Eve
                  </Link>
                  <Link href={`/${d.slugPrefix}-saatlik-asansor-kiralama`} className="text-slate-700 dark:text-slate-300 hover:text-primary transition-colors">
                    Saatlik Kiralama
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 dark:bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">{t('home.services_title', 'Bursa Mobil Asansör ve Nakliyat Hizmetleri')}</h2>
            <p className="dark:text-slate-300 text-lg text-[#000000]">{t('home.services_desc', 'İhtiyacınıza uygun profesyonel mobil asansör çözümleriyle yanınızdayız.')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "kiralik-asansor",
              "evden-eve-nakliyat",
              "saatlik-asansor-kiralama",
              "kiralik-asansor-fiyatlari",
              "yuksek-kat-esya-tasima-asansoru",
              "villa-tasimaciligi",
            ]
              .map((slug) => SERVICES.find((s) => s.slug === slug))
              .filter((s): s is NonNullable<typeof s> => Boolean(s))
              .map((service, idx) => {
              const Icon = getServiceIcon(service.slug);
              return (
                <motion.div
                  key={service.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <Link
                    href={
                      service.slug === "kiralik-asansor"
                        ? "/"
                        : ["evden-eve-asansorlu-nakliyat", "evden-eve-nakliyat", "asansorlu-ev-tasima"].includes(service.slug)
                        ? "/bursa-evden-eve-nakliyat"
                        : `/bursa-merkez-${service.slug}`
                    }
                    className="block h-full bg-white dark:bg-navy-light rounded-3xl p-6 border border-border dark:border-white/10 hover:border-primary dark:hover:border-primary shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
                  >
                    <div className="h-12 w-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                      <Icon className="h-6 w-6 text-primary group-hover:text-white" />
                    </div>
                  <h3 className="text-xl font-bold mb-3 text-secondary dark:text-white group-hover:text-primary transition-colors">{service.name}</h3>
                  <p className="text-slate-700 dark:text-slate-300 text-sm mb-6 line-clamp-3">{service.shortDesc}</p>

                  <div className="mt-auto flex items-center text-sm font-bold text-slate-700 dark:text-slate-200 group-hover:text-primary transition-colors">
                    {t('common.read_more', 'Detaylı İncele')} <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/hizmet-bolgelerimiz"
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary hover:bg-orange-600 text-white font-bold rounded-xl transition-colors shadow-lg hover:shadow-primary/30"
            >
              {t('home.view_all_services', 'Tüm Asansörlü Nakliyat Hizmetlerimizi Gör')}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="mt-3 text-sm text-gray-600 dark:text-slate-300">{SERVICES.length} farklı hizmet · Bursa&apos;nın tüm ilçelerine</p>
          </div>

          {/* Kurumsal Şirketlere, Ustalara & Bireylere Özel Kiralık Asansör & Ev Taşıma Vinci Çözümleri (B2B + B2C) */}
          <div className="mt-16 bg-white dark:bg-navy-light rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-white/10 shadow-sm">
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
                Şirketlere, Ustalara &amp; Bireylere Saatlik / Günlük Kiralama
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-secondary dark:text-white mb-3">
                Şirketler, Esnaflar ve Ev Taşıyanlar İçin Kiralık Asansör &amp; Ev Taşıma Vinci
              </h2>
              <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                Halk arasında <strong>ev taşıma vinç</strong>, <strong>evden eve vinç</strong>, <strong>eşya taşıma vinç</strong>, <strong>asansörlü vinç</strong> veya <strong>nakliye asansörü</strong> olarak da bilinen 15. kata (45-50 metre) erişimli <strong>evden eve mobil asansör</strong> filomuz; yalnızca komple ev taşınmalarında değil, Bursa&apos;daki inşaat firmaları, mobilya mağazaları, cam balkon ustaları, beyaz eşya servisleri ve şehir dışından Bursa&apos;ya gelen nakliyat şirketleri için de saatlik veya günlük operatörlü olarak kiralanmaktadır.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Link
                href="/bursa-merkez-insaat-malzemesi-tasima-asansoru"
                className="p-5 rounded-2xl bg-slate-50 dark:bg-navy border border-slate-200 dark:border-white/10 hover:border-primary transition-all group"
              >
                <div className="font-bold text-secondary dark:text-white group-hover:text-primary mb-1.5 flex items-center justify-between">
                  <span>İnşaat &amp; Yapı Malzemesi Asansörü</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Şantiye ve tadilatlarda alçıpan, parke, seramik, mermer, çimento, çelik kapı ve güneş panelini 15. kata kadar vinç/mobil asansörle çıkarma.
                </p>
              </Link>

              <Link
                href="/bursa-merkez-cam-ve-pencere-tasima-asansoru"
                className="p-5 rounded-2xl bg-slate-50 dark:bg-navy border border-slate-200 dark:border-white/10 hover:border-primary transition-all group"
              >
                <div className="font-bold text-secondary dark:text-white group-hover:text-primary mb-1.5 flex items-center justify-between">
                  <span>Cam Balkon &amp; PVC Pencere Asansörü</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Cam balkon firmaları ve doğrama ustaları için temperli cam, pimapen, alüminyum doğrama ve pergola sistemlerinin sarsıntısız dış cephe sevkiyatı.
                </p>
              </Link>

              <Link
                href="/bursa-merkez-moloz-indirme-asansoru"
                className="p-5 rounded-2xl bg-slate-50 dark:bg-navy border border-slate-200 dark:border-white/10 hover:border-primary transition-all group"
              >
                <div className="font-bold text-secondary dark:text-white group-hover:text-primary mb-1.5 flex items-center justify-between">
                  <span>Tadilat &amp; Çuvallı Moloz İndirme</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Üst kat daire ve ofis tadilatlarında bina asansörünü kirletmeden çuvallı moloz ve yıkım atıklarını doğrudan kamyona indirme.
                </p>
              </Link>

              <Link
                href="/bursa-merkez-beyaz-esya-tasima-asansoru"
                className="p-5 rounded-2xl bg-slate-50 dark:bg-navy border border-slate-200 dark:border-white/10 hover:border-primary transition-all group"
              >
                <div className="font-bold text-secondary dark:text-white group-hover:text-primary mb-1.5 flex items-center justify-between">
                  <span>Mobilya &amp; Beyaz Eşya Taşıma Vinci</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Merdivenden dönmeyen gardırop tipi buzdolabı, L koltuk takımı, masif masa, piyano ve çelik kasalar için tek seferlik / saatlik asansör.
                </p>
              </Link>

              <Link
                href="/bursa-merkez-ofis-tasimaciligi"
                className="p-5 rounded-2xl bg-slate-50 dark:bg-navy border border-slate-200 dark:border-white/10 hover:border-primary transition-all group"
              >
                <div className="font-bold text-secondary dark:text-white group-hover:text-primary mb-1.5 flex items-center justify-between">
                  <span>Kurumsal Ofis &amp; İş Yeri Taşıma</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Plaza, klinik, banka, muhasebe bürosu ve kurumsal şirketler için faturalı, marangozlu ve dış cephe asansörlü hızlı ofis nakliyesi.
                </p>
              </Link>

              <Link
                href="/bursa-merkez-parca-esya-tasima"
                className="p-5 rounded-2xl bg-slate-50 dark:bg-navy border border-slate-200 dark:border-white/10 hover:border-primary transition-all group"
              >
                <div className="font-bold text-secondary dark:text-white group-hover:text-primary mb-1.5 flex items-center justify-between">
                  <span>Parça Eşya &amp; Öğrenci Taşıma</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Görükle öğrenci evi, az eşya, yazlık kısmi mobilya ve şehir dışından Bursa&apos;ya gelen nakliyecilere saatlik asansör desteği.
                </p>
              </Link>

              <Link
                href="/bursa-merkez-piyano-tasima-asansoru"
                className="p-5 rounded-2xl bg-slate-50 dark:bg-navy border border-slate-200 dark:border-white/10 hover:border-primary transition-all group"
              >
                <div className="font-bold text-secondary dark:text-white group-hover:text-primary mb-1.5 flex items-center justify-between">
                  <span>Piyano &amp; Çelik Kasa Asansörü</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Kuyruklu/duvar piyanosu, çelik para kasası ve ağır medikal/endüstriyel cihazlar için 400 kg kapasiteli sarsıntısız dış cephe transferi.
                </p>
              </Link>

              <Link
                href="/bursa-merkez-ceyiz-tasima"
                className="p-5 rounded-2xl bg-slate-50 dark:bg-navy border border-slate-200 dark:border-white/10 hover:border-primary transition-all group"
              >
                <div className="font-bold text-secondary dark:text-white group-hover:text-primary mb-1.5 flex items-center justify-between">
                  <span>Çeyiz Taşıma &amp; Yeni Ev Kurulumu</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Düğün öncesi çeyiz kolileri, sıfır beyaz eşyalar ve mobilyalar için hijyenik ambalajlı, marangoz kurulumlu ve 15. kat asansörlü nakliye.
                </p>
              </Link>

              <Link
                href="/bursa-sehirler-arasi-evden-eve-nakliyat"
                className="sm:col-span-2 lg:col-span-1 p-5 rounded-2xl bg-slate-50 dark:bg-navy border border-slate-200 dark:border-white/10 hover:border-primary transition-all group"
              >
                <div className="font-bold text-secondary dark:text-white group-hover:text-primary mb-1.5 flex items-center justify-between">
                  <span>Bursa Şehirler Arası Nakliyat (81 İl)</span>
                  <ArrowRight className="w-4 h-4 text-primary shrink-0" />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  İstanbul, Ankara, İzmir ve Türkiye&apos;nin 81 iline Bursa çıkışlı/varışlı uzun yol ambalajlı, marangozlu ve asansörlü evden eve nakliyat.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bursa Evden Eve Nakliyat & 6 Ana İlçe İç Otorite Bölümü */}
      <section className="py-16 bg-gradient-to-br from-slate-900 via-[#071320] to-slate-950 text-white border-y border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-10 backdrop-blur-sm">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4 border border-primary/30">
                  <ShieldCheck className="w-4 h-4" />
                  15. Kata Kadar Asansörlü &amp; Marangozlu Ev Taşıma
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-white mb-4">
                  Bursa Evden Eve Nakliyat ve Anahtar Teslim Taşıma
                </h2>
                <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6">
                  <strong>Bursa Kiralık Asansör CNC</strong> olarak yalnızca dış cephe mobil asansör kiralama değil; kapalı çelik kasa araçlarımız, ambalajlı taşıma ekibimiz ve marangoz desteğimizle 6 ana ilçede komple <strong>asansörlü evden eve nakliyat</strong> hizmeti de sunuyoruz. Ücretsiz keşif ve sabit fiyat teklifi için 7/24{' '}
                  <a href="tel:05056080700" className="text-white font-bold hover:text-primary underline">0505 608 07 00</a> hattımızdan ulaşabilirsiniz.
                </p>
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                  <span className="text-slate-400 py-1">6 Ana İlçe Nakliyat &amp; Asansör Sayfalarımız:</span>
                  <Link href="/nilufer-evden-eve-nakliyat" className="px-3 py-1.5 bg-white/10 hover:bg-primary text-slate-200 hover:text-white rounded-lg transition-colors border border-white/10">Nilüfer Evden Eve Nakliyat</Link>
                  <Link href="/osmangazi-evden-eve-nakliyat" className="px-3 py-1.5 bg-white/10 hover:bg-primary text-slate-200 hover:text-white rounded-lg transition-colors border border-white/10">Osmangazi Evden Eve Nakliyat</Link>
                  <Link href="/yildirim-evden-eve-nakliyat" className="px-3 py-1.5 bg-white/10 hover:bg-primary text-slate-200 hover:text-white rounded-lg transition-colors border border-white/10">Yıldırım Evden Eve Nakliyat</Link>
                  <Link href="/mudanya-evden-eve-nakliyat" className="px-3 py-1.5 bg-white/10 hover:bg-primary text-slate-200 hover:text-white rounded-lg transition-colors border border-white/10">Mudanya Evden Eve Nakliyat</Link>
                  <Link href="/gursu-evden-eve-nakliyat" className="px-3 py-1.5 bg-white/10 hover:bg-primary text-slate-200 hover:text-white rounded-lg transition-colors border border-white/10">Gürsu Evden Eve Nakliyat</Link>
                  <Link href="/gemlik-evden-eve-nakliyat" className="px-3 py-1.5 bg-white/10 hover:bg-primary text-slate-200 hover:text-white rounded-lg transition-colors border border-white/10">Gemlik Evden Eve Nakliyat</Link>
                  <Link href="/bursa-evden-eve-nakliyat" className="px-3 py-1.5 bg-white/10 hover:bg-primary text-slate-200 hover:text-white rounded-lg transition-colors border border-white/10">Bursa Asansörlü Evden Eve Nakliyat</Link>
                </div>
              </div>

              <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-4 w-full sm:w-auto">
                <Link
                  href="/bursa-evden-eve-nakliyat"
                  className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-orange-600 text-white font-extrabold px-8 py-4 rounded-2xl transition-all shadow-xl shadow-primary/20 text-base text-center"
                >
                  <span>Evden Eve Nakliyat Detayları</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="tel:05056080700"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-2xl transition-all border border-white/15 text-base text-center"
                >
                  <Phone className="w-5 h-5 text-primary" />
                  <span>0505 608 07 00</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="py-20 bg-white dark:bg-background"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="h-64 bg-slate-100 dark:bg-navy-light rounded-3xl animate-pulse" /></div></div>}>
        <ReferencesGallery />
      </Suspense>

      <section className="py-24 relative overflow-hidden opacity-[1] bg-[#000000c9]">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-full opacity-10 pointer-events-none">
            <Image
              src="/images/service-abstract.png"
              alt="Bursa mobil asansör hizmeti"
              fill
              className="object-cover"
              sizes="50vw"
            />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-white">{t('home.why_choose_us', 'Neden Bizi Tercih Etmelisiniz?')}</h2>
              <div className="space-y-6 text-lg text-slate-200">
                <p dangerouslySetInnerHTML={{ __html: t('home.trust_p1', "Bursa'da uzun yıllara dayanan lojistik ve taşıma tecrübemizle, müşterilerimize <strong class='text-white'>en sorunsuz ve profesyonel</strong> kiralık mobil asansör hizmetini sunuyoruz.") }} />
                <p dangerouslySetInnerHTML={{ __html: t('home.trust_p2', "Klasik yöntemlerin aksine; eşyalarınızı merdiven dairesine sokmadan, duvarları çizmeden ve eşyalarınıza zarar vermeden doğrudan taşıma işlemini gerçekleştiriyoruz. Üstelik <strong class='text-white'>15. kata kadar çıkar</strong> kapasitemizle yüksek binalarda bile kolaylık sağlıyoruz.") }} />
                <p dangerouslySetInnerHTML={{ __html: t('home.trust_p3', "İhtiyaç duymanız halinde sadece asansör değil, <strong class='text-white'>gerekli durumlarda taşıma personeli (hamal) ve nakliye kamyonu desteği de verilir</strong>. İşimizi ciddiye alıyoruz: Tam saatinde oluruz, özenli çalışırız, makinelerimiz bakımlıdır ve iş güvenliğine dikkat ederiz.") }} />
              </div>
              <div className="mt-10">
                <CTASection />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white dark:bg-navy-light p-6 rounded-3xl shadow-lg border border-border dark:border-white/10 text-center transform translate-y-8">
                <div className="text-4xl font-display font-black text-primary mb-2">15.</div>
                <div className="font-semibold text-secondary dark:text-white" dangerouslySetInnerHTML={{ __html: t('home.up_to_floor', 'Kata Kadar<br/>Erişim') }} />
              </div>
              <div className="bg-secondary p-6 rounded-3xl shadow-lg text-center">
                <div className="text-4xl font-display font-black text-white mb-2">7/24</div>
                <div className="font-semibold text-slate-100">{t('features.f2_title', 'Kesintisiz')}<br />Hizmet</div>
              </div>
              <div className="bg-primary p-6 rounded-3xl shadow-lg text-center transform translate-y-8">
                <div className="text-4xl font-display font-black text-white mb-2">Tam</div>
                <div className="font-semibold text-white/90" dangerouslySetInnerHTML={{ __html: t('home.operator_control', 'Operatör<br/>Kontrolü') }} />
              </div>
              <div className="bg-white dark:bg-navy-light p-6 rounded-3xl shadow-lg border border-border dark:border-white/10 text-center">
                <div className="text-4xl font-display font-black text-primary mb-2">17</div>
                <div className="font-semibold text-secondary dark:text-white" dangerouslySetInnerHTML={{ __html: t('home.active_network', 'İlçede<br/>Aktif Ağ') }} />
              </div>
              <div className="bg-white dark:bg-navy-light p-6 rounded-3xl shadow-lg border border-border dark:border-white/10 text-center transform translate-y-8">
                <div className="text-4xl font-display font-black text-primary mb-2">₺0</div>
                <div className="font-semibold text-secondary dark:text-white" dangerouslySetInnerHTML={{ __html: t('home.free_appraisal', 'Ücretsiz<br/>Ekspertiz') }} />
              </div>
              <div className="bg-secondary p-6 rounded-3xl shadow-lg text-center">
                <div className="text-4xl font-display font-black text-white mb-2">Özenli</div>
                <div className="font-semibold text-slate-100" dangerouslySetInnerHTML={{ __html: t('home.customer_sat', 'Dış Cephe<br/>Taşıma') }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white dark:bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Guide Section */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 dark:bg-navy-light/30 p-8 md:p-10 rounded-[2.5rem] border border-slate-200 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow relative group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity">
                <ArrowUpToLine className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6">
                   {t('nav.blog', 'Uzman Rehberi')}
                </div>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-secondary dark:text-white mb-6 leading-tight">
                  {t('home.guide_title', 'Bursa Asansör Kiralama Rehberi: Nelere Dikkat Etmeli?')}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg italic border-l-4 border-primary/30 pl-6">
                  {t('home.guide_desc', "Bursa'nın dar sokakları ve yüksek binalarında asansör kurulumu teknik uzmanlık gerektirir.")}{" "}
                  Özellikle{" "}
                  <Link href="/osmangazi-kiralik-asansor" className="text-primary font-semibold not-italic hover:underline">Osmangazi kiralık asansör</Link>{" "}
                  ve{" "}
                  <Link href="/yildirim-kiralik-asansor" className="text-primary font-semibold not-italic hover:underline">Yıldırım kiralık asansör</Link>{" "}
                  kurulumlarında sokak eğimi ve kablo mesafesi;{" "}
                  <Link href="/nilufer-kiralik-asansor" className="text-primary font-semibold not-italic hover:underline">Nilüfer kiralık asansör</Link>{" "}
                  bölgelerinde site içi yanaşma alanı,{" "}
                  <Link href="/mudanya-evden-eve-nakliyat" className="text-primary font-semibold not-italic hover:underline">Mudanya evden eve nakliyat</Link>{" "}
                  ve Güzelyalı/Bademli sahil hattında ise rüzgar ve bahçe mesafesi önceden değerlendirilir.
                </p>
              </div>
            </motion.div>

            {/* Pricing Section */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-orange-50/30 dark:bg-primary/5 p-8 md:p-10 rounded-[2.5rem] border border-primary/20 dark:border-primary/10 shadow-sm hover:shadow-md transition-shadow relative group"
            >
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity text-primary">
                <Truck className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 text-xs font-bold uppercase tracking-wider mb-6">
                  {t('features.f4_title', 'Fiyatlandırma & Detaylar')}
                </div>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-secondary dark:text-white mb-6 leading-tight">
                  {t('home.pricing_title', 'Bursa Asansör Kiralama Fiyatları ve Kiralık Asansör Ücretleri')}
                </h2>
                <div className="space-y-6">
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">
                    {t('home.pricing_desc', "Kiralık mobil asansör ücretlerimiz; kurulum yapılacak katın yüksekliği (15. kata kadar), taşınacak eşyanın veya malzemenin miktarı ve operasyonun tahmini süresine göre şeffaf bir şekilde belirlenir. Binanın önündeki ağaç, elektrik teli gibi engeller operatörümüz tarafından değerlendirilir ve en güvenli kurulum sağlanır. İhtiyaç halinde eşya taşıma personeli (hamal) ve nakliye aracı da fiyat teklifine dahil edilebilir. Gizli ücret veya sürpriz maliyet yoktur.")}
                  </p>
                  <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-navy-light shadow-sm">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-slate-100 dark:bg-navy text-slate-800 dark:text-slate-200 font-bold">
                        <tr>
                          <th className="p-3 border-b border-slate-200 dark:border-white/10">Kat Aralığı</th>
                          <th className="p-3 border-b border-slate-200 dark:border-white/10">Kurulum Süresi</th>
                          <th className="p-3 border-b border-slate-200 dark:border-white/10">Kiralama Modeli</th>
                          <th className="p-3 border-b border-slate-200 dark:border-white/10">Dahil Olanlar</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-white/10 text-slate-700 dark:text-slate-300">
                        <tr>
                          <td className="p-3 font-semibold text-secondary dark:text-white">2. – 6. Kat</td>
                          <td className="p-3">20 – 30 Dakika</td>
                          <td className="p-3">Saatlik / Tek Sefer</td>
                          <td className="p-3">Operatör + Kurulum + Yakıt</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-semibold text-secondary dark:text-white">7. – 11. Kat</td>
                          <td className="p-3">30 – 40 Dakika</td>
                          <td className="p-3">Saatlik / Yarım Gün</td>
                          <td className="p-3">Operatör + Kurulum + Yakıt</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-semibold text-secondary dark:text-white">12. – 15. Kat (45-50m)</td>
                          <td className="p-3">40 – 45 Dakika</td>
                          <td className="p-3">Saatlik / Günlük</td>
                          <td className="p-3">Uzman Operatör + Rüzgar Kontrolü</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="bg-white dark:bg-navy-light p-5 rounded-2xl border border-primary/20 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-primary font-bold text-base flex items-center gap-3">
                      <Phone className="w-5 h-5 shrink-0" />
                      {t('home.call_for_exact_price', 'Net fiyat teklifi ve ücretsiz yerinde keşif için bizi arayın.')}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      <Link
                        href="/asansor-ve-tasinma-hesaplayici"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white/10 hover:bg-black text-white font-bold text-xs sm:text-sm whitespace-nowrap transition-colors shadow-sm"
                      >
                        Ücretsiz Uygunluk &amp; m³ Hesapla <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        href="/bursa-merkez-kiralik-asansor-fiyatlari"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary hover:bg-orange-600 text-white font-bold text-xs sm:text-sm whitespace-nowrap transition-colors shadow-sm"
                      >
                        2027 Fiyat Rehberi <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-display font-bold text-secondary dark:text-white mb-3">
            Bursa&apos;da Kiralık Asansör Firması Seçerken Bakılacak 5 Kriter
          </h2>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-8">
            Bursa asansör firmaları arasında karar verirken fiyattan önce aşağıdaki noktaları sorun. Biz bu 5 başlıkta nasıl çalıştığımızı açıkça yazıyoruz.
          </p>
          <ol className="space-y-4">
            {[
              { t: "Operatör kiralamaya dahil mi?", d: "Mobil asansörü kullanan operatör makinenin başında olmalı. Bizde operatör, kurulum ve yakıt kiralama ücretine dahildir." },
              { t: "Fiyat neye göre belirleniyor?", d: "Ücret; kat yüksekliği, çalışma süresi, mesafe ve taşınacak yüke göre değişir. Teklif öncesi bu kalemleri size açıkça söyleriz, gizli ücret veya sürpriz maliyet çıkarmayız." },
              { t: "Kurulum uygunluğu önceden kontrol ediliyor mu?", d: "Bina cephesi, aracın duracağı alan, ağaç ve elektrik teli gibi engeller önceden değerlendirilmeli. Cephe fotoğrafını WhatsApp'tan gönderebilir veya ücretsiz keşif isteyebilirsiniz." },
              { t: "Gerektiğinde 7/24 ulaşabiliyor musunuz?", d: "Taşınma ve tadilat işleri çoğu zaman hafta sonu ve akşam saatlerine denk gelir. Biz haftanın 7 günü, 24 saat hizmet veriyoruz." },
              { t: "Gerçek çalışma örnekleri var mı?", d: "Firmanın sahada yaptığı işleri görmek güven verir. Bursa'da yaptığımız kurulumları Çalışmalarımız sayfasında inceleyebilirsiniz." },
            ].map((item, i) => (
              <li key={item.t} className="flex gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-navy-light border border-slate-200 dark:border-white/10">
                <span className="shrink-0 w-9 h-9 rounded-full bg-primary text-white font-bold flex items-center justify-center">{i + 1}</span>
                <div>
                  <h3 className="font-bold text-secondary dark:text-white mb-1">{item.t}</h3>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">{item.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <Link href="/bursa-merkez-kiralik-asansor-fiyatlari" className="text-primary hover:underline">Kiralık asansör fiyatları nasıl belirlenir →</Link>
            <Link href="/calismalarimiz" className="text-primary hover:underline">Çalışmalarımızı inceleyin →</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50 dark:bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">{t('home.service_network', 'Hizmet Ağımız')}</h2>
            <p className="dark:text-slate-300 text-lg text-slate-700">
              {t('home.service_network_desc', "Bursa merkez konuşlu filomuzla öncelikli olarak Nilüfer, Osmangazi, Yıldırım, Mudanya ve Gürsu ilçelerinde aktif hizmet veriyoruz.")}{" "}
              <Link href="/nilufer-kiralik-asansor" className="text-primary font-semibold hover:underline">Nilüfer kiralık asansör</Link>,{" "}
              <Link href="/osmangazi-kiralik-asansor" className="text-primary font-semibold hover:underline">Osmangazi kiralık asansör</Link>,{" "}
              <Link href="/yildirim-kiralik-asansor" className="text-primary font-semibold hover:underline">Yıldırım kiralık asansör</Link>,{" "}
              <Link href="/mudanya-kiralik-asansor" className="text-primary font-semibold hover:underline">Mudanya kiralık asansör</Link>{" "}
              ve{" "}
              <Link href="/gursu-kiralik-asansor" className="text-primary font-semibold hover:underline">Gürsu kiralık asansör</Link>{" "}
              operasyonlarımızla 15. kata kadar 30 dakikada kurulum sağlıyor; site kuralları için{" "}
              <Link href="/blog/tasinirken-asansor-zorunlu-mu" className="text-primary font-semibold hover:underline">bina asansöründe eşya taşıma rehberimizle</Link>{" "}
              süreci kolaylaştırıyoruz.
            </p>
          </div>
          <div ref={mapSentinelRef}>
            {shouldLoadMap ? (
              <ServiceMap />
            ) : (
              <div className="h-[500px] w-full bg-slate-100 animate-pulse rounded-3xl" />
            )}
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="py-20 bg-white dark:bg-background"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="h-40 bg-slate-100 dark:bg-navy-light rounded-3xl animate-pulse" /></div></div>}>
        <Testimonials />
      </Suspense>

      <Suspense fallback={<div className="py-20 bg-slate-50 dark:bg-background"><div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="h-40 bg-slate-100 dark:bg-navy-light rounded-3xl animate-pulse" /></div></div>}>
        <FaqSection />
      </Suspense>

      <section className="py-20 bg-slate-50 dark:bg-navy/30 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">{t('nav.districts', 'Aktif Hizmet Bölgelerimiz')}</h2>
            <p className="dark:text-slate-300 text-lg text-slate-700">{t('home.districts_desc', "Nilüfer, Mudanya, Osmangazi, Yıldırım, Gürsu ve Gemlik bölgelerine 25-30 dakikada mobil asansör ulaştırıyoruz.")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-secondary dark:text-white">
                <ArrowUpToLine className="w-5 h-5 text-primary" />
                Asansör Kiralama &amp; Saatlik Kiralama
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {DISTRICTS.filter(d => ["nilufer", "mudanya", "osmangazi", "yildirim", "gursu", "gemlik"].includes(d.slug)).map(district => (
                  <Link
                    key={`${district.slug}-asansor`}
                    href={`/${district.slug}-kiralik-asansor`}
                    className="bg-white dark:bg-navy-light text-secondary dark:text-white py-3 px-2 rounded-xl text-center border border-border dark:border-white/10 hover:border-primary hover:text-primary transition-all font-medium text-xs sm:text-sm shadow-sm"
                  >
                    {district.name} Kiralık Asansör
                  </Link>
                ))}
                {DISTRICTS.filter(d => ["nilufer", "mudanya", "osmangazi", "yildirim", "gursu", "gemlik"].includes(d.slug)).map(district => (
                  <Link
                    key={`${district.slug}-fiyat`}
                    href={`/${district.slug}-kiralik-asansor-fiyatlari`}
                    className="bg-white dark:bg-navy-light text-secondary dark:text-white py-3 px-2 rounded-xl text-center border border-border dark:border-white/10 hover:border-primary hover:text-primary transition-all font-medium text-xs sm:text-sm shadow-sm"
                  >
                    {district.name} Asansör Fiyatları
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-secondary dark:text-white">
                <Truck className="w-5 h-5 text-primary" />
                Evden Eve Nakliyat &amp; Saatlik Kurulum
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {DISTRICTS.filter(d => ["nilufer", "mudanya", "osmangazi", "yildirim", "gursu", "gemlik"].includes(d.slug)).map(district => (
                  <Link
                    key={`${district.slug}-nakliyat`}
                    href={`/${district.slug}-evden-eve-nakliyat`}
                    className="bg-white dark:bg-navy-light text-secondary dark:text-white py-3 px-2 rounded-xl text-center border border-border dark:border-white/10 hover:border-primary hover:text-primary transition-all font-medium text-xs sm:text-sm shadow-sm"
                  >
                    {district.name} Evden Eve Nakliyat
                  </Link>
                ))}
                {DISTRICTS.filter(d => ["nilufer", "mudanya", "osmangazi", "yildirim", "gursu", "gemlik"].includes(d.slug)).map(district => (
                  <Link
                    key={`${district.slug}-saatlik`}
                    href={`/${district.slug}-saatlik-asansor-kiralama`}
                    className="bg-white dark:bg-navy-light text-secondary dark:text-white py-3 px-2 rounded-xl text-center border border-border dark:border-white/10 hover:border-primary hover:text-primary transition-all font-medium text-xs sm:text-sm shadow-sm"
                  >
                    {district.name} Saatlik Asansör
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/hizmet-bolgelerimiz"
              className="inline-flex items-center gap-2 px-8 py-3 bg-white dark:bg-navy-light border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-colors shadow-sm"
            >
              Tüm İlçe ve Hizmet Kombinasyonlarını Gör
              <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="mt-3 text-sm text-gray-500 dark:text-slate-400">{DISTRICTS.length} ilçe · {SERVICES.length} hizmet türü</p>
          </div>
        </div>
      </section>
    </>
  );
}
