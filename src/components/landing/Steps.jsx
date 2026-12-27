"use client";

import { useState } from "react";
import { MousePointerClick, Wallet, PenLine, Truck, Printer, Smartphone, ClipboardList, BadgeCheck } from "lucide-react";
import { Reveal, SectionHead } from "./ui.jsx";
import { CONTACT } from "@/data/site-content";

const STEP_PILIH = {
  icon: MousePointerClick,
  t: "Pilih Template",
  d: "Jelajahi koleksi cetak & digital, lalu chat kami untuk konsultasi gratis — bantu pilih yang paling cocok.",
};
const STEP_REVISI = {
  icon: PenLine,
  t: "Revisi & Setujui",
  d: "Gratis revisi data/teks sampai 5 kali. Desain disetujui (proofread oke) → siap naik cetak atau publish.",
};

const FLOWS = {
  cetak: {
    label: "Undangan Cetak",
    icon: Printer,
    steps: [
      STEP_PILIH,
      {
        icon: Wallet,
        t: "DP 50% & Isi Form",
        d: "Lakukan down payment 50%, lalu isi form digital dari admin: nama pengantin, tanggal, lokasi, dan foto terbaikmu.",
      },
      STEP_REVISI,
      {
        icon: Truck,
        t: "Produksi & Pengiriman",
        d: "Proses cetak memakan waktu 7–14 hari kerja, lalu dikirim dengan gratis plastik OPP untuk setiap pesanan.",
      },
    ],
  },
  digital: {
    label: "Undangan Digital",
    icon: Smartphone,
    steps: [
      STEP_PILIH,
      {
        icon: ClipboardList,
        t: "Pengisian Data",
        d: "Isi form digital dari admin: nama pengantin, tanggal, lokasi acara, dan foto terbaikmu — langsung kami proses desainnya.",
      },
      STEP_REVISI,
      {
        icon: BadgeCheck,
        t: "Konfirmasi Client",
        d: "Client review undangan yang sudah jadi. Setelah konfirmasi & pelunasan, link langsung aktif (masa aktif 1 bulan–1 tahun) dan siap dibagikan.",
      },
    ],
  },
};

export default function Steps() {
  const [tab, setTab] = useState("cetak");
  const flow = FLOWS[tab];

  return (
    <section id="cara-order" className="relative bg-ivory-deep/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          no="03"
          eyebrow="Cara Pemesanan"
          title="Empat langkah menuju"
          script="hari bahagia."
          desc="Alur pemesanan yang jelas dan transparan untuk kedua produk — dari memilih template sampai undangan siap dibagikan ke tamu istimewa."
        />

        {/* Product tabs */}
        <Reveal delay={0.2}>
          <div className="mt-10 flex justify-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-espresso/10 bg-cream p-1.5 shadow-[0_10px_30px_-18px_rgba(43,32,24,0.4)]">
              {Object.entries(FLOWS).map(([key, f]) => {
                const active = tab === key;
                const Icon = f.icon;
                return (
                  <button
                    key={key}
                    onClick={() => setTab(key)}
                    className={`flex items-center gap-2 rounded-full px-4 py-2 text-[12px] font-bold transition-all duration-300 sm:px-5 sm:py-2.5 sm:text-[13px] ${
                      active ? "bg-espresso text-cream shadow" : "text-cocoa/70 hover:text-clay-deep"
                    }`}
                  >
                    <Icon size={15} />
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div key={tab} className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">
          {flow.steps.map((s, i) => (
            <Reveal key={s.t} delay={Math.min(i * 0.09, 0.4)} className="h-full">
              <div className="group relative h-full rounded-2xl border border-espresso/10 bg-cream p-4 transition-all duration-500 hover:-translate-y-1.5 hover:border-clay/40 hover:shadow-[0_28px_50px_-28px_rgba(140,83,64,0.5)] sm:rounded-[24px] sm:p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-clay/10 text-clay transition-colors duration-500 group-hover:bg-clay group-hover:text-cream sm:h-12 sm:w-12">
                    <s.icon size={15} className="sm:hidden" />
                    <s.icon size={20} className="hidden sm:block" />
                  </span>
                  <span className="text-right font-script text-[19px] leading-none text-clay/30 sm:text-4xl">{`langkah ${i + 1}`}</span>
                </div>
                <h3 className="mt-3 font-serif text-[14px] font-semibold leading-tight text-espresso sm:mt-5 sm:text-xl sm:leading-normal">{s.t}</h3>
                <p className="mt-1.5 text-[10.5px] leading-snug text-cocoa/75 sm:mt-2 sm:text-[13px] sm:leading-relaxed">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <a
            href={CONTACT.waText}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-espresso px-8 py-4 text-sm font-bold text-cream transition-all hover:bg-clay"
          >
            Mulai Pesan Sekarang
          </a>
          <p className="mt-4 text-[12px] font-medium text-cocoa/60">
            Min. order undangan cetak 100 pcs • Order di atas 500 pcs dapat undangan online gratis
          </p>
        </Reveal>
      </div>
    </section>
  );
}
