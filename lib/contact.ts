import { EVENT_TYPES, SITE, type EventKey } from "./content";

interface MailOptions {
  event?: EventKey | "";
  name?: string;
  message?: string;
}

/** קישור mailto עם נושא וגוף מוכנים. מחזיר null כשעדיין אין כתובת מייל. */
export function buildMailto({ event, name, message }: MailOptions = {}): string | null {
  if (!SITE.email) return null;
  const phrase = EVENT_TYPES.find((e) => e.key === event)?.phrase ?? "אירוע";
  const lines = [`שלום ברכה, אשמח לקבל פרטים על עיצוב בלונים ל${phrase}.`];
  if (name) lines.push(`שמי ${name}.`);
  if (message) lines.push("", message);
  const subject = `עיצוב בלונים ל${phrase}`;
  const body = lines.join("\r\n");
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
