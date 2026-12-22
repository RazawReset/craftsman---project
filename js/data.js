// js/data.js

// export const CITIES = [
//   { id: "sulaymaniyah", ku: "سلێمانی", ar: "السليمانية", en: "Sulaymaniyah" },
//   { id: "erbil", ku: "هەولێر", ar: "أربيل", en: "Erbil" },
//   { id: "duhok", ku: "دهۆک", ar: "دهوك", en: "Duhok" },
//   { id: "kirkuk", ku: "کەرکووک", ar: "كركوك", en: "Kirkuk" },
//   { id: "baghdad", ku: "بەغدا", ar: "بغداد", en: "Baghdad" }
// ];





export const CITIES = [
  {
    id: "sulaymaniyah_governorate",
    ku: "پارێزگای سلێمانی",
    ar: "محافظة السليمانية",
    en: "Sulaymaniyah Governorate",
    places: [
      { id: "sulaymaniyah", ku: "سلێمانی", ar: "السليمانية", en: "Sulaymaniyah" },
      { id: "ranya", ku: "ڕانیە", ar: "رانية", en: "Ranya" },
      { id: "kalar", ku: "کەلار", ar: "كلار", en: "Kalar" },
      { id: "chamchamal", ku: "چەمچەماڵ", ar: "جمجمال", en: "Chamchamal" },
      { id: "koya", ku: "کۆیە", ar: "كويسنجق", en: "Koya" },
      { id: "darbandikhan", ku: "دەربەندیخان", ar: "دربنديخان", en: "Darbandikhan" },
      { id: "penjwen", ku: "پێنجوێن", ar: "بنجوين", en: "Penjwen" },
      { id: "said_sadiq", ku: "سەیدسادق", ar: "سيد صادق", en: "Said Sadiq" },
      { id: "qaladize", ku: "قەڵادزێ", ar: "قلعة دزة", en: "Qaladize" }
    ]
  },
  {
    id: "erbil_governorate",
    ku: "پارێزگای هەولێر",
    ar: "محافظة أربيل",
    en: "Erbil Governorate",
    places: [
      { id: "erbil", ku: "هەولێر", ar: "أربيل", en: "Erbil" },
      { id: "soran", ku: "سۆران", ar: "سوران", en: "Soran" },
      { id: "shaqlawa", ku: "شەقڵاوە", ar: "شقلاوة", en: "Shaqlawa" },
      { id: "khabat", ku: "خەبات", ar: "خبات", en: "Khabat" },
      { id: "mergasor", ku: "مێرگەسۆر", ar: "ميرگسور", en: "Mergasor" },
      { id: "choman", ku: "چۆمان", ar: "چومان", en: "Choman" }
    ]
  },
  {
    id: "duhok_governorate",
    ku: "پارێزگای دهۆک",
    ar: "محافظة دهوك",
    en: "Duhok Governorate",
    places: [
      { id: "duhok", ku: "دهۆک", ar: "دهوك", en: "Duhok" },
      { id: "zakho", ku: "زاخۆ", ar: "زاخو", en: "Zakho" },
      { id: "amedi", ku: "ئامێدی", ar: "العمادية", en: "Amedi" },
      { id: "semel", ku: "سێمێل", ar: "سميل", en: "Semel" },
      { id: "bardarash", ku: "بەردەڕەش", ar: "بردرش", en: "Bardarash" }
    ]
  },
  {
    id: "halabja_governorate",
    ku: "پارێزگای هەڵەبجە",
    ar: "محافظة حلبجة",
    en: "Halabja Governorate",
    places: [
      { id: "halabja", ku: "هەڵەبجە", ar: "حلبجة", en: "Halabja" },
      { id: "sirwan", ku: "سیروان", ar: "سيروان", en: "Sirwan" }
    ]
  }
];


