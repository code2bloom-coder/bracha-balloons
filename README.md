# ברכה שטיינמץ – עיצובי בלונים

אתר תדמית לעסק של ברכה שטיינמץ, מעצבת בלונים לאירועים. Next.js (App Router) + TypeScript + Tailwind + Framer Motion, בעברית ו-RTL.

## הרצה מקומית

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # בנייה סטטית לתיקיית out/
```

## מה לעדכן (הכול בקובץ אחד: `lib/content.ts`)

| מה | איפה |
|---|---|
| **כתובת מייל** | `SITE.email`. כשמלאים אותה, מופיעים אוטומטית טופס "שלחו במייל" וכפתור מייל. עד אז מוצג רק טלפון |
| טלפון ושעות פעילות | `SITE.phoneDisplay`, `SITE.phoneIntl`, `SITE.hours` |
| **תמונות אמיתיות לגלריה** | להעתיק את הקבצים ל-`public/gallery/` ולהוסיף לפריט ב-`GALLERY` את השדה `image: "/gallery/שם-הקובץ.jpg"`. התמונה מחליפה את האיור |
| טקסט הפרופיל | `components/About.tsx` |

## פרסום (GitHub Pages)

כל דחיפה ל-`main` בונה ומפרסמת אוטומטית דרך `.github/workflows/deploy.yml`.
הכתובת: `https://<חשבון>.github.io/<שם-הריפו>/`.

### דומיין משלה
1. ב-GitHub: Settings ← Pages ← Custom domain.
2. להוסיף קובץ `public/CNAME` עם שם הדומיין.
3. ב-`.github/workflows/deploy.yml` להסיר את `NEXT_PUBLIC_BASE_PATH` ולהחליף את `NEXT_PUBLIC_SITE_URL` בכתובת הדומיין.
