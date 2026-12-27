"use client";

import { Reveal, SectionHead } from "./ui.jsx";
import { WHY } from "@/data/site-content";

export default function Why() {
  return (
    <section id="kenapa" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHead
        no="02"
        eyebrow="Kenapa Memoraa'?"
        title="Alasan pasangan memilih"
        script="Memoraa'."
        desc="Perhatian pada setiap detail, dari kertas yang dipilih sampai kata yang ditulis — karena undangan adalah pintu pertama cerita hari besar Anda."
      />

      <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-espresso/10 bg-espresso/10 sm:mt-16 sm:rounded-[28px] lg:grid-cols-3">
        {WHY.map((w, i) => (
          <Reveal key={w.t} delay={Math.min(i * 0.07, 0.35)} className="h-full">
            <div className="group relative h-full bg-ivory p-4 transition-colors duration-500 hover:bg-cream sm:p-8">
              <span className="font-serif text-[32px] leading-none font-semibold text-clay/25 transition-colors duration-500 group-hover:text-clay/45 sm:text-[52px]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-serif text-[14px] font-semibold text-espresso sm:mt-4 sm:text-[22px]">{w.t}</h3>
              <p className="mt-1.5 text-[11px] leading-snug text-cocoa/75 sm:mt-2.5 sm:text-[14px] sm:leading-relaxed">{w.d}</p>
              <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-clay transition-all duration-500 group-hover:w-full" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
