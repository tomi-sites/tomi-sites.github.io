/* =========================================================
   טאלה – Tala, מטבח תאילנדי אותנטי. הטיילת 6, ראשון לציון. קובץ התוכן של האתר.
   מקור (17.11.2026): וולט, wolt.com/he/isr/rishon-lezion-hashfela-area/restaurant/h-lh
   התפריט, המחירים, התוספות ותמונות המנות נשלפו מ־consumer-api.wolt.com/.../venues/slug/h-lh/assortment?language=he
   (מחירים באגורות חולקו ב־100). תמונות: img/w/<wolt item id>.jpg. מנה בלי img = ריבוע צבעוני.
   שעות = שעות הפעילות בוולט. ליין בוולט יש רק תמונת בקבוק גנרית (להמחשה), לכן ריבוע צבעוני. טלפון מדף הוולט. דירוג וולט 9.2 מ־90. אין להם אתר (website:null בוולט).
   משלוח: דרך וולט (deliveryUrl). איסוף: הזמנה ותשלום באתר (דמו).
   ========================================================= */
window.RESTAURANT = {
  embedMap: true,
  name: "טאלה",
  fullName: "טאלה – מטבח תאילנדי",
  logoImg: "img/logo.svg",
  city: "ראשון לציון",
  address: "הטיילת 6, ראשון לציון",
  phone: "050-549-0081",
  mobile: "",
  whatsapp: "",                        // הטלפון הוא נייד, אבל לא אומת שיש בו וואטסאפ. להשלים מהבעלים
  mapsLink: "https://www.google.com/maps/search/?api=1&query=31.998714,34.732946",
  mapQuery: "31.998714,34.732946",
  google: null,                        // דירוג גוגל לא נבדק. בוולט 9.2 מ־90 דירוגים

  hero: {
    title: "טאלה",
    sub: "מטבח תאילנדי אותנטי על הטיילת של ראשון לציון. קארי בחלב קוקוס, פאד תאי, טום יאם ומנגו סטיקי רייס.",
    image: "img/hero-spread.jpg",
    stickerText: "9.2 בוולט",
  },

  story: {
    title: "תאילנד על הטיילת",
    paragraphs: [
      "טאלה היא מסעדה תאילנדית על הטיילת של ראשון לציון. במטבח מבשלים את הקלאסיקות: פאד תאי, קארי ירוק ואדום בחלב קוקוס, מרק טום יאם ופאד קפאו עם ביצת עין.",
      "במנות עם צ׳ילי אתם בוחרים כמה חריף. בקארי ובמוקפצים אפשר להחליף לבקר או לטופו, ואת הפאד תאי אפשר להזמין ללא גלוטן.",
      "להזמין כאן באתר ולאסוף, או לקבל משלוח בוולט.",
    ],
    facts: ["9.2 בוולט", "פאד תאי ללא גלוטן", "אפשר להחליף לטופו", "חריף או חריף מאוד", "משלוחים בוולט"],
    image: "img/story.jpg",
  },
  gallery: [],
  board: [],

  // משלוח דרך וולט: מינימום 50 ₪, 35–45 דק׳
  delivery: null,
  deliveryUrl: "https://wolt.com/he/isr/rishon-lezion-hashfela-area/restaurant/h-lh",
  deliveryLabel: "משלוח בוולט",
  deliveryArea: "ראשון לציון והסביבה",
  pickupTime: "10–30 דק׳",

  // שעות בוולט: א׳–ה׳ 12:00–23:30, שישי סגור, מוצ״ש 18:15–23:30
  hours: [
    { day: 0, open: "12:00", close: "23:30" },
    { day: 1, open: "12:00", close: "23:30" },
    { day: 2, open: "12:00", close: "23:30" },
    { day: 3, open: "12:00", close: "23:30" },
    { day: 4, open: "12:00", close: "23:30" },
    { day: 6, open: "18:15", close: "23:30", label: "מוצאי שבת" },
  ],

  demoNote: "אתר לדוגמה שנבנה על ידי TOMI. זה לא האתר הרשמי של המסעדה.",

  // התוספות והבחירות בדיוק כמו בוולט
  options: {
    spicy:    { title: "רמת חריפות", type: "one", choices: [{ name: "חריף", price: 0 }, { name: "חריף מאוד", price: 0 }] },
    protein:  { title: "חלבון בתשלום", type: "many", choices: [{ name: "תוספת בקר", price: 18 }, { name: "תוספת טופו", price: 18 }] },
    swap:     { title: "שינויים אפשריים", type: "one", choices: [{ name: "בלי החלפה", price: 0 }, { name: "החלפה לבקר", price: 3 }, { name: "החלפה לטופו", price: 3 }] },
    swapFree: { title: "שינויים אפשריים", type: "one", choices: [{ name: "בלי החלפה", price: 0 }, { name: "החלפה לעוף", price: 0 }, { name: "החלפה לטופו", price: 0 }] },
    gf:       { title: "ללא גלוטן?", type: "many", choices: [{ name: "ללא גלוטן", price: 0 }] },
    pick:     { title: "בחרו חלבון", type: "one", choices: [{ name: "ללא תוספת חלבון", price: 0 }, { name: "טופו", price: 0 }, { name: "עוף", price: 0 }, { name: "דג", price: 0 }, { name: "בקר", price: 0 }] },
    kidsAdd:  { title: "תוספות בתשלום", type: "many", choices: [{ name: "בקר", price: 3 }, { name: "טופו", price: 3 }, { name: "דג", price: 3 }] },
    side:     { title: "בחרו תוספת", type: "one", choices: [{ name: "צ׳יפס", price: 0 }] },
  },

  menu: [
    { id: "starters", title: "ראשונות", color: "#A8691A", icon: "leaf", items: [
      { name: "אגרול תאילנדי", desc: "רול פריך במילוי כרוב, גזר, סלרי, נבטים ואטריות זכוכית, מוגש עם רוטב חמוץ מתוק", price: 40, img: "img/w/ccececf93e7a17f999ad21df.jpg" },
      { name: "סלט אטריות שעועית", desc: "אטריות שעועית עם עלי סלרי, נענע, בצל סגול, עגבנייה, גזר ומלפפון ברוטב חריף, חמוץ מתוק", price: 41, img: "img/w/caa95d1d74f445b577dd87dd.jpg", tags: ["חריף"], opts: ["spicy"] },
      { name: "סלט פאפאיה", desc: "פאפאיה ירוקה, גזר, עגבניות שרי, שום וצ'ילי ברוטב תאילנדי מסורתי", price: 48, img: "img/w/03434bfdee2c00f912d13c0e.jpg", tags: ["חריף"], opts: ["spicy"] },
      { name: "נאם טוק בקר", desc: "פרוסות שייטל צרובות, עם עשבי תיבול, בצל סגול, צ'ילי קלוי, ליים וסויה | מוגש עם אורז דביק", price: 50, img: "img/w/df5ccfdd7acbc6b212460003.jpg", tags: ["חריף"] },
      { name: "צ'יקן סאטה", desc: "שלושה שיפודי פרגית על עלי חסה | מוגש עם רוטב בוטנים וסלט מוחמץ בצד", price: 53, img: "img/w/befffdeab785c7f44017211f.jpg" },
      { name: "סלט פומלה", desc: "פומלה טרייה | מנגו בעונה עם עשבי תיבול, בצל אדום, קשיו ודג בטמפורה", price: 62, img: "img/w/179010f5f2b76ab6c1e84281.jpg", opts: ["spicy"] },
      { name: "מיאנג קאם סלמון נא", desc: "סלמון נא עם בצל ירוק, בצל סגול, אטריות שעועית, עשבי תיבול, ליים ורוטב בוטנים | מוגש על עלי חסה אייסברג", price: 58, img: "img/w/dab3607c39fed85ce5613995.jpg" },
      { name: "כנפיים ברוטב תאילנדי חמוץ מתוק", desc: "", price: 48 },
    ]},
    { id: "mains", title: "עיקריות", color: "#C4561B", icon: "bowl", items: [
      { name: "מרק טום יאם", desc: "מרק תאילנדי חריף-חמצמץ עם למון גראס, פטריות, ליים וצ'ילי", price: 54, img: "img/w/457d4e346aba5b9763327879.jpg", tags: ["חריף"], opts: ["protein"] },
      { name: "קאו פאד", desc: "אורז מוקפץ בסגנון תאילנדי עם ירקות, ביצה ובצל ירוק", price: 56, img: "img/w/84028f63e8b3f91432f4769a.jpg", opts: ["protein"] },
      { name: "פאד תאי", desc: "אטריות אורז מוקפצות עם ביצה, גזר, כרוב לבן, נבטים, בצל ירוק, בוטנים, צ'ילי יבש גרוס וליים | אפשר ללא גלוטן", price: 58, img: "img/w/714cdeedbad81dc8c9ccb26a.jpg", opts: ["gf", "protein"] },
      { name: "אטריות ביצים מוקפצות", desc: "אטריות ביצים מוקפצות עם כרוב, גזר, פטריות ובצל ירוק ברוטב סויה מתקתק", price: 62, img: "img/w/f2771b787379991021da420e.jpg", opts: ["protein"] },
      { name: "מוקפץ קשיו", desc: "פלפלים צבעוניים, בצל לבן, בצל ירוק, שום וקשיו קלוי ברוטב חמוץ מתוק | מגיע עם עוף | החלפת חלבון לבקר / טופו בתוספת תשלום", price: 74, img: "img/w/bf178fe01356baabef872f22.jpg", opts: ["swap", "protein"] },
      { name: "פאד קפאו", desc: "בשר טחון מוקפץ עם בזיליקום תאילנדי, בצל סגול, שעועית ירוקה, שום וצ'ילי מוגש עם אורז יסמין וביצת עין | החלפת חלבון לעוף / טופו ללא עלות", price: 78, img: "img/w/cfc4395920b03b61a0679c82.jpg", opts: ["swapFree", "protein"] },
      { name: "קארי ירוק", desc: "חלב קוקוס, שעועית ירוקה, אפונה, חציל תאילנדי, בזיליקום וסלייסים של צ'ילי. בליווי אורז / סטיקי רייס לבחירה", price: 65, img: "img/w/78414039d50cf577d63b17fb.jpg", tags: ["חריף"], opts: ["swap", "protein"] },
      { name: "קארי אדום (פאננג)", desc: "חלב קוקוס, שעועית, אפונה, גזר וסלייסים של צ'ילי. בליווי אורז / סטיקי רייס לבחירה", price: 62, img: "img/w/86349e9aa80c15b270d54bca.jpg", tags: ["חריף"], opts: ["swap", "protein"] },
      { name: "פאד סי יו", desc: "אטריות אורז רחבות, חלבון לבחירה, שעועית, גזר, בצל, בזיליקום ופטריות עם חלבון לבחירה", price: 64, opts: ["pick"] },
    ]},
    { id: "kids", title: "ילדים", color: "#2F7D5B", icon: "balls", items: [
      { name: "נאגטס עוף בטמפורה", desc: "", price: 62, opts: ["side"] },
      { name: "נודלס ילדים ברוטב טריאקי", desc: "נודלס עוף ברוטב טריאקי", price: 58, opts: ["kidsAdd"] },
    ]},
    { id: "dessert", title: "קינוחים", color: "#C73C75", icon: "sweet", items: [
      { name: "טפיוקה צבעונית עם פירות העונה", desc: "טפיוקה בשלל צבעים עם חלב קוקוס ופירות העונה", price: 44, img: "img/w/3bcbe471e30377034b75a7fe.jpg" },
      { name: "מנגו סטיקי רייס", desc: "אורז דביק בחלב קוקוס עם מנגו טרי", price: 48, img: "img/w/a2d7bef46a569f614f502701.jpg" },
    ]},
    { id: "beer", title: "בירה", color: "#8A6516", icon: "bottle", items: [
      { name: "סטלה ארטואה", desc: "זכוכית, 330 מ״ל", price: 36, img: "img/w/71b2e40281d5ec3d3b9eb191.jpg" },
      { name: "סטרונגבואו סיידר תפוחים", desc: "זכוכית, 330 מ״ל", price: 22, img: "img/w/8fe38ef7a4f19846e0939026.jpg" },
      { name: "ליפמנס", desc: "זכוכית, 330 מ״ל", price: 32, img: "img/w/18f056f16dce72ad26ce4ce2.jpg" },
      { name: "סינגה", desc: "זכוכית, 330 מ״ל", price: 31, img: "img/w/931641bf2756199326e509a9.jpg" },
      { name: "גולדסטאר", desc: "", price: 32 },
    ]},
    { id: "wine", title: "יין", color: "#7A2E4A", icon: "bottle", items: [
      { name: "בקבוק וויספרינג אנג'ל רוזה", desc: "", price: 179 },
      { name: "בקבוק רוזה טי אמו", desc: "", price: 139 },
      { name: "בקבוק קאווה איבריקה יבש", desc: "", price: 160 },
      { name: "בקבוק שבלי אלברט בישו", desc: "", price: 135 },
      { name: "בקבוק גוורץ לה פיאצה", desc: "", price: 120 },
      { name: "בקבוק סובניון בלאן לה וי", desc: "", price: 139 },
      { name: "בקבוק וילה קייפ קברנה סוביניון", desc: "", price: 125 },
      { name: "בקבוק קסטל לה וי אדום", desc: "", price: 119 },
    ]},
    { id: "soft", title: "שתייה קלה", color: "#33698A", icon: "cup", items: [
      { name: "פפסי", desc: "בקבוק, 500 מ״ל", price: 14, img: "img/w/b93e753c013000aca1063de0.jpg" },
      { name: "פפסי מקס", desc: "בקבוק, 500 מ״ל", price: 14, img: "img/w/e732d049b9cc19d9a08040eb.jpg" },
      { name: "7UP", desc: "בקבוק, 500 מ״ל", price: 14, img: "img/w/19f5782bea45affbd08eebca.jpg" },
      { name: "דיאט 7UP", desc: "בקבוק, 500 מ״ל", price: 14, img: "img/w/69b5a94eb52ca004729f75f5.jpg" },
      { name: "פיוזטי אפרסק", desc: "פלסטיק, 500 מ״ל", price: 14, img: "img/w/c6a830778d3fb77d0eb804fe.jpg" },
      { name: "מים מינרלים נביעות", desc: "פלסטיק, 500 מ״ל", price: 13, img: "img/w/58b53294ce8142f4fdaaed6d.jpg" },
      { name: "סן בנדטו", desc: "פלסטיק, 500 מ״ל", price: 13, img: "img/w/87a1433b8fb5adc33cdf1302.jpg" },
      { name: "פרייה", desc: "זכוכית, 330 מ״ל", price: 14, img: "img/w/5f5f76b0108372cc21f5a069.jpg" },
      { name: "פריגת ענבים", desc: "זכוכית, 330 מ״ל", price: 14, img: "img/w/2b522d195873dbf9d3cd3271.jpg" },
      { name: "סן פלגרינו", desc: "זכוכית, 750 מ״ל", price: 26, img: "img/w/3efc81f99650af3592ba1bc8.jpg" },
    ]},
  ],
};