export const CRAFTSMEN_JOBS = [
  // Electricity and energy
  { id: "electrician", ku: "کارەباچی", ar: "كهربائي", en: "Electrician" },
  { id: "electrical_installer", ku: "دامەزرێنەری سیستەمی کارەبا", ar: "فني تركيب كهربائي", en: "Electrical Installer" },
  { id: "solar_technician", ku: "تەکنیکی وزەی خۆر", ar: "فني طاقة شمسية", en: "Solar Technician" },
  { id: "generator_technician", ku: "تەکنیکی مۆلیدە", ar: "فني مولدات", en: "Generator Technician" },
  { id: "electrical_repairer", ku: "چاککەرەوەی ئامێری کارەبایی", ar: "مصلح أجهزة كهربائية", en: "Electrical Appliance Repairer" },

  // Plumbing and water
  { id: "plumber", ku: "بۆریچی", ar: "سباك", en: "Plumber" },
  { id: "drainage_worker", ku: "پسپۆڕی ئاوەڕۆ", ar: "فني مجاري", en: "Drainage Technician" },
  { id: "water_tank_installer", ku: "دامەزرێنەری تانکی ئاو", ar: "فني تركيب خزانات المياه", en: "Water Tank Installer" },
  { id: "water_pump_technician", ku: "تەکنیکی پەمپی ئاو", ar: "فني مضخات مياه", en: "Water Pump Technician" },

  // Construction
  { id: "carpenter", ku: "دارتاش", ar: "نجار", en: "Carpenter" },
  { id: "bricklayer", ku: "خشتچین", ar: "بنّاء طابوق", en: "Bricklayer" },
  { id: "concrete_worker", ku: "کۆنکرێتکار", ar: "عامل خرسانة", en: "Concrete Worker" },
  { id: "plasterer", ku: "گچکار", ar: "عامل جص", en: "Plasterer" },
  { id: "rebar_worker", ku: "ئاسنچینی بیناسازی", ar: "حداد تسليح", en: "Rebar Worker" },
  { id: "scaffolder", ku: "دامەزرێنەری داربەست", ar: "فني سقالات", en: "Scaffolder" },
  { id: "roofer", ku: "سەربانکار", ar: "عامل أسطح", en: "Roofer" },
  { id: "waterproofing_worker", ku: "ئاوپچڕاندنی بینا", ar: "فني عزل مائي", en: "Waterproofing Worker" },
  { id: "demolition_worker", ku: "ڕووخێنەری بینا", ar: "عامل هدم", en: "Demolition Worker" },

  // Floors and walls
  { id: "tiler", ku: "کاشی و سیرامیککار", ar: "مبلط سيراميك", en: "Tiler" },
  { id: "marble_installer", ku: "دامەزرێنەری مەڕمەڕ", ar: "فني تركيب رخام", en: "Marble Installer" },
  { id: "granite_installer", ku: "دامەزرێنەری گرانیت", ar: "فني تركيب جرانيت", en: "Granite Installer" },
  { id: "painter", ku: "بۆیاخچی", ar: "صباغ", en: "Painter" },
  { id: "wallpaper_installer", ku: "دامەزرێنەری کاغەزی دیوار", ar: "فني ورق جدران", en: "Wallpaper Installer" },
  { id: "gypsum_worker", ku: "جبسمبۆردکار", ar: "فني جبس بورد", en: "Gypsum Board Installer" },
  { id: "decorator", ku: "دیکۆراتۆر", ar: "عامل ديكور", en: "Decorator" },

  // Metal, glass and aluminium
  { id: "welder", ku: "ئاسنگەر و جووشکار", ar: "لحّام", en: "Welder" },
  { id: "blacksmith", ku: "ئاسنگەر", ar: "حداد", en: "Blacksmith" },
  { id: "aluminium_worker", ku: "ئەڵەمینیۆمکار", ar: "فني ألمنيوم", en: "Aluminium Worker" },
  { id: "glass_installer", ku: "دامەزرێنەری شووشە", ar: "فني تركيب زجاج", en: "Glass Installer" },
  { id: "stainless_steel_worker", ku: "کارکەری ستەینلێس", ar: "فني ستانلس ستيل", en: "Stainless Steel Worker" },

  // Furniture and wood
  { id: "furniture_maker", ku: "دروستکەری کەلوپەلی ماڵ", ar: "صانع أثاث", en: "Furniture Maker" },
  { id: "furniture_repairer", ku: "چاککەرەوەی کەلوپەلی ماڵ", ar: "مصلح أثاث", en: "Furniture Repairer" },
  { id: "upholsterer", ku: "ڕووکەشکاری مۆبڵ", ar: "منجد أثاث", en: "Upholsterer" },
  { id: "door_installer", ku: "دامەزرێنەری دەرگا", ar: "فني تركيب أبواب", en: "Door Installer" },

  // Cooling and machinery
  { id: "ac_technician", ku: "تەکنیکی سپلیت و کولێر", ar: "فني تكييف", en: "AC Technician" },
  { id: "refrigerator_technician", ku: "چاککەرەوەی ساردکەرەوە", ar: "فني تبريد وثلاجات", en: "Refrigerator Technician" },
  { id: "washing_machine_technician", ku: "چاککەرەوەی جلشۆر", ar: "فني غسالات", en: "Washing Machine Technician" },
  { id: "industrial_machine_technician", ku: "تەکنیکی ئامێری پیشەسازی", ar: "فني آلات صناعية", en: "Industrial Machine Technician" },

  // Vehicles
  { id: "car_mechanic", ku: "میکانیکی ئۆتۆمبێل", ar: "ميكانيكي سيارات", en: "Car Mechanic" },
  { id: "car_electrician", ku: "کارەباچی ئۆتۆمبێل", ar: "كهربائي سيارات", en: "Auto Electrician" },
  { id: "car_painter", ku: "بۆیاخچی ئۆتۆمبێل", ar: "صباغ سيارات", en: "Car Painter" },
  { id: "car_body_repairer", ku: "چاککەرەوەی بدەنەی ئۆتۆمبێل", ar: "سمكري سيارات", en: "Car Body Repairer" },
  { id: "tire_repairer", ku: "چاککەرەوەی تایە", ar: "فني إطارات", en: "Tyre Technician" },

  // Technology and security
  { id: "phone_repairer", ku: "چاککەرەوەی مۆبایل", ar: "فني صيانة هواتف", en: "Phone Repairer" },
  { id: "computer_repairer", ku: "چاککەرەوەی کۆمپیوتەر", ar: "فني صيانة حاسوب", en: "Computer Repairer" },
  { id: "cctv_installer", ku: "دامەزرێنەری کامێرای چاودێری", ar: "فني تركيب كاميرات مراقبة", en: "CCTV Installer" },
  { id: "network_technician", ku: "تەکنیکی تۆڕ", ar: "فني شبكات", en: "Network Technician" },
  { id: "locksmith", ku: "کلیل‌ساز", ar: "صانع مفاتيح", en: "Locksmith" },

  // Personal services and crafts
  { id: "tailor", ku: "خەیات", ar: "خيّاط", en: "Tailor" },
  { id: "shoemaker", ku: "پێڵاوساز", ar: "إسكافي", en: "Shoemaker" },
  { id: "barber", ku: "سەرتاش", ar: "حلاق", en: "Barber" },
  { id: "hairdresser", ku: "ئارایشگەر", ar: "مصفف شعر", en: "Hairdresser" },
  { id: "sign_maker", ku: "دروستکەری تابلۆ", ar: "صانع لافتات", en: "Sign Maker" },
  { id: "watch_repairer", ku: "چاککەرەوەی کاتژمێر", ar: "مصلح ساعات", en: "Watch Repairer" }
];


