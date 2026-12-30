// Svenska AI-söksidor (UTKAST 30 dec 2026): AI SEO-byrå, AEO och GEO under /sv-se/tjanster/.
// Samma upplägg som de engelska sidorna i src/data/aiSearch.js och hreflang till dem.
// Sökord: svenska köpare söker "seo byrå", inte AEO eller GEO (se 06-aeo-geo-competitors-by-market). Konkurrenterna kallar det
// "AI SEO byrå", "GEO", "AI-sök" och "synas i AI-svar". Kunden TechKnight äger "Vad är GEO" och "synlighet i AI-sök", så de
// fraserna används inte som rubriker eller titlar här: det här är tjänstesidor, inte guider.
// Priser som på /sv-se/priser: USD per månad. AI-synlighetsanalysen ingår första månaden i alla paket (Asad, 30 dec 2026).
const INGAR = "ingår första månaden i alla paket, utan extra kostnad";
const UPPDATERAD = "30 december 2026";
const VERKTYG = "Googles AI-översikter och AI-läge, ChatGPT, Gemini, Perplexity och Microsoft Copilot";
const PRIS = "$150 till $1 200+ i månaden";

const fakta = (forsta) => ({
  h2: "Fakta i korthet",
  table: {
    head: ["Fråga", "Svar"],
    rows: [
      forsta,
      ["Vilka AI-tjänster?", VERKTYG],
      ["Första steget", `AI-synlighetsanalys, ${INGAR}`],
      ["Pris per månad", `${PRIS}, efter hur stor sajten är`],
      ["Offert", "Skriftlig offert innan arbetet börjar"],
      ["Garantier", "Inga. Ingen styr vad AI-tjänster svarar"],
    ],
  },
  after: [`Senast uppdaterad: ${UPPDATERAD}.`],
});

const analys = (fokus) => ({
  h2: `Vad ingår i AI-synlighetsanalysen${fokus ? ` för ${fokus}` : ""}?`,
  body: [`Analysen är första steget och ${INGAR}. Den visar var AI-tjänster nämner ert företag i dag, var de nämner era konkurrenter i stället och vad som ska göras först.`],
  bullets: [
    "Vi tar fram de frågor era kunder ställer innan de väljer leverantör, och ni godkänner listan.",
    `Vi ställer frågorna i ${VERKTYG} och noterar om ert företag nämns, citeras eller saknas.`,
    "Vi ser vilka konkurrenter och vilka webbplatser svaren bygger på, till exempel listor, kataloger och recensionssajter.",
    "Vi kontrollerar att sökrobotarna bakom AI-sök kommer åt sajten, bland annat OAI-SearchBot för ChatGPT och Bingbot, som Copilot bygger på.",
    "Vi går igenom schema, sidornas struktur och om företagsnamn och uppgifter stämmer överallt på nätet.",
  ],
  after: ["Ni får en kort rapport på svenska med åtgärderna sorterade efter effekt."],
});

const pris = {
  h2: "Vad kostar det?",
  body: [
    `AI-sök (AEO och GEO) ingår i våra månadspaket för SEO och kostar inget extra. Paketen kostar ${PRIS}, efter hur stor sajten är, och ni får en skriftlig offert innan vi börjar. Se alla paket på sidan [priser](/sv-se/priser).`,
  ],
};

const vem = {
  h2: "Vem gör jobbet?",
  body: ["Asad Amin och Aqsa, som äger byrån, gör arbetet själva. Ni pratar direkt med dem som ändrar era sidor, utan säljare emellan. Läs mer [om oss](/sv-se/om-oss)."],
};

const ingenGaranti = { q: "Kan ni garantera att ChatGPT eller Google nämner vårt företag?", a: "Nej. AI-tjänster bestämmer själva vad de svarar, och svaren ändras från dag till dag. Vi stärker det som AI-tjänsterna bygger på, mäter varje månad och visar siffrorna, men ingen seriös byrå kan garantera att ni nämns." };

