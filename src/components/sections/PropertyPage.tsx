import Link from "next/link";
import { properties, Property } from "@/content/properties";
import { agents, locations } from "@/content/editorial";
import { Locale, pick, typeLabels, amenityLabels, money } from "@/lib/locale";
import Gallery from "@/components/properties/Gallery";
import Card from "@/components/properties/Card";
import DemoForm from "@/components/forms/DemoForm";
import MapView from "@/components/maps/LazyMap";
import Photo from "@/components/ui/Photo";
export default function PropertyPage({
  p,
  lang,
}: {
  p: Property;
  lang: Locale;
}) {
  const t = (h: string, e: string) => pick(lang, h, e),
    agent = agents.find((a) => a.id === p.agentId)!,
    area = locations.find((l) => l.id === p.district)!;
  const specs = [
    [t("Alapterület", "Floor area"), p.floorArea + " m²"],
    [t("Szobák", "Rooms"), p.rooms],
    [t("Hálószobák", "Bedrooms"), p.bedrooms],
    [t("Fürdőszobák", "Bathrooms"), p.bathrooms],
    [t("Építés éve", "Built"), p.yearBuilt],
    [
      t("Állapot", "Condition"),
      p.condition === "new"
        ? t("Új építésű", "New build")
        : t("Használt", "Resale"),
    ],
    [
      t("Értékesítés", "Status"),
      p.status === "available"
        ? t("Elérhető", "Available")
        : t("Foglalt", "Reserved"),
    ],
    ...(p.plotArea ? [[t("Telek", "Plot area"), p.plotArea + " m²"]] : []),
  ];
  return (
    <div className="wrap interior section">
      <Link className="breadcrumb" href={"/" + lang + "/properties"}>
        ← {t("Ingatlanok", "Properties")}
      </Link>
      <div className="property-heading">
        <div>
          <small className="eyebrow">
            {area.title[lang]} · {t(...typeLabels[p.propertyType])} · {p.id}
          </small>
          <h1>{p.title[lang]}</h1>
          <p>{p.subtitle[lang]}</p>
        </div>
        <strong>{money(lang, p.price)}</strong>
      </div>
      <Gallery photos={p.gallery} title={p.title[lang]} lang={lang} />
      <div className="property-columns">
        <section>
          <small className="eyebrow">{p.id}</small>
          <h2>{t("Az ingatlanról", "The residence")}</h2>
          <p className="lead">{p.description[lang]}</p>
          <h3>{t("Műszaki adatok", "Property details")}</h3>
          <dl>
            {specs.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="amenities">
            {p.amenities.map((a) => (
              <span key={a}>{t(...amenityLabels[a])}</span>
            ))}
          </div>
          {p.floorPlan && (
            <div className="story-img">
              <Photo src={p.floorPlan} alt={t("Alaprajz", "Floor plan")} />
            </div>
          )}
          <h3>{area.title[lang]}</h3>
          <p>{area.summary[lang]}</p>
          <p className="form-note">
            {t(
              "A térkép a környék hozzávetőleges helyét mutatja.",
              "The map shows an approximate location within the neighbourhood.",
            )}
          </p>
          <MapView items={[p]} lang={lang} />
        </section>
        <aside>
          <div className="agent-mini">
            <small className="eyebrow">
              {t("Az ingatlan közvetítője", "Property advisor")}
            </small>
            <h3>
              <Link href={"/" + lang + "/agents/" + agent.slug}>
                {agent.name} ↗
              </Link>
            </h3>
            <p>{agent.role[lang]}</p>
          </div>
          <div id="viewing">
            <DemoForm
              mode="view"
              lang={lang}
              context={p.title[lang] + " · " + agent.name}
            />
          </div>
        </aside>
      </div>
      <a className="mobile-book btn dark" href="#viewing">
        {t("Megtekintés egyeztetése", "Arrange a viewing")} ↗
      </a>
      <h2>{t("Kapcsolódó ingatlanok", "Related properties")}</h2>
      <div className="catalog-grid">
        {properties
          .filter((v) => v.id !== p.id)
          .sort(
            (a, b) =>
              Number(b.district === p.district) -
              Number(a.district === p.district),
          )
          .slice(0, 3)
          .map((v) => (
            <Card p={v} lang={lang} key={v.id} />
          ))}
      </div>
    </div>
  );
}
