/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import { useApp } from "../../context/AppContext";
import { Coffee, Utensils, Cake, GlassWater, Wine } from "lucide-react";

// Helper map to dynamically display high-end Lucide icons
const iconMap: Record<string, React.ComponentType<any>> = {
  Coffee: Coffee,
  Utensils: Utensils,
  Cake: Cake,
  GlassWater: GlassWater,
  Wine: Wine,
};

export const CategoryNav: React.FC = () => {
  const { menuData, activeCategory, setActiveCategory } = useApp();
  const navRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);
  const [isSticky, setIsSticky] = useState(false);
  const [canScroll, setCanScroll] = useState(false);

  // Check if categories container overflows horizontally
  useEffect(() => {
    const checkScroll = () => {
      if (scrollContainerRef.current) {
        const { scrollWidth, clientWidth } = scrollContainerRef.current;
        setCanScroll(scrollWidth > clientWidth);
      }
    };

    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, [menuData.categories]);

  // Dynamic sticky shadow
  useEffect(() => {
    const handleScroll = () => {
      if (navRef.current) {
        const top = navRef.current.getBoundingClientRect().top;
        setIsSticky(top <= 73); // Just below the 72px high header
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Center active tab inside horizontal scrolling containers
  useEffect(() => {
    if (activeTabRef.current && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const tab = activeTabRef.current;
      
      const containerWidth = container.clientWidth;
      const tabLeft = tab.offsetLeft;
      const tabWidth = tab.clientWidth;

      // Calculate perfect scroll destination to center the tab
      const scrollTarget = tabLeft - containerWidth / 2 + tabWidth / 2;
      container.scrollTo({
        left: scrollTarget,
        behavior: "smooth",
      });
    }
  }, [activeCategory]);

  const handleCategoryClick = (catId: string) => {
    setActiveCategory(catId);
    
    // Block automatic scroll tracking while smooth scrolling to prevent twitching
    (window as any).isManualScrolling = true;
    if ((window as any).manualScrollTimeout) {
      clearTimeout((window as any).manualScrollTimeout);
    }
    (window as any).manualScrollTimeout = setTimeout(() => {
      (window as any).isManualScrolling = false;
    }, 1000); // 1s is ample time for smooth scroll to settle
    
    // Smooth scroll to the target category with sticky header offset
    const el = document.getElementById(`category-section-${catId}`);
    if (el) {
      const yOffset = -135; // Account for sticky header (72px) and tab navigation heights
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  if (menuData.categories.length === 0) return null;

  return (
    <div
      ref={navRef}
      className={`sticky top-[72px] z-30 w-full transition-all duration-300 ${
        isSticky
          ? "bg-brand-stone-light/95 backdrop-blur-md border-b border-brand-olive-dark/10 shadow-sm"
          : "bg-transparent py-2 border-b border-brand-olive-dark/5"
      }`}
    >
      <div
        ref={scrollContainerRef}
        className={`w-full max-w-md md:max-w-[1400px] mx-auto px-4 md:px-8 flex items-center py-2 select-none scroll-smooth ${
          canScroll
            ? "overflow-x-auto md:overflow-x-hidden no-scrollbar gap-2 md:gap-4 justify-start md:justify-center"
            : "overflow-x-hidden gap-3 md:gap-4 justify-center"
        }`}
        style={{
          WebkitOverflowScrolling: "touch",
          touchAction: "pan-y",
          overscrollBehaviorX: "none",
        }}
      >
        {menuData.categories.map((cat) => {
          const IconComponent = iconMap[cat.icon || "Coffee"] || Coffee;
          const isActive = activeCategory === cat.id;

          return (
            <button
              key={cat.id}
              ref={isActive ? activeTabRef : null}
              id={`cat-chip-${cat.id}`}
              onClick={() => handleCategoryClick(cat.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer flex-shrink-0 whitespace-nowrap active:scale-95 ${
                isActive
                  ? "bg-brand-olive-dark text-brand-stone-light shadow-md shadow-brand-olive-dark/15 scale-102"
                  : "bg-white text-brand-olive-medium border border-brand-olive-dark/10 hover:border-brand-olive-dark/20"
              }`}
            >
              <IconComponent className={`w-3.5 h-3.5 ${isActive ? "text-brand-gold" : "text-brand-olive-medium"}`} />
              <span>{cat.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
