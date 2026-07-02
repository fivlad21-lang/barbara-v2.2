/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { useApp } from "../../context/AppContext";
import backgroundImage from "../../assets/images/barbara_hero_bg_1782673821050.jpg";

export const Hero: React.FC = () => {
  const { translations, setIsReservationOpen } = useApp();

  return (
    <section id="hero-welcome-section" className="w-full max-w-md md:max-w-[1400px] mx-auto px-4 md:px-8 xl:px-12 pt-16 md:pt-24 pb-4 md:pb-10">
      {/* 1. MOBILE HERO (Visible only on screens < md) */}
      <div className="md:hidden relative overflow-hidden w-full flex flex-col items-center justify-center text-center pt-3 pb-6 rounded-[2.5rem] shadow-sm border border-brand-olive-dark/5 bg-brand-stone-light min-h-[360px]">
        {/* Background container with absolute positioning */}
        <div className="absolute inset-0 z-0 overflow-hidden rounded-[2.5rem]">
          {/* Real premium background image of Barbara */}
          <div
            className="absolute inset-0 transition-all duration-1000"
            style={{
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              opacity: 0.88,
            }}
          />
          {/* Dark brand blend overlay for contrast */}
          <div className="absolute inset-0 bg-brand-olive-dark/25" />
          {/* Bottom smooth fade-out gradient to blend with stone-light background */}
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-brand-stone-light to-transparent" />
        </div>

        {/* Hero Content Stacking */}
        <div className="relative z-10 w-full px-6 flex flex-col items-center justify-center min-h-[290px] py-3">
          {/* Centered vertical stack with generous spacing */}
          <div className="my-auto flex flex-col items-center space-y-4 w-full">
            {/* Elegant Centerpiece Plaque Card */}
            <div className="w-full max-w-[21rem] mx-auto bg-brand-stone-light/92 backdrop-blur-md border border-brand-stone-medium/60 p-5 sm:p-6 rounded-[2rem] shadow-xl space-y-3 transition-all duration-300 hover:shadow-2xl">
              {/* Tagline Display */}
              <div className="text-center">
                <span className="font-sans text-[11px] sm:text-xs tracking-[0.24em] text-brand-charcoal uppercase font-extrabold block">
                  Coffee • Brunch • Cocktails
                </span>
              </div>

              {/* Location Display */}
              <div className="text-center">
                <span className="font-serif italic text-3xl sm:text-4xl text-brand-gold-dark font-medium tracking-wide block select-none">
                  Sarafovo
                </span>
              </div>

              {/* Accent Divider */}
              <div className="w-12 h-[1px] bg-brand-gold/30 mx-auto" />

              {/* Opening Hours Display */}
              <div className="text-center space-y-1">
                <span className="font-sans text-[9px] tracking-[0.16em] text-brand-olive-medium/80 uppercase font-bold block">
                  {translations.openingHours}
                </span>
                <span className="font-mono text-base sm:text-lg font-extrabold text-brand-olive-dark tracking-widest block select-none">
                  08:00 – 22:00
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. DESKTOP SPLIT HERO (Visible only on screens >= md) */}
      <div className="hidden md:flex flex-row items-stretch justify-between w-full h-[580px] lg:h-[640px] xl:h-[680px] rounded-[3rem] overflow-hidden bg-white shadow-xl border border-brand-olive-dark/10">
        
        {/* Left Side: Large Visual Hero Image (60%) */}
        <div className="w-[60%] h-full relative overflow-hidden group">
          {/* Zooming background container */}
          <div
            className="absolute inset-0 transition-transform duration-1000 group-hover:scale-105"
            style={{
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />
          {/* Subtle luxurious dark brass overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-olive-dark/15 via-brand-olive-dark/10 to-transparent" />
          
          {/* Floating Luxury Tag */}
          <div className="absolute top-8 left-8 bg-brand-stone-light/90 backdrop-blur-md border border-brand-gold/20 px-4 py-2 rounded-full shadow-lg">
            <span className="font-sans text-[10px] tracking-[0.25em] text-brand-gold-dark uppercase font-extrabold block">
              {translations.heroEstLabel}
            </span>
          </div>
        </div>

        {/* Right Side: Sophisticated Information & Welcome Card (40%) */}
        <div className="w-[40%] h-full flex flex-col justify-between p-12 lg:p-16 bg-brand-stone-light relative">
          
          {/* Top Logo / Slogan Header */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 select-none">
              <span className="font-serif italic text-3xl lg:text-4xl text-brand-olive-dark tracking-tighter font-semibold">
                Barbara
              </span>
              <div className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
              <span className="font-sans text-[10px] tracking-[0.2em] uppercase font-bold text-brand-gold-dark">
                Sarafovo
              </span>
            </div>

            <h2 className="font-serif italic text-4.5xl lg:text-5xl xl:text-5.5xl text-brand-olive-dark tracking-tight leading-tight">
              {translations.heroSlogan || "Вкусът на перфектния ден"}
            </h2>
          </div>

          {/* Core Content Specs (Opening Hours & Tagline) */}
          <div className="space-y-6 border-y border-brand-olive-dark/10 py-6 lg:py-8">
            <div className="space-y-1">
              <span className="font-sans text-[11px] tracking-[0.25em] text-brand-olive-medium uppercase font-extrabold block">
                {translations.menuOfferings}
              </span>
              <span className="font-serif text-lg lg:text-xl text-brand-charcoal font-medium">
                {translations.menuOfferingsDesc}
              </span>
            </div>

            <div className="flex items-center gap-6">
              <div className="space-y-1">
                <span className="font-sans text-[10px] tracking-[0.18em] text-brand-olive-medium/80 uppercase font-bold block">
                  {translations.openingHours}
                </span>
                <span className="font-mono text-xl lg:text-2xl font-black text-brand-olive-dark tracking-wider select-none">
                  08:00 – 22:00
                </span>
              </div>
              <div className="w-[1px] h-10 bg-brand-olive-dark/10" />
              <div className="space-y-1">
                <span className="font-sans text-[10px] tracking-[0.18em] text-brand-olive-medium/80 uppercase font-bold block">
                  {translations.experienceLabel}
                </span>
                <span className="font-serif italic text-lg lg:text-xl text-brand-gold-dark font-semibold">
                  {translations.experienceValue}
                </span>
              </div>
            </div>
          </div>

          {/* Interactive CTA Desktop Actions */}
          <div className="flex flex-row items-center justify-start">
            <button
              onClick={() => setIsReservationOpen(true)}
              className="w-full sm:w-auto min-w-[220px] bg-brand-olive-dark text-brand-stone-light hover:bg-brand-olive-medium px-8 py-4 rounded-full text-xs lg:text-sm font-bold tracking-widest uppercase transition-all duration-300 hover:shadow-lg hover:shadow-brand-olive-dark/15 active:scale-98 cursor-pointer text-center"
            >
              {translations.reserveTableBtn}
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