const tech = [
  { name: "Search Console", text: "Google-trafik och index" },
  { name: "Analytics 4", text: "Besök från AI-tjänster" },
  { name: "Bing Webmaster", text: "AI-citeringar i Copilot" },
  { name: "Semrush", text: "Sökord och konkurrenter" },
  { name: "ChatGPT", text: "Kontroll av AI-svar" },
  { name: "Perplexity", text: "Kontroll av AI-svar" },
  { name: "Schema.org", text: "Strukturerad data" },
];

const steps = [
  { title: "Analys", text: "Vi ställer era kunders frågor till AI-tjänsterna och ser vem som nämns." },
  { title: "Plan", text: "Vi kommer överens om vilka frågor, sidor och webbplatser vi börjar med." },
  { title: "Arbete varje månad", text: "Sidor, schema, omnämnanden och en rapport där vi kontrollerar svaren igen." },
];

const gemensamt = {
  image: "/img/seo-dashboard.webp",
  heroImage: "/img/seo-dashboard.webp",
  whyImage: "/img/seo-dashboard.webp",
  techTitle: "Vilka verktyg använder vi för AI-sök?",
  techIntro: "Vi mäter i samma verktyg som vi använder för SEO, plus kontroller direkt i AI-tjänsterna.",
  tech,
  whyTitle: "Varför väljer företag oss för AI-sök?",
  why: [
    "Publicerade priser, även för AI-sök.",
    "AI-sök ingår i SEO-paketet, utan tillägg.",
    "Ni pratar direkt med dem som gör jobbet.",
    "Inga köpta länkar och inga falska recensioner.",
    "Inga löften om att AI nämner er, bara ärlig mätning.",
  ],
  stepsTitle: "Hur kommer ni igång?",
  steps,
  alts: [
    { image: "/img/content-writing-workspace.webp", title: "Samma grund som SEO", body: "AI-tjänster bygger sina svar på sidor som sökmotorer kan läsa och lita på. Därför gör vi AI-sök och SEO i samma paket, och samma ändringar hjälper båda." },
    { image: "/img/web-dev-workspace.webp", title: "Vi gör ändringarna själva", body: "Vi bygger webbplatser och gör de tekniska ändringarna själva i WordPress, Shopify och Next.js, så att ni slipper skicka listor vidare till en utvecklare.", reverse: true },
  ],
  primaryCta: { href: "#kontakt", label: "Börja med en AI-synlighetsanalys" },
  formTitle: "Kom igång med en AI-synlighetsanalys",
  formLead: "Skicka er webbadress och vilka tjänster ni vill bli hittade för. Vi svarar inom en arbetsdag med nästa steg och en skriftlig offert.",
  draft: true,
};

