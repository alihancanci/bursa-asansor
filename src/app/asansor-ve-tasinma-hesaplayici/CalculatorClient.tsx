"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DISTRICTS, PHONE_NUMBER } from "@/data";
import { trackPhoneClick, trackWhatsAppClick } from "@/lib/analytics";
import {
  ArrowUpToLine,
  Boxes,
  Building2,
  CheckCircle2,
  AlertTriangle,
  MessageCircle,
  PhoneCall,
  Truck,
  Clock,
  ShieldCheck,
  Plus,
  Minus,
} from "lucide-react";

type ServiceMode = "both" | "elevator_only";
type HomeSizeId = "1+1" | "2+1" | "3+1" | "4+1";
type FacadeAccessId = "balcony" | "french_window" | "standard_window";
type StreetAccessId = "easy" | "narrow_or_sloped" | "obstacle_or_garden";

interface HomeSizePreset {
  id: HomeSizeId;
  label: string;
  baseVolumeM3: number;
  baseBoxes: number;
  wardrobeBoxes: number;
  crewText: string;
  baseHours: [number, number];
}

interface ExtraItemPreset {
  id: string;
  label: string;
  volumeM3: number;
  extraBoxes: number;
}

const HOME_PRESETS: HomeSizePreset[] = [
  { id: "1+1", label: "1+1 / Stüdyo", baseVolumeM3: 16, baseBoxes: 18, wardrobeBoxes: 2, crewText: "3 Kişilik Ekip + Marangoz", baseHours: [2.5, 3.5] },
  { id: "2+1", label: "2+1 Daire", baseVolumeM3: 28, baseBoxes: 30, wardrobeBoxes: 3, crewText: "4 Kişilik Ekip + Marangoz", baseHours: [3.5, 4.5] },
  { id: "3+1", label: "3+1 Daire", baseVolumeM3: 42, baseBoxes: 45, wardrobeBoxes: 4, crewText: "4–5 Kişilik Ekip + Marangoz", baseHours: [4.5, 6] },
  { id: "4+1", label: "4+1 / Villa", baseVolumeM3: 60, baseBoxes: 68, wardrobeBoxes: 6, crewText: "5–6 Kişilik VIP Ekip + Çift Marangoz", baseHours: [6, 8] },
];

const EXTRA_ITEMS: ExtraItemPreset[] = [
  { id: "l_sofa", label: "Köşe / L Koltuk veya Ek Salon Takımı", volumeM3: 4, extraBoxes: 1 },
  { id: "double_fridge", label: "Gardırop Tipi Büyük Buzdolabı / Derin Dondurucu", volumeM3: 2.5, extraBoxes: 0 },
  { id: "extra_wardrobe", label: "Ek Sürgülü Gardırop (3+ Kapaklı)", volumeM3: 3.5, extraBoxes: 4 },
  { id: "balcony_set", label: "Balkon / Bahçe Mobilyası veya Koşu Bandı", volumeM3: 3, extraBoxes: 2 },
];

const CORE_MOVING_SLUGS = new Set(["nilufer", "osmangazi", "yildirim", "mudanya", "gursu", "gemlik", "bursa-merkez"]);

