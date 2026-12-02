"use client";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Locale, pick, amenityLabels } from "@/lib/locale";
import { useFavorites } from "@/hooks/favorites";
import Card from "./Card";
import MapView from "@/components/maps/LazyMap";
import { List, Grid2X2, Map as MapIcon, SlidersHorizontal } from "lucide-react";
import { useState, useMemo } from "react";
import Link from "next/link";
import {
  getFilteredAndSortedProperties,
  getFilterOptions,
  NUMERIC_FILTERS,
  AMENITY_FILTER_KEYS,
  type FilterState,
  type FilterOptions,
} from "@/lib/filters";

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

  const t = (h: string, e: string) => pick(lang, h, e);
  const get = (k: string) => query.get(k) || "";
  const view = get("view") || "grid";

  // URL paraméterek -> szűrő objektummá alakítása
  const filters = useMemo<FilterState>(() => {
    const f: FilterState = {};
    for (const [key, value] of query.entries()) {
      if (value) f[key] = value;
    }
    return f;
  }, [query]);

  // Szűrt és rendezett ingatlanok kiszámítása
  const items = useMemo(() =>
    getFilteredAndSortedProperties(filters, saved, favorites),
    [filters, saved, favorites],
  );

  // Szűrő opciók (select mezőkhez)
  const options = useMemo<FilterOptions>(() => getFilterOptions(lang), [lang]);

  // Aktív szűrők chip-jeihez
  const active = useMemo(() => {
    return Array.from(query.entries()).flatMap(([key, value]) => {
      if (!value) return [];
      const option = options[key]?.values.find(([v]) => v === value);
      const numberField = NUMERIC_FILTERS.find(([id]) => id === key);
      const label =
        option?.[1] ??
        (Object.hasOwn(amenityLabels, key)
          ? pick(lang, ...amenityLabels[key])
          : key === "featured"
            ? pick(lang, "Kiemelt", "Featured")
            : numberField
              ? numberField[lang === "hu" ? 1 : 2] + " " + value
              : "");
      return label ? [[key, label]] : [];
    });
  }, [query, options, lang]);

  function update(changes: Record<string, string>) {
    const q = new URLSearchParams(query.toString());
    for (const [k, v] of Object.entries(changes)) {
      if (v) q.set(k, v);
      else q.delete(k);
    }
    router.push(path + (q.size ? "?" + q : ""), { scroll: false });
  }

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
                  ...NUMERIC_FILTERS.map((n) => n[0]),
                  ...AMENITY_FILTER_KEYS,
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
              {Object.entries(options).map(([key, o]) => {
                if (!o) return null;
                return (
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
                );
              })}
              {NUMERIC_FILTERS.map(([key, h, e]) => (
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