const BAS = [
  {
    ...gemensamt,
    slug: "ai-seo",
    name: "AI SEO",
    short: "SEO för både Google och AI-svar: AEO och GEO i samma paket, med AI-analysen inräknad.",
    projectsLabel: "SEO",
    supportTitle: "Hjälp med AI SEO?",
    metaTitle: "AI SEO-byrå: syns i ChatGPT och Googles AI-översikter",
    metaDescription: "AI SEO-byrå för företag som vill nämnas i ChatGPT, Gemini och Googles AI-översikter. SEO, AEO och GEO i samma paket från $150 i månaden.",
    h1: "AI SEO-byrå för företag som vill nämnas i AI-svar",
    tagline: "Bli nämnd när kunderna frågar AI, inte bara rankad i de blå länkarna.",
    intro: `Vi är en AI SEO-byrå som hjälper företag att synas när kunder frågar Google, ChatGPT, Gemini eller Perplexity vem de ska anlita. Varje paket innehåller SEO, AEO och GEO för ${PRIS} och börjar med en AI-synlighetsanalys första månaden.`,
    bullets: [
      "AI-synlighetsanalys första månaden, inräknad i priset.",
      "SEO, AEO och GEO i ett paket, med publicerade priser.",
      "Sidor som börjar med svaret och tydliga fakta som AI kan citera.",
      "Omnämnanden i listor, kataloger och branschsajter, utan köpta länkar.",
      "Månadsrapport om AI-svar och besök från AI-tjänster.",
    ],
    centeredTitle: "SEO och AI-sök på ett ställe",
    centeredBody: "Sökningar i Google och frågor till AI-tjänster hänger ihop. När samma team gör båda blir det inga glapp mellan analys och genomförande.",
    sections: [
      fakta(["Vad gör vi?", "AI SEO: vanlig SEO plus AEO och GEO, i samma paket"]),
      {
        h2: "Vad gör en AI SEO-byrå?",
        body: [
          "AI SEO är sökmotoroptimering för båda sorternas sök: Googles vanliga resultat och svaren som AI-tjänster skriver. Det består av vanlig SEO plus AEO (answer engine optimization) och GEO (generative engine optimization).",
          "Allt fler kunder frågar en AI-tjänst innan de söker, och Google visar en AI-översikt ovanför de vanliga resultaten i många sökningar. Nämner svaret tre av era konkurrenter men inte er, räcker det inte längre att ligga på första sidan.",
          "AI-sök bygger på samma grund som SEO, och därför säljer vi det som en del av vår [SEO-tjänst](/sv-se/tjanster/seo), inte som en egen produkt.",
        ],
      },
      {
        h2: "Vad är skillnaden mellan SEO, AEO och GEO?",
        body: ["Begreppen överlappar och används olika av olika byråer. Så här använder vi dem:"],
        table: {
          head: ["Begrepp", "Mål", "Var det syns"],
          rows: [
            ["SEO", "Ranka era sidor i de vanliga resultaten", "Google och Bing"],
            ["AEO", "Göra er sida till svaret som citeras", "AI-översikter, utvalda utdrag, röstassistenter"],
            ["GEO", "Få AI-tjänster att nämna och rekommendera er", "ChatGPT, Gemini, Perplexity, Copilot, Googles AI-läge"],
          ],
        },
        after: ["Läs mer om [AEO](/sv-se/tjanster/aeo) och om hur vi arbetar som [GEO-byrå](/sv-se/tjanster/geo)."],
      },
      {
        h2: "Vad ingår i vårt arbete med AI SEO?",
        bullets: [
          "AI-synlighetsanalys: vilka företag AI-tjänster nämner för era kunders frågor i dag.",
          "Sökrobotar och indexering: Google, Bing och AI-sökens robotar kommer åt era sidor.",
          "Sidor som börjar med svaret, med tydliga fakta som AI kan citera.",
          "FAQ och schema (Service, FAQPage och Organization) som stämmer med det som syns på sidan.",
          "Samma företagsnamn, tjänster och kontaktuppgifter på sajten och i alla profiler.",
          "Omnämnanden i listor, kataloger och branschsajter, utan köpta länkar.",
          "Månadsrapport där vi kontrollerar AI-svaren igen och visar besök från AI-tjänster i Analytics.",
        ],
      },
      analys(),
      {
        h2: "Hur väljer AI-tjänster vilka företag de nämner?",
        body: ["Ingen AI-tjänst publicerar en fullständig lista, men deras egna guider och stora studier pekar åt samma håll:"],
        bullets: [
          "Google skriver att AI-översikter och AI-läget bygger på samma index och samma grunder som vanlig sökning.",
          "OpenAI skriver att en sajt måste släppa in OAI-SearchBot för att kunna synas i ChatGPT:s sökresultat.",
          "En studie från Ahrefs av 75 000 varumärken (2025) visade att omnämnanden på nätet hängde ihop med synlighet i AI-översikter mer än bakåtlänkar gjorde.",
          "Ahrefs visade också att 44 procent av AI-citeringarna kommer från den första tredjedelen av en sida. Därför lägger vi svaret först.",
        ],
      },
      pris,
      vem,
    ],
    faq: [
      { q: "Vad är AI SEO?", a: "Sökmotoroptimering för både Googles vanliga resultat och svaren som AI-tjänster skriver. Det består av vanlig SEO plus AEO och GEO." },
      { q: "Vad kostar AI SEO?", a: `AI-sök ingår i våra SEO-paket, som kostar ${PRIS} efter sajtens storlek. AI-synlighetsanalysen ${INGAR}.` },
      ingenGaranti,
      { q: "Hur lång tid tar det?", a: "Ändringar på era egna sidor kan synas när sökmotorerna har läst om dem, ofta inom några veckor. Omnämnanden på andra sajter tar oftast några månader." },
      { q: "Behöver vi en llms.txt-fil?", a: "Google skriver att llms.txt inte påverkar Google-sök eller dess AI-funktioner. Den skadar inte, men vi säljer den inte som en lösning." },
      { q: "Påverkar AI SEO våra vanliga placeringar?", a: "Ja, positivt om något. Arbetet bygger på samma grund som SEO, så samma ändringar hjälper båda." },
    ],
  },
  {
    ...gemensamt,
    slug: "aeo",
    name: "AEO",
    short: "Answer engine optimization: gör era sidor till svaret som Google och AI-tjänster citerar.",
    projectsLabel: "SEO",
    supportTitle: "Hjälp med AEO?",
    metaTitle: "AEO-tjänster: bli svaret i AI-översikter och ChatGPT",
    metaDescription: "AEO för företag: vi gör era sidor till svaret som Googles AI-översikter och ChatGPT citerar. Analys ingår, paket från $150 i månaden.",
    h1: "AEO: bli svaret som Google och AI-tjänster citerar",
    tagline: "Gör er sida till svaret, inte bara ett av tio blå länkar.",
    intro: `AEO (answer engine optimization) betyder att era sidor skrivs och märks upp så att Googles AI-översikter, utvalda utdrag och AI-tjänster som ChatGPT väljer just ert svar. Vi skriver om era viktigaste sidor med svaret först, lägger till tydliga fakta och frågor, och följer upp vilka frågor som nu citerar er. AEO ingår i alla paket för ${PRIS}.`,
    bullets: [
      "Sidor som börjar med ett direkt svar som AI kan citera.",
      "Faktaruta och FAQ med schema som stämmer med sidan.",
      "Frågeanalys i Google och i AI-tjänster.",
      "AI-analys första månaden, sedan paket med publicerade priser.",
      "Inga garantier, bara ärlig mätning varje månad.",
    ],
    centeredTitle: "Svaret först, detaljerna sedan",
    centeredBody: "AI-tjänster och Googles utdrag lyfter ett stycke, inte en hel sida. Det stycke som svarar direkt och går att förstå på egen hand har störst chans att väljas.",
    sections: [
      fakta(["Vad är AEO?", "Att göra er sida till svaret som AI-tjänster och Google citerar"]),
      {
        h2: "Vad är AEO, och vad gör vi i praktiken?",
        body: [
          "AEO (answer engine optimization) är arbetet med att göra era sidor till det svar som Googles AI-översikter, utvalda utdrag, Andra frågar också, röstassistenter och AI-tjänster väljer och citerar.",
          "I praktiken skriver vi om era viktigaste sidor så att varje avsnitt börjar med ett kort svar, med frågan som rubrik och tydliga fakta under. AEO är en del av [AI SEO](/sv-se/tjanster/ai-seo). Den andra delen, [GEO](/sv-se/tjanster/geo), handlar om att AI-tjänster ska nämna ert företag vid namn.",
        ],
      },
      {
        h2: "Vad ingår i våra AEO-tjänster?",
        bullets: [
          "Frågeanalys: frågorna era kunder ställer i Google, i Andra frågar också, i forum och i AI-tjänster.",
          "Omskrivningar med svaret först: varje viktigt avsnitt börjar med en eller två meningar som svarar.",
          "En faktaruta högt upp på tjänste- och prissidor, med synligt uppdateringsdatum.",
          "FAQ med korta, fullständiga svar och FAQPage-schema som stämmer med sidan.",
          "Service-, Organization- och Breadcrumb-schema som hänger ihop.",
          "Format för utvalda utdrag där de passar: korta definitioner, steg, tabeller och listor.",
          "Uppföljning av vilka frågor som nu visar er sida i AI-översikter, utdrag och AI-svar.",
        ],
      },
      {
        h2: "Varför citeras sidor som börjar med svaret oftare?",
        body: [
          "En studie från Ahrefs visade att 44 procent av AI-citeringarna kommer från den första tredjedelen av en sida. Microsofts Bing-team skrev 2026 att AI-svar behöver tydliga fakta som går att belägga, och att inaktuella fakta leder direkt till felaktiga svar. Därför lägger vi svaret och de viktigaste fakta först och håller dem uppdaterade.",
          "Google rekommenderar att man skriver för människor och inte delar upp sidor i små bitar för AI. Vi förbättrar därför riktiga sidor i stället för att publicera mängder av tunna frågesidor.",
        ],
      },
      analys("AEO"),
      pris,
      vem,
    ],
    faq: [
      { q: "Vad är AEO?", a: "Answer engine optimization: arbetet med att göra era sidor till det svar som Googles AI-översikter, utvalda utdrag och AI-tjänster väljer och citerar." },
      { q: "Är AEO samma sak som GEO?", a: "De överlappar. AEO handlar om att er sida citeras som svaret. GEO handlar om att AI-tjänster som ChatGPT nämner och rekommenderar ert företag. Vi gör båda i samma paket." },
      { q: "Vad kostar AEO?", a: `AEO ingår i våra SEO-paket, som kostar ${PRIS} efter sajtens storlek. AI-synlighetsanalysen ${INGAR}.` },
      ingenGaranti,
      { q: "Hjälper FAQ-schema fortfarande?", a: "Google visar FAQ-utdrag bara för ett fåtal sajter, men frågorna och svaren på sidan hjälper ändå sökmotorer och AI-tjänster att förstå den. Vi lägger bara till schema som stämmer med texten på sidan." },
      { q: "Hur snart syns det?", a: "Omskrivna sidor kan plockas upp när de har lästs om, ofta inom några veckor. Vissa frågor tar längre tid, och en del svar bygger på andra sajter, därför arbetar vi också med omnämnanden." },
    ],
  },
  {
    ...gemensamt,
    slug: "geo",
    name: "GEO",
    short: "Generative engine optimization: få ChatGPT, Gemini och Perplexity att nämna och rekommendera ert företag.",
    projectsLabel: "SEO",
    supportTitle: "Hjälp med GEO?",
    metaTitle: "GEO-byrå: bli rekommenderad av ChatGPT och Perplexity",
    metaDescription: "GEO-byrå för företag som vill nämnas i ChatGPT, Gemini, Perplexity och Googles AI-läge. Analys ingår, paket från $150 i månaden.",
    h1: "GEO-byrå: få AI-tjänster att rekommendera ert företag",
    tagline: "Bli nämnd och rekommenderad när kunderna frågar AI.",
    intro: `Vi är en GEO-byrå som hjälper företag att nämnas i ChatGPT, Gemini, Perplexity och Googles AI-läge. Vi gör era företagsuppgifter tydliga på sajten, ser till att ni nämns på de webbplatser som AI-tjänsterna litar på, och kontrollerar varje månad vem AI rekommenderar för era kunders frågor. GEO ingår i alla paket för ${PRIS}.`,
    bullets: [
      "Analys av vad AI-tjänster säger om er i dag, inräknad första månaden.",
      "Tydliga och enhetliga företagsuppgifter på sajten och i profiler.",
      "Omnämnanden i listor, kataloger och branschsajter, utan köpta länkar.",
      "AI-robotar insläppta och Bing uppdaterad.",
      "Månadsuppföljning av vem AI-tjänster nämner för era kunders frågor.",
    ],
    centeredTitle: "Er sajt och det andra säger om er",
    centeredBody: "AI-tjänster bygger sina svar både på er egen sajt och på vad andra webbplatser skriver om er. GEO handlar om båda.",
    sections: [
      fakta(["Vad är GEO?", "Att få AI-tjänster att nämna och rekommendera ert företag"]),
      {
        h2: "Vad gör en GEO-byrå?",
        body: [
          "GEO (generative engine optimization) är arbetet med att få ert företag nämnt, citerat och rekommenderat i svar som AI-tjänster skriver, som ChatGPT, Gemini, Perplexity, Microsoft Copilot och Googles AI-läge.",
          "En GEO-byrå arbetar med två saker: vad er egen sajt säger om företaget och vad andra webbplatser säger om det. AI-tjänster bygger sina svar på båda, och de rekommenderar gärna företag som många trovärdiga källor beskriver på samma sätt.",
          "GEO är en del av [AI SEO](/sv-se/tjanster/ai-seo). Den andra delen, [AEO](/sv-se/tjanster/aeo), handlar om att er sida citeras som svaret.",
        ],
      },
      {
        h2: "Vad ingår i vårt GEO-arbete?",
        bullets: [
          "Frågeanalys: frågorna kunder ställer till AI-tjänster när de jämför leverantörer i er bransch.",
          "Ett tydligt företag: samma namn, beskrivning, tjänster och kontaktuppgifter på sajten och i alla profiler.",
          "Organization- och Person-schema kopplat till LinkedIn och andra profiler.",
          "Omnämnanden i \"bästa\"-listor, kataloger, branschsajter och recensionssajter som AI-svar bygger på.",
          "Sökrobotar: OAI-SearchBot, PerplexityBot, Googlebot och Bingbot insläppta, och nya sidor skickas till Bing med IndexNow.",
          "Tydliga fakta och siffror med källor på era viktigaste sidor, med synligt uppdateringsdatum.",
          "Månadsrapport: samma frågor kontrolleras igen, vem som nämns och besök från AI-tjänster i Analytics.",
        ],
      },
      {
        h2: "Varför spelar omnämnanden på andra sajter roll?",
        body: [
          "En studie från Ahrefs av 75 000 varumärken (2025) visade att hur ofta ett varumärke nämns på nätet hängde ihop med synlighet i Googles AI-översikter mer än något annat de testade, och mycket mer än bakåtlänkar.",
          "En studie från Analyze AI (2026) av över 115 000 citeringar visade att ChatGPT främst hämtade källor från företagens egna sajter, medan Perplexity och Googles AI-läge oftare byggde på listor, jämförelser, recensioner och redaktionella sajter. GEO behöver därför både en stark sajt och ett företag som andra skriver om.",
          "Vi skaffar omnämnanden genom att be relevanta listor och kataloger att ta med er och genom att hålla era profiler korrekta. Vi köper inga länkar och skriver inga falska recensioner.",
        ],
      },
      {
        h2: "Hur mäter vi GEO?",
        bullets: [
          "Samma kundfrågor kontrolleras i varje AI-tjänst varje månad: nämns ni, citeras ni eller saknas ni, och vem nämns i stället.",
          "Besök från AI-tjänster i Google Analytics 4, bland annat från ChatGPT-länkar som har utm_source=chatgpt.com.",
          "Rapporten AI Performance i Bing Webmaster Tools, som visar hur ofta Copilot och Bings AI-svar citerar era sidor.",
          "Search Console för de vanliga Google-resultat som AI-översikterna bygger på.",
        ],
      },
      analys("GEO"),
      pris,
      vem,
    ],
    faq: [
      { q: "Vad gör en GEO-byrå?", a: "Den hjälper företag att nämnas, citeras och rekommenderas i svar från AI-tjänster som ChatGPT, Gemini och Perplexity, genom arbete både på den egna sajten och på andra webbplatser." },
      { q: "Ersätter GEO vanlig SEO?", a: "Nej. AI-tjänster bygger på sidor som sökmotorer kan läsa och lita på, så GEO bygger på SEO." },
      { q: "Vad kostar GEO?", a: `GEO ingår i våra SEO-paket, som kostar ${PRIS} efter sajtens storlek. AI-synlighetsanalysen ${INGAR}.` },
      ingenGaranti,
      { q: "Hur får vi ChatGPT att rekommendera oss?", a: "Se till att ChatGPT:s sökrobot (OAI-SearchBot) kommer åt sajten, beskriv era tjänster och fakta tydligt på era egna sidor, och se till att ni nämns i de listor, kataloger och recensionssajter som dyker upp för er bransch." },
      { q: "Hur lång tid tar GEO?", a: "Ändringar på er egen sajt kan plockas upp inom några veckor. Omnämnanden på andra sajter tar oftast några månader att bygga upp och att synas i AI-svar." },
    ],
  },
];

