import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { properties } from "@/content/properties";
import { agents, articles } from "@/content/editorial";
import Home from "@/components/sections/Home";
import Catalog from "@/components/properties/Catalog";
import PropertyPage from "@/components/sections/PropertyPage";
import EditorialPage, { labels } from "@/components/sections/EditorialPage";
import { Locale, pick } from "@/lib/locale";
type Params = { lang: Locale; segments?: string[] };
export function generateStaticParams() {
  return [
    { segments: [] },
    ...Object.keys(labels).map((section) => ({ segments: [section] })),
    ...Object.entries({ properties, agents, journal: articles }).flatMap(
      ([section, items]) =>
        items.map((item) => ({ segments: [section, item.slug] })),
    ),
  ];
}
function resolve({ lang, segments = [] }: Params) {
  if (lang !== "hu" && lang !== "en") notFound();
  const [section, slug] = segments;
  const generic = pick(
    lang,
    "Válogatott magyarországi ingatlanok, építészet és személyes konzultáció.",
    "A curated collection of Hungarian residences, architecture and private consultations.",
  );
  if (!section)
    return {
      title: pick(
        lang,
        "Kivételes magyarországi otthonok",
        "Exceptional homes in Hungary",
      ),
      description: generic,
    };
  if (!Object.hasOwn(labels, section) || segments.length > 2) notFound();
  if (!slug)
    return {
      title: pick(lang, ...labels[section]),
      description: pick(lang, ...labels[section]) + " · " + generic,
    };
  const p = properties.find((v) => v.slug === slug),
    a = agents.find((v) => v.slug === slug),
    j = articles.find((v) => v.slug === slug);
  if (section === "properties" && p)
    return { title: p.title[lang], description: p.subtitle[lang] };
  if (section === "agents" && a)
    return { title: a.name, description: a.bio[lang] };
  if (section === "journal" && j)
    return { title: j.title[lang], description: j.summary[lang] };
  notFound();
}
export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const p = await params,
    info = resolve(p),
    suffix = (p.segments || []).map((s) => "/" + s).join(""),
    url = "/" + p.lang + suffix,
    title = info.title + " | AUREL Estates";
  return {
    title,
    description: info.description,
    alternates: {
      canonical: url,
      languages: { hu: "/hu" + suffix, en: "/en" + suffix },
    },
    openGraph: {
      title,
      description: info.description,
      url,
      locale: p.lang === "hu" ? "hu_HU" : "en_GB",
      images: [
        properties.find((a) => a.slug === p.segments?.[1])?.coverImage ||
          "/images/hero.jpg",
      ],
    },
  };
}
export default async function Page({ params }: { params: Promise<Params> }) {
  const p = await params;
  resolve(p);
  const { lang, segments = [] } = p;
  const [section, slug] = segments;
  if (!section) return <Home lang={lang} />;
  if (section === "properties" && slug)
    return (
      <PropertyPage p={properties.find((p) => p.slug === slug)!} lang={lang} />
    );
  if (section === "properties" || section === "favorites")
    return (
      <Suspense fallback={<div className="wrap interior" />}>
        <Catalog lang={lang} favorites={section === "favorites"} />
      </Suspense>
    );
  return <EditorialPage lang={lang} section={section} slug={slug} />;
}
