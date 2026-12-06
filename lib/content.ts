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

export type GalleryFilter = "all" | Exclude<EventKey, "other">;

export const GALLERY_FILTERS: { key: GalleryFilter; label: string }[] = [
  { key: "all", label: "הכל" },
  { key: "birthday", label: "ימי הולדת" },
  { key: "bar", label: "בר/בת מצווה" },
  { key: "wedding", label: "חתונות" },
  { key: "brit", label: "בריתות" },
  { key: "corporate", label: "חברות" },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<EventKey, "other">;
  scene: "arch" | "cluster" | "garland" | "heart" | "column";
  palette: ScenePalette;
  seed: number;
  alt: string;
  /** נתיב לתמונה אמיתית (ב-public/gallery/...). כשמוגדר, מוצגת התמונה במקום האיור */
  image?: string;
}

export const GALLERY: GalleryItem[] = [
  { id: "g1", title: "קשת צבעונית ליום הולדת שש", category: "birthday", scene: "arch", palette: "birthday", seed: 3, alt: "קשת בלונים צבעונית ליום הולדת" },
  { id: "g2", title: "עמודים לבר מצווה", category: "bar", scene: "column", palette: "bar", seed: 8, alt: "שני עמודי בלונים בגווני כחול וסגול לבר מצווה" },
  { id: "g3", title: "לב בלונים לחתונה", category: "wedding", scene: "heart", palette: "wedding", seed: 12, alt: "לב גדול מבלונים לבנים, ורודים וזהובים לחתונה" },
  { id: "g4", title: "גרלנדת כניסה לברית", category: "brit", scene: "garland", palette: "brit", seed: 15, alt: "גרלנדת בלונים בגווני תכלת ולבן לשמחת ברית" },
  { id: "g5", title: "אשכול הפתעה לבת שמחה", category: "birthday", scene: "cluster", palette: "birthday", seed: 19, alt: "אשכול בלונים צבעוני קשור בסרטים ליום הולדת" },
  { id: "g6", title: "קשת מיתוג לכנס חברה", category: "corporate", scene: "arch", palette: "corporate", seed: 27, alt: "קשת בלונים בצבעי המותג של חברה" },
  { id: "g7", title: "גרלנדה לבת מצווה", category: "bar", scene: "garland", palette: "birthday", seed: 31, alt: "גרלנדת בלונים לבת מצווה" },
  { id: "g8", title: "קשת חופה בלבן וזהב", category: "wedding", scene: "arch", palette: "wedding", seed: 44, alt: "קשת בלונים לבנים וזהובים לחופה" },
  { id: "g9", title: "עמודי כניסה לחנוכת משרדים", category: "corporate", scene: "column", palette: "corporate", seed: 52, alt: "עמודי בלונים בכניסה לחנוכת משרדים" },
  { id: "g10", title: "אשכול תכלת לשמחה", category: "brit", scene: "cluster", palette: "brit", seed: 58, alt: "אשכול בלונים בגווני תכלת ולבן" },
  { id: "g11", title: "לב ורוד לאירוסין", category: "wedding", scene: "heart", palette: "birthday", seed: 63, alt: "לב בלונים ורוד ולבנדר לשמחת אירוסין" },
  { id: "g12", title: "קשת ליום הולדת עשר", category: "birthday", scene: "arch", palette: "bar", seed: 71, alt: "קשת בלונים סגולה וצהובה ליום הולדת" },
];

export const ABOUT_FACTS = [
  "מעצבת בלונים כבר למעלה מעשור",
  "מרכז הארץ, ירושלים והסביבה",
  "מגיעה, מתקינה ומפרקת בעצמי",
];
