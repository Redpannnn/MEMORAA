"use client";

import { Heart } from "lucide-react";
import { CONTACT } from "@/data/site-content";

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-night pb-10 pt-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-7 px-5 sm:px-8">
        <a href="#atas" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-clay text-cream">
            <Heart size={16} className="fill-current" />
          </span>
          <span className="font-script text-[30px] leading-none text-cream">Memoraa&apos;</span>
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[12px] font-semibold text-cream/55">
          <a href="#layanan" className="transition-colors hover:text-gold-soft">Layanan</a>
          <a href="#kenapa" className="transition-colors hover:text-gold-soft">Kenapa Kami</a>
          <a href="#cara-order" className="transition-colors hover:text-gold-soft">Cara Order</a>
          <a href="#faq" className="transition-colors hover:text-gold-soft">FAQ</a>
        </nav>

        <div className="flex items-center gap-5">
          <a href={CONTACT.wa} target="_blank" rel="noreferrer" className="text-cream/50 transition-colors hover:text-gold-soft" aria-label="WhatsApp">
            <MessageCircleSmall />
          </a>
          <a href={CONTACT.ig} target="_blank" rel="noreferrer" className="text-cream/50 transition-colors hover:text-gold-soft" aria-label="Instagram">
            <InstagramSmall />
          </a>
          <a href={CONTACT.tiktok} target="_blank" rel="noreferrer" className="text-cream/50 transition-colors hover:text-gold-soft" aria-label="TikTok">
            <TikTokSmall />
          </a>
        </div>

        <p className="text-center text-[11.5px] font-medium text-cream/40">
          © 2026 Memoraa&apos;. Template undangan pernikahan cetak &amp; online premium.
        </p>
      </div>
    </footer>
  );
}

function MessageCircleSmall() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}
function InstagramSmall() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
function TikTokSmall() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}
