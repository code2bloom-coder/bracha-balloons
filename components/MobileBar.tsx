import { SITE } from "@/lib/content";
import { buildMailto } from "@/lib/contact";
import { Button, MailIcon, PhoneIcon } from "./ui";

/** פס פעולה קבוע בתחתית המסך בטלפון: חיוג (ומייל, כשיש) בלחיצה אחת */
export default function MobileBar() {
  const mail = buildMailto();
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 flex gap-3 bg-cream/90 px-4 pt-3 shadow-[0_-10px_28px_-14px_rgba(43,35,64,0.35)] backdrop-blur-md sm:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <Button href={`tel:+${SITE.phoneIntl}`} icon={<PhoneIcon />} className="flex-1 !px-4">
        התקשרו
      </Button>
      {mail && (
        <Button href={mail} variant="ghost" icon={<MailIcon />} className="flex-1 !px-4 shadow-none ring-2 ring-ink/10">
          מייל
        </Button>
      )}
    </div>
  );
}
