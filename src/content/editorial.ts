type Translation<T> = { hu: T; en: T };

function bilingual<T>(hu: T, en: T): Translation<T> {
  return { hu, en };
}

export interface JournalArticle {
  slug: string;
  title: Translation<string>;
  category: Translation<string>;
  summary: Translation<string>;
  paragraphs: Translation<string[]>;
  date: string;
  imageIndex: number;
  readingMinutes: number;
}

export const articles: JournalArticle[] = [
  {
    slug: "villa-and-landscape",
    title: bilingual(
      "A villa ott kezdődik, ahol a kert",
      "Where the garden becomes the house",
    ),
    category: bilingual("Építészet", "Architecture"),
    summary: bilingual(
      "Mit árul el egy házról a kertkaputól a nappaliig vezető út?",
      "What can the walk from the garden gate to the living room tell us about a house?",
    ),
    date: "2026-10-12",
    imageIndex: 0,
    readingMinutes: 2,
    paragraphs: bilingual(
      [
        "A budai hegyoldalban már azelőtt kialakul az első benyomásunk egy villáról, hogy meglátnánk a homlokzatát. Az érkezés ritmusát a terep adja. Egy megtört kerti ösvény hol eltakarja, hol megmutatja a völgyet. Ha a tervező hagyott időt erre a rövid sétára, a ház ajtaján belépve már értjük, hová érkeztünk.",
        "A kertkapcsolat minősége a küszöbnél dől el. A nappali előtt végigfutó terasz akkor válik valódi lakótérré, ha egy tálcával is kényelmesen ki tudunk lépni, ha van hová tenni az asztalt, és ha nyáron árnyékot ad fölötte a tető. A látványterveken ezek a különbségek alig láthatók. Bejáráskor érdemes egy széket húzni a terasz széléhez, és onnan körbenézni.",
        "A lejtő lefelé nyit, oldalirányban azonban a szomszéd kertjére vezethet a tekintet. Egy gondosan elhelyezett tömör fal, mellvéd vagy lombhullató fa ilyenkor többet ér egy újabb üvegtáblánál. A jó házban többféle helyet találunk ugyanahhoz a tájhoz. Reggel a konyha ablaka keretez egy fát, este a teraszról az egész hegyoldal látszik.",
      ],
      [
        "On a hillside in Buda, a first impression often forms before the façade comes into view. The slope sets the pace of arrival. A turn in the garden path briefly conceals the valley, then reveals it again. When an architect allows room for this short walk, you already have a sense of the site by the time you reach the front door.",
        "The connection with the garden is tested at the threshold. A terrace becomes part of the living space when you can carry a tray outside, pull out a chair with ease and find shelter from the summer sun. Renderings seldom convey those differences. On a viewing, try sitting at the outer edge of the terrace and looking back towards the house.",
        "A hillside opens the view downhill. Look sideways, though, and the same glazing may face a neighbouring garden. A short wall, a parapet or a deciduous tree can make a seat feel wonderfully private. The most rewarding houses offer several ways to see one landscape. The kitchen window frames a single tree in the morning. From the terrace at dusk, the entire hillside comes into view.",
      ],
    ),
  },
  {
    slug: "penthouse-terrace",
    title: bilingual("Egy emelet a város felett", "A floor above the city"),
    category: bilingual("Lakáskultúra", "Living"),
    summary: bilingual(
      "Egy penthouse bejárásán a kilátáson túl is érdemes körülnézni.",
      "A viewing checklist for a penthouse, beginning at the terrace door.",
    ),
    date: "2026-09-24",
    imageIndex: 1,
    readingMinutes: 2,
    paragraphs: bilingual(
      [
        "A tetőteraszon először szinte mindenki a távolba néz. A második körben forduljunk a lakás felé. Hol nyílik a konyha, merre fut az árnyék, és van-e szélvédett zug az esti olvasáshoz? A terasz használhatóságát a szélessége is meghatározza. Egy hosszú, keskeny sáv papíron tekintélyes alapterületet adhat, miközben egy étkezőasztal már szűkösen fér el rajta.",
        "A nagy üvegfelületek miatt különösen érdekes a második látogatás. Érkezzünk más napszakban, húzzuk be az árnyékolót, és figyeljük meg a szobát csukott, majd nyitott ablak mellett. A tetők fölött más hangok jutnak el hozzánk, mint az utcaszinten. A gépészeti berendezések elhelyezkedését a hálószobából is érdemes ellenőrizni.",
        "Végül járjuk be a hétköznapi útvonalakat. Kövessük végig a bevásárlás útját a bejárattól a konyháig, keressünk helyet a teraszbútor téli tárolására, és nézzük meg, hogyan érhető el lifttel a lakás. Ezekből az apró próbákból kiderül, milyen lenne ott egy átlagos csütörtök este.",
      ],
      [
        "Almost everyone walks straight to the view on a roof terrace. On the second circuit, turn towards the apartment. Where is the kitchen door? Where will the shade fall? Is there a sheltered corner for reading in the evening? Width matters as much as total area. A long ribbon of terrace can look generous on paper and still leave little space around a dining table.",
        "Large windows make a second visit particularly revealing. Return at a different hour, lower the blinds and listen from the bedroom with the windows first closed and then open. Sound travels differently above the rooftops. Take a moment to locate nearby rooftop equipment and listen from the place where the bed would go.",
        "Finish by tracing a few everyday routes. Walk from the building entrance to the kitchen as though carrying groceries. Look for winter storage for outdoor cushions. Check where the lift leaves you in relation to the front door. These small exercises tell you something a skyline photograph never could about an ordinary Thursday evening upstairs.",
      ],
    ),
  },
  {
    slug: "materials-that-age",
    title: bilingual(
      "A felületek második élete",
      "Materials that grow into a room",
    ),
    category: bilingual("Enteriőr", "Interiors"),
    summary: bilingual(
      "Fa, kő és lenvászon ugyanabban a szobában, több évszaknyi használat után.",
      "Timber, stone and linen in the same room, several seasons in.",
    ),
    date: "2026-09-08",
    imageIndex: 2,
    readingMinutes: 2,
    paragraphs: bilingual(
      [
        "A mintalapon minden anyag új. Egy otthonban a tölgy a déli ablak mellett világosodik, a kilincs éle kifényesedik, a lenvászon függöny esése megváltozik. Az anyagválasztás egyik legjobb kérdése ezért egyszerű. Szívesen néznénk ezt a felületet akkor is, ha már látszik rajta a használat?",
        "Egy kőből készült konyhapultot érdemes kézbe vehető mintán megismerni. Nézzük meg oldalról, majd abban a fényben, amelyben reggelizni fogunk. Kérdezzünk rá a felületkezelésre és az ajánlott tisztításra. Egy finoman csiszolt és egy fényesre polírozott darab ugyanabból a kőből egészen máshogy viselkedik a szobában.",
        "Az összhangot sokszor a találkozások teremtik meg. Figyeljük meg a padló és a szegélyléc illesztését, a kő élét a fa mellett, a függöny távolságát a faltól. Egy keskeny árnyékvonal szépen elválasztja a két textúrát. A szemnek kevés, gondosan kidolgozott csomópont is elég ahhoz, hogy nyugodtnak érezze a teret.",
      ],
      [
        "Everything on a sample board is new. In a lived-in room the oak beside a south-facing window lightens, the edge of a handle grows bright and a linen curtain hangs differently after washing. One question makes a good starting point when choosing a finish. Will you enjoy looking at this surface when it begins to show use?",
        "With a stone worktop, start with a sample large enough to hold. Turn it towards the light, then lay it where you expect to have breakfast. Ask how it was finished and how its maker recommends cleaning it. Honed and polished pieces of the same stone can have strikingly different presences within a room.",
        "Much of the harmony lies in the junctions. Look at the skirting against the floor, the timber next to the stone edge and the distance between curtain and wall. A narrow shadow gap can give two different textures just enough separation. A handful of carefully worked details can make even a sparsely furnished room feel settled.",
      ],
    ),
  },
  {
    slug: "two-budapest-mornings",
    title: bilingual("Két reggel, két Budapest", "Two mornings in Budapest"),
    category: bilingual("Helyszínek", "Places"),
    summary: bilingual(
      "Más ritmust ad a napnak egy pesti udvar és egy budai hegyi utca.",
      "A Pest courtyard and a Buda hillside street offer different starts to the day.",
    ),
    date: "2026-08-21",
    imageIndex: 3,
    readingMinutes: 2,
    paragraphs: bilingual(
      [
        "Egy pesti udvari lakás reggelén közelről hallatszanak a ház hangjai. A gangról néhány lépés a lépcsőház, a kapun túl bolt, villamos, kávézó következik. A környéket érdemes úgy bejárni, ahogy majd használjuk. Menjünk el a legközelebbi pékségig, hazafelé pedig próbáljunk ki egy másik útvonalat.",
        "Budán két, térképen közeli utca közt jelentős szintkülönbség lehet. A környék megítéléséhez járjunk fel a megállótól a házig, lehetőleg a szokásos hazaérkezés idején. Figyeljük meg a járda szélességét, a megvilágítást és azt, hogy az utolsó szakaszon mennyire meredek az út.",
        "A választás személyes. Valakinek az esti színházból hazavezető séta jelenti a szabadságot, másnak a kertajtón túli néhány méter zöld. Írjuk fel a hét rendszeresen visszatérő útjait, majd próbáljunk ki közülük kettőt mindkét környéken. A saját tapasztalat pontosabb képet ad bármely kerületi jelzőnél.",
      ],
      [
        "In a Pest courtyard apartment, the house itself supplies the morning soundtrack. A few steps along the open gallery take you to the staircase. Beyond the front gate come shops, a tram stop and a café. Walk the neighbourhood as you would use it. Find a bakery, then take a different route back with breakfast.",
        "In Buda, streets that appear close together on a map can sit at different elevations. Walk uphill from the stop to the house around your usual homecoming hour. Notice the width of the pavement, the street lighting and the gradient on that final stretch. The journey changes character when you walk it carrying a bag.",
        "The choice is personal. For one person, freedom means walking home after the theatre. For another, it means stepping through the kitchen door into a garden. List your regular journeys and try two of them in each neighbourhood. A morning spent this way tells you more about belonging than a district label ever will.",
      ],
    ),
  },
  {
    slug: "preparing-for-a-viewing",
    title: bilingual(
      "A bejárás előtti délután",
      "The afternoon before a viewing",
    ),
    category: bilingual("Útmutató", "Field notes"),
    summary: bilingual(
      "Hogyan hagyjunk teret annak, hogy egy látogató maga fedezze fel a lakást?",
      "Preparing a home so that a visitor can discover its character at their own pace.",
    ),
    date: "2026-08-04",
    imageIndex: 4,
    readingMinutes: 2,
    paragraphs: bilingual(
      [
        "Kezdjük a bejáratnál, és járjuk be a lakást idegen szemmel. A keskeny előszobában hagyjunk helyet két embernek megállni. Tegyük szabaddá az ablakhoz vezető utat, és nyissuk ki azt az ajtót, amely mögött a kert vagy az erkély látható. A látogatónak jól jön néhány másodperc, hogy egy-egy szoba arányait csendben felmérhesse.",
        "Az időpontot igazítsuk a lakás fényéhez. Egy keleti hálószoba reggel mutatja másik arcát, míg a nyugati teraszon késő délután derül ki, mennyi árnyékot ad a pergola. A fotókat ellenőrizzük a valós helyszínen. Ha a képen egy asztal mellett kényelmes közlekedő látszik, a látogatáskor is legyen ott ennyi hely.",
        "Készítsünk elő olvasható alaprajzot és rövid listát az ismert felújításokról. Külön jelöljük azokat az adatokat, amelyeknek még utána kell néznünk. A látogatás végén kérdezzük meg, melyik helyiséget nézné meg újra az érdeklődő. Másodszorra rendszerint már konkrétabb kérdéssel tér vissza.",
      ],
      [
        "Start at the front door and walk through as a newcomer. Leave enough room in a narrow hall for two people to pause. Clear the path to the window and open the door through which a visitor can see the garden or balcony. A few quiet seconds in each room give someone time to understand its proportions.",
        "Choose a viewing time with the light in mind. An east-facing bedroom has a particular character early in the day. Late afternoon shows how much shade the pergola casts on a west terrace. Compare the photographs with what is actually there. If a photograph shows space to pass beside a table, make sure that route is still clear.",
        "Set out a legible floor plan and a short list of documented alterations. Keep a separate note of details that still need checking. At the end, ask which room the visitor would like to see again. On a second look, people often return with a precise question about the place they could imagine using most.",
      ],
    ),
  },
  {
    slug: "balaton-out-of-season",
    title: bilingual("A tó, amikor elcsendesedik", "The lake after summer"),
    category: bilingual("Helyszínek", "Places"),
    summary: bilingual(
      "Egy balatoni otthonról sokat elmond egy novemberi bejárás.",
      "A November visit reveals another side of a home near Lake Balaton.",
    ),
    date: "2026-07-16",
    imageIndex: 5,
    readingMinutes: 2,
    paragraphs: bilingual(
      [
        "A nyári látogatáson a part vonzza a tekintetet. Ősszel feltűnik a ház tájolása, a kert lejtése és az a védett hely, ahol egy vastag pulóverben még le lehet ülni kávézni. Ugyanazt az ingatlant érdemes kétféle időben látni. A szél és a rövidebb délután gyorsan megmutatja, melyik helyiségben esik jól időzni.",
        "Gondoljuk végig az érkezést egy esős péntek estén. Hol parkolunk, hová tesszük a nedves kabátot, és hogyan melegszik fel a nappali? Ha egész éves használatot tervezünk, a fűtés, az árnyékolás és a tárolás kérdéseit ugyanazzal a figyelemmel járjuk körül, mint a víz közelségét.",
        "A környéket gyalog fedezzük fel, a mindennapi úticéloktól indulva. Keressük meg a boltot, a megállót és a nyilvánosan megközelíthető partszakaszt. A panoráma és a vízhez vezető út két külön élmény. Egy jó választásnál mindkettőről tudjuk, mit jelent majd a saját napirendünkben.",
      ],
      [
        "In summer the shoreline draws the eye. In autumn you notice the orientation of the house, the fall of the garden and the sheltered seat where a jumper is enough to enjoy coffee outdoors. Visit under two different sets of conditions if possible. Wind and a shorter afternoon quickly reveal which room invites you to stay.",
        "Imagine arriving on a wet Friday evening. Where do you park, where does the damp coat go and how will the living room warm up? If you plan to use the house throughout the year, give heating, shade and storage the same attention you give to the water. Small practical comforts shape how often you come back.",
        "Explore on foot, starting with the places you would use most. Find the shop, the transport stop and a publicly accessible stretch of shore. A view of the lake and a route to the water offer two different pleasures. Before choosing a home, it helps to know exactly how both fit into your day.",
      ],
    ),
  },
];

