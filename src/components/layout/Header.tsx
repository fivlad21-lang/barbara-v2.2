/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { LanguageCode } from "../../types";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const servicesDescriptions = {
  bg: {
    bakery: "Пресни печива всеки ден, резервирани за Вас",
    pickup: "Поръчайте предварително и спестете време",
    cakes: "Изящни бутикови творения за Вашите празници",
    events: "Планирайте следващото си събитие край морето",
  },
  en: {
    bakery: "Fresh daily, reserved for you",
    pickup: "Order ahead & skip the wait",
    cakes: "Bespoke creations for your day",
    events: "Design your next seaside affair",
  },
  ua: {
    bakery: "Свіжа випічка щодня, зарезервована для Вас",
    pickup: "Замовляйте заздалегідь без черги",
    cakes: "Вишукані бутикові витвори для Вашого свята",
    events: "Сплануйте наступне свято біля моря",
  },
  ru: {
    bakery: "Свежая выпечка каждый день, зарезервированная для Вас",
    pickup: "Заказывайте заранее без очереди",
    cakes: "Изысканные творения для Вашего праздника",
    events: "Спланируйте следующее событие у моря",
  }
};

export const Header: React.FC = () => {
  const {
    language,
    setLanguage,
    translations,
    setIsReservationOpen,
    setIsBakeryOpen,
    setIsPickupOpen,
    setIsCakeOpen,
    setIsEventsOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
  } = useApp();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  // Monitor scroll state to apply beautiful dynamic glassmorphism and size reduction
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle click outside to close dropdowns
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (isLangOpen && !target.closest("#lang-dropdown-container")) {
        setIsLangOpen(false);
      }
      if (isServicesOpen && !target.closest("#services-dropdown-container")) {
        setIsServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isLangOpen, isServicesOpen]);

  const languages: { code: LanguageCode; label: string; flag: string }[] = [
    { code: "bg", label: "Български", flag: "BG" },
    { code: "en", label: "English", flag: "EN" },
    { code: "de", label: "Deutsch", flag: "DE" },
    { code: "ua", label: "Українська", flag: "UA" },
    { code: "ru", label: "Русский", flag: "RU" },
  ];

  const headerTranslations = {
    bg: {
      home: "Начало",
      menu: "Меню",
      reservations: "Резервации",
      services: "Услуги",
      contacts: "Контакти",
      bakery: "🥐 Поръчка на печива",
      pickup: "🛍 Поръчка за вкъщи",
      cakes: "🎂 Бутикови торти",
      events: "🎉 Частни събития",
    },
    en: {
      home: "Home",
      menu: "Menu",
      reservations: "Reservations",
      services: "Services",
      contacts: "Contacts",
      bakery: "🥐 Bakery Pre-order",
      pickup: "🛍 Pickup Order",
      cakes: "🎂 Custom Cakes",
      events: "🎉 Private Events",
    },
    ua: {
      home: "Головна",
      menu: "Меню",
      reservations: "Резервації",
      services: "Послуги",
      contacts: "Контакти",
      bakery: "🥐 Замовлення випічки",
      pickup: "🛍 Замовлення з собою",
      cakes: "🎂 Бутикові торти",
      events: "🎉 Приватні заходи",
    },
    de: {
      home: "Startseite",
      menu: "Menü",
      reservations: "Reservierungen",
      services: "Services",
      contacts: "Kontakte",
      bakery: "🥐 Backwaren vorbestellen",
      pickup: "🛍 Zum Mitnehmen",
      cakes: "🎂 Boutique-Torten",
      events: "🎉 Private Feiern",
    },
    ru: {
      home: "Главная",
      menu: "Меню",
      reservations: "Резервации",
      services: "Услуги",
      contacts: "Контакты",
      bakery: "🥐 Заказ выпечки",
      pickup: "🛍 Заказ с собой",
      cakes: "🎂 Бутиковые торты",
      events: "🎉 Частные события",
    },
  };

  const t = headerTranslations[language] || headerTranslations.bg;
  const currentLang = languages.find((l) => l.code === language) || languages[0];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToMenu = () => {
    // Scroll to either category navigation or item menu list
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

  // Consistent high-contrast header styling for pristine readability
  const headerClass = "py-3 bg-brand-stone-light/95 backdrop-blur-md border-b border-brand-olive-dark/10 shadow-sm";

  const logoTextClass = "text-brand-olive-dark font-bold";

  const taglineTextClass = "text-brand-gold-dark font-bold";

  const controlBtnClass = "bg-white border border-brand-stone-medium text-brand-olive-dark hover:bg-brand-stone-light";

  // Consistent dark navigation text color
  const navTextClass = "text-brand-olive-dark hover:text-brand-gold font-bold";

  return (
    <>
      <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 transition-all duration-300 ${isMobileMenuOpen ? "z-[100]" : "z-40"} ${headerClass}`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between relative h-12">
        {/* Left: Brand / Logo */}
        <button
          onClick={scrollToTop}
          className="flex flex-col items-start text-left select-none z-10 focus:outline-none group active:scale-98 transition-transform"
        >
          <h1 className={`font-serif italic text-2.5xl sm:text-3xl tracking-tighter transition-all duration-300 ${logoTextClass}`}>
            Barbara
          </h1>
          <p className={`font-sans text-[8px] tracking-widest uppercase mt-0.5 transition-all duration-300 ${taglineTextClass}`}>
            {translations.heroTagline}
          </p>
        </button>

        {/* Center: Desktop Navigation Link Row */}
        <nav className="hidden md:flex items-center gap-7 font-sans text-[11px] tracking-[0.2em] uppercase z-10">
          <button
            onClick={scrollToTop}
            className={`${navTextClass} transition-colors duration-200 focus:outline-none`}
          >
            {t.home}
          </button>
          <button
            onClick={scrollToMenu}
            className={`${navTextClass} transition-colors duration-200 focus:outline-none`}
          >
            {t.menu}
          </button>
          <button
            onClick={() => setIsReservationOpen(true)}
            className={`${navTextClass} transition-colors duration-200 focus:outline-none`}
          >
            {t.reservations}
          </button>

          {/* Services Dropdown */}
          <div className="relative" id="services-dropdown-container">
            <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className={`${navTextClass} flex items-center gap-1 transition-colors duration-200 focus:outline-none`}
              aria-expanded={isServicesOpen}
            >
              <span>{t.services}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isServicesOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {isServicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute left-1/2 -translate-x-1/2 mt-3 w-56 rounded-2xl bg-white/95 backdrop-blur-md border border-brand-stone-medium/70 shadow-2xl p-2 space-y-1 z-50 text-left"
                >
                  <button
                    onClick={() => {
                      setIsBakeryOpen(true);
                      setIsServicesOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-3 hover:bg-brand-stone-light text-brand-olive-dark rounded-xl text-xs font-semibold transition-colors text-left"
                  >
                    <span className="text-sm">🥐</span>
                    <span>{t.bakery.replace("🥐 ", "")}</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsPickupOpen(true);
                      setIsServicesOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-3 hover:bg-brand-stone-light text-brand-olive-dark rounded-xl text-xs font-semibold transition-colors text-left"
                  >
                    <span className="text-sm">🛍</span>
                    <span>{t.pickup.replace("🛍 ", "")}</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsCakeOpen(true);
                      setIsServicesOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-3 hover:bg-brand-stone-light text-brand-olive-dark rounded-xl text-xs font-semibold transition-colors text-left"
                  >
                    <span className="text-sm">🎂</span>
                    <span>{t.cakes.replace("🎂 ", "")}</span>
                  </button>
                  <button
                    onClick={() => {
                      setIsEventsOpen(true);
                      setIsServicesOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-3 hover:bg-brand-stone-light text-brand-olive-dark rounded-xl text-xs font-semibold transition-colors text-left"
                  >
                    <span className="text-sm">🎉</span>
                    <span>{t.events.replace("🎉 ", "")}</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={scrollToContacts}
            className={`${navTextClass} transition-colors duration-200 focus:outline-none`}
          >
            {t.contacts}
          </button>
        </nav>

        {/* Right: Language Dropdown Selector & Mobile Hamburger */}
        <div className="flex items-center gap-3 z-10" id="controls-right-container">
          {/* Language dropdown */}
          <div id="lang-dropdown-container" className="relative">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 select-none ${controlBtnClass}`}
              aria-expanded={isLangOpen}
              aria-haspopup="listbox"
            >
              <span>{currentLang.flag}</span>
              <ChevronDown className={`w-3 h-3 opacity-80 transition-transform duration-200 ${isLangOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {isLangOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15, ease: "easeOut" }}
                  className="absolute right-0 mt-2 w-36 rounded-2xl shadow-xl border overflow-hidden z-50 bg-white border-brand-stone-medium text-brand-olive-dark"
                  role="listbox"
                >
                  <div className="p-1.5 space-y-0.5">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code);
                          setIsLangOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                          language === lang.code
                            ? "bg-brand-olive-light text-brand-olive-dark font-semibold"
                            : "hover:bg-brand-stone-light/70 text-brand-olive-medium/90"
                        }`}
                        role="option"
                        aria-selected={language === lang.code}
                      >
                        <span>{lang.label}</span>
                        <span className="text-[10px] font-bold opacity-60">{lang.flag}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Hamburger menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-full transition-all duration-200 select-none ${controlBtnClass}`}
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

    </header>

    {/* Standalone Sibling Mobile Drawer - Single parent container covering everything with highest z-index & no nested containment quirks */}
    <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "100%", opacity: 0 }}
          transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] w-full h-[100dvh] bg-brand-stone-light p-6 flex flex-col justify-between md:hidden overflow-y-auto shadow-2xl"
        >
          <div className="flex flex-col h-full min-h-0 justify-between max-w-md mx-auto w-full">
            {/* Drawer Header with Close Button */}
            <div className="flex items-center justify-between pb-4 border-b border-brand-stone-medium/40">
              <div className="flex flex-col items-start select-none">
                <span className="font-serif italic text-2xl font-semibold text-brand-olive-dark">
                  Barbara
                </span>
                <span className="font-sans text-[8px] tracking-[0.22em] uppercase font-bold text-brand-gold-dark mt-0.5">
                  {translations.heroTagline}
                </span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-full hover:bg-brand-stone-medium/50 text-brand-olive-dark transition-colors border border-brand-olive-dark/10 cursor-pointer"
                aria-label="Close Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Navigation and Redesigned Boutique Services */}
            <div className="flex flex-col flex-grow justify-center items-center py-6 my-auto gap-5">
              {/* Main Navigation Links */}
              <nav className="flex flex-col gap-1 w-full text-center">
                <button
                  onClick={() => {
                    scrollToTop();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-center py-2 font-sans text-sm tracking-[0.2em] uppercase font-bold text-brand-olive-dark hover:text-brand-gold active:scale-98 transition-all duration-200 cursor-pointer"
                >
                  {t.home}
                </button>
                <button
                  onClick={() => {
                    scrollToMenu();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-center py-2 font-sans text-sm tracking-[0.2em] uppercase font-bold text-brand-olive-dark hover:text-brand-gold active:scale-98 transition-all duration-200 cursor-pointer"
                >
                  {t.menu}
                </button>
                <button
                  onClick={() => {
                    setIsReservationOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-center py-2 font-sans text-sm tracking-[0.2em] uppercase font-bold text-brand-olive-dark hover:text-brand-gold active:scale-98 transition-all duration-200 cursor-pointer"
                >
                  {t.reservations}
                </button>
                <button
                  onClick={() => {
                    scrollToContacts();
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full text-center py-2 font-sans text-sm tracking-[0.2em] uppercase font-bold text-brand-olive-dark hover:text-brand-gold active:scale-98 transition-all duration-200 cursor-pointer"
                >
                  {t.contacts}
                </button>
              </nav>

              {/* Redesigned Services Menu - Modern App Style Rows */}
              <div className="border-t border-brand-stone-medium/40 pt-5 mt-2 w-full text-center">
                <span className="font-sans text-[10px] tracking-[0.25em] uppercase font-extrabold text-brand-gold-dark block mb-4">
                  {t.services}
                </span>
                
                <div className="flex flex-col gap-2.5 w-full">
                  {/* Row 1: Bakery */}
                  <button
                    onClick={() => {
                      setIsBakeryOpen(true);
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full text-left p-3.5 flex items-center justify-between bg-white border border-brand-stone-medium/30 rounded-2xl shadow-sm hover:shadow-md active:scale-[0.98] transition-all duration-200 group cursor-pointer min-h-[56px]"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 bg-brand-stone-medium/15 text-xl flex items-center justify-center rounded-xl shrink-0 group-hover:scale-105 transition-transform duration-200">
                        🥐
                      </div>
                      <div className="flex flex-col">
                        <span className="font-sans text-[13px] sm:text-sm font-bold text-brand-olive-dark group-hover:text-brand-gold transition-colors duration-200">
                          {t.bakery.replace("🥐 ", "")}
                        </span>
                        <span className="text-[10px] text-brand-olive-medium/70 font-medium font-sans leading-tight mt-0.5">
                          {servicesDescriptions[language]?.bakery || servicesDescriptions.en.bakery}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-brand-olive-medium/50 group-hover:text-brand-gold transition-all duration-200 group-hover:translate-x-0.5 shrink-0" />
                  </button>

                  {/* Row 2: Pickup */}
                  <button
                    onClick={() => {
                      setIsPickupOpen(true);
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full text-left p-3.5 flex items-center justify-between bg-white border border-brand-stone-medium/30 rounded-2xl shadow-sm hover:shadow-md active:scale-[0.98] transition-all duration-200 group cursor-pointer min-h-[56px]"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 bg-brand-stone-medium/15 text-xl flex items-center justify-center rounded-xl shrink-0 group-hover:scale-105 transition-transform duration-200">
                        🛍
                      </div>
                      <div className="flex flex-col">
                        <span className="font-sans text-[13px] sm:text-sm font-bold text-brand-olive-dark group-hover:text-brand-gold transition-colors duration-200">
                          {t.pickup.replace("🛍 ", "")}
                        </span>
                        <span className="text-[10px] text-brand-olive-medium/70 font-medium font-sans leading-tight mt-0.5">
                          {servicesDescriptions[language]?.pickup || servicesDescriptions.en.pickup}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-brand-olive-medium/50 group-hover:text-brand-gold transition-all duration-200 group-hover:translate-x-0.5 shrink-0" />
                  </button>

                  {/* Row 3: Custom Cakes */}
                  <button
                    onClick={() => {
                      setIsCakeOpen(true);
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full text-left p-3.5 flex items-center justify-between bg-white border border-brand-stone-medium/30 rounded-2xl shadow-sm hover:shadow-md active:scale-[0.98] transition-all duration-200 group cursor-pointer min-h-[56px]"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 bg-brand-stone-medium/15 text-xl flex items-center justify-center rounded-xl shrink-0 group-hover:scale-105 transition-transform duration-200">
                        🎂
                      </div>
                      <div className="flex flex-col">
                        <span className="font-sans text-[13px] sm:text-sm font-bold text-brand-olive-dark group-hover:text-brand-gold transition-colors duration-200">
                          {t.cakes.replace("🎂 ", "")}
                        </span>
                        <span className="text-[10px] text-brand-olive-medium/70 font-medium font-sans leading-tight mt-0.5">
                          {servicesDescriptions[language]?.cakes || servicesDescriptions.en.cakes}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-brand-olive-medium/50 group-hover:text-brand-gold transition-all duration-200 group-hover:translate-x-0.5 shrink-0" />
                  </button>

                  {/* Row 4: Private Events */}
                  <button
                    onClick={() => {
                      setIsEventsOpen(true);
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full text-left p-3.5 flex items-center justify-between bg-white border border-brand-stone-medium/30 rounded-2xl shadow-sm hover:shadow-md active:scale-[0.98] transition-all duration-200 group cursor-pointer min-h-[56px]"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 bg-brand-stone-medium/15 text-xl flex items-center justify-center rounded-xl shrink-0 group-hover:scale-105 transition-transform duration-200">
                        🎉
                      </div>
                      <div className="flex flex-col">
                        <span className="font-sans text-[13px] sm:text-sm font-bold text-brand-olive-dark group-hover:text-brand-gold transition-colors duration-200">
                          {t.events.replace("🎉 ", "")}
                        </span>
                        <span className="text-[10px] text-brand-olive-medium/70 font-medium font-sans leading-tight mt-0.5">
                          {servicesDescriptions[language]?.events || servicesDescriptions.en.events}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-brand-olive-medium/50 group-hover:text-brand-gold transition-all duration-200 group-hover:translate-x-0.5 shrink-0" />
                  </button>
                </div>
              </div>
            </div>

            {/* Premium Clean Watermark Footer */}
            <div className="text-center pt-3 border-t border-brand-stone-medium/30 w-full opacity-70">
              <p className="font-sans text-[9px] tracking-[0.25em] uppercase font-bold text-brand-gold-dark">
                Coffee • Brunch • Cocktails
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
};
