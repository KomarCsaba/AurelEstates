# AUREL Estates

Magyar és angol nyelvű, fiktív ingatlaniroda webfejlesztői portfólióhoz. A felület 16 részletes mintaingatlant, három közvetítőt és hat építészeti cikket kapcsol össze. A budapesti és balatoni helyszínek hozzávetőlegesek.

## Portfóliónézetek

![A kétnyelvű oldal asztali nyitóképernyője](docs/portfolio/home-desktop.webp)

[Ingatlankatalógus](docs/portfolio/catalogue.webp) · [Ingatlan adatlapja](docs/portfolio/property.webp) · [Magyar mobilnézet](docs/portfolio/home-mobile.webp)

Az öt eredeti PNG-képernyőkép, köztük a térképnézet, a [tesztfutás mellékletében](https://github.com/KomarCsaba/AurelEstates/actions/runs/46791913038/artifacts/15561352889) tölthető le.

## Helyi indítás

Node.js 22 LTS és npm szükséges.

```sh
npm install
npm run dev
```

A kezdőlap a http://localhost:3000/hu címen nyílik meg. Az angol változat útvonala `/en`. A gyökérútvonal magyar nyelvre irányít át.

## Megjelenés és működés

A törtfehér papírszín, a vékony elválasztók, a bronz részletek, a nagy antikva címsorok és a helyben tárolt építészeti illusztrációk adják a magazinszerű arculatot. A helyi rendszerbetűk külön letöltés nélkül jelennek meg. A főoldali válogatás, a teljes katalógus és az adatlap galériája külön képelrendezést kapott. Mobilon összecsukható menü, részletes szűrőpanel és megtekintési hivatkozás segíti a navigációt.

- **Katalógus.** A helyszín, típus, ár, alapterület, szobák, hálószobák, állapot és kényelmi tulajdonságok kombinálhatók. A szűrés, rendezés és nézet az URL-ben marad. Példa: `/hu/properties?district=ii&garden=1&sort=low`.
- **Térkép.** A kliensoldalon betöltött Leaflet az aktuális találatok árait jeleníti meg. A jelölő felugró ablakából elérhető az adatlap. A térképcsempék az OpenStreetMap szolgáltatásától érkeznek, ehhez internetkapcsolat szükséges. A forrásmegjelölés a térképen látható.
- **Kedvencek.** Csak az ingatlanazonosítók kerülnek a helyi böngészőtárba. A mentett lista fiók nélkül megnyitható.
- **Galéria.** A nagyított nézetben a nyilak, a billentyűzet és az érintéses lapozás is működik. Az Escape bezárja a natív párbeszédablakot.
- **Űrlapok.** A megtekintéshez mintaidőpont, a tulajdonosi konzultációhoz ingatlanadatok választhatók. A Zod-validációt összesítés és demonstrációs visszaigazolás követi. Az adatok kizárólag a komponens memóriájában élnek, a lezárás törli őket. Valódi foglalás, e-mail-küldés és adatbázis nincs.
- **Keresőmegjelenés.** Lokalizált címek, leírások, canonical, hreflang, Open Graph, sitemap és robots.txt készülnek. Az indexelés alapértelmezésben tiltott.

## Felépítés

Next.js App Router, React, szigorú TypeScript, Tailwind CSS, Motion, Lucide, Leaflet, next-intl, Zod és Playwright. Az útvonalak statikusan készülnek. A katalógus interaktív rétege és a böngészőtárat használó elemek klienskomponensek.

| Hely | Tartalom |
| --- | --- |
| `src/app/[lang]` | Nyelvi keret, útvonal-ellenőrzés, metaadatok és oldalválasztás |
| `src/content/properties.ts` | Ingatlanok, típusok és adatmezők |
| `src/content/editorial.ts` | Közvetítők, környékek, szolgáltatások és cikkek |
| `src/content/images.ts` | A helyi képállományok útvonalai |
| `src/components` | Oldalak, űrlapok, kereső, galéria, térkép és navigáció |
| `src/hooks/favorites.ts` | Kedvencek és böngészőlapok közötti szinkronizálás |
| `src/lib/locale.ts` | Nyelvtípus, címkék, ár- és helyszínformázás |
| `src/styles/site.css` | Arculat, töréspontok és mozgáscsökkentés |
| `e2e` | Böngészőtesztek és portfólióképek készítése |

### Új ingatlan felvétele

A `properties` tömbbe kerüljön egy új rekord egyedi `id` és `slug` mezővel. A `title`, `subtitle` és `description` kapjon magyar és angol szöveget. Az ár egész forint, a méret négyzetméter, a koordináták sorrendje szélesség, hosszúság. Az `agentId` az `agents` tömb nulla alapú indexe. Használja a típusban felsorolt kerület-, típus- és tulajdonságkulcsokat. A `gallery` első eleme a borítókép legyen. A hiányzó telekméret és alaprajz értéke `null`. Az adatlap, a katalógus és a sitemap automatikusan átveszi az adatokat.

### Képek és fordítások

Az eredeti generált illusztrációk forrásleírása a [public/images/SOURCES.md](public/images/SOURCES.md) fájlban található. Új helyi képet a `public/images` könyvtárba kell tenni, majd regisztrálni az útvonalát. A Next Image méretfüggő változatokat szolgál ki. A nyelvpárok együtt szerkeszthetők a tartalmi rekordokban. A felületi címkéket a komponensek és a közös nyelvi segédfájl tartalmazzák. A nyelvváltó megőrzi az útvonalat, a lekérdezést és az oldalhorgonyt.

### Térkép konfigurálása

A csempe-URL, a forrásmegjelölés és a nagyítás a `src/components/maps/Map.tsx` komponensben állítható. Másik szolgáltatónál az URL mellett annak forrásmegjelölését is állítsa be. Az alapbeállítás kulcs nélkül működik. A publikus csempeszolgáltatás használati feltételei: https://operations.osmfoundation.org/policies/tiles/.

## Ellenőrzés és képernyőképek

```sh
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
npm test
```

A tesztek a production kiszolgálót a 3100-as porton indítják. Saját Chromium futtatható állományhoz a `CHROMIUM_PATH` környezeti változó használható. A GitHub Actions ugyanezeket az ellenőrzéseket futtatja, majd a főoldal, katalógus, adatlap, térkép és mobilnézet képernyőképeit a `portfolio-preview` futási mellékletbe teszi. A képek helyi futásnál a `screenshots` mappába kerülnek.

## Telepítés Vercelre

1. Importálja a `KomarCsaba/AurelEstates` GitHub-tárolót új Vercel-projektként.
2. Válassza a Next.js keretrendszert, a gyökérkönyvtár maradjon a tároló gyökere. A build parancs `npm run build`.
3. Saját végleges domain esetén adja meg a `NEXT_PUBLIC_SITE_URL` értékét teljes HTTPS-címként. Vercelen a projekt production domainje szolgál tartalékként.
4. A demonstrációhoz hagyja kikapcsolva az indexelést. Csak az `ENABLE_INDEXING=true` engedélyezi.
5. Indítsa a telepítést, majd nyissa meg a `/hu` és `/en` kezdőlapokat. Adatbázis és fizetős API-kulcs nem szükséges.
