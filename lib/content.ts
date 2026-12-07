export const SITE = {
  name: "ברכה שטיינמץ",
  tagline: "עיצובי בלונים לאירועים",
  phoneDisplay: "053-4168871",
  phoneIntl: "972534168871",
  // כתובת המייל של ברכה. כשתהיה, מלאו אותה כאן והאתר יציג אוטומטית טופס "שלחו במייל" וכפתור מייל.
  email: "",
  hours: [
    { days: "ימים א׳–ה׳", time: "09:00–20:00" },
    { days: "יום ו׳ וערבי חג", time: "08:00–13:00" },
    { days: "שבת ומועדים", time: "סגור" },
  ],
} as const;

export type EventKey = "birthday" | "bar" | "wedding" | "brit" | "corporate" | "other";

export const EVENT_TYPES: { key: EventKey; label: string; phrase: string }[] = [
  { key: "birthday", label: "יום הולדת", phrase: "יום הולדת" },
  { key: "bar", label: "בר / בת מצווה", phrase: "בר/בת מצווה" },
  { key: "wedding", label: "חתונה", phrase: "חתונה" },
  { key: "brit", label: "ברית", phrase: "ברית" },
  { key: "corporate", label: "אירוע חברה", phrase: "אירוע חברה" },
  { key: "other", label: "משהו אחר", phrase: "אירוע" },
];

export const NAV = [
  { href: "#designer", label: "בנו שער" },
  { href: "#gallery", label: "גלריה" },
  { href: "#about", label: "קצת עליי" },
  { href: "#contact", label: "יצירת קשר" },
] as const;

/** צבעי הבלונים (גם באיורים וגם בבלונים הצפים) */
export const COLORS = {
  pink: "#FF6B9D",
  coral: "#FF8A5B",
  sun: "#FFC93C",
  aqua: "#3CC8D6",
  lilac: "#A98BFF",
  sky: "#5B9CFF",
  white: "#FFFFFF",
  blush: "#FFC2D6",
} as const;

export type ScenePalette = "birthday" | "bar" | "wedding" | "brit" | "corporate";

export const PALETTES: Record<ScenePalette, string[]> = {
  birthday: [COLORS.pink, COLORS.sun, COLORS.aqua, COLORS.lilac, COLORS.coral],
  bar: [COLORS.sky, COLORS.lilac, COLORS.sun, COLORS.white, COLORS.aqua],
  wedding: [COLORS.white, COLORS.blush, COLORS.sun, "#E9DDFF", COLORS.white],
  brit: [COLORS.aqua, COLORS.white, COLORS.sky, "#BDF0F4", COLORS.sun],
  corporate: [COLORS.sky, COLORS.aqua, COLORS.sun, COLORS.white, COLORS.lilac],
};

export type GalleryCategory = "arches" | "garlands" | "birth" | "numbers" | "bubbles";
export type GalleryFilter = "all" | GalleryCategory;

export const GALLERY_FILTERS: { key: GalleryFilter; label: string }[] = [
  { key: "all", label: "הכל" },
  { key: "arches", label: "קשתות" },
  { key: "garlands", label: "גרלנדות" },
  { key: "birth", label: "שמחות לידה" },
  { key: "numbers", label: "מספרים" },
  { key: "bubbles", label: "בלונים שקופים" },
];

export interface GalleryItem {
  /** גם שם הקובץ: public/gallery/<id>.webp */
  id: string;
  title: string;
  category: GalleryCategory;
  /** מידות התמונה בפיקסלים, כדי להציג אותה ביחס המקורי בלי חיתוך */
  width: number;
  height: number;
  alt: string;
}

export const GALLERY: GalleryItem[] = [
  { id: "arch-blue-gold", title: "קשת בכחול וזהב", category: "arches", width: 1400, height: 934, alt: "קשת בלונים בגווני כחול, תכלת וזהב" },
  { id: "garland-cream-gold", title: "גרלנדה בשמנת וזהב", category: "garlands", width: 1200, height: 1600, alt: "גרלנדת בלונים בגווני שמנת, לבן וזהב סביב ויטרינת עץ" },
  { id: "birth-baby-boy", title: "עיגול בלונים לשמחת הבן", category: "birth", width: 832, height: 938, alt: "עיגול בלונים בתכלת, לבן וזהב עם הכיתוב Baby Boy ודובי גדול" },
  { id: "number-12-rose", title: "מספר 12 ברוז גולד", category: "numbers", width: 967, height: 1600, alt: "בלון מספר 12 בצבע רוז גולד על מעמד בלונים" },
  { id: "bubble-gift", title: "מארז מתנה עם בלון שקוף", category: "bubbles", width: 1200, height: 1600, alt: "בלון שקוף עם כיתוב ברכה ליום הולדת מעל שקית מתנה" },
  { id: "arch-12-rose", title: "קשת לבת מצווה", category: "arches", width: 1400, height: 1568, alt: "קשת עגולה בגווני ורוד עתיק, שמנת וזהב עם בלון מספר 12" },
  { id: "garland-autumn", title: "גרלנדה בגוונים חמים", category: "garlands", width: 1400, height: 1050, alt: "גרלנדת בלונים בגווני טרקוטה, חרדל, לבן וזהב" },
  { id: "birth-girl-cart", title: "עגלה מעוצבת לשמחת הבת", category: "birth", width: 1200, height: 1600, alt: "עגלת מתוקים לבנה עם גרלנדת בלונים בסגול, זהב ולבן" },
  { id: "bubble-navy-gold", title: "בלון שקוף בכחול וזהב", category: "bubbles", width: 1400, height: 1116, alt: "בלון שקוף עם כיתוב ליום הולדת על בסיס בלונים בכחול וזהב" },
  { id: "number-23", title: "מספרים למרכז שולחן", category: "numbers", width: 1092, height: 1600, alt: "שני בלוני מספרים כסופים על בסיסי בלונים בלבן, ורוד וזהב" },
  { id: "arch-pink-outdoor", title: "קשת ורודה באוויר הפתוח", category: "arches", width: 1400, height: 1493, alt: "קשת בלונים בוורוד, שמנת ולבן עם בד לבן, בצילום לילה בחוץ" },
  { id: "birth-ring-blue", title: "מעמד בלונים לשמחת לידה", category: "birth", width: 800, height: 1200, alt: "חישוק בלונים בכחול, זהב ופנינה על מעמד מסולסל" },
  { id: "garland-blue", title: "גרלנדה בגווני תכלת", category: "garlands", width: 1400, height: 1381, alt: "גרלנדת בלונים גדולה בגווני תכלת, אפור־כחול ובז׳ באולם" },
  { id: "bubble-personal", title: "בלון עם הקדשה אישית", category: "bubbles", width: 785, height: 1555, alt: "בלון שקוף עם כיתוב מוזהב אישי על בסיס בלונים" },
  { id: "number-12-silver", title: "מספר 12 ובלון תואם", category: "numbers", width: 1400, height: 892, alt: "בלון מספר 12 כסוף ולידו בלון שקוף, שניהם על בסיסי בלונים" },
  { id: "bubble-hall", title: "מרכז שולחן באולם", category: "bubbles", width: 1364, height: 1600, alt: "בלון שקוף מרחף מעל בסיס בלונים בלבן וזהב על שולחן ערוך" },
];

export const ABOUT_FACTS = [
  "מעצבת בלונים כבר למעלה מעשור",
  "מרכז הארץ, ירושלים והסביבה",
  "מגיעה, מתקינה ומפרקת בעצמי",
];
