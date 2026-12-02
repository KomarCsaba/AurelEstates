"use client";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { properties } from "@/content/properties";
import { locations } from "@/content/editorial";
import { Locale, pick, typeLabels, amenityLabels } from "@/lib/locale";
import { useFavorites } from "@/hooks/favorites";
import Card from "./Card";
import MapView from "@/components/maps/LazyMap";
import { List, Grid2X2, Map as MapIcon, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
export default function Catalog({
  lang,
  favorites = false,
}: {
  lang: Locale;
  favorites?: boolean;
}) {
  const query = useSearchParams(),
    router = useRouter(),
    path = usePathname(),
    { saved } = useFavorites(),
    [expanded, setExpanded] = useState(false);
  const t = (h: string, e: string) => pick(lang, h, e),
    get = (k: string) => query.get(k) || "",
    view = get("view") || "grid";
  const parseNum = (k: string, fallback: number) => {
    const v = get(k);
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  };
  function update(changes: Record<string, string>) {
    const q = new URLSearchParams(query.toString());
    for (const [k, v] of Object.entries(changes)) {
      if (v) q.set(k, v);
      else q.delete(k);
    }
    router.push(path + (q.size ? "?" + q : ""), { scroll: false });
  }
  const numeric = [
    ["minPrice", "Min. ár (Ft)", "Min price (HUF)"],
    ["maxPrice", "Max. ár (Ft)", "Max price (HUF)"],
    ["minArea", "Min. m²", "Min m²"],
    ["maxArea", "Max. m²", "Max m²"],
    ["rooms", "Min. szobaszám", "Min rooms"],
    ["beds", "Min. hálószoba", "Min bedrooms"],
  ];
  const items = properties
    .filter(
      (p) =>
        (!favorites || saved.includes(p.id)) &&
        (!get("city") || p.location === get("city")) &&
        (!get("district") || p.district === get("district")) &&
        (!get("type") || p.propertyType === get("type")) &&
        (!get("condition") || p.condition === get("condition")) &&
        (!get("featured") || p.featured) &&
        p.price >= parseNum("minPrice", 0) &&
        p.price <= parseNum("maxPrice", Infinity) &&
        p.floorArea >= parseNum("minArea", 0) &&
        p.floorArea <= parseNum("maxArea", Infinity) &&
        p.rooms >= parseNum("rooms", 0) &&
        p.bedrooms >= parseNum("beds", 0) &&
        Object.keys(amenityLabels).every(
          (k) => !get(k) || (p.amenities as readonly string[]).includes(k),
        ) &&
        (get("budget") === "under"
          ? p.price <= 3e8
          : get("budget") === "mid"
            ? p.price >= 3e8 && p.price <= 6e8
            : get("budget") === "over"
              ? p.price >= 6e8
              : true),
    )
    .sort((a, b) =>
      get("sort") === "low"
        ? a.price - b.price
        : get("sort") === "high"
          ? b.price - a.price
          : get("sort") === "area"
            ? b.floorArea - a.floorArea
            : b.createdAt.localeCompare(a.createdAt),
    );
  const options: Record<string, { label: string; values: [string, string][] }> =
    {
      city: {
        label: t("Város", "City"),
        values: Array.from(new Set(properties.map((p) => p.location))).map(
          (v) => [v, v],
        ),
      },
      district: {
        label: t("Környék", "District"),
        values: locations.map((l) => [l.id, l.title[lang]]),
      },
      type: {
        label: t("Ingatlantípus", "Property type"),
        values: Object.entries(typeLabels).map(([v, l]) => [v, t(...l)]),
      },
      condition: {
        label: t("Állapot", "Condition"),
        values: [
          ["new", t("Új építésű", "New build")],
          ["resale", t("Használt", "Resale")],
        ],
      },
      budget: {
        label: t("Ársáv", "Budget"),
        values: [
          ["under", "≤ 300 M HUF"],
          ["mid", "300–600 M HUF"],
          ["over", "≥ 600 M HUF"],
        ],
      },
    };
  const active = Array.from(query.entries()).flatMap(([key, value]) => {
    if (!value) return [];
    const option = options[key]?.values.find(([v]) => v === value);
    const numberField = numeric.find(([id]) => id === key);
    const label =
      option?.[1] ??
      (Object.hasOwn(amenityLabels, key)
        ? t(...amenityLabels[key])
        : key === "featured"
          ? t("Kiemelt", "Featured")
          : numberField
            ? numberField[lang === "hu" ? 1 : 2] + " " + value
            : "");
    return label ? [[key, label]] : [];
  });
  return (
    <section className="wrap section interior">
      <small className="eyebrow">AUREL ESTATES</small>
      <h1>
        {favorites
          ? t("Mentett ingatlanok", "Saved properties")
          : t("Ingatlanok", "Properties")}
      </h1>
      {!favorites && (
        <>
          <button
            className="btn outline"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            <SlidersHorizontal size={17} />
            {t("Szűrők", "Filters")}
          </button>
          {expanded && (
            <form
              key={query.toString()}
              className="filters"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const keys = [
                  ...Object.keys(options),
                  ...numeric.map((n) => n[0]),
                  ...Object.keys(amenityLabels),
                  "featured",
                ];
                update(
                  Object.fromEntries(
                    keys.map((k) => [k, String(data.get(k) || "")]),
                  ),
                );
                setExpanded(false);
              }}
            >
              {Object.entries(options).map(([key, o]) => (
                <label key={key}>
                  {o.label}
                  <select name={key} defaultValue={get(key)}>
                    <option value="">{t("Mind", "Any")}</option>
                    {o.values.map(([v, l]) => (
                      <option key={v} value={v}>
                        {l}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
              {numeric.map(([key, h, e]) => (
                <label key={key}>
                  {t(h, e)}
                  <input
                    name={key}
                    type="number"
                    min="0"
                    defaultValue={get(key)}
                  />
                </label>
              ))}
              <div className="checks">
                {Object.entries({
                  ...amenityLabels,
                  featured: ["Kiemelt", "Featured"] as [string, string],
                }).map(([key, l]) => (
                  <label key={key}>
                    <input
                      name={key}
                      type="checkbox"
                      value="1"
                      defaultChecked={!!get(key)}
                    />
                    {t(...l)}
                  </label>
                ))}
              </div>
              <button className="btn dark">
                {t("Szűrés alkalmazása", "Apply filters")}
              </button>
            </form>
          )}
        </>
      )}
      {active.length > 0 && (
        <div className="chips">
          {active.map(([k, v]) => (
            <button key={k} onClick={() => update({ [k]: "" })}>
              {v} ×
            </button>
          ))}
          <button
            onClick={() =>
              update(Object.fromEntries(active.map(([k]) => [k, ""])))
            }
          >
            {t("Szűrők törlése", "Clear filters")}
          </button>
        </div>
      )}
      <div className="toolbar">
        <strong>
          {items.length} {t("ingatlan", "properties")}
        </strong>
        <select
          aria-label={t("Rendezés", "Sort")}
          value={get("sort")}
          onChange={(e) => update({ sort: e.target.value })}
        >
          <option value="">{t("Legújabb", "Newest")}</option>
          <option value="low">
            {t("Ár szerint növekvő", "Price: low to high")}
          </option>
          <option value="high">
            {t("Ár szerint csökkenő", "Price: high to low")}
          </option>
          <option value="area">
            {t("Alapterület szerint", "Largest first")}
          </option>
        </select>
        <div className="views">
          {[
            ["grid", Grid2X2, t("Rács", "Grid")],
            ["list", List, t("Lista", "List")],
            ["map", MapIcon, t("Térkép", "Map")],
          ].map((entry) => {
            const [key, Icon, label] = entry as [string, typeof List, string];
            return (
              <button
                key={key}
                aria-label={label}
                aria-pressed={view === key}
                onClick={() => update({ view: key })}
              >
                <Icon size={17} />
              </button>
            );
          })}
        </div>
      </div>
      {!items.length ? (
        <div className="empty">
          <h2>
            {favorites
              ? t("A válogatása itt kezdődik.", "Start your collection.")
              : t("Nincs találat", "No matching properties")}
          </h2>
          <Link className="text-link" href={"/" + lang + "/properties"}>
            {t("Teljes kínálat", "Browse all properties")} →
          </Link>
        </div>
      ) : view === "map" ? (
        <MapView items={items} lang={lang} />
      ) : (
        <div className={view === "list" ? "listings-list" : "catalog-grid"}>
          {items.map((p) => (
            <Card key={p.id} p={p} lang={lang} />
          ))}
        </div>
      )}
    </section>
  );
}
