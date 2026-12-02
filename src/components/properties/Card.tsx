"use client";
import Link from "next/link";
import { useFormatter } from "next-intl";
import { motion } from "motion/react";
import { Heart, ArrowUpRight } from "lucide-react";
import Photo from "@/components/ui/Photo";
import { Property } from "@/content/properties";
import { useFavorites } from "@/hooks/favorites";
import { Locale, pick, districtName, typeLabels } from "@/lib/locale";
export default function Card({ p, lang }: { p: Property; lang: Locale }) {
  const { saved, toggle } = useFavorites();
  const format = useFormatter();
  const href = "/" + lang + "/properties/" + p.slug;
  return (
    <article className="estate-card">
      <div className="card-image">
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <Photo src={p.coverImage} alt={p.title[lang]} />
        </Link>
        <motion.button
          whileTap={{ scale: 0.94 }}
          className="save"
          aria-pressed={saved.includes(p.id)}
          aria-label={pick(lang, "Kedvenc", "Favorite") + " · " + p.title[lang]}
          onClick={() => toggle(p.id)}
        >
          <Heart
            size={17}
            fill={saved.includes(p.id) ? "currentColor" : "none"}
          />
        </motion.button>
      </div>
      <div className="card-body">
        <small className="eyebrow">
          {districtName(p.district)} ·{" "}
          {pick(lang, ...typeLabels[p.propertyType])}
        </small>
        <h3>
          <Link href={href}>
            {p.title[lang]} <ArrowUpRight size={20} />
          </Link>
        </h3>
        <div className="card-meta">
          <span>
            {p.floorArea} m² · {p.rooms} {pick(lang, "szoba", "rooms")}
          </span>
          <strong>
            {format.number(p.price, {
              style: "currency",
              currency: "HUF",
              maximumFractionDigits: 0,
            })}
          </strong>
        </div>
      </div>
    </article>
  );
}
