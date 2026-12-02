export type Locale = "hu" | "en";
export const pick = (lang: Locale, hu: string, en: string) =>
  lang === "hu" ? hu : en;
export const money = (lang: Locale, value: number) =>
  new Intl.NumberFormat(lang === "hu" ? "hu-HU" : "en-GB", {
    style: "currency",
    currency: "HUF",
    maximumFractionDigits: 0,
  }).format(value);
export const typeLabels: Record<string, [string, string]> = {
  villa: ["Villa", "Villa"],
  penthouse: ["Penthouse", "Penthouse"],
  apartment: ["Lakás", "Apartment"],
  house: ["Családi ház", "House"],
};
export const amenityLabels: Record<string, [string, string]> = {
  terrace: ["Terasz", "Terrace"],
  garden: ["Kert", "Garden"],
  garage: ["Garázs", "Garage"],
  pool: ["Medence", "Pool"],
  panorama: ["Panoráma", "Panoramic views"],
};
export const districtName = (id: string) =>
  id === "balaton" ? "Balaton" : "Budapest " + id.toUpperCase() + ".";
