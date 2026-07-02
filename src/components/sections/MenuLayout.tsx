/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { MenuCard } from "../ui/MenuCard";
import { Sparkles, Layers } from "lucide-react";

export const MenuLayout: React.FC = () => {
  const { menuData, setActiveCategory, translations } = useApp();

  // Monitor scroll height to set the active navigation category chip dynamically using Intersection Observer
  useEffect(() => {
    if (menuData.categories.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // If we are performing a manual click-scroll, ignore observer events to prevent twitching
        if ((window as any).isManualScrolling) return;

        // Find all intersecting sections
        const intersecting = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => ({
            id: entry.target.id.replace("category-section-", ""),
            top: entry.boundingClientRect.top,
          }));

        if (intersecting.length > 0) {
          // Sort by top coordinate ascending. The top-most intersecting section is the main visible section.
          intersecting.sort((a, b) => a.top - b.top);
          setActiveCategory(intersecting[0].id);
        }
      },
      {
        // Focus observation on the region starting just below header/navbar (140px) down to the middle of viewport
        rootMargin: "-140px 0px -55% 0px",
        threshold: 0,
      }
    );

    // Observe all category section elements
    menuData.categories.forEach((cat) => {
      const el = document.getElementById(`category-section-${cat.id}`);
      if (el) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [menuData.categories, setActiveCategory]);

  return (
    <section id="menu-layout-section" className="px-3.5 sm:px-5 md:px-8 xl:px-12 mt-12 max-w-md md:max-w-[1400px] mx-auto flex-grow">
      {/* 1. Empty State Fallback */}
      {menuData.categories.length === 0 ? (
        <div id="menu-empty-state" className="flex flex-col items-center text-center py-20 px-6 bg-white rounded-[2.5rem] border border-brand-olive-dark/5 shadow-sm mt-4">
          <div className="w-14 h-14 rounded-full bg-brand-stone-medium/40 flex items-center justify-center mb-5 text-brand-olive-medium">
            <Layers className="w-6 h-6" />
          </div>
          <h3 className="font-serif font-bold text-xl text-brand-olive-dark">
            {translations.noResultsTitle}
          </h3>
          <p className="font-sans text-sm text-brand-charcoal/60 mt-3 max-w-sm leading-relaxed font-medium">
            {translations.noResultsDesc}
          </p>
        </div>
      ) : (
        /* 2. Menu Stream Categories & Cards Grid */
        <div className="space-y-16 md:space-y-24 mt-2">
          {menuData.categories.map((category) => {
            const isSeasonal = category.id === "seasonal" || category.id.includes("seasonal");
            
            return (
              <div
                key={category.id}
                id={`category-section-${category.id}`}
                className="scroll-mt-36"
              >
                {/* Category Header Title */}
                <div className="flex flex-col items-center text-center md:items-start md:text-left mb-6 md:mb-8 select-none">
                  <h3 className="font-serif font-bold text-xl md:text-3.5xl text-brand-olive-dark flex items-center gap-2.5">
                    {category.title}
                    {category.featured && (
                      <span className="p-1.5 bg-brand-gold/10 text-brand-gold rounded-full" title="Chef Selected">
                        <Sparkles className="w-4 h-4 md:w-5 md:h-5 animate-pulse" />
                      </span>
                    )}
                  </h3>
                  {category.description && (
                    <p className="font-sans text-xs md:text-base text-brand-olive-medium/80 mt-1 md:mt-2 italic font-medium">
                      {category.description}
                    </p>
                  )}
                  <div className="w-16 h-[3px] bg-brand-gold/45 mt-4 rounded-full" />
                </div>

                {/* Products Grid Stack: 3-cols for seasonal highlights, 2-cols for standard */}
                <div className={`grid gap-6 ${
                  isSeasonal 
                    ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
                    : "grid-cols-1 md:grid-cols-2"
                }`}>
                  {category.items.map((item) => (
                    <MenuCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
