"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Heart, Menu, X } from "lucide-react";
import { useFavorites } from "@/hooks/favorites";
import { Locale, pick } from "@/lib/locale";
export function Wordmark() {
  return (
    <span className="wordmark">
      AUREL<span>ESTATES</span>
    </span>
  );
}
export default function Header({ lang }: { lang: Locale }) {
  const path = usePathname(),
    base = "/" + lang,
    home = path === base;
  const [scrolled, setScrolled] = useState(false),
    [open, setOpen] = useState(false);
  const { saved } = useFavorites();
  const t = (h: string, e: string) => pick(lang, h, e);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 35);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);
  const nav = [
    ["properties", "Ingatlanok", "Properties"],
    ["services", "Szolgáltatások", "Services"],
    ["about", "Rólunk", "About"],
    ["journal", "Magazin", "Journal"],
    ["contact", "Kapcsolat", "Contact"],
  ];
  const other = lang === "hu" ? "en" : "hu";
  return (
    <header
      className={"site-head " + (home && !scrolled && !open ? "over" : "solid")}
    >
      <Link href={base} aria-label="Aurel Estates">
        <Wordmark />
      </Link>
      <nav
        aria-label={t("Főmenü", "Main menu")}
        className={open ? "opened" : ""}
      >
        {nav.map(([slug, h, e]) => (
          <Link
            aria-current={path === base + "/" + slug ? "page" : undefined}
            onClick={() => setOpen(false)}
            key={slug}
            href={base + "/" + slug}
          >
            {t(h, e)}
          </Link>
        ))}
      </nav>
      <div className="head-tools">
        <Link
          aria-label={t("Kedvencek", "Favorites")}
          href={base + "/favorites"}
        >
          <Heart size={18} />
          <small>{saved.length}</small>
        </Link>
        <a
          href={path.replace(/^\/(hu|en)/, "/" + other)}
          onClick={(e) => {
            e.preventDefault();
            location.assign(
              e.currentTarget.pathname + location.search + location.hash,
            );
          }}
          lang={other}
        >
          {other.toUpperCase()}
        </a>
        <button
          className="menu-toggle"
          aria-label={t("Menü", "Menu")}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
