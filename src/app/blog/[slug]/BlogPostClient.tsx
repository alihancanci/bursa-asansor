"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, Clock, User, MessageCircle, Phone, MapPin, ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PHONE_NUMBER } from "@/data";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";

import { BLOG_POSTS, BlogPost } from "@/data/blog";

const CORE_COMMERCIAL_LINKS = [
  { href: "/", label: "Bursa Kiralık Asansör" },
  { href: "/bursa-merkez-kiralik-asansor-fiyatlari", label: "2026 Kiralık Asansör Fiyatları" },
  { href: "/bursa-evden-eve-nakliyat", label: "Bursa Evden Eve Nakliyat" },
];

const CORE_DISTRICT_LINKS = [
  { href: "/mudanya-kiralik-asansor", label: "Mudanya Kiralık Asansör" },
  { href: "/nilufer-kiralik-asansor", label: "Nilüfer Kiralık Asansör" },
  { href: "/osmangazi-kiralik-asansor", label: "Osmangazi Kiralık Asansör" },
  { href: "/yildirim-kiralik-asansor", label: "Yıldırım Kiralık Asansör" },
  { href: "/gursu-kiralik-asansor", label: "Gürsu Kiralık Asansör" },
  { href: "/gemlik-kiralik-asansor", label: "Gemlik Kiralık Asansör" },
  { href: "/inegol-kiralik-asansor", label: "İnegöl Kiralık Asansör" },
];

const PRIORITY_GUIDE_SLUGS = [
  "tasinirken-asansor-zorunlu-mu",
  "nilufer-kiralik-asansor-yuksek-kat-nakliyat",
  "osmangazi-kiralik-asansor-dar-sokak-tasima",
  "yildirim-kiralik-asansor-egimli-arazi-nakliyat",
  "mudanya-kiralik-asansor-guzelyali-nakliyat",
  "gursu-kiralik-asansor-evden-eve-nakliyat-rehberi",
];