export interface Agent {
  id: string;
  slug: string;
  name: string;
  role: Translation<string>;
  bio: Translation<string>;
  specialties: Translation<string[]>;
  languages: Translation<string>;
}

export const agents: Agent[] = [
  {
    id: "ae-001",
    slug: "varga-lilla",
    name: "Varga Lilla",
    role: bilingual("Budai ingatlanok tanácsadója", "Buda residential advisor"),
    bio: bilingual(
      "Lillát a terep és az épület kapcsolata érdekli. A budai házak bejárásakor a kert útvonalaitól a délutáni árnyékig végigveszi azokat a részleteket, amelyek meghatározzák a hétköznapi használatot.",
      "Lilla focuses on how a building meets its site. When walking through a Buda house, she looks at everything from garden routes to afternoon shade to understand how the home works day to day.",
    ),
    specialties: bilingual(
      ["Budai villák", "Kertes családi házak"],
      ["Buda villas", "Garden homes"],
    ),
    languages: bilingual("Magyar, angol", "Hungarian, English"),
  },
  {
    id: "ae-002",
    slug: "fekete-mark",
    name: "Fekete Márk",
    role: bilingual(
      "Belvárosi ingatlanok tanácsadója",
      "City residences advisor",
    ),
    bio: bilingual(
      "Márk szakterülete a belvárosi lakások alaprajza és a régi házak karaktere. Egy bejáráson a lépcsőház arányainak ugyanúgy figyelmet szentel, mint a lakószobák fényének.",
      "Márk specialises in central Budapest apartments and the character of period buildings. On a viewing he pays as much attention to the common stairway as to the light in the principal rooms.",
    ),
    specialties: bilingual(
      ["Nagypolgári lakások", "Tetőtéri rezidenciák"],
      ["Period apartments", "Rooftop residences"],
    ),
    languages: bilingual("Magyar, angol, német", "Hungarian, English, German"),
  },
  {
    id: "ae-003",
    slug: "szabo-nora",
    name: "Szabó Nóra",
    role: bilingual("Balatoni ingatlanok tanácsadója", "Lake Balaton advisor"),
    bio: bilingual(
      "Nóra az évszakok felől közelít a tóparti otthonokhoz. A nyári terasz mellett az őszi megközelítést, a tárolást és a csendesebb hónapok helyi lehetőségeit is végigbeszéli az érdeklődőkkel.",
      "Nóra considers a lakeside home across the seasons. Alongside the summer terrace, she discusses access in autumn, storage and the routines that make quieter months by the lake enjoyable.",
    ),
    specialties: bilingual(
      ["Tóparti házak", "Második otthonok"],
      ["Lakeside houses", "Second homes"],
    ),
    languages: bilingual("Magyar, angol", "Hungarian, English"),
  },
];

