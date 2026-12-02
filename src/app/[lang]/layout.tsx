import { notFound } from "next/navigation";
import Providers from "@/components/layout/Providers";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { siteUrl, indexable } from "@/config/site";
import "@/styles/site.css";
import "leaflet/dist/leaflet.css";
export const metadata = {
  metadataBase: siteUrl,
  robots: { index: indexable, follow: indexable },
};
export function generateStaticParams() {
  return [{ lang: "hu" }, { lang: "en" }];
}
export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (lang !== "hu" && lang !== "en") notFound();
  return (
    <html lang={lang}>
      <body>
        <Providers lang={lang}>
          <a className="skip" href="#main">
            {lang === "hu" ? "Ugrás a tartalomra" : "Skip to content"}
          </a>
          <Header lang={lang} />
          <main id="main">{children}</main>
          <Footer lang={lang} />
        </Providers>
      </body>
    </html>
  );
}