// Avsnitt som de bästa sidorna har och som saknades (SERP-genomgång 30 dec 2026).
const tecken = (aeo) => ({
  h2: aeo ? "Saknas era sidor i AI-svaren?" : "Saknas ert företag i AI-svaren?",
  body: ["Det här är de vanligaste tecknen på att ett företag inte syns i AI-sök:"],
  bullets: [
    "AI-tjänster nämner tre konkurrenter när någon frågar efter en leverantör som er, men inte er.",
    "Ni ligger på första sidan, men AI-översikten ovanför resultaten citerar en annan sajt.",
    "ChatGPT eller Gemini har fel om era tjänster, priser eller var ni finns.",
    "Placeringarna står still medan klicken från Google minskar.",
    "Era viktigaste sidor saknas i Bing, som Microsoft Copilot bygger på.",
    "Er robots.txt eller brandvägg stänger ute sökrobotarna som AI-sök använder.",
  ],
  after: ["Känner ni igen två eller fler av punkterna är AI-synlighetsanalysen rätt första steg."],
});

const plattformar = {
  h2: "Vilka AI-tjänster optimerar ni för?",
  body: ["Varje AI-tjänst hittar sina källor på sitt sätt, så kontrollerna skiljer sig åt:"],
  table: {
    head: ["AI-tjänst", "Var svaren kommer ifrån", "Det vi kontrollerar"],
    rows: [
      ["Googles AI-översikter och AI-läge", "Googles eget index", "Indexering, utdrag och sidor som svarar direkt"],
      ["Gemini", "Google-sök", "Samma Google-grund och tydliga fakta om er"],
      ["ChatGPT-sök", "Sidor som OpenAI:s OAI-SearchBot kan läsa", "Robotåtkomst, tydliga fakta och omnämnanden"],
      ["Perplexity", "Sidor som PerplexityBot kan läsa, ofta listor och recensioner", "Robotåtkomst och omnämnanden i listor"],
      ["Microsoft Copilot", "Bings index", "Bing Webmaster Tools, indexering och IndexNow"],
    ],
  },
  after: ["Ni behöver inte olika texter för varje AI-tjänst. Tydliga sidor, öppen robotåtkomst och ett företag som andra nämner fungerar i alla."],
};

