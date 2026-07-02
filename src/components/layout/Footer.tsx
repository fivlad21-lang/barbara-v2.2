/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { useApp } from "../../context/AppContext";
import { brandTheme } from "../../theme";
import { Instagram, Phone, MapPin, Clock, ArrowRight } from "lucide-react";

export const Footer: React.FC = () => {
  const { translations, setIsReservationOpen } = useApp();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToMenu = () => {
    const el = document.getElementById("category-nav-section") || document.getElementById("cat-chip-coffee") || document.getElementById("menu-layout-section");
    if (el) {
      const yOffset = -135;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const scrollToContacts = () => {
    const el = document.getElementById("contact-info-section");
    if (el) {
      const yOffset = -85;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <footer id="main-footer" className="bg-brand-olive-dark text-brand-stone-light pt-12 md:pt-16 pb-24 md:pb-12 border-t border-white/5 mt-16 md:mt-24">
      {/* 1. MOBILE ONLY FOOTER (Below md) */}
      <div className="md:hidden max-w-md mx-auto px-6 flex flex-col items-center text-center">
        {/* Logo Icon / Wordmark */}
        <h2 className="font-serif font-bold text-2xl tracking-widest text-brand-stone-light mb-1">
          BARBARA
        </h2>
        <div className="w-8 h-[1px] bg-brand-gold/40 mb-6" />

        {/* Brand Description */}
        <p className="font-serif italic text-sm text-brand-stone-light/75 max-w-xs mb-8">
          "{translations.heroSlogan}"
        </p>

        {/* Quick Contact Grid */}
        <div className="w-full space-y-4 mb-10 text-xs font-medium tracking-wide">
          {/* Opening Hours */}
          <div className="flex flex-col items-center gap-1.5 p-4 rounded-2xl bg-white/5 border border-white/5">
            <span className="flex items-center gap-1.5 text-brand-gold font-semibold uppercase tracking-wider text-[10px]">
              <Clock className="w-3.5 h-3.5 animate-pulse" />
              {translations.openingHours}
            </span>
            <span className="text-brand-stone-light font-mono text-sm font-bold tracking-wide mt-1">
              08:00 - 22:00
            </span>
            <span className="text-brand-stone-light/60 text-[9px] uppercase font-bold tracking-wider">
              {translations.everyDay}
            </span>
          </div>

          {/* Location Address */}
          <a
            href={brandTheme.googleMapsUrl}
            target="_blank"
            referrerPolicy="no-referrer"
            className="flex items-center gap-2.5 justify-center py-1.5 px-3 text-brand-stone-light/80 hover:text-brand-gold transition-colors"
          >
            <MapPin className="w-4 h-4 text-brand-gold/80 flex-shrink-0" />
            <span>{brandTheme.address}</span>
          </a>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mt-2 pt-2 border-t border-white/5">
            <a
              href={`tel:${brandTheme.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-1.5 py-1.5 text-brand-stone-light/80 hover:text-brand-gold transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-gold" />
              <span>{brandTheme.phone}</span>
            </a>
            <a
              href={brandTheme.instagramUrl}
              target="_blank"
              referrerPolicy="no-referrer"
              className="flex items-center gap-1.5 py-1.5 text-brand-stone-light/80 hover:text-brand-gold transition-colors"
            >
              <Instagram className="w-4 h-4 text-brand-gold" />
              <span>@{brandTheme.instagram}</span>
            </a>
          </div>
        </div>

        {/* Legal / Copyright */}
        <div className="text-[10px] text-brand-stone-light/40 tracking-wider">
          <p>© {currentYear} {brandTheme.name} Platform.</p>
          <p className="mt-1">{translations.allRightsReserved}</p>
        </div>
      </div>

      {/* 2. DESKTOP ONLY FOOTER (md and larger) */}
      <div className="hidden md:block w-full max-w-[1400px] mx-auto px-8 xl:px-12 space-y-12 select-none">
        
        {/* Core Multi-Column Content Area */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 xl:gap-12 items-start text-left border-b border-white/10 pb-12">
          
          {/* Column 1: Identity/Brand */}
          <div className="space-y-4">
            <h2 className="font-serif font-semibold text-2xl tracking-widest text-brand-stone-light">
              BARBARA
            </h2>
            <p className="font-serif italic text-sm text-brand-stone-light/70 leading-relaxed">
              "{translations.heroSlogan}"
            </p>
            <p className="text-[11px] text-brand-stone-light/40 tracking-wider">
              © {currentYear} {brandTheme.name} Platform.<br />
              {translations.allRightsReserved}
            </p>
          </div>

          {/* Column 2: Curated Quick Links */}
          <div className="space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] font-bold text-brand-gold">
              {translations.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-xs text-brand-stone-light/85">
              <li>
                <button
                  onClick={scrollToTop}
                  className="hover:text-brand-gold transition-colors duration-200 flex items-center gap-1.5 group text-left cursor-pointer"
                >
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0 text-brand-gold" />
                  <span>{translations.homeLabel}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={scrollToMenu}
                  className="hover:text-brand-gold transition-colors duration-200 flex items-center gap-1.5 group text-left cursor-pointer"
                >
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0 text-brand-gold" />
                  <span>{translations.menuLabel}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setIsReservationOpen(true)}
                  className="hover:text-brand-gold transition-colors duration-200 flex items-center gap-1.5 group text-left cursor-pointer"
                >
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0 text-brand-gold" />
                  <span>{translations.reservationsLabel}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={scrollToContacts}
                  className="hover:text-brand-gold transition-colors duration-200 flex items-center gap-1.5 group text-left cursor-pointer"
                >
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0 text-brand-gold" />
                  <span>{translations.contactsLabel}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Hours Spec */}
          <div className="space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] font-bold text-brand-gold">
              {translations.openingHours}
            </h3>
            <div className="space-y-3.5 text-xs text-brand-stone-light/85">
              <div className="flex items-center gap-2.5 text-brand-stone-light/80">
                <Clock className="w-4 h-4 text-brand-gold shrink-0" />
                <span className="font-sans text-sm font-semibold">08:00 - 22:00</span>
              </div>
              <p className="text-[10px] text-brand-stone-light/50 uppercase font-bold tracking-wider pl-[26px]">
                {translations.everyDay}
              </p>
            </div>
          </div>

          {/* Column 4: Location & Contacts */}
          <div className="space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.2em] font-bold text-brand-gold">
              {translations.addressSocials}
            </h3>
            <div className="space-y-3.5 text-xs text-brand-stone-light/85">
              <a
                href={brandTheme.googleMapsUrl}
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex items-start gap-2.5 text-brand-stone-light/80 hover:text-brand-gold transition-colors"
              >
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span>{brandTheme.address}</span>
              </a>
              <div className="flex items-center gap-4 pt-1.5">
                <a
                  href={`tel:${brandTheme.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-1.5 text-brand-stone-light/80 hover:text-brand-gold transition-colors"
                >
                  <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>{brandTheme.phone}</span>
                </a>
                <div className="w-[1px] h-3.5 bg-white/10" />
                <a
                  href={brandTheme.instagramUrl}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-center gap-1.5 text-brand-stone-light/80 hover:text-brand-gold transition-colors"
                >
                  <Instagram className="w-4 h-4 text-brand-gold shrink-0" />
                  <span>@{brandTheme.instagram}</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Accent */}
        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] text-brand-stone-light/30 tracking-wider">
          <p>{translations.hospitalityText}</p>
          <p>{translations.craftedText}</p>
        </div>

      </div>
    </footer>
  );
};
