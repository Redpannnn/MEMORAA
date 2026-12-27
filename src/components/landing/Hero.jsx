"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, ArrowDown } from "lucide-react";
import { CONTACT } from "@/data/site-content";
import { cetakTemplates } from "@/data/templates";

const MARQUEE_WORDS = ["Elegan", "Premium", "Eksklusif", "Personal", "Timeless", "Cetak & Digital", "Made with Love"];

function MarqueeStrip() {
  const row = [...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <div className="overflow-hidden border-y border-espresso/10 bg-ivory-deep/60 py-5">
      <div className="marquee-track flex w-max items-center gap-8">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="font-serif text-xl tracking-[0.18em] text-cocoa/70 uppercase sm:text-2xl">{w}</span>
            <Heart size={12} className="fill-clay text-clay" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const count = cetakTemplates.length;
  return (
    <section id="atas" className="relative overflow-hidden">
      {/* soft blush atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 h-[420px] w-[420px] rounded-full bg-blush/50 blur-3xl" />
        <div className="absolute top-40 -right-40 h-[520px] w-[520px] rounded-full bg-gold-soft/30 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pt-36 pb-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8 lg:pt-44 lg:pb-24">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-clay/30 bg-cream/70 px-4 py-2 backdrop-blur"
          >
            <Sparkles size={14} className="text-clay" />
            <span className="text-[11px] font-bold tracking-[0.25em] text-clay-deep uppercase">
              Undangan Pernikahan Cetak &amp; Digital
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-7 font-serif text-[44px] leading-[1.04] font-semibold text-espresso sm:text-6xl lg:text-[68px]"
          >
            Setiap Kisah Cinta
            <br />
            Layak Diabadikan
            <span className="block font-script text-[1.25em] leading-[1.1] font-normal text-clay">dengan indah.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-cocoa/85 sm:text-base lg:mx-0"
          >
            Pilihan template undangan cetak &amp; online premium. Detil eksklusif untuk hari istimewa Anda — dari kertas
            berkualitas tinggi hingga undangan website interaktif yang berkesan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34 }}
            className="mt-9 flex flex-col items-center gap-3.5 sm:flex-row lg:justify-start"
          >
            <a
              href="#layanan"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-espresso px-8 py-4 text-sm font-bold text-cream transition-all hover:bg-clay sm:w-auto"
            >
              Lihat Layanan
              <ArrowDown size={16} className="transition-transform duration-300 group-hover:translate-y-1" />
            </a>
            <a
              href={CONTACT.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-espresso/25 bg-cream/60 px-8 py-4 text-sm font-bold text-espresso backdrop-blur transition-all hover:border-clay hover:text-clay sm:w-auto"
            >
              Undangan Digital
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.55 }}
            className="mt-12 flex items-center justify-center gap-8 sm:gap-12 lg:justify-start"
          >
            {[
              [`${count}+`, "Template Cetak"],
              ["9", "Kategori Desain"],
              ["6", "Desain Digital"],
            ].map(([n, l]) => (
              <div key={l} className="text-center lg:text-left">
                <div className="font-serif text-3xl font-semibold text-clay sm:text-4xl">{n}</div>
                <div className="mt-1 text-[10px] font-bold tracking-[0.2em] text-cocoa/60 uppercase">{l}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto w-full max-w-[420px]"
        >
          {/* rotating ornament ring */}
          <div className="spin-slow absolute -top-10 -right-6 z-10 hidden sm:block">
            <svg width="110" height="110" viewBox="0 0 110 110" className="text-gold">
              <defs>
                <path id="circ" d="M 55,55 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
              </defs>
              <text fontSize="10.5" letterSpacing="3.5" fill="currentColor" fontFamily="Manrope" fontWeight="600">
                <textPath href="#circ">MEMORAA' • WEDDING INVITATION •</textPath>
              </text>
              <circle cx="55" cy="55" r="4" className="fill-clay" />
            </svg>
          </div>

          <div className="script-float absolute -bottom-4 left-0 z-10 -rotate-6 font-script text-4xl text-clay sm:text-5xl">
            ever after…
          </div>

          <div className="arch relative overflow-hidden border-[10px] border-cream shadow-[0_40px_80px_-30px_rgba(43,32,24,0.4)]">
            <img
              src="/assets/hero.jpg"
              alt="Koleksi undangan pernikahan Memoraa'"
              className="h-[460px] w-full object-cover sm:h-[540px]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-espresso/25 via-transparent to-transparent" />
          </div>

          {/* floating badges */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="absolute -left-4 top-16 rounded-2xl border border-espresso/10 bg-cream/95 px-4 py-3 shadow-xl backdrop-blur sm:-left-10"
          >
            <div className="text-[10px] font-bold tracking-[0.18em] text-clay uppercase">Mulai dari</div>
            <div className="font-serif text-xl font-semibold text-espresso">Rp 1.550 /pcs</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="absolute -right-3 bottom-24 rounded-2xl border border-espresso/10 bg-cream/95 px-4 py-3 shadow-xl backdrop-blur sm:-right-8"
          >
            <div className="text-[10px] font-bold tracking-[0.18em] text-clay uppercase">Produksi</div>
            <div className="font-serif text-xl font-semibold text-espresso">3–14 hari kerja</div>
          </motion.div>
        </motion.div>
      </div>

      <MarqueeStrip />
    </section>
  );
}