export const WORKERS_JOBS = [
  // General work
  { id: "general_laborer", ku: "کرێکاری گشتی", ar: "عامل عام", en: "General Laborer" },
  { id: "site_helper", ku: "یاریدەدەری شوێنی کار", ar: "مساعد موقع العمل", en: "Site Helper" },

  // Loading and moving
  { id: "mover_loader", ku: "بارکردن و داگرتن", ar: "عامل تحميل وتنزيل", en: "Mover / Loader" },

  // Cleaning
  { id: "cleaner", ku: "پاککەرەوە", ar: "عامل تنظيف", en: "Cleaner" },

  // Warehouse
  { id: "warehouse_worker", ku: "کرێکاری کۆگا", ar: "عامل مستودع", en: "Warehouse Worker" },
  { id: "warehouse_helper", ku: "یاریدەدەری کۆگا", ar: "مساعد مستودع", en: "Warehouse Helper" },
  { id: "stock_arranger", ku: "ڕێکخەری کاڵا", ar: "مرتب بضائع", en: "Stock Arranger" },
  { id: "inventory_helper", ku: "یاریدەدەری ژماردنی کۆگا", ar: "مساعد جرد المخزون", en: "Inventory Helper" },
  { id: "packing_worker", ku: "کرێکاری پاکەتکردن", ar: "عامل تغليف", en: "Packing Worker" },
  { id: "unloading_worker", ku: "کرێکاری داگرتنی بار", ar: "عامل تفريغ البضائع", en: "Unloading Worker" },

  // Delivery
  { id: "delivery_worker", ku: "گەیەنەری کاڵا", ar: "عامل توصيل", en: "Delivery Worker" },
  { id: "food_delivery", ku: "گەیەنەری خواردن", ar: "مندوب توصيل طعام", en: "Food Delivery Worker" },
  { id: "parcel_delivery", ku: "گەیەنەری پاکەت", ar: "مندوب توصيل طرود", en: "Parcel Delivery Worker" },
  { id: "distributor", ku: "دابەشکەری کاڵا", ar: "موزع بضائع", en: "Distributor" },
  { id: "courier_helper", ku: "یاریدەدەری گەیاندن", ar: "مساعد توصيل", en: "Courier Helper" },

  // Agriculture and gardening
  { id: "farm_worker", ku: "کرێکاری کێڵگە", ar: "عامل مزرعة", en: "Farm Worker" },
  { id: "fruit_picker", ku: "کۆکەرەوەی میوە", ar: "عامل قطف الفواكه", en: "Fruit Picker" },
  { id: "vegetable_picker", ku: "کۆکەرەوەی سەوزە", ar: "عامل قطف الخضروات", en: "Vegetable Picker" },
  { id: "gardener", ku: "باخەوان", ar: "بستاني", en: "Gardener" },
  { id: "tree_planter", ku: "چاندنی دار", ar: "عامل زراعة الأشجار", en: "Tree Planter" },
  { id: "irrigation_helper", ku: "یاریدەدەری ئاودێری", ar: "مساعد ري", en: "Irrigation Helper" },
  { id: "greenhouse_worker", ku: "کرێکاری گەرمەخانە", ar: "عامل بيت زجاجي", en: "Greenhouse Worker" },
  { id: "animal_caretaker", ku: "ئاژەڵدار", ar: "عامل رعاية الحيوانات", en: "Animal Caretaker" },

  // Shops and markets
  { id: "shop_assistant", ku: "یاریدەدەری دوکان", ar: "مساعد محل", en: "Shop Assistant" },
  { id: "sales_helper", ku: "یاریدەدەری فرۆشتن", ar: "مساعد مبيعات", en: "Sales Helper" },
  { id: "supermarket_worker", ku: "کرێکاری سوپەرمارکێت", ar: "عامل سوبرماركت", en: "Supermarket Worker" },
  { id: "shelf_stocker", ku: "ڕێکخەری ڕەفەکان", ar: "عامل ترتيب الرفوف", en: "Shelf Stocker" },
  { id: "cashier", ku: "کاشێر", ar: "أمين صندوق", en: "Cashier" },
  { id: "market_worker", ku: "کرێکاری بازاڕ", ar: "عامل سوق", en: "Market Worker" },

  // Restaurants and food
  { id: "kitchen_helper", ku: "یاریدەدەری چێشتخانە", ar: "مساعد مطبخ", en: "Kitchen Helper" },
  { id: "dishwasher", ku: "قاپشۆر", ar: "عامل غسل الصحون", en: "Dishwasher" },
  { id: "restaurant_worker", ku: "کرێکاری چێشتخانە", ar: "عامل مطعم", en: "Restaurant Worker" },
  { id: "waiter", ku: "خزمەتکاری مێز", ar: "نادل", en: "Waiter" },
  { id: "bakery_worker", ku: "کرێکاری نانەواخانە", ar: "عامل مخبز", en: "Bakery Worker" },
  { id: "butcher_helper", ku: "یاریدەدەری قەساب", ar: "مساعد جزار", en: "Butcher Helper" },
  { id: "food_preparation_worker", ku: "ئامادەکەری خواردن", ar: "عامل تحضير الطعام", en: "Food Preparation Worker" },

  // Hotels and events
  { id: "hotel_worker", ku: "کرێکاری هۆتێل", ar: "عامل فندق", en: "Hotel Worker" },
  { id: "room_attendant", ku: "خاوێنکەری ژوور", ar: "عامل خدمة الغرف", en: "Room Attendant" },
  { id: "housekeeping_worker", ku: "کرێکاری پاککردنەوەی هۆتێل", ar: "عامل تدبير فندقي", en: "Housekeeping Worker" },
  { id: "hotel_bell_attendant", ku: "یاریدەدەری میوانانی هۆتێل", ar: "عامل حمل أمتعة الفندق", en: "Hotel Bell Attendant" },
  { id: "event_helper", ku: "یاریدەدەری بۆنەکان", ar: "مساعد مناسبات", en: "Event Helper" },

  // Transport
  { id: "driver", ku: "شۆفێر", ar: "سائق", en: "Driver" },
  { id: "taxi_driver", ku: "شۆفێری تاکسی", ar: "سائق سيارة أجرة", en: "Taxi Driver" },
  { id: "truck_helper", ku: "یاریدەدەری لۆری", ar: "مساعد سائق شاحنة", en: "Truck Helper" },
  { id: "bus_helper", ku: "یاریدەدەری پاس", ar: "مساعد حافلة", en: "Bus Helper" },
  { id: "vehicle_washer", ku: "شوشتنی ئۆتۆمبێل", ar: "عامل غسل سيارات", en: "Vehicle Washer" },
  { id: "parking_attendant", ku: "چاودێری پارکینگ", ar: "عامل مواقف سيارات", en: "Parking Attendant" },

  // Security
  { id: "security_guard", ku: "پاسەوان", ar: "حارس أمن", en: "Security Guard" },
  { id: "gate_guard", ku: "پاسەوانی دەروازە", ar: "حارس بوابة", en: "Gate Guard" },
  { id: "night_guard", ku: "پاسەوانی شەوانە", ar: "حارس ليلي", en: "Night Guard" },
  { id: "building_watchman", ku: "چاودێری بینا", ar: "حارس مبنى", en: "Building Watchman" },

  // Outdoor and public work
  { id: "road_worker", ku: "کرێکاری ڕێگا", ar: "عامل طرق", en: "Road Worker" },
  { id: "street_cleaner", ku: "پاککەرەوەی شەقام", ar: "عامل تنظيف شوارع", en: "Street Cleaner" },
  { id: "landscaping_helper", ku: "یاریدەدەری ڕازاندنەوەی باخچە", ar: "مساعد تنسيق حدائق", en: "Landscaping Helper" },
  { id: "construction_site_cleaner", ku: "پاککەرەوەی شوێنی بیناسازی", ar: "عامل تنظيف موقع بناء", en: "Construction Site Cleaner" },
  { id: "waste_collector", ku: "کۆکەرەوەی خاشاک", ar: "عامل جمع النفايات", en: "Waste Collector" },
  { id: "recycling_worker", ku: "کرێکاری دووبارە بەکارهێنانەوە", ar: "عامل إعادة تدوير", en: "Recycling Worker" }
];

