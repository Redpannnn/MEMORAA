"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal, SectionHead } from "./ui.jsx";
import { FAQ } from "@/data/site-content";

const GROUP_ICONS = { 0: "💡", 1: "🖨️", 2: "💳" };

function bold(text) {
  const parts = text.split("**");
  return parts.map((p, i) => (i % 2 === 1 ? <strong key={i} className="font-bold text-espresso">{p}</strong> : p));
}

function FaqItem({ q, a, open, onToggle }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
        open ? "border-clay/40 bg-cream shadow-[0_18px_40px_-25px_rgba(140,83,64,0.5)]" : "border-espresso/10 bg-cream/70 hover:border-clay/30"
      }`}
    >
      <button onClick={onToggle} className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left sm:px-6">
        <span className={`text-[14px] font-bold sm:text-[15px] ${open ? "text-clay-deep" : "text-espresso"}`}>{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border ${
            open ? "border-clay bg-clay text-cream" : "border-espresso/20 text-cocoa"
          }`}
        >
          <Plus size={15} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="px-5 pb-5 text-[13.5px] leading-relaxed text-cocoa/85 sm:px-6">{bold(a)}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faq() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" className="mx-auto max-w-4xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHead
        no="04"
        eyebrow="FAQ"
        title="Pertanyaan yang"
        script="sering diajukan."
        desc="Temukan jawaban untuk pertanyaan umum seputar undangan pernikahan kami. Masih bingung? Tim kami siap membantu lewat WhatsApp."
      />

      <div className="mt-16 space-y-10">
        {FAQ.map((g, gi) => (
          <Reveal key={g.group} delay={Math.min(gi * 0.08, 0.25)}>
            <div className="mb-4 flex items-center gap-3 px-1">
              <span className="text-xl">{GROUP_ICONS[gi]}</span>
              <div>
                <h3 className="text-[13px] font-bold tracking-[0.18em] text-espresso uppercase">{g.group}</h3>
                <span className="text-[11px] font-semibold tracking-wide text-clay">{g.sub}</span>
              </div>
              <span className="ml-auto h-px flex-1 bg-espresso/10" />
            </div>
            <div className="space-y-3">
              {g.items.map((it, ii) => {
                const key = `${gi}-${ii}`;
                return (
                  <FaqItem key={key} q={it.q} a={it.a} open={open === key} onToggle={() => setOpen(open === key ? null : key)} />
                );
              })}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
