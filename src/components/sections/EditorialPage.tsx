import Link from "next/link";
import { Locale, pick } from "@/lib/locale";
import { ArticleList, storyPhoto } from "./Home";
import Photo from "@/components/ui/Photo";
import { agents, articles, services } from "@/content/editorial";
import { images } from "@/content/images";
import { properties } from "@/content/properties";
import Card from "@/components/properties/Card";
import DemoForm from "@/components/forms/DemoForm";
export const labels: Record<string, [string, string]> = {
  properties: ["Ingatlanok", "Properties"],
  services: ["Szolgáltatások", "Services"],
  about: ["Az irodáról", "About the agency"],
  agents: ["Közvetítőink", "Our advisors"],
  journal: ["Magazin", "Journal"],
  favorites: ["Mentett ingatlanok", "Saved properties"],
  contact: ["Kapcsolat", "Contact"],
  sell: ["Ingatlan értékesítése", "Sell your property"],
};
export default function EditorialPage({
  lang,
  section,
  slug,
}: {
  lang: Locale;
  section: string;
  slug?: string;
}) {
  const t = (h: string, e: string) => pick(lang, h, e),
    base = "/" + lang,
    title = t(...labels[section]);
  const link = (dest: string, label: string) => (
    <Link className="text-link" href={base + "/" + dest}>
      {label} ↗
    </Link>
  );
  if (section === "journal" && slug) {
    const a = articles.find((a) => a.slug === slug)!;
    return (
      <article className="wrap section interior">
        <Link className="breadcrumb" href={base + "/journal"}>
          ← {title}
        </Link>
        <div className="article-heading">
          <small className="eyebrow">{a.category[lang]}</small>
          <h1>{a.title[lang]}</h1>
          <p className="lead">{a.summary[lang]}</p>
          <small>
            {new Intl.DateTimeFormat(lang, { dateStyle: "long" }).format(
              new Date(a.date + "T12:00Z"),
            )}{" "}
            · {a.readingMinutes} {t("perc olvasás", "min read")}
          </small>
        </div>
        <div className="wide-photo">
          <Photo
            src={storyPhoto(a.imageIndex)}
            alt={a.title[lang]}
            priority
            sizes="100vw"
          />
        </div>
        <div className="prose">
          {a.paragraphs[lang].map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </article>
    );
  }
  if (section === "agents" && slug) {
    const index = agents.findIndex((a) => a.slug === slug),
      a = agents[index];
    return (
      <div className="wrap section interior">
        <Link className="breadcrumb" href={base + "/agents"}>
          ← {title}
        </Link>
        <div className="advisor-profile">
          <div className="monogram">
            {a.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <div>
            <small className="eyebrow">{a.role[lang]}</small>
            <h1>{a.name}</h1>
            <p>{a.bio[lang]}</p>
            <p>{a.specialties[lang].join(" · ")}</p>
            <p>
              {t("Beszélt nyelvek", "Languages")} · {a.languages[lang]}
            </p>
            {link("contact", t("Kapcsolatfelvétel", "Get in touch"))}
          </div>
        </div>
        <h2>{t("Kapcsolódó ingatlanok", "Selected properties")}</h2>
        <div className="catalog-grid">
          {properties
            .filter((p) => p.agentId === index)
            .map((p) => (
              <Card p={p} lang={lang} key={p.id} />
            ))}
        </div>
      </div>
    );
  }
  return (
    <section className="wrap section interior">
      <small className="eyebrow">AUREL ESTATES</small>
      <h1>{title}</h1>
      {section === "journal" && <ArticleList lang={lang} />}
      {section === "agents" && (
        <div>
          {agents.map((a) => (
            <div className="advisor-profile" key={a.slug}>
              <div className="monogram">
                {a.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <small className="eyebrow">{a.role[lang]}</small>
                <h2>{a.name}</h2>
                <p>{a.bio[lang]}</p>
                {link(
                  "agents/" + a.slug,
                  t("Közvetítői profil", "Advisor profile"),
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      {section === "services" &&
        services.map((s, i) => (
          <div className="editor-row" id={"service-" + i} key={i}>
            <div className="editor-photo">
              <Photo src={storyPhoto(s.imageIndex)} alt={s.title[lang]} />
            </div>
            <div>
              <h2>{s.title[lang]}</h2>
              <p>{s.summary[lang]}</p>
              <ol>
                {s.steps[lang].map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              {link(
                i === 0 ? "sell" : "contact",
                t("Konzultáció", "Arrange a consultation"),
              )}
            </div>
          </div>
        ))}
      {section === "about" && (
        <div className="editor-row">
          <div className="editor-photo">
            <Photo
              src={images.studio}
              alt={t(
                "Az iroda építészeti koncepciója",
                "Architectural study of the agency studio",
              )}
            />
          </div>
          <div>
            <h2>
              {t(
                "Kivételes ingatlanok. Rendkívüli életminőség.",
                "Exceptional properties. Extraordinary living.",
              )}
            </h2>
            <p>
              {t(
                "Az AUREL Estates koncepciójának középpontjában az épület és környezete közötti kapcsolat áll. Egy alaprajzon a helyiségek mérete látszik. Egy személyes bejáráson az is kiderül, hogyan jut el a reggeli fény az étkezőig.",
                "AUREL Estates explores the relationship between a building and its surroundings. A floor plan gives the dimensions of a room. A visit reveals how the morning light reaches the dining table.",
              )}
            </p>
            <p>
              {t(
                "A választást a leendő lakók hétköznapjaiból kiindulva közelítjük meg. A bemutatók során az anyagok, az alaprajzi döntések és a környék sajátosságai kapnak figyelmet.",
                "We begin with the daily routines of future residents. Each visit considers materials, the decisions behind a floor plan and the character of the neighbourhood.",
              )}
            </p>
            {link(
              "agents",
              t("Ismerje meg közvetítőinket", "Meet our advisors"),
            )}
          </div>
        </div>
      )}
      {section === "sell" && (
        <div className="property-columns">
          <div>
            <div className="story-img">
              <Photo
                src={images.dining}
                alt={t(
                  "Fotózásra előkészített étkező",
                  "Dining room prepared for photography",
                )}
              />
            </div>
            <h2>
              {t(
                "A bejárástól a bemutatásig",
                "From walkthrough to presentation",
              )}
            </h2>
            {[
              ...services[0].steps[lang],
              t(
                "Személyes egyeztetés az érdeklődőkkel",
                "Individual conversations with prospective buyers",
              ),
            ].map((s, i) => (
              <p key={s}>
                <b>{i + 1}.</b> {s}
              </p>
            ))}
            <p>{services[0].summary[lang]}</p>
          </div>
          <DemoForm mode="sell" lang={lang} />
        </div>
      )}
      {section === "contact" && (
        <div className="property-columns">
          <div>
            <div className="story-img">
              <Photo
                src={images.studio}
                alt={t("AUREL stúdiókoncepció", "AUREL studio concept")}
              />
            </div>
            <h2>{t("Személyes konzultáció", "Private consultation")}</h2>
            <p>
              {t(
                "Válasszon ingatlant a katalógusból a megtekintési folyamat kipróbálásához, vagy használja ezt a bemutatóűrlapot egy általános kérdéshez.",
                "Choose a residence to try the viewing process, or use this demonstration form for a general enquiry.",
              )}
            </p>
            {link("agents", t("Közvetítőink", "Our advisors"))}
          </div>
          <DemoForm mode="contact" lang={lang} />
        </div>
      )}
    </section>
  );
}
