// js/data.js

export const CITIES = [
  { id: "sulaymaniyah", ku: "سلێمانی", ar: "السليمانية", en: "Sulaymaniyah" },
  { id: "erbil", ku: "هەولێر", ar: "أربيل", en: "Erbil" },
  { id: "duhok", ku: "دهۆک", ar: "دهوك", en: "Duhok" },
  { id: "kirkuk", ku: "کەرکووک", ar: "كركوك", en: "Kirkuk" },
  { id: "baghdad", ku: "بەغدا", ar: "بغداد", en: "Baghdad" }
];

export const CRAFTSMEN_JOBS = [
  { id: "electrician", ku: "کارەباچی", ar: "كهربائي", en: "Electrician" },
  { id: "plumber", ku: "بۆریچی / ئاو و ئاوەڕۆ", ar: "سباك", en: "Plumber" },
  { id: "carpenter", ku: "دارتاش", ar: "نجار", en: "Carpenter" },
  { id: "tiler", ku: "کاشی و سیرامیککار", ar: "مبلط سيراميك", en: "Tiler" },
  { id: "painter", ku: "بۆیاخچی", ar: "صباغ", en: "Painter" }
];

export const WORKERS_JOBS = [
  { id: "general_laborer", ku: "کرێکاری گشتی", ar: "عامل عام", en: "General Laborer" },
  { id: "mover_loader", ku: "بارکردن و داگرتن", ar: "تحميل وتنزيل", en: "Mover / Loader" },
  { id: "cleaner", ku: "پاککردنەوە", ar: "تنظيف", en: "Cleaner" },
  { id: "site_helper", ku: "یاریدەدەری بیناسازی", ar: "مساعد بناء", en: "Construction Helper" }
];


export const JOB_GROUPS = {
  craftsman: [
    { id: "electricity", jobs: ["electrician"] },
    { id: "plumbing", jobs: ["plumber"] },
    { id: "construction", jobs: ["carpenter", "tiler", "painter"] }
  ],

  worker: [
    { id: "general", jobs: ["general_laborer", "site_helper"] },
    { id: "loading", jobs: ["mover_loader"] },
    { id: "cleaning", jobs: ["cleaner"] }
  ]
};