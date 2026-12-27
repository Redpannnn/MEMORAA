"use client";

import { motion } from "framer-motion";

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

export function Reveal({ children, className, delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ no, eyebrow, title, script, desc, dark = false }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Reveal>
        <div className="flex items-center justify-center gap-3">
          <span className={`font-sans text-[11px] font-bold tracking-[0.3em] uppercase ${dark ? "text-gold-soft" : "text-clay"}`}>
            {no} — {eyebrow}
          </span>
          <span className={`h-px w-10 ${dark ? "bg-gold-soft/50" : "bg-clay/40"}`} />
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className={`mt-5 font-serif text-4xl leading-tight font-semibold sm:text-5xl ${dark ? "text-cream" : "text-espresso"}`}>
          {title}{" "}
          {script && (
            <span className={`font-script text-[1.15em] font-normal ${dark ? "text-gold-soft" : "text-clay"}`}>{script}</span>
          )}
        </h2>
      </Reveal>
      {desc && (
        <Reveal delay={0.16}>
          <p className={`mt-5 text-[15px] leading-relaxed ${dark ? "text-cream/70" : "text-cocoa/80"}`}>{desc}</p>
        </Reveal>
      )}
    </div>
  );
}