const matning = {
  h2: "Hur mäter ni synlighet i AI-svar?",
  bullets: [
    "Samma kundfrågor kontrolleras i varje AI-tjänst varje månad: nämns ni, citeras ni eller saknas ni.",
    "Besök från AI-tjänster i Google Analytics 4, bland annat ChatGPT-länkar med utm_source=chatgpt.com.",
    "Rapporten AI Performance i Bing Webmaster Tools, som visar hur ofta Copilot citerar era sidor.",
    "Search Console för de Google-resultat som AI-översikterna bygger på.",
  ],
  after: ["AI-svar ändras från dag till dag, så vi bedömer utvecklingen över flera månader."],
};

const valja = (vad) => ({
  h2: `Hur väljer ni ${vad}?`,
  body: ["Ställ de här frågorna innan ni skriver på. Det är samma frågor vi själva vill att våra kunder ställer:"],
  bullets: [
    "Visar byrån de faktiska frågorna och AI-svaren, och inte bara ett betyg?",
    "Lovar byrån förstaplatsen i ChatGPT eller Google? Det kan ingen, så se en garanti som en varningssignal.",
    "Gör byrån ändringarna på er sajt, eller skickar den bara en rapport?",
    "Är priserna publicerade, och kostar AI-sök extra ovanpå SEO?",
    "Hur skaffar byrån omnämnanden? Köpta länkar och falska recensioner kan skada er.",
    "Vem gör jobbet, och kan ni prata direkt med dem?",
  ],
});

