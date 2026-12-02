import { properties } from "@/content/properties";
import { locations } from "@/content/editorial";
import { Locale, pick, typeLabels, amenityLabels } from "@/lib/locale";
import type { Listing } from "@/content/properties";

export interface FilterState {
  city?: string;
  district?: string;
  type?: string;
  condition?: string;
  featured?: string;
  budget?: string;
  minPrice?: string;
  maxPrice?: string;
  minArea?: string;
  maxArea?: string;
  rooms?: string;
  beds?: string;
  [key: string]: string | undefined;
}

export interface FilterOptions {
  city: { label: string; values: [string, string][] };
  district: { label: string; values: [string, string][] };
  type: { label: string; values: [string, string][] };
  condition: { label: string; values: [string, string][] };
  budget: { label: string; values: [string, string][] };
  [key: string]: { label: string; values: [string, string][] } | undefined;
}

export function parseNum(v: string, fallback: number): number {
  if (v.trim() === "") return fallback;
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

export function matchesFilters(
  p: Listing,
  filters: FilterState,
  favorites: string[],
  favoritesOnly: boolean,
): boolean {
  if (favoritesOnly && !favorites.includes(p.id)) return false;
  if (filters.city && p.location !== filters.city) return false;
  if (filters.district && p.district !== filters.district) return false;
  if (filters.type && p.propertyType !== filters.type) return false;
  if (filters.condition && p.condition !== filters.condition) return false;
  if (filters.featured && !p.featured) return false;

  const minPrice = parseNum(filters.minPrice || "", 0);
  const maxPrice = parseNum(filters.maxPrice || "", Infinity);
  const minArea = parseNum(filters.minArea || "", 0);
  const maxArea = parseNum(filters.maxArea || "", Infinity);
  const minRooms = parseNum(filters.rooms || "", 0);
  const minBeds = parseNum(filters.beds || "", 0);

  if (p.price < minPrice || p.price > maxPrice) return false;
  if (p.floorArea < minArea || p.floorArea > maxArea) return false;
  if (p.rooms < minRooms) return false;
  if (p.bedrooms < minBeds) return false;

  if (!Object.keys(amenityLabels).every((k) => !filters[k] || (p.amenities as readonly string[]).includes(k))) {
    return false;
  }

  const budget = filters.budget;
  if (budget === "under" && p.price > 3e8) return false;
  if (budget === "mid" && (p.price < 3e8 || p.price > 6e8)) return false;
  if (budget === "over" && p.price < 6e8) return false;

  return true;
}

export function sortItems(items: Listing[], sort: string): Listing[] {
  return [...items].sort((a, b) => {
    switch (sort) {
      case "low":
        return a.price - b.price;
      case "high":
        return b.price - a.price;
      case "area":
        return b.floorArea - a.floorArea;
      default:
        return b.createdAt.localeCompare(a.createdAt);
    }
  });
}

export function getFilteredAndSortedProperties(
  filters: FilterState,
  favorites: string[],
  favoritesOnly: boolean,
): Listing[] {
  const filtered = properties.filter((p) => matchesFilters(p, filters, favorites, favoritesOnly));
  return sortItems(filtered, filters.sort || "");
}

export function getFilterOptions(lang: Locale): FilterOptions {
  const t = (h: string, e: string) => pick(lang, h, e);
  return {
    city: {
      label: t("Város", "City"),
      values: Array.from(new Set(properties.map((p) => p.location))).map((v) => [v, v]),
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
}

export const NUMERIC_FILTERS = [
  ["minPrice", "Min. ár (Ft)", "Min price (HUF)"],
  ["maxPrice", "Max. ár (Ft)", "Max price (HUF)"],
  ["minArea", "Min. m²", "Min m²"],
  ["maxArea", "Max. m²", "Max m²"],
  ["rooms", "Min. szobaszám", "Min rooms"],
  ["beds", "Min. hálószoba", "Min bedrooms"],
] as const;

export const AMENITY_FILTER_KEYS = Object.keys(amenityLabels);