/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LanguageCode, MenuData } from "../types";
import menuBg from "../data/menu.bg.json";
import menuEn from "../data/menu.en.json";
import menuUa from "../data/menu.ua.json";
import menuRu from "../data/menu.ru.json";
import menuDe from "../data/menu.de.json";

const itemImages: Record<string, string> = {
  "pistachio-latte": "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=400&q=80",
  "mediterranean-spritz": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80",
  "espresso": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80",
  "cappuccino": "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=400&q=80",
  "flat-white": "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=400&q=80",
  "wild-berry-lemonade": "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=400&q=80",
  "sencha-tea": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=400&q=80",
  "sarafovo-sunset": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=400&q=80",
  "espresso-martini": "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=400&q=80",
  "sauvignon-blanc": "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&w=400&q=80",
  "rose-heritage": "https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?auto=format&fit=crop&w=400&q=80",
  "avocado-toast": "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?auto=format&fit=crop&w=400&q=80",
  "shakshuka": "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=400&q=80",
  "eggs-benedict": "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=400&q=80",
  "truffle-eggs": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80",
  "french-toast": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=400&q=80",
  "san-sebastian": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=400&q=80",
  "acai-bowl": "https://images.unsplash.com/photo-1590301157890-4810ed352733?auto=format&fit=crop&w=400&q=80"
};

class MenuService {
  private menus: Record<LanguageCode, MenuData> = {
    bg: menuBg as MenuData,
    en: menuEn as MenuData,
    ua: menuUa as MenuData,
    ru: menuRu as MenuData,
    de: menuDe as MenuData,
  };

  /**
   * Returns the menu structure for a given language.
   * Items are pre-sorted by their "order" field.
   */
  public getMenu(lang: LanguageCode): MenuData {
    const menu = this.menus[lang] || this.menus.bg;
    
    // Defensive copy and sort to ensure strict architectural compliance with "order"
    const sortedCategories = [...menu.categories]
      .filter((cat) => cat.visible)
      .map((category) => {
        const sortedItems = [...category.items]
          .filter((item) => item.visible)
          .map((item) => ({
            ...item,
            image: itemImages[item.id] || item.image,
          }))
          .sort((a, b) => a.order - b.order);
        
        return {
          ...category,
          items: sortedItems,
        };
      })
      .sort((a, b) => a.order - b.order);

    return {
      categories: sortedCategories,
    };
  }
}

export const menuService = new MenuService();
