/*
 * Mahsulotlar bazasi. Qiymatlar 100 g (yoki 100 ml) uchun, taxminiy.
 *  n  - nomi,  e - rasm (emoji),  c - toifa
 *  k  - kaloriya (kcal / 100 g),  p - oqsil (g / 100 g)
 *  u  - qulay o'lchov birligi (dona, bo'lak, stakan...), ug - shu birlik necha gramm
 */
window.FOOD_CATS = [
  ["all",    "Hammasi"],
  ["milliy", "Milliy taomlar"],
  ["non",    "Non va don"],
  ["gosht",  "Go'sht, tuxum, baliq"],
  ["sut",    "Sut mahsulotlari"],
  ["meva",   "Mevalar"],
  ["sabzi",  "Sabzavot, dukkakli"],
  ["yongoq", "Yong'oq, urug'"],
  ["ichim",  "Ichimliklar"],
  ["shirin", "Shirinliklar"],
  ["fast",   "Fast-fud"],
  ["mening", "Mening mahsulotlarim"]
];

window.FOODS = [
  // Milliy taomlar
  {id:"osh",      n:"Osh (palov)",         e:"🍛", c:"milliy", k:220, p:6,   u:"likopcha", ug:300},
  {id:"lagmon",   n:"Lag'mon",             e:"🍜", c:"milliy", k:150, p:7,   u:"kosa", ug:400},
  {id:"manti",    n:"Manti",               e:"🥟", c:"milliy", k:210, p:10,  u:"dona", ug:50},
  {id:"chuchvara",n:"Chuchvara",           e:"🥟", c:"milliy", k:200, p:9,   u:"kosa", ug:300},
  {id:"somsa",    n:"Somsa (tandir)",      e:"🥐", c:"milliy", k:300, p:10,  u:"dona", ug:120},
  {id:"shashlik", n:"Shashlik (mol go'shti)", e:"🍢", c:"milliy", k:240, p:22, u:"six", ug:70},
  {id:"kabob",    n:"Qiyma kabob",         e:"🍢", c:"milliy", k:270, p:17,  u:"six", ug:70},
  {id:"shorva",   n:"Sho'rva",             e:"🍲", c:"milliy", k:60,  p:4,   u:"kosa", ug:400},
  {id:"mastava",  n:"Mastava",             e:"🍲", c:"milliy", k:70,  p:3,   u:"kosa", ug:400},
  {id:"moshxorda",n:"Moshxo'rda",          e:"🍲", c:"milliy", k:90,  p:4,   u:"kosa", ug:400},
  {id:"dimlama",  n:"Dimlama",             e:"🥘", c:"milliy", k:110, p:6,   u:"likopcha", ug:350},
  {id:"norin",    n:"Norin",               e:"🍝", c:"milliy", k:230, p:11,  u:"likopcha", ug:250},
  {id:"qozonkabob",n:"Qozon kabob",        e:"🍖", c:"milliy", k:280, p:18,  u:"likopcha", ug:300},
  {id:"tandirgosht",n:"Tandir go'sht",     e:"🍖", c:"milliy", k:300, p:24},
  {id:"chalop",   n:"Chalop",              e:"🥣", c:"milliy", k:40,  p:2,   u:"kosa", ug:300},
  {id:"halim",    n:"Halim",               e:"🥣", c:"milliy", k:150, p:8,   u:"kosa", ug:300},
  {id:"kotlet",   n:"Kotlet",              e:"🍔", c:"milliy", k:250, p:16,  u:"dona", ug:80},

  // Non va don
  {id:"tandirnon",n:"Tandir non",          e:"🫓", c:"non", k:260, p:8.5, u:"dona", ug:300},
  {id:"oqnon",    n:"Oq non (buxanka)",    e:"🍞", c:"non", k:250, p:8,   u:"bo'lak", ug:30},
  {id:"qoranon",  n:"Qora non",            e:"🍞", c:"non", k:210, p:7,   u:"bo'lak", ug:30},
  {id:"lavash",   n:"Lavash",              e:"🫓", c:"non", k:275, p:9,   u:"dona", ug:60},
  {id:"guruch",   n:"Guruch (pishgan)",    e:"🍚", c:"non", k:130, p:2.7},
  {id:"grechka",  n:"Grechka (pishgan)",   e:"🌾", c:"non", k:110, p:4},
  {id:"makaron",  n:"Makaron (pishgan)",   e:"🍝", c:"non", k:150, p:5},
  {id:"suli",     n:"Suli bo'tqa",         e:"🥣", c:"non", k:90,  p:3,   u:"kosa", ug:250},
  {id:"kartoshka",n:"Kartoshka (qaynatilgan)", e:"🥔", c:"non", k:85, p:2, u:"dona", ug:120},
  {id:"pyure",    n:"Kartoshka pyuresi",   e:"🥔", c:"non", k:105, p:2.5},
  {id:"fri",      n:"Kartoshka fri",       e:"🍟", c:"non", k:310, p:3.5},
  {id:"bulochka", n:"Bulochka",            e:"🥯", c:"non", k:330, p:8,   u:"dona", ug:70},

  // Go'sht, tuxum, baliq
  {id:"tovuqkokrak",n:"Tovuq ko'kragi (pishgan)", e:"🍗", c:"gosht", k:165, p:31},
  {id:"tovuqoyoq", n:"Tovuq oyog'i",       e:"🍗", c:"gosht", k:210, p:26, u:"dona", ug:120},
  {id:"molgosht",  n:"Mol go'shti (qaynatilgan)", e:"🥩", c:"gosht", k:250, p:26},
  {id:"qoygosht",  n:"Qo'y go'shti",       e:"🥩", c:"gosht", k:290, p:25},
  {id:"tuxum",     n:"Tuxum (qaynatilgan)",e:"🥚", c:"gosht", k:155, p:13, u:"dona", ug:55},
  {id:"quymoq",    n:"Qovurilgan tuxum",   e:"🍳", c:"gosht", k:196, p:14, u:"dona", ug:60},
  {id:"baliq",     n:"Baliq (qovurilgan)", e:"🐟", c:"gosht", k:200, p:20},
  {id:"baliqq",    n:"Baliq (qaynatilgan)",e:"🐟", c:"gosht", k:120, p:22},
  {id:"kolbasa",   n:"Kolbasa (varyonniy)",e:"🌭", c:"gosht", k:260, p:12, u:"bo'lak", ug:20},
  {id:"sosiska",   n:"Sosiska",            e:"🌭", c:"gosht", k:270, p:11, u:"dona", ug:50},
  {id:"jigar",     n:"Jigar (qovurilgan)", e:"🥩", c:"gosht", k:200, p:26},

  // Sut mahsulotlari
  {id:"sut",       n:"Sut (2.5%)",         e:"🥛", c:"sut", k:52,  p:2.8, u:"stakan", ug:250},
  {id:"qatiq",     n:"Qatiq",              e:"🥛", c:"sut", k:60,  p:3,   u:"stakan", ug:250},
  {id:"kefir",     n:"Kefir",              e:"🥛", c:"sut", k:50,  p:3,   u:"stakan", ug:250},
  {id:"ayron",     n:"Ayron",              e:"🥛", c:"sut", k:27,  p:1.2, u:"stakan", ug:250},
  {id:"suzma",     n:"Suzma",              e:"🥣", c:"sut", k:160, p:10,  u:"qoshiq", ug:30},
  {id:"tvorog",    n:"Tvorog (5%)",        e:"🧀", c:"sut", k:120, p:17},
  {id:"pishloq",   n:"Pishloq",            e:"🧀", c:"sut", k:350, p:25,  u:"bo'lak", ug:20},
  {id:"smetana",   n:"Smetana (20%)",      e:"🥄", c:"sut", k:200, p:2.8, u:"qoshiq", ug:20},
  {id:"qaymoq",    n:"Qaymoq",             e:"🥄", c:"sut", k:340, p:2.5, u:"qoshiq", ug:20},
  {id:"sariyog",   n:"Sariyog'",           e:"🧈", c:"sut", k:720, p:0.5, u:"qoshiq", ug:10},
  {id:"yogurt",    n:"Yogurt (mevali)",    e:"🍨", c:"sut", k:90,  p:3,   u:"dona", ug:120},

  // Mevalar
  {id:"olma",      n:"Olma",               e:"🍎", c:"meva", k:52, p:0.3, u:"dona", ug:180},
  {id:"banan",     n:"Banan",              e:"🍌", c:"meva", k:89, p:1.1, u:"dona", ug:120},
  {id:"apelsin",   n:"Apelsin",            e:"🍊", c:"meva", k:47, p:0.9, u:"dona", ug:150},
  {id:"mandarin",  n:"Mandarin",           e:"🍊", c:"meva", k:53, p:0.8, u:"dona", ug:80},
  {id:"uzum",      n:"Uzum",               e:"🍇", c:"meva", k:70, p:0.7},
  {id:"tarvuz",    n:"Tarvuz",             e:"🍉", c:"meva", k:30, p:0.6, u:"bo'lak", ug:300},
  {id:"qovun",     n:"Qovun",              e:"🍈", c:"meva", k:35, p:0.8, u:"bo'lak", ug:250},
  {id:"nok",       n:"Nok",                e:"🍐", c:"meva", k:57, p:0.4, u:"dona", ug:170},
  {id:"shaftoli",  n:"Shaftoli",           e:"🍑", c:"meva", k:39, p:0.9, u:"dona", ug:150},
  {id:"orik",      n:"O'rik",              e:"🍑", c:"meva", k:48, p:1.4, u:"dona", ug:40},
  {id:"gilos",     n:"Gilos",              e:"🍒", c:"meva", k:63, p:1.1},
  {id:"qulupnay",  n:"Qulupnay",           e:"🍓", c:"meva", k:32, p:0.7},
  {id:"kivi",      n:"Kivi",               e:"🥝", c:"meva", k:61, p:1.1, u:"dona", ug:75},
  {id:"limon",     n:"Limon",              e:"🍋", c:"meva", k:29, p:1.1},
  {id:"mayiz",     n:"Mayiz",              e:"🍇", c:"meva", k:300, p:3},
  {id:"xurmo",     n:"Xurmo (quritilgan)", e:"🌴", c:"meva", k:280, p:2.5, u:"dona", ug:8},

  // Sabzavot va dukkakli
  {id:"pomidor",   n:"Pomidor",            e:"🍅", c:"sabzi", k:18, p:0.9, u:"dona", ug:120},
  {id:"bodring",   n:"Bodring",            e:"🥒", c:"sabzi", k:15, p:0.7, u:"dona", ug:100},
  {id:"sabzi",     n:"Sabzi",              e:"🥕", c:"sabzi", k:41, p:0.9, u:"dona", ug:80},
  {id:"piyoz",     n:"Piyoz",              e:"🧅", c:"sabzi", k:40, p:1.1, u:"dona", ug:100},
  {id:"karam",     n:"Karam",              e:"🥬", c:"sabzi", k:25, p:1.3},
  {id:"bulgor",    n:"Bulg'or qalampiri",  e:"🫑", c:"sabzi", k:27, p:1,   u:"dona", ug:150},
  {id:"baqlajon",  n:"Baqlajon",           e:"🍆", c:"sabzi", k:25, p:1},
  {id:"salat",     n:"Achchiq-chuchuk salat", e:"🥗", c:"sabzi", k:45, p:1, u:"likopcha", ug:150},
  {id:"vinegret",  n:"Vinegret",           e:"🥗", c:"sabzi", k:90, p:1.6},
  {id:"loviya",    n:"Loviya (pishgan)",   e:"🫘", c:"sabzi", k:127, p:8.7},
  {id:"noxat",     n:"No'xat (pishgan)",   e:"🫘", c:"sabzi", k:164, p:8.9},
  {id:"mosh",      n:"Mosh (pishgan)",     e:"🫘", c:"sabzi", k:105, p:7},
  {id:"qoziqorin", n:"Qo'ziqorin",         e:"🍄", c:"sabzi", k:27, p:3},
  {id:"makkajoxori",n:"Makkajo'xori",      e:"🌽", c:"sabzi", k:96, p:3.4, u:"dona", ug:150},

  // Yong'oq va urug'
  {id:"yongoq",    n:"Yong'oq (grek)",     e:"🌰", c:"yongoq", k:654, p:15},
  {id:"bodom",     n:"Bodom",              e:"🌰", c:"yongoq", k:580, p:21},
  {id:"pista",     n:"Pista",              e:"🥜", c:"yongoq", k:560, p:20},
  {id:"yeryongoq", n:"Yeryong'oq",         e:"🥜", c:"yongoq", k:567, p:26},
  {id:"semechka",  n:"Kungaboqar pistasi", e:"🌻", c:"yongoq", k:580, p:21},

  // Ichimliklar (100 ml)
  {id:"choy",      n:"Choy (shakarsiz)",   e:"🍵", c:"ichim", k:1,  p:0,   u:"piyola", ug:150},
  {id:"choyshakar",n:"Choy (shakar bilan)",e:"🍵", c:"ichim", k:27, p:0,   u:"piyola", ug:150},
  {id:"qahva",     n:"Qahva (qora)",       e:"☕", c:"ichim", k:2,  p:0.1, u:"chashka", ug:200},
  {id:"qahvasut",  n:"Qahva (sutli, shakarli)", e:"☕", c:"ichim", k:45, p:1.5, u:"chashka", ug:250},
  {id:"kola",      n:"Gazli ichimlik (kola)", e:"🥤", c:"ichim", k:42, p:0, u:"stakan", ug:330},
  {id:"sharbat",   n:"Meva sharbati",      e:"🧃", c:"ichim", k:45, p:0.5, u:"stakan", ug:250},
  {id:"kompot",    n:"Kompot",             e:"🍹", c:"ichim", k:50, p:0.2, u:"stakan", ug:250},
  {id:"suv",       n:"Suv",                e:"💧", c:"ichim", k:0,  p:0,   u:"stakan", ug:250},

  // Shirinliklar
  {id:"shakar",    n:"Shakar",             e:"🍬", c:"shirin", k:400, p:0,   u:"choy qoshiq", ug:5},
  {id:"asal",      n:"Asal",               e:"🍯", c:"shirin", k:330, p:0.3, u:"qoshiq", ug:10},
  {id:"murabbo",   n:"Murabbo",            e:"🍯", c:"shirin", k:260, p:0.4, u:"qoshiq", ug:20},
  {id:"shokolad",  n:"Shokolad",           e:"🍫", c:"shirin", k:540, p:6,   u:"bo'lak", ug:10},
  {id:"pechenye",  n:"Pechenye",           e:"🍪", c:"shirin", k:450, p:6,   u:"dona", ug:12},
  {id:"tort",      n:"Tort",               e:"🍰", c:"shirin", k:350, p:5,   u:"bo'lak", ug:100},
  {id:"muzqaymoq", n:"Muzqaymoq",          e:"🍦", c:"shirin", k:210, p:3.5, u:"dona", ug:80},
  {id:"halva",     n:"Holva",              e:"🍬", c:"shirin", k:520, p:12},
  {id:"navvot",    n:"Navvot",             e:"🍬", c:"shirin", k:390, p:0},
  {id:"chakchak",  n:"Chak-chak",          e:"🍯", c:"shirin", k:450, p:6},
  {id:"konfet",    n:"Konfet",             e:"🍬", c:"shirin", k:450, p:3,   u:"dona", ug:12},

  // Fast-fud
  {id:"burger",    n:"Burger",             e:"🍔", c:"fast", k:260, p:13, u:"dona", ug:200},
  {id:"pitsa",     n:"Pitsa",              e:"🍕", c:"fast", k:270, p:11, u:"bo'lak", ug:110},
  {id:"hotdog",    n:"Hot-dog",            e:"🌭", c:"fast", k:290, p:10, u:"dona", ug:150},
  {id:"shaurma",   n:"Lavash (shaurma)",   e:"🌯", c:"fast", k:220, p:10, u:"dona", ug:350},
  {id:"chips",     n:"Chips",              e:"🥔", c:"fast", k:540, p:6,  u:"paket", ug:60},
  {id:"nagets",    n:"Nagetslar",          e:"🍗", c:"fast", k:290, p:15, u:"dona", ug:20}
];

/* Yangi mahsulot qo'shishda tanlash uchun rasmlar */
window.FOOD_EMOJIS = ["🍛","🍜","🥟","🍲","🥘","🍝","🍖","🍗","🥩","🍢","🥚","🍳","🐟","🦐","🌭","🍔","🍕","🌯","🫓","🍞","🥐","🥯","🍚","🥣","🥔","🌽","🥕","🥒","🍅","🥬","🥦","🧅","🧄","🍆","🫑","🍄","🫘","🥗","🍎","🍐","🍊","🍋","🍌","🍉","🍇","🍓","🍒","🍑","🥝","🍍","🥭","🥥","🌰","🥜","🧀","🥛","🧈","🍯","🍫","🍪","🍰","🍦","🍬","🍩","☕","🍵","🧃","🥤","🍹","💧"];
