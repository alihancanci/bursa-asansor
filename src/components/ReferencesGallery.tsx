"use client";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowRight, ImageIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Marquee from "./ui/marquee";

interface ReferenceItem {
  id: number;
  image: string;
  titleKey: string;
  descKey: string;
  badge: string;
  duration: string;
  href: string;
  category: "installation" | "night" | "sensitive" | "corporate";
}

const REFERENCES: ReferenceItem[] = [
  {
    id: 1,
    image: "/images/references/bursa-mobil-asansor-kiralama-referans-1.jpg",
    titleKey: "references.items.ref1_title",
    descKey: "references.items.ref1_desc",
    badge: "Nilüfer · 13. Kat Site Kurulumu",
    duration: "35 dk kurulum",
    href: "/nilufer-kiralik-asansor",
    category: "installation"
  },
  {
    id: 2,
    image: "/images/references/gece-asansorlu-tasimacilik-bursa-referans-2.jpg",
    titleKey: "references.items.ref2_title",
    descKey: "references.items.ref2_desc",
    badge: "Osmangazi · 8. Kat Gece & Dar Cadde",
    duration: "25 dk kurulum",
    href: "/osmangazi-kiralik-asansor",
    category: "night"
  },
  {
    id: 3,
    image: "/images/references/yuksek-kat-esya-tasima-asansoru-referans-3.jpg",
    titleKey: "references.items.ref3_title",
    descKey: "references.items.ref3_desc",
    badge: "Yıldırım · 12. Kat Yüksek Cephe",
    duration: "30 dk kurulum",
    href: "/yildirim-kiralik-asansor",
    category: "sensitive"
  },
  {
    id: 4,
    image: "/images/references/bursa-asansorlu-nakliyat-uygulamalari-referans-4.jpg",
    titleKey: "references.items.ref4_title",
    descKey: "references.items.ref4_desc",
    badge: "Mudanya · 9. Kat Sahil & Eğimli Zemin",
    duration: "30 dk kurulum",
    href: "/mudanya-kiralik-asansor",
    category: "corporate"
  }
];

export function ReferencesGallery() {
  const { t } = useTranslation();

  return (
    <section className="py-24 bg-white dark:bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary mb-4"
            >
              <ImageIcon className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">{t('references.title', 'Çalışmalarımız')}</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-display font-black text-black dark:text-white mb-4 italic"
            >
              {t('references.title', 'Çalışmalarımız')}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-gray-700 dark:text-slate-300"
            >
              {t('references.subtitle', "Bursa'nın her köşesinde, her gün onlarca mutlu müşteri ve başarılı taşıma.")}
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link 
              href="/calismalarimiz" 
              className="inline-flex items-center gap-2 text-primary font-bold border-b-2 border-primary/20 hover:border-primary transition-all pb-1 group"
            >
              {t('references.view_all', 'Tüm Çalışmalarımızı Gör')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="relative flex flex-col items-center justify-center overflow-hidden">
        <Marquee pauseOnHover className="[--duration:40s]">
          {REFERENCES.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="relative block w-72 md:w-96 aspect-[3/4] overflow-hidden rounded-3xl border border-border dark:border-white/10 bg-slate-100 dark:bg-navy shadow-lg hover:shadow-2xl transition-all duration-500 group"
            >
              <Image
                src={item.image}
                alt={`${item.badge} - ${t(item.titleKey)}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
              />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                <span className="px-3 py-1 rounded-full bg-slate-950/80 text-white text-xs font-bold backdrop-blur-sm border border-white/15">
                  {item.badge}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-primary text-white text-[11px] font-bold shadow-sm shrink-0">
                  {item.duration}
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-white font-bold text-lg mb-1.5 group-hover:text-primary transition-colors">
                  {t(item.titleKey)}
                </h3>
                <p className="text-slate-200 text-xs sm:text-sm leading-relaxed line-clamp-3">
                  {t(item.descKey)}
                </p>
              </div>
            </Link>
          ))}
        </Marquee>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="rounded-3xl bg-slate-50 dark:bg-navy-light border border-slate-200 dark:border-white/10 p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            <div className="flex gap-3.5">
              <span className="shrink-0 w-8 h-8 rounded-full bg-primary text-white font-bold text-sm flex items-center justify-center">1</span>
              <div>
                <h3 className="font-bold text-secondary dark:text-white text-sm sm:text-base mb-1">Cephe Fotoğrafı &amp; Kat Gönderin</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">Mahalle, kurulacak kat ve binanın ön cephe fotoğrafını WhatsApp hattımıza iletin.</p>
              </div>
            </div>
            <div className="flex gap-3.5">
              <span className="shrink-0 w-8 h-8 rounded-full bg-primary text-white font-bold text-sm flex items-center justify-center">2</span>
              <div>
                <h3 className="font-bold text-secondary dark:text-white text-sm sm:text-base mb-1">5 Dakikada Uygunluk &amp; Net Fiyat</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">Operatörümüz tel, ağaç ve yanaşma açısını kontrol edip operatör dahil net ücreti paylaşsın.</p>
              </div>
            </div>
            <div className="flex gap-3.5">
              <span className="shrink-0 w-8 h-8 rounded-full bg-primary text-white font-bold text-sm flex items-center justify-center">3</span>
              <div>
                <h3 className="font-bold text-secondary dark:text-white text-sm sm:text-base mb-1">25–35 Dakikada Sahada Kurulum</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">Randevu saatinde aracımız kapınızda teraziye alınır; 15. kata kadar güvenli transfer başlar.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