const MER_FAQ = {
  "ai-seo": [
    { q: "Våra klick från Google minskade när AI-översikterna kom. Kan AI SEO hjälpa?", a: "AI SEO kan göra er till källan som AI-översikten citerar, vilket ger tillbaka en del besök och visar ert namn för köparna. Vi följer både klick och AI-omnämnanden." },
    { q: "Vilka AI-tjänster optimerar ni för?", a: "Googles AI-översikter och AI-läge, ChatGPT, Gemini, Perplexity och Microsoft Copilot." },
  ],
  aeo: [
    { q: "Behöver vi nya texter för AEO?", a: "Oftast inte till en början. AEO-arbetet skriver om de tjänste-, pris- och FAQ-sidor ni redan har så att de svarar direkt. Nya sidor kommer bara där kunderna frågar något som ingen sida svarar på." },
    { q: "Skadar AEO våra placeringar i Google?", a: "Nej. Sidor som svarar direkt och har tydliga rubriker är det Google rekommenderar för läsare också, så samma ändringar hjälper vanlig SEO." },
  ],
  geo: [
    { q: "Kan ni ta reda på varför AI-tjänster utelämnar oss eller har fel om oss?", a: "Ja. Analysen visar vilka källor AI-svaren bygger på och var era uppgifter saknas eller är inaktuella, och det löpande arbetet rättar det vi kan påverka." },
    { q: "Vilka AI-tjänster optimerar ni för?", a: "Googles AI-översikter och AI-läge, ChatGPT, Gemini, Perplexity och Microsoft Copilot." },
  ],
};

