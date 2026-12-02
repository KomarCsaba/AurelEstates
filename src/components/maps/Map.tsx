"use client";
import { useEffect, useRef } from "react";
import type { Property } from "@/content/properties";
import { Locale, money } from "@/lib/locale";
import L from "leaflet";
export default function MapView({
  items,
  lang,
}: {
  items: Property[];
  lang: Locale;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const map = L.map(ref.current, { scrollWheelZoom: false }).setView(
      [47.49, 19.04],
      11,
    );
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    const bounds = L.latLngBounds([]);
    for (const p of items) {
      bounds.extend(p.coordinates);
      const price = Math.round(p.price / 1e6) + " M Ft";
      const link = document.createElement("a");
      link.href = "/" + lang + "/properties/" + p.slug;
      link.textContent = p.title[lang] + " · " + money(lang, p.price);
      L.marker(p.coordinates, {
        title: p.title[lang],
        icon: L.divIcon({
          className: "price-pin",
          html: price,
          iconSize: [76, 28],
        }),
      })
        .addTo(map)
        .bindPopup(link);
    }
    if (items.length)
      map.fitBounds(bounds.pad(0.15), { maxZoom: 14, padding: [30, 30] });
    return () => {
      map.remove();
    };
  }, [items, lang]);
  return (
    <div
      ref={ref}
      className="map"
      aria-label={lang === "hu" ? "Ingatlantérkép" : "Property map"}
    />
  );
}
