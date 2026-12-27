"use client";

import { ArrowRight, Printer, Smartphone, Music, Images, Timer, MailCheck, MapPin, Wallet } from "lucide-react";
import { Reveal } from "./ui.jsx";
import { CONTACT } from "@/data/site-content";

const DIGITAL_FEATURES = [
  { icon: Music, label: "Musik Latar" },
  { icon: Images, label: "Galeri Cerita Cinta" },
  { icon: Timer, label: "Countdown" },
  { icon: MailCheck, label: "RSVP Online" },
  { icon: MapPin, label: "Peta Lokasi" },
  { icon: Wallet, label: "Amplop Digital" },
];

export default function Services() {
  return (
    <section id="layanan" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <Reveal>
        <div className="flex items-center justify-center gap-3">
          <span className="font-sans text-[11px] font-bold tracking-[0.3em] text-clay uppercase">01 — Dua Layanan Kami</span>
          <span className="h-px w-10 bg-clay/40" />
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="mt-5 text-center font-serif text-4xl leading-tight font-semibold text-espresso sm:text-5xl">
          Dua Cara Berbagi
          <span className="font-script text-[1.15em] font-normal text-clay"> kabar bahagia.</span>
        </h2>
      </Reveal>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-8 lg:gap-10">
        {/* CETAK */}
        <Reveal className="h-full">
          <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-espresso/10 bg-cream shadow-[0_30px_60px_-35px_rgba(43,32,24,0.35)] transition-transform duration-500 hover:-translate-y-1.5 sm:rounded-[32px]">
            <div className="relative h-24 overflow-hidden sm:h-60 lg:h-72">
              <img
                src="https://imglinkv-3.vercel.app/api/images/cmro2bnpy0emsv7xm/file"
                alt="Undangan cetak Memoraa'"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-espresso/60 via-espresso/10 to-transparent" />
              <div className="absolute bottom-2 left-2.5 flex items-center gap-1.5 sm:bottom-5 sm:left-6 sm:gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-cream text-clay shadow-lg sm:h-11 sm:w-11">
                  <Printer size={13} className="sm:hidden" />
                  <Printer size={19} className="hidden sm:block" />
                </span>
                <h3 className="font-serif text-[13px] leading-tight font-semibold text-cream sm:text-3xl">Undangan Cetak</h3>
              </div>
              <span className="absolute top-2 right-2.5 rounded-full bg-cream/90 px-2 py-1 text-[9px] font-bold tracking-wide text-espresso sm:top-5 sm:right-6 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                103+ Template
              </span>
            </div>
            <div className="flex flex-1 flex-col p-3 sm:p-7 lg:p-8">
              <p className="text-[10.5px] leading-snug text-cocoa/85 sm:hidden">
                Sentuhan fisik yang abadi — kertas premium, cetak tajam, finishing eksklusif.
              </p>
              <p className="hidden text-[15px] leading-relaxed text-cocoa/85 sm:block">
                Sentuhan fisik yang abadi. Undangan kertas premium dengan kualitas cetak tajam dan finishing eksklusif.
                Hadirkan kesan mewah, intim, dan personal untuk para tamu istimewa Anda.
              </p>
              <p className="mt-2 text-[10px] leading-snug font-semibold text-espresso/75 sm:hidden">
                {["9 kategori desain", "Mulai Rp 1.550/pcs", "Kertas BC 150G premium", "Gratis plastik OPP"].join(" • ")}
              </p>
              <ul className="mt-6 hidden sm:grid sm:grid-cols-2 sm:gap-x-4 sm:gap-y-3">
                {["9 kategori desain", "Mulai Rp 1.550/pcs", "Kertas BC 150G premium", "Gratis plastik OPP"].map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-[13px] font-semibold text-espresso/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-clay" />
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href={CONTACT.catalogUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[11px] font-bold text-clay-deep transition-colors hover:text-espresso sm:gap-2 sm:pt-8 sm:text-sm"
              >
                Lihat Katalog Cetak
                <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1.5 sm:hidden" />
                <ArrowRight size={16} className="hidden transition-transform duration-300 group-hover:translate-x-1.5 sm:block" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* DIGITAL */}
        <Reveal delay={0.12} className="h-full">
          <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-espresso/10 bg-cream shadow-[0_30px_60px_-35px_rgba(43,32,24,0.35)] transition-transform duration-500 hover:-translate-y-1.5 sm:rounded-[32px]">
            <div className="relative h-24 overflow-hidden sm:h-60 lg:h-72">
              <img
                src="/assets/dig-serene.jpg"
                alt="Undangan digital Memoraa'"
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-espresso/60 via-espresso/10 to-transparent" />
              <div className="absolute bottom-2 left-2.5 flex items-center gap-1.5 sm:bottom-5 sm:left-6 sm:gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-cream text-clay shadow-lg sm:h-11 sm:w-11">
                  <Smartphone size={13} className="sm:hidden" />
                  <Smartphone size={19} className="hidden sm:block" />
                </span>
                <h3 className="font-serif text-[13px] leading-tight font-semibold text-cream sm:text-3xl">Undangan Digital</h3>
              </div>
              <span className="absolute top-2 right-2.5 rounded-full bg-cream/90 px-2 py-1 text-[9px] font-bold tracking-wide text-espresso sm:top-5 sm:right-6 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                6 Desain Eksklusif
              </span>
            </div>
            <div className="flex flex-1 flex-col p-3 sm:p-7 lg:p-8">
              <p className="text-[10.5px] leading-snug text-cocoa/85 sm:hidden">
                Website interaktif modern — cukup satu tautan untuk semua tamu istimewa Anda.
              </p>
              <p className="hidden text-[15px] leading-relaxed text-cocoa/85 sm:block">
                Bagikan kebahagiaan tanpa batas. Undangan website interaktif modern yang mudah diakses via link —
                cukup satu tautan untuk semua tamu istimewa Anda.
              </p>
              <p className="mt-2 text-[10px] leading-snug font-semibold text-clay-deep sm:hidden">
                {DIGITAL_FEATURES.map((f) => f.label).join(" • ")}
              </p>
              <div className="mt-6 hidden sm:flex sm:flex-wrap sm:gap-2">
                {DIGITAL_FEATURES.map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-clay/25 bg-clay/[0.07] px-3 py-1.5 text-[12px] font-semibold text-clay-deep"
                  >
                    <Icon size={13} />
                    {label}
                  </span>
                ))}
              </div>
              <a
                href={CONTACT.demo}
                target="_blank"
                rel="noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[11px] font-bold text-clay-deep transition-colors hover:text-espresso sm:gap-2 sm:pt-8 sm:text-sm"
              >
                Lihat Demo Digital
                <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1.5 sm:hidden" />
                <ArrowRight size={16} className="hidden transition-transform duration-300 group-hover:translate-x-1.5 sm:block" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
