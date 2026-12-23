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
          "Läs mer om hur vi arbetar med alla fyra delarna på sidan om vår [SEO-tjänst](/tjanster/seo), och om lokal SEO på sidorna om [SEO i Göteborg](/seo-byra-goteborg) och [SEO i Stockholm](/seo-byra-stockholm).",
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
        after: ["Vill ni ha hjälp kan ni beställa en [gratis SEO-check](/tjanster/seo-analys), så skickar vi de viktigaste förbättringarna för er sajt."],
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
];

export function getGuide(slug) {
  return GUIDES.find((g) => g.slug === slug);
}