export default function BlogPostClient({ post }: { post: BlogPost }) {
  const relatedPosts = [
    ...BLOG_POSTS.filter((p) => p.slug !== post.slug && PRIORITY_GUIDE_SLUGS.includes(p.slug)),
    ...BLOG_POSTS.filter((p) => p.slug !== post.slug && !PRIORITY_GUIDE_SLUGS.includes(p.slug)),
  ].slice(0, 3);

  return (
    <>
      <Breadcrumbs items={[
        { name: "Blog", path: "/blog" },
        { name: post.title, path: `/blog/${post.slug}` }
      ]} />

      <header className="pt-32 pb-12 bg-slate-50 dark:bg-navy/30 border-b border-slate-200 dark:border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">{post.category}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-bold mb-8 text-secondary dark:text-white leading-tight">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600 dark:text-slate-400">
            <span className="flex items-center gap-2"><User className="w-4 h-4" /> {post.author}</span>
            <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {post.date}</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {post.readTime}</span>
          </div>
        </div>
      </header>

      <main className="py-12 md:py-16 bg-white dark:bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Üst Hızlı Dönüşüm Bandı (Mobil & Masaüstü) */}
          <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-[#071320] text-white border border-primary/30 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <div className="text-xs font-bold uppercase tracking-wider text-primary mb-1">Bursa 7/24 Operatörlü Mobil Asansör</div>
              <p className="text-sm sm:text-base font-semibold text-slate-100">15. kata kadar 30 dakikada kurulum · 5 dakikada net fiyat alın</p>
            </div>
            <div className="flex items-center gap-2.5 w-full sm:w-auto shrink-0">
              <a
                href={`tel:${PHONE_NUMBER.replace(/\D/g, "")}`}
                onClick={() => trackPhoneClick(`Blog Top: ${post.slug}`)}
                className="flex-1 sm:flex-none px-4 py-2.5 bg-primary hover:bg-orange-600 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" /> Hemen Ara
              </a>
              <a
                href={`https://wa.me/905056080700?text=${encodeURIComponent(`Merhaba, "${post.title}" yazınızı okudum. Bursa kiralık asansör fiyatı almak istiyorum.`)}`}
                onClick={() => trackWhatsAppClick(`Blog Top: ${post.slug}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none px-4 py-2.5 bg-[#25D366] hover:bg-[#1DA851] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mb-12 rounded-3xl overflow-hidden shadow-lg h-[320px] sm:h-[400px] relative">
            <Image 
              src={post.image} 
              alt={post.title} 
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          </motion.div>

          <article className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-secondary dark:prose-headings:text-white prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6 prose-h3:text-2xl prose-h3:mt-8 prose-h3:mb-4 [&_p]:text-slate-800 dark:[&_p]:text-slate-200 [&_li]:text-slate-800 dark:[&_li]:text-slate-200 prose-p:leading-relaxed prose-a:text-primary hover:prose-a:underline prose-strong:text-secondary dark:prose-strong:text-white prose-img:rounded-2xl prose-img:shadow-md" dangerouslySetInnerHTML={{ __html: post.content }} />

          <div className="mt-14 bg-gradient-to-br from-slate-50 to-primary/5 dark:from-navy-light/50 dark:to-primary/10 border border-primary/20 rounded-3xl p-8 md:p-10 text-center shadow-lg">
            <h3 className="text-2xl md:text-3xl font-bold text-secondary dark:text-white mb-3">Bursa&apos;da Saatlik &amp; Günlük Net Fiyat Alın</h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6 max-w-2xl mx-auto leading-relaxed">Bina cephesi ve kat bilginizi paylaşın, 5 dakikada operatör dahil kiralık asansör veya komple asansörlü nakliyat fiyatınızı iletelim.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-8">
              <a
                href={`tel:${PHONE_NUMBER.replace(/\D/g, "")}`}
                onClick={() => trackPhoneClick(`Blog Bottom: ${post.slug}`)}
                className="w-full sm:w-auto px-7 py-4 bg-primary hover:bg-orange-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl shadow-primary/20"
              >
                <Phone className="w-5 h-5" /> {PHONE_NUMBER}
              </a>
              <a
                href={`https://wa.me/905056080700?text=${encodeURIComponent(`Merhaba, "${post.title}" yazınızdan ulaşıyorum. Kiralık asansör / nakliyat fiyatı almak istiyorum.`)}`}
                onClick={() => trackWhatsAppClick(`Blog Bottom: ${post.slug}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-4 bg-[#25D366] hover:bg-[#1DA851] text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl shadow-[#25D366]/20"
              >
                <MessageCircle className="w-5 h-5" /> WhatsApp&apos;tan Teklif Al
              </a>
            </div>
            <div className="pt-6 border-t border-slate-200 dark:border-white/10 space-y-4">
              <div className="flex flex-wrap justify-center gap-2">
                {CORE_COMMERCIAL_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="px-3.5 py-1.5 rounded-lg bg-primary/10 border border-primary/30 text-xs font-bold text-primary hover:bg-primary hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center justify-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" /> Öncelikli Hizmet Bölgelerimiz
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {CORE_DISTRICT_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="px-3 py-1.5 rounded-lg bg-white dark:bg-navy border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-primary hover:text-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <section className="mt-14">
            <h3 className="text-xl md:text-2xl font-display font-bold text-secondary dark:text-white mb-5">
              İlgili Taşınma ve Saha Rehberleri
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="group p-5 rounded-2xl bg-slate-50 dark:bg-navy-light border border-slate-200 dark:border-white/10 hover:border-primary transition-all flex flex-col justify-between gap-3"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                      {related.category}
                    </span>
                    <h4 className="text-sm font-bold text-secondary dark:text-white group-hover:text-primary transition-colors mt-1 line-clamp-2">
                      {related.title}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    Rehberi İncele <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <div className="mt-16 pt-8 border-t border-slate-200 dark:border-white/10">
            <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Etiketler</h4>
            <div className="flex flex-wrap gap-2">
              {post.keywords.map(keyword => (
                <span key={keyword} className="bg-slate-100 dark:bg-navy-light text-slate-700 dark:text-slate-300 px-3 py-1 rounded-full text-sm">#{keyword}</span>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