const VALJ = { "ai-seo": "en AI SEO-byrå", aeo: "en byrå för AEO", geo: "en GEO-byrå" };

// Schema utöver ServiceView: en WebPage med dateModified och koppling till Service och organisationen.
function extraSchema(path, { absoluteUrl, SITE }) {
  const url = absoluteUrl(path);
  return [{
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: this.metaTitle,
    description: this.metaDescription,
    inLanguage: "sv-SE",
    dateModified: "2026-12-30",
    isPartOf: { "@id": `${SITE.url}/#website` },
    primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(this.heroImage), caption: "Illustration av en SEO-panel med organisk trafik, sökordsplaceringar och toppsökord" },
    publisher: { "@id": `${SITE.url}/#organization` },
  }];
}

export const AI_SV_SERVICES = BAS.map((s) => {
  const secs = [...s.sections];
  secs.splice(2, 0, tecken(s.slug === "aeo"));
  const at = secs.findIndex((x) => x.h2.startsWith("Vad ingår i AI-synlighetsanalysen"));
  secs.splice(at, 0, plattformar);
  if (s.slug !== "geo") secs.splice(at + 2, 0, matning);
  secs.push(valja(VALJ[s.slug]));
  return { ...s, sections: secs, faq: [...s.faq, ...MER_FAQ[s.slug]], extraSchema };
});
