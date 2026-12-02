import { properties } from "@/content/properties";
import { articles, agents } from "@/content/editorial";
import { siteUrl } from "@/config/site";
export default function sitemap() {
  const paths = [
    "",
    "properties",
    "services",
    "about",
    "agents",
    "sell",
    "journal",
    "contact",
    "favorites",
    ...properties.map((p) => "properties/" + p.slug),
    ...articles.map((a) => "journal/" + a.slug),
    ...agents.map((a) => "agents/" + a.slug),
  ];
  return ["hu", "en"].flatMap((lang) =>
    paths.map((p) => ({
      url: new URL("/" + lang + (p ? "/" + p : ""), siteUrl).href,
    })),
  );
}
