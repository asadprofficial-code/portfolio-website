import { SV_ARTICLES } from "@/data/svArticles";
import { isLive } from "@/lib/publish";
// Guider (informativa sidor). Svaret först, rubriker som frågor och länkar till tjänstesidorna.
export const GUIDES = [
  {
    slug: "sokmotoroptimering",
    name: "Sökmotoroptimering",
    metaTitle: "Vad är sökmotoroptimering? Guide till effektiv SEO",
    metaDescription:
      "Vad är sökmotoroptimering och hur fungerar det? Guide till SEO för företag: teknik, innehåll, länkar, lokal SEO och hur man gör en analys.",
    h1: "Vad är sökmotoroptimering (SEO)?",
    tagline: "En guide för företagare som vill förstå hur man syns på Google, och vad som faktiskt gör skillnad.",
    published: "2026-12-23",
    heroImage: "/img/seo-dashboard.webp",
    ctaTitle: "Vill ni ha hjälp med SEO?",
    answer:
      "Sökmotoroptimering, eller SEO, är arbetet med att få en webbplats att synas högre i Googles vanliga sökresultat utan att betala för annonser. Det handlar om tre saker: att Google kan läsa sajten, att sidorna svarar bättre på sökningen än konkurrenternas, och att andra webbplatser litar på er.",
    sections: [
      {
        h2: "Vad betyder SEO?",
        body: [
          "SEO står för search engine optimization, på svenska sökmotoroptimering. Det används om allt som görs på och utanför en webbplats för att den ska få fler besök från sökmotorer som Google och Bing.",
          "SEO skiljer sig från sökannonsering. En annons syns bara så länge ni betalar för varje klick. En sida som rankar tack vare SEO kan ge besök i flera år utan att varje besök kostar pengar.",
        ],
      },
      {
        h2: "Varför är sökmotoroptimering viktigt för företag?",
        body: [
          "När någon söker efter en tjänst eller produkt har personen redan ett behov. Det gör besök från Google mer värdefulla än de flesta andra besök, eftersom kunden letar efter det ni säljer just nu.",
          "De flesta klick går till de första resultaten på sidan. Ett företag som inte syns på första sidan för sina viktigaste sökningar får sällan besök därifrån, hur bra tjänsten än är.",
        ],
      },
      {
        h2: "Hur fungerar Googles sökresultat?",
        body: ["Google går igenom tre steg innan en sida kan visas i sökresultaten:"],
        ordered: true,
        bullets: [
          "Genomsökning: Googles robot hittar sidan genom länkar och sitemaps och läser innehållet.",
          "Indexering: sidan sparas i Googles index, om den går att läsa och inte är blockerad eller en kopia av en annan sida.",
          "Rankning: när någon söker väljer Google de sidor i indexet som bäst svarar på sökningen och sorterar dem.",
        ],
        after: [
          "En sida som inte är indexerad kan aldrig ranka. Därför börjar varje SEO-analys med att kontrollera indexeringen i Google Search Console.",
        ],
      },
      {
        h2: "Vilka delar består SEO av?",
        body: ["Sökmotoroptimering brukar delas in i fyra delar som behöver fungera tillsammans:"],
        table: {
          head: ["Del", "Vad det handlar om", "Exempel"],
          rows: [
            ["Teknisk SEO", "Att Google kan läsa och förstå sajten", "Laddtid, mobilanpassning, sitemap, omdirigeringar"],
            ["Innehåll", "Att sidorna svarar på det kunderna söker efter", "Tjänstesidor, produkttexter, guider, rubriker"],
            ["Länkar", "Att andra webbplatser hänvisar till er", "Omnämnanden, samarbeten, branschkataloger"],
            ["Lokal SEO", "Att synas i kartan och i lokala sökningar", "Google Företagsprofil, omdömen, ortssidor"],
          ],
        },
        after: [
          "Läs mer om hur vi arbetar med alla fyra delarna på sidan om vår [SEO-tjänst](/sv-se/tjanster/seo), och om lokal SEO på sidorna om [SEO i Göteborg](/sv-se/seo-byra-goteborg) och [SEO i Stockholm](/sv-se/seo-byra-stockholm).",
        ],
      },
      {
        h2: "Hur gör man en analys av sökmotoroptimering?",
        body: ["En SEO-analys visar var sajten står i dag och vad som ska göras först. Så här går den till:"],
        ordered: true,
        bullets: [
          "Kontrollera indexeringen i Search Console: vilka sidor Google har hittat och vilka som saknas.",
          "Mät laddtid och Core Web Vitals i PageSpeed Insights, särskilt på mobil.",
          "Ta reda på vilka sökord sajten redan syns för och vilka sökord kunderna faktiskt använder.",
          "Jämför era sidor med de sidor som rankar högst i dag: innehåll, rubriker och vad de svarar på.",
          "Gå igenom titlar, metabeskrivningar, rubriker och interna länkar.",
          "Se vilka webbplatser som länkar till er och till konkurrenterna.",
          "Samla allt i en åtgärdslista, sorterad efter effekt och arbetsinsats.",
        ],
        after: ["Vill ni ha hjälp kan ni beställa en [gratis SEO-check](/sv-se/tjanster/seo-analys), så skickar vi de viktigaste förbättringarna för er sajt."],
      },
      {
        h2: "Vad är effektiv sökmotoroptimering?",
        body: [
          "Effektiv sökmotoroptimering betyder att lägga tiden där den ger mest. För de flesta småföretag är det inte fler blogginlägg eller fler länkar, utan några få saker gjorda ordentligt.",
          "Ordningen som brukar ge mest effekt:",
        ],
        ordered: true,
        bullets: [
          "Rätta tekniska fel som hindrar Google från att läsa viktiga sidor.",
          "Ge varje tjänst eller produktkategori en egen sida med ett tydligt sökord.",
          "Skriv sidor som svarar på kundens frågor direkt, med pris, arbetssätt och exempel.",
          "Gör Google Företagsprofilen komplett om ni har lokala kunder.",
          "Skaffa omnämnanden från webbplatser som är relevanta för er bransch eller ort.",
        ],
      },
      {
        h2: "Hur lång tid tar sökmotoroptimering?",
        body: [
          "Tekniska rättningar kan ge effekt efter några veckor, när Google har läst om sidorna. Nya sidor och texter tar oftast några månader att nå sin plats. I branscher med hård konkurrens kan det ta längre tid.",
          "SEO är inte ett engångsjobb. Konkurrenterna fortsätter att förbättra sina sidor och Google ändrar hur sökresultaten ser ut, så arbetet behöver följas upp löpande.",
        ],
      },
      {
        h2: "Kan man göra SEO själv?",
        body: [
          "Ja, mycket går att göra själv. Google Search Console och PageSpeed Insights är gratis, och de flesta publiceringsverktyg låter er ändra titlar, metabeskrivningar och rubriker.",
          "Det som är svårare att göra själv är att välja rätt sökord, rätta tekniska fel och veta vad som ska prioriteras. Många börjar själva och tar hjälp när de vill växa snabbare.",
        ],
      },
      {
        h2: "Vad är skillnaden mellan SEO och Google Ads?",
        body: [
          "Google Ads ger synlighet direkt, men ni betalar för varje klick och synligheten försvinner när annonserna stängs av. SEO tar längre tid att bygga upp, men besöken kostar inte per klick och fortsätter så länge sidan rankar.",
          "Många företag använder båda: annonser för att få besök direkt och testa vilka sökord som ger kunder, och SEO för att bygga synlighet som håller över tid.",
        ],
      },
      {
        h2: "Hur syns man i AI-sök som Google AI Overviews och ChatGPT?",
        body: [
          "AI-tjänster hämtar sina svar från webbsidor som redan rankar och som är lätta att citera. Samma grund som för vanlig SEO gäller därför: sidor som Google kan läsa och som svarar tydligt på frågan.",
          "Det hjälper att börja varje avsnitt med ett kort, direkt svar, att använda frågor som rubriker och att skriva fakta som går att kontrollera, som priser, tider och steg.",
        ],
        after: ["Stöter du på ord du inte känner igen? Se vår [SEO-ordlista](/sv-se/ordlista)."],
      },
    ],
    faq: [
      { q: "Vad är sökmotoroptimering?", a: "Sökmotoroptimering, SEO, är arbetet med att få en webbplats att synas högre i Googles vanliga sökresultat utan att betala för annonser." },
      { q: "Vad betyder SEO?", a: "SEO står för search engine optimization, på svenska sökmotoroptimering." },
      { q: "Hur lång tid tar det innan SEO ger resultat?", a: "Tekniska rättningar kan märkas efter några veckor, medan nya sidor och texter oftast tar några månader." },
      { q: "Vad kostar sökmotoroptimering?", a: "Månadsavtal hos svenska SEO-byråer ligger ofta mellan 3 000 och 15 000 kr i månaden eller mer. Mycket av grundarbetet kan också göras själv med gratis verktyg." },
      { q: "Vilka verktyg behövs för SEO?", a: "Google Search Console och PageSpeed Insights är gratis och räcker långt. Betalverktyg som Semrush och Ahrefs hjälper med sökord och konkurrenter." },
      { q: "Är SEO bättre än Google Ads?", a: "De fyller olika behov. Annonser ger besök direkt, medan SEO bygger synlighet som håller över tid utan kostnad per klick." },
      { q: "Behöver ett litet företag SEO?", a: "Ja, om kunderna söker på Google efter det ni säljer. Ett litet företag vinner ofta på smala sökord, som en tjänst på en viss ort." },
    ],
  },
  {
    slug: "bygga-hemsida-foretag",
    name: "Bygga hemsida för företag",
    metaTitle: "Bygga hemsida för företag: guide steg för steg",
    metaDescription:
      "Så bygger du en hemsida för ditt företag: vad du behöver, hemsidebyggare, WordPress eller webbyrå, vilka sidor som behövs och hur sajten syns på Google.",
    h1: "Hur bygger man en hemsida för sitt företag?",
    tagline: "En guide för företagare som ska bygga sin första hemsida eller göra om den gamla.",
    published: "2026-12-23",
    heroImage: "/img/web-dev-workspace.webp",
    ctaTitle: "Vill ni ha hjälp att bygga hemsidan?",
    answer:
      "För att bygga en hemsida för ett företag behöver du ett domännamn, ett verktyg att bygga i och innehåll: texter om vad ni gör, bilder och kontaktuppgifter. Du kan bygga själv i en hemsidebyggare eller WordPress, eller anlita en webbyrå. Det viktigaste är att sajten visar vad ni erbjuder, fungerar på mobilen och är byggd så att Google kan hitta den.",
    sections: [
      {
        h2: "Vad behöver du innan du bygger hemsidan?",
        body: ["Samla det här innan du börjar, så går bygget mycket snabbare:"],
        bullets: [
          "Ett domännamn, helst samma som företagsnamnet och med .se om ni säljer i Sverige.",
          "Ett tydligt mål: ska hemsidan ge samtal, bokningar, offertförfrågningar eller köp?",
          "En lista över era tjänster eller produkter, med en kort beskrivning av var och en.",
          "Logotyp, färger och egna bilder från verksamheten.",
          "Kontaktuppgifter, öppettider och de orter där ni tar uppdrag.",
          "Några exempel på hemsidor som du gillar, och varför.",
        ],
      },
      {
        h2: "Ska du använda en hemsidebyggare, WordPress eller en webbyrå?",
        body: [
          "En hemsidebyggare som Wix eller Webnode är snabbast att komma igång med och kostar från några hundralappar i månaden, men du är begränsad till verktygets funktioner. WordPress är gratis att använda och mycket flexibelt, men domän och webbhotell köps separat och sajten behöver uppdateras löpande.",
          "En webbyrå tar mest betalt men gör jobbet åt dig och bygger in SEO från början. Valet beror på hur mycket tid du har, hur mycket sajten ska klara och hur viktig den är för att få kunder. Läs mer om skillnaderna på sidan om [hemsida för företag](/sv-se/tjanster/webbdesign).",
        ],
      },
      {
        h2: "Hur bygger man en hemsida steg för steg?",
        body: ["Oavsett verktyg följer bygget ungefär samma steg:"],
        ordered: true,
        bullets: [
          "Registrera domänen och välj verktyg eller webbhotell.",
          "Planera sidorna: startsida, en sida per tjänst, om oss och kontakt.",
          "Skriv texterna, med det kunderna söker efter som rubriker.",
          "Välj ett tema eller en design som är lätt att läsa på mobilen.",
          "Lägg in texter, bilder och kontaktformulär.",
          "Fyll i titel och metabeskrivning för varje sida.",
          "Testa sajten på mobil och dator, och kontrollera att formulären fungerar.",
          "Publicera, anslut Google Search Console och skicka in sitemap.",
        ],
      },
      {
        h2: "Vilka sidor ska en hemsida för företag ha?",
        body: ["De flesta småföretag klarar sig långt med de här sidorna:"],
        bullets: [
          "Startsida som på några sekunder visar vad ni gör, för vem och var.",
          "En egen sida för varje tjänst eller produktkategori.",
          "Om oss, med vilka ni är och varför kunden kan lita på er.",
          "Referenser eller exempel på tidigare jobb.",
          "Kontakt, med formulär, telefon, adress och öppettider.",
          "Integritetspolicy som beskriver hur ni hanterar personuppgifter.",
        ],
        after: ["Fler sidor kan läggas till när verksamheten växer, till exempel egna sidor för orter där ni har många uppdrag."],
      },
      {
        h2: "Hur skriver man texter som både säljer och syns på Google?",
        body: [
          "Börja varje sida med det viktigaste: vad ni erbjuder och vad kunden ska göra härnäst. Använd samma ord som kunderna använder när de söker, till exempel ”badrumsrenovering” i stället för ”våtrumsentreprenad” om det är det folk skriver.",
          "Skriv rubriker som svarar på frågor kunden har, som vad det kostar, hur lång tid det tar och hur det går till. Ge varje sida ett eget huvudsökord, så att två sidor inte konkurrerar om samma sökning.",
        ],
      },
      {
        h2: "Vilka regler gäller för en företagshemsida?",
        body: ["Några regler gäller nästan alla svenska företag som har en hemsida:"],
        bullets: [
          "GDPR: beskriv i en integritetspolicy vilka personuppgifter ni samlar in, till exempel via kontaktformuläret, och varför.",
          "Cookies: be om samtycke innan ni sätter cookies som inte är nödvändiga, till exempel för statistik och annonser.",
          "Tillgänglighet: sedan juni 2025 gäller krav på tillgänglighet för många e-handlar och digitala tjänster till konsumenter. Mikroföretag som säljer tjänster är i regel undantagna, men en sajt som alla kan använda är bra för alla.",
        ],
      },
      {
        h2: "Hur får man hemsidan att synas på Google?",
        body: [
          "Anslut sajten till Google Search Console så att du ser om sidorna är indexerade och vilka sökningar de syns för. Se till att sajten laddar snabbt på mobilen och att varje sida har en tydlig titel och rubrik.",
          "Har ni lokala kunder är en komplett Google Företagsprofil lika viktig som själva hemsidan. Läs mer i vår [guide till sökmotoroptimering](/sv-se/guide/sokmotoroptimering).",
        ],
      },
      {
        h2: "Vad kostar det att bygga en hemsida för företag?",
        body: [
          "Att bygga själv i en hemsidebyggare kostar från några hundralappar i månaden. Byråbyggda hemsidor kostar ofta mellan 25 000 och 350 000 kr, beroende på antal sidor och funktioner. Till det kommer löpande kostnader för domän, webbhotell och underhåll.",
          "Se vad som påverkar priset på vår sida om [priser för SEO och hemsidor](/sv-se/priser).",
        ],
      },
      {
        h2: "Vilka misstag är vanligast när man bygger hemsida?",
        ordered: true,
        body: ["De här misstagen ser vi oftast när vi tar över en sajt:"],
        bullets: [
          "Alla tjänster på en enda sida, så att ingen av dem syns på Google.",
          "Ingen tydlig knapp eller uppmaning om vad besökaren ska göra.",
          "Stora bilder som gör sajten långsam på mobilen.",
          "Gamla adresser som tas bort utan omdirigering när sajten görs om.",
          "Domän eller konton registrerade på någon annan än företaget.",
        ],
      },
    ],
    faq: [
      { q: "Kan man bygga en hemsida för företag själv?", a: "Ja. Med en hemsidebyggare eller WordPress kan du bygga en enkel företagssajt själv. Det tar mer tid, och SEO behöver du sätta upp själv." },
      { q: "Vad kostar det att bygga en hemsida?", a: "Från några hundralappar i månaden med en hemsidebyggare. Byråbyggda hemsidor kostar ofta mellan 25 000 och 350 000 kr." },
      { q: "Hur lång tid tar det att bygga en hemsida?", a: "En enkel sajt kan byggas på några dagar. En byråbyggd företagssajt tar oftast några veckor, beroende på hur snabbt texter och bilder är klara." },
      { q: "Vilken domän ska företaget ha?", a: "Helst företagsnamnet med .se om ni säljer i Sverige. Registrera domänen i företagets namn, inte på en anställd eller byrå." },
      { q: "Behöver en företagshemsida en integritetspolicy?", a: "Ja, om ni samlar in personuppgifter, till exempel via ett kontaktformulär. Den ska beskriva vilka uppgifter ni sparar och varför." },
      { q: "Hur får man en ny hemsida att synas på Google?", a: "Anslut Google Search Console, skicka in sitemap, ge varje sida en tydlig titel och skriv texter med de ord kunderna söker på." },
    ],
  },
];

// Artiklar 29 dec 2026
GUIDES.push(...SV_ARTICLES.filter(isLive));

export function getGuide(slug) {
  return GUIDES.find((g) => g.slug === slug);
}