export const JOB_GROUPS = {

craftsman: [
  {
    id: "electricity",
    ku: "کارەبا و وزە",
    ar: "الكهرباء والطاقة",
    en: "Electricity and Energy",
    jobs: [
      "electrician",
      "electrical_installer",
      "solar_technician",
      "generator_technician",
      "electrical_repairer"
    ]
  },
  {
    id: "plumbing",
    ku: "بۆری و ئاو",
    ar: "السباكة والمياه",
    en: "Plumbing and Water",
    jobs: [
      "plumber",
      "drainage_worker",
      "water_tank_installer",
      "water_pump_technician"
    ]
  },
  {
    id: "construction",
    ku: "بیناسازی و بنیاتنان",
    ar: "البناء والتشييد",
    en: "Construction",
    jobs: [
      "carpenter",
      "bricklayer",
      "concrete_worker",
      "plasterer",
      "rebar_worker",
      "scaffolder",
      "roofer",
      "waterproofing_worker",
      "demolition_worker"
    ]
  },
  {
    id: "finishing",
    ku: "تەواوکردن و دیکۆرات",
    ar: "التشطيبات والديكور",
    en: "Finishing and Decoration",
    jobs: [
      "tiler",
      "marble_installer",
      "granite_installer",
      "painter",
      "wallpaper_installer",
      "gypsum_worker",
      "decorator"
    ]
  },
  {
    id: "metal_glass",
    ku: "ئاسن و ئەڵەمینیۆم و شووشە",
    ar: "الحديد والألمنيوم والزجاج",
    en: "Metal, Aluminium and Glass",
    jobs: [
      "welder",
      "blacksmith",
      "aluminium_worker",
      "glass_installer",
      "stainless_steel_worker"
    ]
  },
  {
    id: "wood_furniture",
    ku: "دار و مۆبڵ",
    ar: "الخشب والأثاث",
    en: "Wood and Furniture",
    jobs: [
      "furniture_maker",
      "furniture_repairer",
      "upholsterer",
      "door_installer"
    ]
  },
  {
    id: "cooling",
    ku: "ساردکەرەوە و ئامێر",
    ar: "التبريد والأجهزة",
    en: "Cooling and Appliances",
    jobs: [
      "ac_technician",
      "refrigerator_technician",
      "washing_machine_technician",
      "industrial_machine_technician"
    ]
  },
  {
    id: "vehicles",
    ku: "ئۆتۆمبێل و ئۆتۆمبیلکاری",
    ar: "السيارات وصيانتها",
    en: "Vehicles and Repairs",
    jobs: [
      "car_mechanic",
      "car_electrician",
      "car_painter",
      "car_body_repairer",
      "tire_repairer"
    ]
  },
  {
    id: "technology",
    ku: "تەکنەلۆژیا و ئاسایش",
    ar: "التكنولوجيا والأمن",
    en: "Technology and Security",
    jobs: [
      "phone_repairer",
      "computer_repairer",
      "cctv_installer",
      "network_technician",
      "locksmith"
    ]
  },
  {
    id: "personal_services",
    ku: "خزمەتگوزاری کەسی و پیشە دەستییەکان",
    ar: "الخدمات الشخصية والحرف اليدوية",
    en: "Personal Services and Crafts",
    jobs: [
      "tailor",
      "shoemaker",
      "barber",
      "hairdresser",
      "sign_maker",
      "watch_repairer"
    ]
  }
],


 
worker: [
  {
    id: "general",
    ku: "کرێکاری گشتی و بیناسازی",
    ar: "العمالة العامة والبناء",
    en: "General and Construction Workers",
    jobs: [
      "general_laborer",
      "site_helper"
    ]
  },
  {
    id: "loading",
    ku: "بارکردن و گواستنەوە",
    ar: "التحميل والنقل",
    en: "Loading and Moving",
    jobs: [
      "mover_loader"
    ]
  },
  {
    id: "cleaning",
    ku: "پاککردنەوە",
    ar: "التنظيف",
    en: "Cleaning",
    jobs: [
      "cleaner"
    ]
  },
  {
    id: "warehouse",
    ku: "کۆگا و کۆگاکاری",
    ar: "المخازن والمستودعات",
    en: "Warehouse Work",
    jobs: [
      "warehouse_worker",
      "warehouse_helper",
      "stock_arranger",
      "inventory_helper",
      "packing_worker",
      "unloading_worker"
    ]
  },
  {
    id: "delivery",
    ku: "گەیاندن و دابەشکردن",
    ar: "التوصيل والتوزيع",
    en: "Delivery and Distribution",
    jobs: [
      "delivery_worker",
      "food_delivery",
      "parcel_delivery",
      "distributor",
      "courier_helper"
    ]
  },
  {
    id: "agriculture",
    ku: "کشتوکاڵ و باخداری",
    ar: "الزراعة والبستنة",
    en: "Agriculture and Gardening",
    jobs: [
      "farm_worker",
      "fruit_picker",
      "vegetable_picker",
      "gardener",
      "tree_planter",
      "irrigation_helper",
      "greenhouse_worker",
      "animal_caretaker"
    ]
  },
  {
    id: "shops",
    ku: "دووکان و فرۆشتن",
    ar: "المتاجر والمبيعات",
    en: "Shops and Sales",
    jobs: [
      "shop_assistant",
      "sales_helper",
      "supermarket_worker",
      "shelf_stocker",
      "cashier",
      "market_worker"
    ]
  },
  {
    id: "food",
    ku: "خواردن و چێشتخانە",
    ar: "الطعام والمطاعم",
    en: "Food and Restaurants",
    jobs: [
      "kitchen_helper",
      "dishwasher",
      "restaurant_worker",
      "waiter",
      "bakery_worker",
      "butcher_helper",
      "food_preparation_worker"
    ]
  },
  {
    id: "hospitality",
    ku: "هۆتێل و میوانداری",
    ar: "الفنادق والضيافة",
    en: "Hotels and Hospitality",
    jobs: [
      "hotel_worker",
      "room_attendant",
      "housekeeping_worker",
      "hotel_bell_attendant",
      "event_helper"
    ]
  },
  {
    id: "transport",
    ku: "هاتووچۆ و شۆفێری",
    ar: "النقل والقيادة",
    en: "Transport and Driving",
    jobs: [
      "driver",
      "taxi_driver",
      "truck_helper",
      "bus_helper",
      "vehicle_washer",
      "parking_attendant"
    ]
  },
  {
    id: "security",
    ku: "پاراستن و چاودێری",
    ar: "الحراسة والمراقبة",
    en: "Security and Guarding",
    jobs: [
      "security_guard",
      "gate_guard",
      "night_guard",
      "building_watchman"
    ]
  },
  {
    id: "outdoor",
    ku: "کارە دەرەکییەکان",
    ar: "الأعمال الخارجية",
    en: "Outdoor Work",
    jobs: [
      "road_worker",
      "street_cleaner",
      "landscaping_helper",
      "construction_site_cleaner",
      "waste_collector",
      "recycling_worker"
    ]
  }
]

};