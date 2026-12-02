import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Locale, pick } from "@/lib/locale";
import { Wordmark } from "./Header";
export default function Footer({ lang }: { lang: Locale }) {
  const t = (h: string, e: string) => pick(lang, h, e);
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div>
            <small className="eyebrow">
              {t("Személyes konzultáció", "Private consultation")}
            </small>
            <h2>
              {t(
                "Beszéljünk az elképzeléseiről.",
                "Let’s talk about your plans.",
              )}
            </h2>
          </div>
          <Link className="btn light" href={"/" + lang + "/contact"}>
            {t("Kapcsolatfelvétel", "Get in touch")} <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="foot-bottom">
          <Wordmark />
          <Link href={"/" + lang + "/agents"}>
            {t("Közvetítőink", "Our advisors")}
          </Link>
          <Link href={"/" + lang + "/sell"}>
            {t("Ingatlan értékesítése", "Sell a property")}
          </Link>
        </div>
        <p className="disclosure">
          {t(
            "Az AUREL Estates egy fiktív ingatlaniroda webfejlesztési koncepciója. Az ingatlanok és az értékesítési adatok demonstrációs célokat szolgálnak.",
            "AUREL Estates is a fictional real estate agency created as a web development concept. All properties and sales information are for demonstration purposes.",
          )}
        </p>
      </div>
    </footer>
  );
}
