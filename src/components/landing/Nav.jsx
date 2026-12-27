"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Menu, X, MessageCircle } from "lucide-react";
import { CONTACT } from "@/data/site-content";

const LINKS = [
  { label: "Layanan", href: "#layanan" },
  { label: "Kenapa Kami", href: "#kenapa" },
  { label: "Cara Order", href: "#cara-order" },
  { label: "FAQ", href: "#faq" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ivory/85 shadow-[0_1px_0_rgba(43,32,24,0.08)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#atas" className="group flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-clay text-cream transition-transform duration-500 group-hover:rotate-[360deg]">
            <Heart size={16} className="fill-current" />
          </span>
          <span className="font-script text-[30px] leading-none text-espresso">Memoraa&apos;</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-[13px] font-semibold tracking-wide text-espresso/75 transition-colors hover:text-clay"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-clay transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={CONTACT.waText}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full border border-clay/50 bg-clay/[0.06] px-5 py-2.5 text-[13px] font-bold text-clay-deep transition-all hover:bg-clay hover:text-cream sm:inline-flex"
          >
            <MessageCircle size={15} />
            Chat Kami
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="grid h-10 w-10 place-items-center rounded-full border border-espresso/15 text-espresso lg:hidden"
            aria-label="Menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-espresso/10 bg-ivory/95 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1 px-5 py-4">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 font-serif text-xl text-espresso transition-colors hover:bg-clay/10 hover:text-clay"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={CONTACT.waText}
                target="_blank"
                rel="noreferrer"
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-clay px-4 py-3.5 text-sm font-bold text-cream"
              >
                <MessageCircle size={16} /> Chat WhatsApp
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
