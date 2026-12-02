import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search, ChevronDown } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { images } from "@/content/images";
import { properties } from "@/content/properties";
import { locations, services, articles } from "@/content/editorial";
import Card from "@/components/properties/Card";
import { Locale, pick, typeLabels } from "@/lib/locale";
export function ArticleList({
  lang,
  limit = 6,
}: {
  lang: Locale;
  limit?: number;
}) {
  return (
    <div className="story-grid">
      {articles.slice(0, limit).map((a) => (
        <Link
          className="story"
          key={a.slug}
          href={"/" + lang + "/journal/" + a.slug}
        >
          <div className="story-img">
            <Photo src={storyPhoto(a.imageIndex)} alt={a.title[lang]} />
          </div>
          <small className="eyebrow">{a.category[lang]}</small>
          <h3>{a.title[lang]}</h3>
          <span>{a.summary[lang]}</span>
        </Link>
      ))}
    </div>
  );
}
export function storyPhoto(i: number) {
  const photos = [
    images.villa,
    images.penthouse,
    images.detail,
    images.city,
    images.living,
    images.lake,
    images.garden,
    images.terrace,
  ];
  return photos[i % photos.length];
}
export default function Home({ lang }: { lang: Locale }) {
  const t = (h: string, e: string) => pick(lang, h, e),
    base = "/" + lang;
  return (
    <>
      <section className="hero">
        <Photo
          src={images.hero}
          priority
          sizes="100vw"
          alt={t(
            "Kortárs villa tágas terasszal",
            "Contemporary villa with a generous terrace",
          )}
        />
        <div className="hero-shade" />
        <div className="hero-content wrap">
          <div className="hero-kicker">
            <span />
            {t(
              "Válogatott magyarországi ingatlanok",
              "Curated residences in Hungary",
            )}
          </div>
          <h1>
            {t("Találjon otthonra", "Find a place")}
            <br />
            <em>{t("a hétköznapokon túl.", "beyond ordinary.")}</em>
          </h1>
          <p>
            {t(
              "Építészeti karakter és kivételes lokációk Budától a Balatonig.",
              "Distinctive architecture and exceptional settings, from Buda to Lake Balaton.",
            )}
          </p>
          <div className="hero-actions">
            <Link className="btn light" href={base + "/properties"}>
              {t("Ingatlanok felfedezése", "Explore properties")}{" "}
              <ArrowUpRight size={17} />
            </Link>
            <Link className="text-link" href={base + "/sell"}>
              {t("Ingatlan értékesítése", "Sell a property")}{" "}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <div className="wrap">
        <form action={base + "/properties"} className="quick">
          <label>
            {t("Helyszín", "Location")}
            <select name="district">
              <option value="">{t("Minden helyszín", "All locations")}</option>
              {locations.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.title[lang]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("Ingatlantípus", "Property type")}
            <select name="type">
              <option value="">{t("Minden típus", "All types")}</option>
              {Object.entries(typeLabels).map(([v, l]) => (
                <option key={v} value={v}>
                  {t(...l)}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("Irányár", "Price range")}
            <select name="budget">
              <option value="">{t("Minden ár", "Any price")}</option>
              <option value="under">≤ 300 M HUF</option>
              <option value="mid">300–600 M HUF</option>
              <option value="over">≥ 600 M HUF</option>
            </select>
          </label>
          <button className="btn dark">
            <Search size={16} />
            {t("Keresés", "Search")}
          </button>
        </form>
      </div>
      <section className="wrap section">
        <div className="section-title">
          <div>
            <small className="eyebrow">
              {t("Az AUREL válogatása", "The Aurel collection")}
            </small>
            <h2>{t("Kiemelt ingatlanok", "Selected residences")}</h2>
          </div>
          <Link className="text-link" href={base + "/properties"}>
            {t("Összes ingatlan", "All properties")} <ArrowRight size={17} />
          </Link>
        </div>
        <div className="feature-grid">
          {properties
            .filter((p) => p.featured)
            .slice(0, 6)
            .map((p) => (
              <Card key={p.id} p={p} lang={lang} />
            ))}
        </div>
      </section>
      <section className="split-section">
        <div className="split-photo">
          <Photo
            src={images.living}
            alt={t(
              "Nappali természetes fényben",
              "Living space in natural light",
            )}
          />
        </div>
        <div>
          <small className="eyebrow">AUREL ESTATES</small>
          <h2>{t("Az otthon karaktere.", "The character of a home.")}</h2>
          <p>
            {t(
              "Egy tér arányai, a délutáni fény és az utca ritmusa együtt alakítják az otthon élményét. Ezekből indulunk ki, amikor személyre szabott válogatást készítünk.",
              "The proportions of a room, afternoon light and the rhythm of a street shape how a home feels. These details guide every selection we make.",
            )}
          </p>
          <Link className="text-link" href={base + "/about"}>
            {t("Az irodáról", "About the agency")} <ArrowRight size={17} />
          </Link>
        </div>
      </section>
      <section className="wrap section">
        <small className="eyebrow">{t("Lokációk", "Locations")}</small>
        <h2>
          {t("Öt környék, öt karakter", "Five places, five perspectives")}
        </h2>
        <div className="location-strip">
          {locations.map((l, i) => (
            <Link key={l.id} href={base + "/properties?district=" + l.id}>
              <Photo
                src={
                  [
                    images.city,
                    images.hills,
                    images.garden,
                    images.facade,
                    images.lake,
                  ][i]
                }
                alt={l.title[lang]}
              />
              <div>
                <h3>{l.title[lang]}</h3>
                <p>{l.summary[lang]}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="service-band">
        <div className="wrap">
          <small className="eyebrow">{t("Szolgáltatások", "Services")}</small>
          <h2>{t("Személyes figyelem", "Personal attention")}</h2>
          {services.map((s, i) => (
            <details key={i}>
              <summary>
                {s.title[lang]}
                <ChevronDown size={20} />
              </summary>
              <p>{s.summary[lang]}</p>
              <Link href={base + "/services#service-" + i}>
                {t("Részletek", "Details")} →
              </Link>
            </details>
          ))}
        </div>
      </section>
      <section className="wrap section">
        <div className="section-title">
          <div>
            <small className="eyebrow">
              {t("Építészet és életmód", "Architecture and living")}
            </small>
            <h2>{t("Magazin", "Journal")}</h2>
          </div>
          <Link className="text-link" href={base + "/journal"}>
            {t("Minden cikk", "All stories")} <ArrowRight size={17} />
          </Link>
        </div>
        <ArticleList lang={lang} limit={3} />
      </section>
    </>
  );
}
