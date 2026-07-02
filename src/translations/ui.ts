/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LanguageCode } from "../types";

export interface UITranslations {
  heroTagline: string;
  heroSlogan: string;
  openingHours: string;
  everyDay: string;
  weekdays: string;
  weekends: string;
  searchPlaceholder: string;
  allCategories: string;
  noResultsTitle: string;
  noResultsDesc: string;
  clearFilters: string;
  reserveTableBtn: string;
  scrolledToTop: string;
  viewDetails: string;
  closeBtn: string;
  allergensLabel: string;
  ingredientsLabel: string;
  prepTimeLabel: string;
  weightLabel: string;
  priceLabel: string;
  currencySymbol: string;
  backToMenu: string;
  
  // Diet badges
  dietVegetarian: string;
  dietVegan: string;
  dietGlutenFree: string;
  dietLactoseFree: string;
  dietSpicy: string;
  dietContainsAlcohol: string;
  
  // Reservation Bottom Sheet
  reserveTitle: string;
  reserveSubtitle: string;
  reserveName: string;
  reservePhone: string;
  reserveDate: string;
  reserveTime: string;
  reserveGuests: string;
  reserveComment: string;
  reserveSubmit: string;
  reserveSuccessTitle: string;
  reserveSuccessDesc: string;
  reserveValidationErr: string;
  
  // Filters
  filterAll: string;
  filterVegetarian: string;
  filterVegan: string;
  filterGlutenFree: string;
  filterAlcoholFree: string;
  filterPopular: string;
  filterNew: string;
  
  // Toast notifications
  notificationReserveSuccess: string;

  // Bakery Pre-Order
  bakeryPreorderBtn: string;
  bakeryTitle: string;
  bakeryPickupDate: string;
  bakeryPickupTime: string;
  bakeryItemLabel: string;
  bakeryItemPlaceholder: string;
  bakeryQuantity: string;
  bakeryNotes: string;
  bakerySubmit: string;
  bakerySuccessTitle: string;
  bakerySuccessDesc: string;

  // Pickup Takeaway Order
  pickupBtn: string;
  pickupTitle: string;
  pickupDate: string;
  pickupTime: string;
  pickupItemsLabel: string;
  pickupItemsPlaceholder: string;
  pickupNotes: string;
  pickupSubmit: string;
  pickupSuccessTitle: string;
  pickupSuccessDesc: string;

  // Custom Cake
  cakeBtn: string;
  cakeTitle: string;
  cakeDate: string;
  cakeSizeLabel: string;
  cakePortions: string;
  cakeFlavour: string;
  cakeDecoration: string;
  cakeImageLabel: string;
  cakeImageSelect: string;
  cakeNotes: string;
  cakeSubmit: string;
  cakeSuccessTitle: string;
  cakeSuccessDesc: string;

  // Private Events
  eventsBtn: string;
  eventsTitle: string;
  eventsDate: string;
  eventsGuests: string;
  eventsType: string;
  eventsTypeOptionWedding: string;
  eventsTypeOptionBirthday: string;
  eventsTypeOptionCorporate: string;
  eventsTypeOptionPrivateParty: string;
  eventsRequirements: string;
  eventsSubmit: string;
  eventsSuccessTitle: string;
  eventsSuccessDesc: string;
  eventsDescription: string;
  
  // Custom global fields
  menuOfferings: string;
  menuOfferingsDesc: string;
  experienceLabel: string;
  experienceValue: string;
  heroEstLabel: string;
  quickLinks: string;
  addressSocials: string;
  allRightsReserved: string;
  hospitalityText: string;
  craftedText: string;
  homeLabel: string;
  menuLabel: string;
  reservationsLabel: string;
  contactsLabel: string;
}