export default function CalculatorClient() {
  const [mode, setMode] = useState<ServiceMode>("both");
  const [districtSlug, setDistrictSlug] = useState<string>("nilufer");
  const [floor, setFloor] = useState<number>(6);
  const [facade, setFacade] = useState<FacadeAccessId>("balcony");
  const [street, setStreet] = useState<StreetAccessId>("easy");
  const [homeSize, setHomeSize] = useState<HomeSizeId>("2+1");
  const [extraCounts, setExtraCounts] = useState<Record<string, number>>({});

  const selectableDistricts = useMemo(
    () => DISTRICTS.filter((d) => d.slug !== "bursa-merkez"),
    []
  );

  const selectedDistrict = useMemo(
    () => selectableDistricts.find((d) => d.slug === districtSlug) ?? selectableDistricts[0],
    [districtSlug, selectableDistricts]
  );

  const isMovingAvailableInDistrict = CORE_MOVING_SLUGS.has(districtSlug);

  const result = useMemo(() => {
    const approxMeters = Math.round(floor * 3.15);
    const preset = HOME_PRESETS.find((p) => p.id === homeSize) ?? HOME_PRESETS[1];

    let addedVolume = 0;
    let addedBoxes = 0;
    for (const item of EXTRA_ITEMS) {
      const qty = extraCounts[item.id] ?? 0;
      addedVolume += qty * item.volumeM3;
      addedBoxes += qty * item.extraBoxes;
    }

    const totalVolumeM3 = Math.round(preset.baseVolumeM3 + addedVolume);
    const totalBoxes = preset.baseBoxes + addedBoxes;

    let truckClass = "18–22 m³ Kapalı Çelik Kasa Kamyonet";
    if (totalVolumeM3 > 52) {
      truckClass = "60+ m³ Uzun Şasi 10 Teker Nakliye Kamyonu";
    } else if (totalVolumeM3 > 35) {
      truckClass = "45–50 m³ 6 Teker Kapalı Çelik Kasa Kamyon";
    } else if (totalVolumeM3 > 21) {
      truckClass = "32–36 m³ Orta Boy Kapalı Çelik Kasa Kamyon";
    }

    let suitabilityStatus: "suitable" | "photo_check" | "over_limit" = "suitable";
    let suitabilityTitle = "Dış Cephe Mobil Asansör Kurulumuna Uygun";
    let suitabilityNote = "Standart balkon/pencere yanaşmasıyla 20–35 dakikada sarsıntısız kurulum sağlanabilir.";

    if (floor > 15) {
      suitabilityStatus = "over_limit";
      suitabilityTitle = "15. Kat Sınırı Üstü (Özel Planlama Gerekir)";
      suitabilityNote = "Mobil dış cephe asansörleri maksimum 15. kata (45–50m) ulaşır. 16. kat ve üzeri için bina yük asansörü veya aktarmalı çözüm planlanır.";
    } else if (street === "obstacle_or_garden" || facade === "standard_window" || floor >= 13) {
      suitabilityStatus = "photo_check";
      suitabilityTitle = "Kurulabilir — WhatsApp Cephe Fotoğrafı ile Teyit Önerilir";
      suitabilityNote =
        street === "obstacle_or_garden"
          ? "Bahçe payı, ağaç veya tel mesafesi için yatay bom açısı cephe fotoğrafıyla 5 dakikada ücretsiz kontrol edilir."
          : facade === "standard_window"
          ? "Çift kanat/orta kayıtlı pencerede kanat açıklığı büyük mobilya ölçüsüne göre fotoğraf üzerinden kontrol edilir."
          : "13–15. kat (40–50m) yüksek erişimli teleskopik aracımız yönlendirilir; park alanı cephe fotoğrafıyla teyit edilir.";
    }

    const basketCapacityKg = floor <= 5 ? 400 : floor <= 10 ? 350 : 300;
    const setupMinutes = floor <= 5 ? "15–20 Dk" : floor <= 10 ? "25–30 Dk" : "35–45 Dk";
    const boomClass =
      floor <= 7
        ? street === "narrow_or_sloped"
          ? "3.5 Ton Kompakt Dar Sokak & Hidrolik Denge Ayaklı Asansör"
          : "Standart Teleskopik Mobil Eşya Asansörü (25m Sınıfı)"
        : "Yüksek Erişimli 45–50m Alman Raylı Teleskopik Mobil Asansör";

    const durationText =
      mode === "elevator_only"
        ? floor <= 7
          ? "1 – 2.5 Saat (Saatlik Kiralama)"
          : "1.5 – 3 Saat (Saatlik Kiralama)"
        : `${preset.baseHours[0]} – ${preset.baseHours[1]} Saat`;

    return {
      approxMeters,
      basketCapacityKg,
      setupMinutes,
      boomClass,
      suitabilityStatus,
      suitabilityTitle,
      suitabilityNote,
      totalVolumeM3,
      totalBoxes,
      wardrobeBoxes: preset.wardrobeBoxes,
      truckClass,
      crewText: mode === "elevator_only" ? "MYK Sertifikalı Asansör Operatörü Dahil" : preset.crewText,
      durationText,
    };
  }, [extraCounts, facade, floor, homeSize, mode, street]);

  const updateExtra = (id: string, delta: number) => {
    setExtraCounts((prev) => {
      const nextVal = Math.max(0, Math.min(5, (prev[id] ?? 0) + delta));
      return { ...prev, [id]: nextVal };
    });
  };

  const cleanPhone = PHONE_NUMBER.replace(/\D/g, "");
  const whatsappSummary = useMemo(() => {
    const facadeLabel =
      facade === "balcony" ? "Açık Balkon" : facade === "french_window" ? "Fransız Cam" : "Çift Kanat Pencere";
    const streetLabel =
      street === "easy" ? "Bina Önü Açık" : street === "narrow_or_sloped" ? "Dar/Eğimli Sokak" : "Bahçe/Ağaç Mesafeli";

    if (mode === "elevator_only" || !isMovingAvailableInDistrict) {
      return `Merhaba, web sitenizdeki hesaplayıcıdan yazıyorum:\n• Hizmet: Sadece Kiralık Mobil Asansör\n• İlçe: ${selectedDistrict.name}\n• Kat: ${floor}. Kat (~${result.approxMeters}m)\n• Cephe: ${facadeLabel} (${streetLabel})\n5 dakikada net saatlik fiyat alabilir miyim?`;
    }

    return `Merhaba, web sitenizdeki hesaplayıcıdan yazıyorum:\n• Hizmet: Asansörlü Evden Eve Nakliyat\n• İlçe: ${selectedDistrict.name}\n• Konut: ${homeSize} (~${result.totalVolumeM3} m³ / ~${result.totalBoxes} koli)\n• Kat: ${floor}. Kat (~${result.approxMeters}m) - ${facadeLabel}\n• Önerilen Araç: ${result.truckClass}\n5 dakikada net sabit fiyat teklifi alabilir miyim?`;
  }, [facade, floor, homeSize, isMovingAvailableInDistrict, mode, result, selectedDistrict.name, street]);

  const whatsappHref = `https://wa.me/90${cleanPhone.replace(/^0/, "")}?text=${encodeURIComponent(whatsappSummary)}`;

  return (
    <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
      {/* Left Column: Touch-First Controls */}
      <div className="lg:col-span-7 bg-white dark:bg-slate-800 rounded-3xl p-5 sm:p-8 border border-slate-200 dark:border-slate-700 shadow-xl space-y-7">
        {/* Step 1: Service Mode */}
        <div>
          <span className="block text-xs font-extrabold uppercase tracking-wider text-primary mb-2.5">
            1. Hesaplama Türünü Seçin
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              aria-pressed={mode === "both"}
              onClick={() => setMode("both")}
              className={`min-h-12 px-4 py-3.5 rounded-2xl border-2 text-left font-bold text-sm transition-all flex items-center gap-3 ${
                mode === "both"
                  ? "border-primary bg-primary/10 text-slate-900 dark:text-white shadow-sm"
                  : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary/40"
              }`}
            >
              <Truck className="w-5 h-5 text-primary shrink-0" />
              <span>Komple Asansörlü Ev Taşıma (m³ + Asansör)</span>
            </button>
            <button
              type="button"
              aria-pressed={mode === "elevator_only"}
              onClick={() => setMode("elevator_only")}
              className={`min-h-12 px-4 py-3.5 rounded-2xl border-2 text-left font-bold text-sm transition-all flex items-center gap-3 ${
                mode === "elevator_only"
                  ? "border-primary bg-primary/10 text-slate-900 dark:text-white shadow-sm"
                  : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary/40"
              }`}
            >
              <ArrowUpToLine className="w-5 h-5 text-primary shrink-0" />
              <span>Sadece Saatlik Mobil Asansör Kiralama</span>
            </button>
          </div>
        </div>

        {/* Step 2: District & Floor */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="calc-district" className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              2. Bursa İlçesi
            </label>
            <select
              id="calc-district"
              value={districtSlug}
              onChange={(e) => setDistrictSlug(e.target.value)}
              className="w-full min-h-12 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm font-bold text-slate-900 dark:text-white focus:border-primary focus:outline-none"
            >
              {selectableDistricts.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name} {CORE_MOVING_SLUGS.has(d.slug) ? "(Asansör + Nakliyat)" : "(Sadece Kiralık Asansör)"}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="calc-floor" className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                3. Kaçıncı Kat?
              </label>
              <span className="text-sm font-black text-primary">
                {floor > 15 ? "16+ Kat" : `${floor}. Kat`} (~{result.approxMeters}m)
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Katı azalt"
                onClick={() => setFloor((f) => Math.max(2, f - 1))}
                className="min-h-12 min-w-12 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-900 dark:text-white hover:border-primary"
              >
                <Minus className="w-4 h-4" />
              </button>
              <input
                id="calc-floor"
                type="range"
                min={2}
                max={16}
                value={floor}
                onChange={(e) => setFloor(Number(e.target.value))}
                className="w-full accent-orange-500 h-3 cursor-pointer"
              />
              <button
                type="button"
                aria-label="Katı artır"
                onClick={() => setFloor((f) => Math.min(16, f + 1))}
                className="min-h-12 min-w-12 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-900 dark:text-white hover:border-primary"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Step 3: Facade & Street */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              4. Eşya Giriş Cephesi
            </span>
            <div className="flex flex-col gap-2">
              {[
                { id: "balcony" as const, label: "Açık / Cam Balkon (En İdeal)" },
                { id: "french_window" as const, label: "Yere Kadar Fransız Cam" },
                { id: "standard_window" as const, label: "Geniş Çift Kanat Pencere" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={facade === opt.id}
                  onClick={() => setFacade(opt.id)}
                  className={`min-h-11 px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-colors ${
                    facade === opt.id
                      ? "border-primary bg-primary/10 text-slate-900 dark:text-white"
                      : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary/40"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
              5. Sokak &amp; Bina Önü Durumu
            </span>
            <div className="flex flex-col gap-2">
              {[
                { id: "easy" as const, label: "Bina Önüne Doğrudan Yanaşılır" },
                { id: "narrow_or_sloped" as const, label: "Dar Sokak veya Yokuşlu Zemin" },
                { id: "obstacle_or_garden" as const, label: "Geniş Bahçe Payı / Ağaç / Tel Var" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={street === opt.id}
                  onClick={() => setStreet(opt.id)}
                  className={`min-h-11 px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-colors ${
                    street === opt.id
                      ? "border-primary bg-primary/10 text-slate-900 dark:text-white"
                      : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary/40"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Step 4: Home Volume & Extra Bulky Items (when moving mode active) */}
        {mode === "both" && (
          <div className="pt-5 border-t border-slate-200 dark:border-slate-700 space-y-5">
            {!isMovingAvailableInDistrict && (
              <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-4 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                <strong>Bilgi:</strong> {selectedDistrict.name} ilçemizde yalnızca <strong>15. kata kadar operatörlü mobil asansör kiralama</strong> hizmetimiz mevcuttur. Komple evden eve nakliyat hizmetimiz 6 merkez ilçede (Nilüfer, Osmangazi, Yıldırım, Mudanya, Gürsu, Gemlik) sunulmaktadır.
              </div>
            )}

            <div>
              <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2.5">
                6. Konut Büyüklüğü (Eşya Hacmi &amp; Koli Hesabı)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {HOME_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-pressed={homeSize === p.id}
                    onClick={() => setHomeSize(p.id)}
                    className={`min-h-12 px-3 py-3 rounded-xl border-2 font-bold text-xs sm:text-sm transition-all ${
                      homeSize === p.id
                        ? "border-primary bg-primary text-white shadow-sm"
                        : "border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-primary/40"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2.5">
                7. Ek Hacimli Eşyalar (İsteğe Bağlı)
              </span>
              <div className="space-y-2.5">
                {EXTRA_ITEMS.map((item) => {
                  const qty = extraCounts[item.id] ?? 0;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700"
                    >
                      <div className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {item.label}
                        <span className="ml-1.5 text-xs text-slate-500">(+{item.volumeM3} m³)</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          aria-label={`${item.label} azalt`}
                          onClick={() => updateExtra(item.id, -1)}
                          className="min-h-10 min-w-10 rounded-lg border border-slate-300 dark:border-slate-600 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-primary"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center font-black text-sm text-slate-900 dark:text-white">{qty}</span>
                        <button
                          type="button"
                          aria-label={`${item.label} artır`}
                          onClick={() => updateExtra(item.id, 1)}
                          className="min-h-10 min-w-10 rounded-lg border border-slate-300 dark:border-slate-600 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:border-primary"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Right Column: Live Telemetry & 15-Floor Building Anchor */}
      <div className="lg:col-span-5 bg-[#071320] text-white rounded-3xl p-6 sm:p-8 border-2 border-primary/40 shadow-2xl space-y-6 lg:sticky lg:top-24">
        {/* Suitability Status Banner */}
        <div
          className={`rounded-2xl p-4 border flex items-start gap-3 ${
            result.suitabilityStatus === "suitable"
              ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-200"
              : result.suitabilityStatus === "photo_check"
              ? "bg-amber-500/15 border-amber-400/40 text-amber-200"
              : "bg-red-500/15 border-red-400/40 text-red-200"
          }`}
        >
          {result.suitabilityStatus === "suitable" ? (
            <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
          )}
          <div>
            <div className="font-extrabold text-sm sm:text-base text-white">{result.suitabilityTitle}</div>
            <p className="text-xs leading-relaxed mt-1 opacity-95">{result.suitabilityNote}</p>
          </div>
        </div>

        {/* Visual 15-Floor Telemetry Bar */}
        <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
          <div className="flex items-center justify-between text-xs font-bold text-slate-300 mb-2.5">
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-primary" />
              Dış Cephe Bom Erişim Telemetrisi
            </span>
            <span className="text-primary font-black">
              {floor > 15 ? "16+ Kat" : `${floor}. Kat / ~${result.approxMeters} Metre`}
            </span>
          </div>
          <div className="grid grid-cols-15 gap-1 h-7 items-end" aria-hidden="true">
            {Array.from({ length: 15 }, (_, idx) => {
              const level = idx + 1;
              const active = level <= Math.min(floor, 15);
              return (
                <div
                  key={level}
                  style={{ height: `${30 + level * 4.5}%` }}
                  className={`rounded-xs transition-all ${
                    active
                      ? floor > 15
                        ? "bg-red-500"
                        : level >= 12
                        ? "bg-amber-400"
                        : "bg-primary"
                      : "bg-white/10"
                  }`}
                />
              );
            })}
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 mt-1.5">
            <span>2. Kat (6m)</span>
            <span>8. Kat (25m)</span>
            <span>15. Kat Maks (48m)</span>
          </div>
        </div>

        {/* Structured Output Metrics */}
        <dl className="space-y-3 text-xs sm:text-sm divide-y divide-white/10">
          <div className="pt-2 flex justify-between gap-4">
            <dt className="text-slate-400">Önerilen Asansör Sınıfı</dt>
            <dd className="font-bold text-right text-white">{result.boomClass}</dd>
          </div>
          <div className="pt-3 flex justify-between gap-4">
            <dt className="text-slate-400">Kurulum Süresi &amp; Sepet Kapasitesi</dt>
            <dd className="font-bold text-right text-primary">
              {result.setupMinutes} · {result.basketCapacityKg} kg
            </dd>
          </div>

          {mode === "both" && (
            <>
              <div className="pt-3 flex justify-between gap-4">
                <dt className="text-slate-400 flex items-center gap-1.5">
                  <Boxes className="w-4 h-4 text-primary" /> Tahmini Eşya Hacmi &amp; Koli
                </dt>
                <dd className="font-black text-right text-emerald-300">
                  ~{result.totalVolumeM3} m³ · {result.totalBoxes} Koli + {result.wardrobeBoxes} Askılı
                </dd>
              </div>
              <div className="pt-3 flex justify-between gap-4">
                <dt className="text-slate-400 flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-primary" /> Önerilen Nakliye Kamyonu
                </dt>
                <dd className="font-bold text-right text-white">{result.truckClass}</dd>
              </div>
            </>
          )}

          <div className="pt-3 flex justify-between gap-4">
            <dt className="text-slate-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-primary" /> Görevli Kadro
            </dt>
            <dd className="font-bold text-right text-white">{result.crewText}</dd>
          </div>
          <div className="pt-3 flex justify-between gap-4">
            <dt className="text-slate-400 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-primary" /> Tahmini Operasyon Süresi
            </dt>
            <dd className="font-bold text-right text-white">{result.durationText}</dd>
          </div>
        </dl>

        {/* Zero-Gate Conversion Actions */}
        <div className="pt-2 space-y-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick(`Calculator ${selectedDistrict.name}`)}
            className="w-full min-h-13 bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold py-3.5 px-5 rounded-2xl flex items-center justify-center gap-2.5 shadow-lg shadow-[#25D366]/25 transition-all text-sm sm:text-base"
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span>Bu Özeti WhatsApp&apos;a Aktar (5 Dk&apos;da Net Fiyat)</span>
          </a>

          <a
            href={`tel:${cleanPhone}`}
            onClick={() => trackPhoneClick(`Calculator ${selectedDistrict.name}`)}
            className="w-full min-h-12 bg-primary hover:bg-orange-600 text-white font-bold py-3 px-5 rounded-2xl flex items-center justify-center gap-2 transition-all text-sm"
          >
            <PhoneCall className="w-4 h-4 shrink-0" />
            <span>Doğrudan Operatörü Ara: {PHONE_NUMBER}</span>
          </a>

          <div className="pt-2 flex flex-wrap justify-between gap-2 text-xs text-slate-400">
            <Link href={`/${selectedDistrict.slug}-kiralik-asansor`} className="hover:text-primary underline">
              → {selectedDistrict.name} Kiralık Asansör
            </Link>
            {isMovingAvailableInDistrict ? (
              <Link href={`/${selectedDistrict.slug}-evden-eve-nakliyat`} className="hover:text-primary underline">
                → {selectedDistrict.name} Evden Eve Nakliyat
              </Link>
            ) : (
              <Link href="/bursa-evden-eve-nakliyat" className="hover:text-primary underline">
                → Bursa Evden Eve Nakliyat
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