export const services = [
  {
    title: bilingual(
      "Prémium ingatlanértékesítés",
      "Selling a distinctive property",
    ),
    summary: bilingual(
      "A felméréstől a megtekintésekig egyetlen szerkesztett bemutatás készül. A hangsúlyt azokra az adottságokra helyezzük, amelyek a helyszínen is érzékelhetők.",
      "From the initial walkthrough to individual viewings, the presentation concentrates on qualities a visitor can experience in person.",
    ),
    steps: bilingual(
      [
        "Személyes bejárás és célmeghatározás",
        "Fotózás, alaprajz és bemutatási terv",
        "Visszajelzések a megtekintések után",
      ],
      [
        "Walkthrough and objectives",
        "Photography, plans and presentation",
        "Feedback after each viewing",
      ],
    ),
    imageIndex: 0,
  },
  {
    title: bilingual(
      "Személyre szabott ingatlankeresés",
      "A considered home search",
    ),
    summary: bilingual(
      "A keresést a napi útvonalak, a fényigény és a térhasználat felől kezdjük. A kiválasztott otthonokat azonos szempontok szerint járjuk be.",
      "We begin with daily journeys, daylight and the way you use a room. Each shortlisted home is then assessed against those same priorities.",
    ),
    steps: bilingual(
      [
        "Igények és kompromisszumok átbeszélése",
        "Szűkített válogatás összeállítása",
        "Közös bejárás és összevetés",
      ],
      [
        "Discuss priorities and trade-offs",
        "Prepare a focused shortlist",
        "Visit and compare",
      ],
    ),
    imageIndex: 1,
  },
  {
    title: bilingual("Értékbecslési konzultáció", "Valuation consultation"),
    summary: bilingual(
      "A tájolást, műszaki állapotot és környezetet együtt tekintjük át. Az egyeztetésen külön kezeljük a dokumentált adatokat és a még ellenőrizendő részleteket.",
      "Orientation, condition and setting are reviewed together. The consultation distinguishes documented characteristics from details that require further investigation.",
    ),
    steps: bilingual(
      [
        "Dokumentumok áttekintése",
        "Állapot és helyszín felmérése",
        "Az árazási szempontok megbeszélése",
      ],
      [
        "Review documentation",
        "Inspect condition and setting",
        "Discuss pricing considerations",
      ],
    ),
    imageIndex: 2,
  },
  {
    title: bilingual(
      "Befektetési célú ingatlankeresés",
      "Investment property search",
    ),
    summary: bilingual(
      "A tervezett használatból indulunk ki. Összevetjük az alaprajzi rugalmasságot, a fenntartás feltételeit és az esetleges felújítási feladatokat.",
      "The intended use sets the brief. We examine layout flexibility, practical maintenance needs and work that a future owner may need to undertake.",
    ),
    steps: bilingual(
      [
        "Használati cél rögzítése",
        "Lehetséges ingatlanok összevetése",
        "További vizsgálatot igénylő kérdések összegzése",
      ],
      [
        "Define the intended use",
        "Compare potential properties",
        "Identify questions for further review",
      ],
    ),
    imageIndex: 3,
  },
  {
    title: bilingual(
      "Nemzetközi ügyfelek támogatása",
      "Support for international clients",
    ),
    summary: bilingual(
      "A kétnyelvű bejárás előtt érthető összefoglalót készítünk az ingatlanról és környékéről. A személyes látogatás idejét a kiválasztott címekhez igazítjuk.",
      "Before a bilingual viewing, we prepare an accessible summary of the property and its neighbourhood. Visits are arranged around the locations on your shortlist.",
    ),
    steps: bilingual(
      [
        "Távoli igényfelmérés",
        "Kétnyelvű válogatás",
        "Személyes bejárási program",
      ],
      [
        "Remote introduction",
        "Bilingual shortlist",
        "An itinerary for in-person viewings",
      ],
    ),
    imageIndex: 4,
  },
];