export const uiTranslations: Record<LanguageCode, UITranslations> = {
  bg: {
    heroTagline: "Кафе • Брънч • Коктейли",
    heroSlogan: "Вкусът на перфектния ден край морето.",
    openingHours: "Работно време",
    everyDay: "Отворено всеки ден",
    weekdays: "Делнични дни",
    weekends: "Събота и Неделя",
    searchPlaceholder: "Потърси в менюто...",
    allCategories: "Всички категории",
    noResultsTitle: "Няма намерени резултати",
    noResultsDesc: "Опитайте да промените ключовата дума или да нулирате филтрите.",
    clearFilters: "Нулиране на филтрите",
    reserveTableBtn: "Резервирай маса",
    scrolledToTop: "Нагоре",
    viewDetails: "Виж детайли",
    closeBtn: "Затвори",
    allergensLabel: "Алергени",
    ingredientsLabel: "Съставки",
    prepTimeLabel: "Време за приготвяне",
    weightLabel: "Грамаж/Количество",
    priceLabel: "Цена",
    currencySymbol: "лв",
    backToMenu: "Обратно към менюто",
    
    dietVegetarian: "Вегетарианско",
    dietVegan: "Веган",
    dietGlutenFree: "Без глутен",
    dietLactoseFree: "Без лактоза",
    dietSpicy: "Пикантно",
    dietContainsAlcohol: "Съдържа алкохол",
    
    reserveTitle: "Резервация на маса",
    reserveSubtitle: "Заявете Вашата маса в Barbara бързо и лесно",
    reserveName: "Вашето име",
    reservePhone: "Телефонен номер",
    reserveDate: "Дата",
    reserveTime: "Час",
    reserveGuests: "Брой гости",
    reserveComment: "Коментар или специални изисквания",
    reserveSubmit: "Изпрати заявка",
    reserveSuccessTitle: "Резервацията е изпратена!",
    reserveSuccessDesc: "Благодарим Ви. Ще се свържем с Вас за потвърждение на посочения телефонен номер в най-кратки срокове.",
    reserveValidationErr: "Моля, попълнете всички задължителни полета коректно.",
    
    filterAll: "Всичко",
    filterVegetarian: "Вегетарианско",
    filterVegan: "Веган",
    filterGlutenFree: "Без Глутен",
    filterAlcoholFree: "Безалкохолно",
    filterPopular: "Популярно",
    filterNew: "Ново",
    
    notificationReserveSuccess: "Вашата резервация беше записана!",

    // Bakery Pre-Order
    bakeryPreorderBtn: "Предварителна поръчка на печива",
    bakeryTitle: "Предварителна поръчка от пекарната",
    bakeryPickupDate: "Дата на получаване",
    bakeryPickupTime: "Час на получаване",
    bakeryItemLabel: "Избор на печиво",
    bakeryItemPlaceholder: "напр. Френски круасан, Шоколадов мъфин...",
    bakeryQuantity: "Количество",
    bakeryNotes: "Специални изисквания",
    bakerySubmit: "Изпрати поръчка за печива",
    bakerySuccessTitle: "Поръчката е приета успешно!",
    bakerySuccessDesc: "Благодарим Ви. Печивата ще бъдат прясно изпечени и готови за Вас. Ще получите потвърждение.",

    // Pickup Takeaway Order
    pickupBtn: "Поръчка за вкъщи (Вземане)",
    pickupTitle: "Поръчка за вземане от място",
    pickupDate: "Желана дата",
    pickupTime: "Желан час",
    pickupItemsLabel: "Списък с ястия от менюто",
    pickupItemsPlaceholder: "Напишете ястията и напитките, които желаете да поръчате...",
    pickupNotes: "Допълнителни коментари",
    pickupSubmit: "Изпрати поръчка за вземане",
    pickupSuccessTitle: "Поръчката е изпратена!",
    pickupSuccessDesc: "Благодарим Ви. Ще започнем приготвянето веднага и ще се свържем с Вас за потвърждение.",

    // Custom Cake
    cakeBtn: "Поръчка на торта по поръчка",
    cakeTitle: "Заявка за бутикова торта",
    cakeDate: "Дата на събитието",
    cakeSizeLabel: "Желан размер",
    cakePortions: "Брой парчета (порции)",
    cakeFlavour: "Предпочитан вкус",
    cakeDecoration: "Описание на декорацията",
    cakeImageLabel: "Референтна снимка",
    cakeImageSelect: "Изберете изображение",
    cakeNotes: "Допълнителни детайли",
    cakeSubmit: "Изпрати заявка за торта",
    cakeSuccessTitle: "Заявката е изпратена!",
    cakeSuccessDesc: "Благодарим Ви. Нашият шеф-сладкар ще прегледа дизайна и ще се свърже с Вас за детайлите.",

    // Private Events
    eventsBtn: "Частни събития и банкети",
    eventsTitle: "Запитване за частно събитие",
    eventsDate: "Дата на събитието",
    eventsGuests: "Приблизителен брой гости",
    eventsType: "Тип на събитието",
    eventsTypeOptionWedding: "Сватба / Годеж",
    eventsTypeOptionBirthday: "Рожден ден / Юбилей",
    eventsTypeOptionCorporate: "Фирмено парти / Тимбилдинг",
    eventsTypeOptionPrivateParty: "Частно парти / Друго събитие",
    eventsRequirements: "Допълнителни изисквания и меню",
    eventsSubmit: "Изпрати запитване за събитие",
    eventsSuccessTitle: "Запитването е прието!",
    eventsSuccessDesc: "Благодарим Ви. Нашият мениджър събития ще се свърже с Вас, за да обсъдим менюто и детайлите.",
    eventsDescription: "Частните събития се организират срещу допълнително заплащане. След като изпратите запитването си, нашият екип ще се свърже с Вас, за да обсъди Вашите изисквания и да изготви персонализирана оферта.",
    
    // Custom global fields
    menuOfferings: "Предложения от менюто",
    menuOfferingsDesc: "Занаятчийско кафе, свеж брънч, авторски коктейли и сладки изкушения",
    experienceLabel: "Преживяване",
    experienceValue: "Елегантност край морето",
    heroEstLabel: "СЪЗДАДЕНО 2026 • ПРЕМИУМ БИСТРО-КАФЕ",
    quickLinks: "Бързи връзки",
    addressSocials: "Адрес и социални мрежи",
    allRightsReserved: "Всички права запазени. Сарафово Морски Шик.",
    hospitalityText: "Барбара Сийсайд Кафе Сарафово • Премиум европейско гостоприемство",
    craftedText: "Създадено с елегантност и отдаденост.",
    homeLabel: "Начало",
    menuLabel: "Меню",
    reservationsLabel: "Резервации",
    contactsLabel: "Контакти",
  },
  en: {
    heroTagline: "Coffee • Brunch • Cocktails",
    heroSlogan: "The taste of a perfect day by the sea.",
    openingHours: "Opening Hours",
    everyDay: "Open every day",
    weekdays: "Weekdays",
    weekends: "Saturdays & Sundays",
    searchPlaceholder: "Search menu...",
    allCategories: "All Categories",
    noResultsTitle: "No results found",
    noResultsDesc: "Try changing your keyword or clearing the applied filters.",
    clearFilters: "Reset filters",
    reserveTableBtn: "Reserve Table",
    scrolledToTop: "Top",
    viewDetails: "View Details",
    closeBtn: "Close",
    allergensLabel: "Allergens",
    ingredientsLabel: "Ingredients",
    prepTimeLabel: "Preparation Time",
    weightLabel: "Weight / Volume",
    priceLabel: "Price",
    currencySymbol: "BGN",
    backToMenu: "Back to menu",
    
    dietVegetarian: "Vegetarian",
    dietVegan: "Vegan",
    dietGlutenFree: "Gluten-Free",
    dietLactoseFree: "Lactose-Free",
    dietSpicy: "Spicy",
    dietContainsAlcohol: "Contains Alcohol",
    
    reserveTitle: "Table Reservation",
    reserveSubtitle: "Request your table at Barbara quickly and easily",
    reserveName: "Your Name",
    reservePhone: "Phone Number",
    reserveDate: "Date",
    reserveTime: "Time",
    reserveGuests: "Number of Guests",
    reserveComment: "Special notes or preferences",
    reserveSubmit: "Submit Reservation Request",
    reserveSuccessTitle: "Reservation Request Sent!",
    reserveSuccessDesc: "Thank you. We will contact you at your phone number to confirm your reservation shortly.",
    reserveValidationErr: "Please fill out all required fields correctly.",
    
    filterAll: "All",
    filterVegetarian: "Vegetarian",
    filterVegan: "Vegan",
    filterGlutenFree: "Gluten-Free",
    filterAlcoholFree: "Non-Alcoholic",
    filterPopular: "Popular",
    filterNew: "New",
    
    notificationReserveSuccess: "Your reservation has been saved!",

    // Bakery Pre-Order
    bakeryPreorderBtn: "Bakery Pre-Order",
    bakeryTitle: "Fresh Bakery Pre-Order",
    bakeryPickupDate: "Pickup Date",
    bakeryPickupTime: "Pickup Time",
    bakeryItemLabel: "Select Bakery Item",
    bakeryItemPlaceholder: "e.g., French Croissant, Chocolate Muffin...",
    bakeryQuantity: "Quantity",
    bakeryNotes: "Special requests",
    bakerySubmit: "Submit Bakery Order",
    bakerySuccessTitle: "Bakery Pre-Order Received!",
    bakerySuccessDesc: "Thank you. Your bakery items will be freshly baked and ready for you. We will confirm shortly.",

    // Pickup Takeaway Order
    pickupBtn: "Takeaway / Pickup",
    pickupTitle: "Takeaway Order for Pickup",
    pickupDate: "Requested Date",
    pickupTime: "Requested Time",
    pickupItemsLabel: "Ordered Items from Menu",
    pickupItemsPlaceholder: "Write down the dishes and drinks you would like to order...",
    pickupNotes: "Additional comments",
    pickupSubmit: "Submit Takeaway Order",
    pickupSuccessTitle: "Pickup Order Sent!",
    pickupSuccessDesc: "Thank you. We will start preparing your order immediately and contact you to confirm.",

    // Custom Cake
    cakeBtn: "Custom Cake Request",
    cakeTitle: "Request a Custom Boutique Cake",
    cakeDate: "Event Date",
    cakeSizeLabel: "Desired Size",
    cakePortions: "Number of Portions",
    cakeFlavour: "Preferred Flavour",
    cakeDecoration: "Decoration details",
    cakeImageLabel: "Reference Image",
    cakeImageSelect: "Upload image",
    cakeNotes: "Additional details",
    cakeSubmit: "Submit Custom Cake Request",
    cakeSuccessTitle: "Request Submitted!",
    cakeSuccessDesc: "Thank you. Our pastry chef will review your request and design, and contact you shortly.",

    // Private Events
    eventsBtn: "Private Events & Banquets",
    eventsTitle: "Private Event Booking Request",
    eventsDate: "Event Date",
    eventsGuests: "Estimated Guests Count",
    eventsType: "Event Type",
    eventsTypeOptionWedding: "Wedding / Engagement",
    eventsTypeOptionBirthday: "Birthday / Anniversary",
    eventsTypeOptionCorporate: "Corporate Event / Team Building",
    eventsTypeOptionPrivateParty: "Private Party / Other Event",
    eventsRequirements: "Special requirements & catering menu preferences",
    eventsSubmit: "Submit Event Request",
    eventsSuccessTitle: "Event Request Received!",
    eventsSuccessDesc: "Thank you. Our events manager will get in touch with you shortly to design your bespoke menu.",
    eventsDescription: "Private events are available for an additional fee. After submitting your request, our team will contact you to discuss your requirements and provide a personalized offer.",
    
    // Custom global fields
    menuOfferings: "Menu Offerings",
    menuOfferingsDesc: "Artisanal Coffee, Fresh Brunch, Signature Cocktails & Sweet Patisserie",
    experienceLabel: "Experience",
    experienceValue: "Seaside Elegance",
    heroEstLabel: "EST. 2026 • PREMIUM BISTRO-CAFÉ",
    quickLinks: "Quick Links",
    addressSocials: "Address & Socials",
    allRightsReserved: "All rights reserved. Sarafovo Beach Chic.",
    hospitalityText: "Barbara Seaside Cafe Sarafovo • Premium European Hospitality",
    craftedText: "Crafted with elegance & devotion.",
    homeLabel: "Home",
    menuLabel: "Menu",
    reservationsLabel: "Reservations",
    contactsLabel: "Contacts",
  },
  ua: {
    heroTagline: "Кава • Бранч • Коктейлі",
    heroSlogan: "Смак ідеального дня біля моря.",
    openingHours: "Робочі години",
    everyDay: "Відчинено щодня",
    weekdays: "Будні дні",
    weekends: "Субота та Неділя",
    searchPlaceholder: "Шукати в меню...",
    allCategories: "Всі категорії",
    noResultsTitle: "Нічого не знайдено",
    noResultsDesc: "Спробуйте змінити ключове слово або скинути фільтри.",
    clearFilters: "Скинути фільтри",
    reserveTableBtn: "Резерв столу",
    scrolledToTop: "Вгору",
    viewDetails: "Детальніше",
    closeBtn: "Закрити",
    allergensLabel: "Алергени",
    ingredientsLabel: "Інгредієнти",
    prepTimeLabel: "Час приготування",
    weightLabel: "Вага / Об'єм",
    priceLabel: "Ціна",
    currencySymbol: "BGN",
    backToMenu: "Назад до меню",
    
    dietVegetarian: "Вегетаріанське",
    dietVegan: "Веганське",
    dietGlutenFree: "Без глютену",
    dietLactoseFree: "Без лактози",
    dietSpicy: "Гостре",
    dietContainsAlcohol: "Містить алкоголь",
    
    reserveTitle: "Бронювання столу",
    reserveSubtitle: "Замовте Ваш столик у Barbara швидко та просто",
    reserveName: "Ваше ім'я",
    reservePhone: "Номер телефону",
    reserveDate: "Дата",
    reserveTime: "Час",
    reserveGuests: "Кількість гостей",
    reserveComment: "Коментарі або особливі побажання",
    reserveSubmit: "Надіслати запит",
    reserveSuccessTitle: "Запит на бронювання надіслано!",
    reserveSuccessDesc: "Дякуємо Вам. Ми зв'яжемося з Вами найближчим часом для підтвердження бронювання.",
    reserveValidationErr: "Будь ласка, заповніть всі обов'язкові поля правильно.",
    
    filterAll: "Все",
    filterVegetarian: "Вегетаріанське",
    filterVegan: "Веганське",
    filterGlutenFree: "Без глютену",
    filterAlcoholFree: "Безалкогольне",
    filterPopular: "Популярне",
    filterNew: "Нове",
    
    notificationReserveSuccess: "Ваше бронювання збережено!",

    // Bakery Pre-Order
    bakeryPreorderBtn: "Попереднє замовлення випічки",
    bakeryTitle: "Попереднє замовлення з пекарні",
    bakeryPickupDate: "Дата отримання",
    bakeryPickupTime: "Час отримання",
    bakeryItemLabel: "Вибір випічки",
    bakeryItemPlaceholder: "напр. Французький круасан, Шоколадний мафін...",
    bakeryQuantity: "Кількість",
    bakeryNotes: "Спеціальні вимоги",
    bakerySubmit: "Надіслати замовлення випічки",
    bakerySuccessTitle: "Замовлення випічки прийнято!",
    bakerySuccessDesc: "Дякуємо Вам. Випічка буде свіжою та готовою до Вашого приходу. Ми надішлемо підтвердження.",

    // Pickup Takeaway Order
    pickupBtn: "Замовлення з собою (Самовивіз)",
    pickupTitle: "Замовлення на самовивіз",
    pickupDate: "Бажана дата",
    pickupTime: "Бажаний час",
    pickupItemsLabel: "Список страв з меню",
    pickupItemsPlaceholder: "Напишіть страви та напої, які ви бажаєте замовити...",
    pickupNotes: "Додаткові коментарі",
    pickupSubmit: "Надіслати замовлення",
    pickupSuccessTitle: "Замовлення надіслано!",
    pickupSuccessDesc: "Дякуємо Вам. Ми розпочнемо приготування негайно та зв'яжемося з Вами для підтвердження.",

    // Custom Cake
    cakeBtn: "Торт на замовлення",
    cakeTitle: "Запит на індивідуальний торт",
    cakeDate: "Дата події",
    cakeSizeLabel: "Бажаний розмір",
    cakePortions: "Кількість порцій",
    cakeFlavour: "Улюблений смак",
    cakeDecoration: "Опис оформлення",
    cakeImageLabel: "Фото-приклад",
    cakeImageSelect: "Обрати фото",
    cakeNotes: "Додаткові деталі",
    cakeSubmit: "Надіслати запит на торт",
    cakeSuccessTitle: "Запит надіслано!",
    cakeSuccessDesc: "Дякуємо Вам. Наш шеф-кондитер перегляне дизайн та зв'яжеться з Вами для обговорення деталей.",

    // Private Events
    eventsBtn: "Приватні заходи та банкети",
    eventsTitle: "Запит на приватний захід",
    eventsDate: "Дата заходу",
    eventsGuests: "Орієнтовна кількість гостей",
    eventsType: "Тип заходу",
    eventsTypeOptionWedding: "Весілля / Заручини",
    eventsTypeOptionBirthday: "День народження / Ювілей",
    eventsTypeOptionCorporate: "Корпоратив / Тімбілдінг",
    eventsTypeOptionPrivateParty: "Приватна вечірка / Інший захід",
    eventsRequirements: "Додаткові вимоги та побажання щодо кейтерингу",
    eventsSubmit: "Надіслати запит на захід",
    eventsSuccessTitle: "Запит на захід отримано!",
    eventsSuccessDesc: "Дякуємо. Наш менеджер з організації заходів зв'яжеться з Вами найближчим часом для обговорення меню.",
    eventsDescription: "Приватні заходи проводяться за додаткову плату. Після надсилання запиту наша команда зв’яжеться з Вами для обговорення деталей та надання індивідуальної пропозиції.",
    
    // Custom global fields
    menuOfferings: "Пропозиції з меню",
    menuOfferingsDesc: "Крафтова кава, свіжий бранч, авторські коктейлі та вишукана випічка",
    experienceLabel: "Атмосфера",
    experienceValue: "Елегантність біля моря",
    heroEstLabel: "ЗАСНОВАНО 2026 • ПРЕМІУМ БІСТРО-КАФЕ",
    quickLinks: "Швидкі посилання",
    addressSocials: "Адреса та соцмережі",
    allRightsReserved: "Усі права захищені. Сарафово Морський Шик.",
    hospitalityText: "Барбара Сійсайд Кафе Сарафово • Преміум європейська гостинність",
    craftedText: "Створено з елегантністю та любов'ю.",
    homeLabel: "Головна",
    menuLabel: "Меню",
    reservationsLabel: "Резервації",
    contactsLabel: "Контакти",
  },
  ru: {
    heroTagline: "Кофе • Бранч • Коктейли",
    heroSlogan: "Вкус идеального дня у моря.",
    openingHours: "Часы работы",
    everyDay: "Открыто каждый день",
    weekdays: "Будние дни",
    weekends: "Суббота и Воскресенье",
    searchPlaceholder: "Искать в меню...",
    allCategories: "Все категории",
    noResultsTitle: "Ничего не найдено",
    noResultsDesc: "Попробуйте изменить ключевое слово или сбросить фильтры.",
    clearFilters: "Сбросить фильтры",
    reserveTableBtn: "Резервация стола",
    scrolledToTop: "Наверх",
    viewDetails: "Подробнее",
    closeBtn: "Закрыть",
    allergensLabel: "Аллергены",
    ingredientsLabel: "Ингредиенты",
    prepTimeLabel: "Время приготовления",
    weightLabel: "Вес / Объем",
    priceLabel: "Цена",
    currencySymbol: "лв",
    backToMenu: "Назад в меню",
    
    dietVegetarian: "Вегетарианское",
    dietVegan: "Веганское",
    dietGlutenFree: "Без глютена",
    dietLactoseFree: "Без лактозы",
    dietSpicy: "Острое",
    dietContainsAlcohol: "Содержит алкоголь",
    
    reserveTitle: "Бронирование стола",
    reserveSubtitle: "Закажите Ваш столик в Barbara быстро и легко",
    reserveName: "Ваше имя",
    reservePhone: "Номер телефона",
    reserveDate: "Дата",
    reserveTime: "Время",
    reserveGuests: "Количество гостей",
    reserveComment: "Комментарии или особые пожелания",
    reserveSubmit: "Отправить запрос",
    reserveSuccessTitle: "Запрос отправлен!",
    reserveSuccessDesc: "Спасибо. Мы свяжемся с Вами в ближайшее время для подтверждения бронирования.",
    reserveValidationErr: "Пожалуйста, заполните все обязательные поля корректно.",
    
    filterAll: "Все",
    filterVegetarian: "Вегетарианское",
    filterVegan: "Веганское",
    filterGlutenFree: "Без глютена",
    filterAlcoholFree: "Безалкогольное",
    filterPopular: "Популярное",
    filterNew: "Новое",
    
    notificationReserveSuccess: "Ваше бронирование сохранено!",

    // Bakery Pre-Order
    bakeryPreorderBtn: "Предзаказ выпечки",
    bakeryTitle: "Предварительный заказ из пекарни",
    bakeryPickupDate: "Дата получения",
    bakeryPickupTime: "Время получения",
    bakeryItemLabel: "Выбор выпечки",
    bakeryItemPlaceholder: "напр. Французский круассан, Шоколадный маффин...",
    bakeryQuantity: "Количество",
    bakeryNotes: "Специальные требования",
    bakerySubmit: "Отправить заказ на выпечку",
    bakerySuccessTitle: "Заказ выпечки успешно принят!",
    bakerySuccessDesc: "Благодарим Вас. Выпечка будет свежеиспеченной и готовой для Вас. Мы пришлем подтверждение.",

    // Pickup Takeaway Order
    pickupBtn: "Заказ с собой (Самовывоз)",
    pickupTitle: "Заказ на самовывоз",
    pickupDate: "Желаемая дата",
    pickupTime: "Желаемое время",
    pickupItemsLabel: "Список блюд из меню",
    pickupItemsPlaceholder: "Напишите блюда и напитки, которые вы хотите заказать...",
    pickupNotes: "Дополнительные комментарии",
    pickupSubmit: "Отправить заказ на самовывоз",
    pickupSuccessTitle: "Заказ на самовывоз отправлен!",
    pickupSuccessDesc: "Благодарим Вас. Мы начнем приготовление немедленно и свяжемся с Вами для подтверждения.",

    // Custom Cake
    cakeBtn: "Торт на заказ",
    cakeTitle: "Заявка на изготовление торта",
    cakeDate: "Дата мероприятия",
    cakeSizeLabel: "Желаемый размер",
    cakePortions: "Количество порций",
    cakeFlavour: "Предпочтительный вкус",
    cakeDecoration: "Описание декора",
    cakeImageLabel: "Пример оформления",
    cakeImageSelect: "Выбрать изображение",
    cakeNotes: "Дополнительные детали",
    cakeSubmit: "Отправить заявку на торт",
    cakeSuccessTitle: "Заявка отправлена успешно!",
    cakeSuccessDesc: "Благодарим Вас. Наш шеф-кондитер ознакомится с дизайном и свяжется с Вами для обсуждения деталей.",

    // Private Events
    eventsBtn: "Частные мероприятия и банкеты",
    eventsTitle: "Запрос на частное мероприятие",
    eventsDate: "Дата мероприятия",
    eventsGuests: "Ориентировочное число гостей",
    eventsType: "Тип мероприятия",
    eventsTypeOptionWedding: "Свадьба / Помолвка",
    eventsTypeOptionBirthday: "День рождения / Юбилей",
    eventsTypeOptionCorporate: "Корпоратив / Тимбилдинг",
    eventsTypeOptionPrivateParty: "Частная вечеринка / Другое событие",
    eventsRequirements: "Дополнительные требования и пожелания к кейтерингу",
    eventsSubmit: "Отправить запрос на мероприятие",
    eventsSuccessTitle: "Запрос принят успешно!",
    eventsSuccessDesc: "Благодарим Вас. Наш менеджер по мероприятиям свяжется с Вами в ближайшее время для обсуждения деталей.",
    eventsDescription: "Частные мероприятия проводятся за дополнительную плату. После отправки запроса наша команда свяжется с Вами для обсуждения деталей и предоставления индивидуального предложения.",
    
    // Custom global fields
    menuOfferings: "Предложения из меню",
    menuOfferingsDesc: "Крафтовый кофе, свежий бранч, авторские коктейли и изысканная выпечка",
    experienceLabel: "Атмосфера",
    experienceValue: "Элегантность у моря",
    heroEstLabel: "ОСНОВАНО 2026 • ПРЕМИУМ БИСТРО-КАФЕ",
    quickLinks: "Быстрые ссылки",
    addressSocials: "Адрес и соцсети",
    allRightsReserved: "Все права защищены. Сарафово Морской Шик.",
    hospitalityText: "Барбара Сийсайд Кафе Сарафово • Премиум европейское гостеприимство",
    craftedText: "Создано с элегантностью и любовью.",
    homeLabel: "Главная",
    menuLabel: "Меню",
    reservationsLabel: "Резервации",
    contactsLabel: "Контакты",
  },
  de: {
    heroTagline: "Kaffee • Brunch • Cocktails",
    heroSlogan: "Der Geschmack eines perfekten Tages am Meer.",
    openingHours: "Öffnungszeiten",
    everyDay: "Täglich geöffnet",
    weekdays: "Wochentage",
    weekends: "Wochenende",
    searchPlaceholder: "Menü durchsuchen...",
    allCategories: "Alle Kategorien",
    noResultsTitle: "Keine Ergebnisse gefunden",
    noResultsDesc: "Versuchen Sie ein anderes Stichwort oder setzen Sie die Filter zurück.",
    clearFilters: "Filter zurücksetzen",
    reserveTableBtn: "Tisch reservieren",
    scrolledToTop: "Nach oben",
    viewDetails: "Details anzeigen",
    closeBtn: "Schließen",
    allergensLabel: "Allergene",
    ingredientsLabel: "Zutaten",
    prepTimeLabel: "Zubereitungszeit",
    weightLabel: "Gewicht / Volumen",
    priceLabel: "Preis",
    currencySymbol: "BGN",
    backToMenu: "Zurück zum Menü",
    
    dietVegetarian: "Vegetarisch",
    dietVegan: "Vegan",
    dietGlutenFree: "Glutenfrei",
    dietLactoseFree: "Laktosefrei",
    dietSpicy: "Scharf",
    dietContainsAlcohol: "Enthält Alkohol",
    
    reserveTitle: "Tischreservierung",
    reserveSubtitle: "Sichern Sie sich Ihren Tisch bei Barbara schnell und einfach",
    reserveName: "Ihr Name",
    reservePhone: "Telefonnummer",
    reserveDate: "Datum",
    reserveTime: "Uhrzeit",
    reserveGuests: "Anzahl der Gäste",
    reserveComment: "Besondere Hinweise oder Wünsche",
    reserveSubmit: "Reservierungsanfrage senden",
    reserveSuccessTitle: "Reservierungsanfrage gesendet!",
    reserveSuccessDesc: "Vielen Dank. Wir werden Sie in Kürze unter Ihrer Telefonnummer kontaktieren, um Ihre Reservierung zu bestätigen.",
    reserveValidationErr: "Bitte füllen Sie alle erforderlichen Felder korrekt aus.",
    
    filterAll: "Alle",
    filterVegetarian: "Vegetarisch",
    filterVegan: "Vegan",
    filterGlutenFree: "Glutenfrei",
    filterAlcoholFree: "Alkoholfrei",
    filterPopular: "Beliebt",
    filterNew: "Neu",
    
    notificationReserveSuccess: "Ihre Reservierung wurde gespeichert!",

    // Bakery Pre-Order
    bakeryPreorderBtn: "Backwaren vorbestellen",
    bakeryTitle: "Frische Backwaren Vorbestellung",
    bakeryPickupDate: "Abholdatum",
    bakeryPickupTime: "Abholzeit",
    bakeryItemLabel: "Backware auswählen",
    bakeryItemPlaceholder: "z.B. Französisches Croissant, Schokomuffin...",
    bakeryQuantity: "Menge",
    bakeryNotes: "Besondere Wünsche",
    bakerySubmit: "Bestellung absenden",
    bakerySuccessTitle: "Backwaren-Vorbestellung erhalten!",
    bakerySuccessDesc: "Vielen Dank. Ihre Backwaren werden frisch für Sie gebacken und bereitgestellt. Wir senden Ihnen in Kürze eine Bestätigung.",

    // Pickup Takeaway Order
    pickupBtn: "Mitnehmen / Abholen",
    pickupTitle: "Bestellung zum Mitnehmen",
    pickupDate: "Gewünschtes Datum",
    pickupTime: "Gewünschte Uhrzeit",
    pickupItemsLabel: "Bestellte Artikel aus der Karte",
    pickupItemsPlaceholder: "Schreiben Sie die Gerichte und Getränke auf, die Sie bestellen möchten...",
    pickupNotes: "Zusätzliche Anmerkungen",
    pickupSubmit: "Bestellung absenden",
    pickupSuccessTitle: "Abholbestellung gesendet!",
    pickupSuccessDesc: "Vielen Dank. Wir beginnen sofort mit der Zubereitung Ihrer Bestellung und kontaktieren Sie zur Bestätigung.",

    // Custom Cake
    cakeBtn: "Tortenanfrage",
    cakeTitle: "Anfrage für eine individuelle Torte",
    cakeDate: "Datum der Veranstaltung",
    cakeSizeLabel: "Gewünschte Größe",
    cakePortions: "Anzahl der Portionen",
    cakeFlavour: "Bevorzugte Geschmacksrichtung",
    cakeDecoration: "Details zur Dekoration",
    cakeImageLabel: "Referenzbild",
    cakeImageSelect: "Bild hochladen",
    cakeNotes: "Zusätzliche Details",
    cakeSubmit: "Tortenanfrage absenden",
    cakeSuccessTitle: "Anfrage gesendet!",
    cakeSuccessDesc: "Vielen Dank. Unser Konditormeister wird Ihre Anfrage prüfen und sich in Kürze mit Ihnen in Verbindung setzen.",

    // Private Events
    eventsBtn: "Private Feiern & Bankette",
    eventsTitle: "Anfrage für eine private Feier",
    eventsDate: "Datum der Feier",
    eventsGuests: "Geschätzte Gästezahl",
    eventsType: "Art der Feier",
    eventsTypeOptionWedding: "Hochzeit / Verlobung",
    eventsTypeOptionBirthday: "Geburtstag / Jubiläum",
    eventsTypeOptionCorporate: "Firmenfeier / Teambuilding",
    eventsTypeOptionPrivateParty: "Private Party / Sonstiges",
    eventsRequirements: "Besondere Anforderungen & Catering-Wünsche",
    eventsSubmit: "Anfrage absenden",
    eventsSuccessTitle: "Anfrage für Feier erhalten!",
    eventsSuccessDesc: "Vielen Dank. Unser Event-Manager wird sich in Kürze mit Ihnen in Verbindung setzen, um Ihr maßgeschneidertes Menü zu planen.",
    eventsDescription: "Private Feiern sind gegen Aufpreis möglich. Nach dem Absenden Ihrer Anfrage wird sich unser Team mit Ihnen in Verbindung setzen, um Ihre Wünsche zu besprechen und Ihnen ein persönliches Angebot zu unterbreiten.",
    
    // Custom global fields
    menuOfferings: "Menüangebot",
    menuOfferingsDesc: "Handwerklicher Kaffee, frischer Brunch, Signature Cocktails & feine Patisserie",
    experienceLabel: "Erlebnis",
    experienceValue: "Eleganz am Meer",
    heroEstLabel: "EST. 2026 • PREMIUM BISTRO-CAFÉ",
    quickLinks: "Schnelllinks",
    addressSocials: "Adresse & Socials",
    allRightsReserved: "Alle Rechte vorbehalten. Sarafovo Beach Chic.",
    hospitalityText: "Barbara Seaside Cafe Sarafovo • Premium Europäische Gastfreundschaft",
    craftedText: "Mit Eleganz & Hingabe gestaltet.",
    homeLabel: "Startseite",
    menuLabel: "Menü",
    reservationsLabel: "Reservierungen",
    contactsLabel: "Kontakte",
  }
};
