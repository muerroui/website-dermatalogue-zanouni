import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { localizedPath, type Locale } from "@/lib/site";
import "./specialty-contact-banner.css";

export function SpecialtyContactBanner({
  locale,
  title,
  description,
  buttonLabel,
}: {
  locale: Locale;
  title: string;
  description: string;
  buttonLabel: string;
}) {
  return (
    <section className="specialites-contact">
      <div className="specialites-contact-panel">
        <div>
          <span className="specialites-contact-label">{locale === "fr" ? "Une question ?" : "لديكم سؤال؟"}</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <Link href={localizedPath(locale, "contact")}>
          <span>{buttonLabel}</span>
          <ArrowUpRight size={19} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