export const locations = [
  {
    id: "v",
    title: bilingual("Budapest V. kerület", "Budapest District V"),
    summary: bilingual(
      "Dunai rakpartok, belső udvarok és sétatávolságra eső belvárosi terek.",
      "Danube embankments, courtyard buildings and central squares within walking distance.",
    ),
    imageIndex: 3,
  },
  {
    id: "xii",
    title: bilingual("Budapest XII. kerület", "Budapest District XII"),
    summary: bilingual(
      "Hegyvidéki utcák, lombos kertek és a lejtőre komponált villák.",
      "Hillside streets, leafy gardens and villas shaped around the contours of the land.",
    ),
    imageIndex: 0,
  },
  {
    id: "ii",
    title: bilingual("Budapest II. kerület", "Budapest District II"),
    summary: bilingual(
      "Rózsadombi panorámák és családi házak a budai hegyek felé vezető utakon.",
      "Rózsadomb views and family houses along the roads into the Buda Hills.",
    ),
    imageIndex: 4,
  },
  {
    id: "vi",
    title: bilingual("Budapest VI. kerület", "Budapest District VI"),
    summary: bilingual(
      "Andrássy úti homlokzatok, színházak és magas ablakos polgári lakások.",
      "Andrássy Avenue façades, theatres and tall-windowed period apartments.",
    ),
    imageIndex: 2,
  },
  {
    id: "balaton",
    title: bilingual("Balaton és környéke", "Lake Balaton"),
    summary: bilingual(
      "A part menti településektől a szőlőhegyekig más-más arcát mutatja a tó.",
      "From shoreline villages to vineyard hillsides, the lake takes on a different character at every turn.",
    ),
    imageIndex: 5,
  },
];
