// Tjänstesidor – samma uppbyggnad som Techknights SEO- och webbsidor (H2-sektioner, listor, tabeller, FAQ),
// men egen text, egen målgrupp (småföretag i hela Sverige) och inga Stockholmssökord.
// Sektionsfält: h2, body (sträng eller lista), bullets, ordered, table {head, rows}, after.
export const SERVICES = [
  {
    slug: "seo",
    name: "SEO",
    short: "SEO-analys, sökordsanalys, teknisk SEO, innehåll och länkar, med månadsrapport.",
    image: "/img/seo-dashboard.webp",
    metaTitle: "SEO-byrå för småföretag som vill synas på Google",
    projectsLabel: "SEO",
    supportTitle: "Hjälp med SEO?",
    metaDescription:
      "SEO-byrå för småföretag i hela Sverige: SEO-analys, teknisk SEO, innehåll och länkar. Tydliga priser, skriftlig offert och månadsrapport.",
    h1: "SEO-byrå för småföretag",
    tagline: "Sökmotoroptimering som ska ge fler kunder, inte bara bättre placeringar.",
    intro:
      "Vi är en SEO-byrå som hjälper småföretag i hela Sverige att synas på Google och i AI-sök. Arbetet följer en fast ordning (analys, sökord, teknik, innehåll och länkar), och ni ser resultatet i en rapport varje månad.",
    bullets: [
      "SEO-analys som visar vad som stoppar sajten och vad som ska göras först.",
      "Sökord som matchar det era kunder faktiskt söker efter, med en sida per sökord.",
      "Tekniska ändringar som vi gör själva i WordPress, Shopify och Next.js.",
      "Texter och länkar som bygger förtroende, utan köpta länkpaket.",
      "Synlighet i AI-tjänster som ChatGPT och Googles AI-översikter.",
      "Månadsrapport med placeringar, trafik och förfrågningar.",
    ],
    heroImage: "/img/seo-dashboard.webp",
    techTitle: "Vilka verktyg använder vi i SEO-arbetet?",
    techIntro: "Vi mäter och analyserar med samma verktyg som större byråer och visar er siffrorna.",
    tech: [
      { name: "Search Console", text: "Klick och placeringar" },
      { name: "Analytics 4", text: "Besök och förfrågningar" },
      { name: "Semrush", text: "Sökord och konkurrenter" },
      { name: "PageSpeed", text: "Laddtid och Core Web Vitals" },
      { name: "Lighthouse", text: "Prestanda och tillgänglighet" },
      { name: "WordPress", text: "Vanligaste CMS:et" },
      { name: "Shopify", text: "E-handel" },
    ],
    whyTitle: "Varför väljer småföretag oss för SEO?",
    whyImage: "/img/seo-dashboard.webp",
    why: [
      "Ni pratar direkt med den som gör jobbet, utan säljare emellan.",
      "Skriftlig offert innan vi börjar.",
      "Vi gör de tekniska ändringarna själva.",
      "Inga köpta länkar och inga löften om förstaplatser.",
      "Rapport på svenska varje månad.",
    ],
    stepsTitle: "Hur kommer ni igång med SEO?",
    steps: [
      { title: "Genomgång", text: "Ett kort videomöte där vi tittar på sajten, era mål och era konkurrenter." },
      { title: "Analys och plan", text: "Ni får en prioriterad åtgärdslista och en offert för arbetet." },
      { title: "Start", text: "Vi börjar med det som ger störst effekt och rapporterar varje månad." },
    ],
    alts: [
      { image: "/img/content-writing-workspace.webp", title: "En SEO-plan som passar er verksamhet", body: "Ett lokalt tjänsteföretag och en webbutik behöver olika saker. Vi börjar med vad era kunder söker efter och bygger planen därifrån, inte från en färdig mall." },
      { image: "/img/web-dev-workspace.webp", title: "Flexibelt upplägg utan krångel", body: "Börja med en analys, välj löpande SEO eller beställ en enskild insats. Ni bestämmer takten och kan ändra upplägget när verksamheten förändras.", reverse: true },
      { image: "/img/ecommerce-dashboard.webp", title: "Beslut baserade på data, inte gissningar", body: "Varje åtgärd följs upp i Search Console och Analytics. Ser vi att något inte ger effekt ändrar vi det och berättar varför." },
    ],
    centeredTitle: "Från teknik till text: SEO på ett ställe",
    centeredBody: "Teknisk SEO, innehåll, lokal synlighet och länkar hänger ihop. När samma team gör allt blir det inga glapp mellan analys och genomförande.",
    sections: [
      {
        h2: "Vad gör en SEO-byrå, och varför behöver ett småföretag det?",
        body: [
          "SEO (sökmotoroptimering) betyder att man gör en webbplats lättare att hitta i Googles vanliga sökresultat, alltså de träffar som inte är annonser. Den som klickar på ett organiskt resultat kostar er ingenting per klick, och besökaren letar redan efter det ni säljer.",
          "För ett mindre företag är det ofta den billigaste vägen till nya kunder över tid. Annonser slutar ge trafik den dag budgeten tar slut. En sida som rankar fortsätter att ta emot besökare så länge den håller måttet.",
          "Arbetet brukar delas i två delar: det som görs på den egna sajten (teknik, struktur och innehåll) och det som händer utanför den (länkar och omnämnanden från andra webbplatser).",
          "En SEO-byrå tar hand om båda delarna. Målet är inte en bra ranking i sig, utan att rätt personer hittar er när de jämför, väljer leverantör eller vill boka. Därför börjar vi med era affärsmål och arbetar baklänges: vilka tjänster ska ge mest intäkter, vilka sökningar leder dit och vilka sidor behöver bli bättre.",
        ],
        after: ["Vill ni först förstå grunderna? Läs vår [guide till sökmotoroptimering](/guide/sokmotoroptimering)."],
      },
      {
        h2: "Hur går ett SEO-uppdrag till?",
        body: ["Vi arbetar i samma steg för alla kunder, oavsett om sajten är ny eller har funnits länge:"],
        ordered: true,
        bullets: [
          "Genomgång: vi granskar teknik, innehåll, länkar och de företag som syns före er i dag.",
          "Mål: vi kommer överens om vad som ska mätas, helst förfrågningar och försäljning, inte bara placeringar.",
          "Sökordsplan: sökorden grupperas efter vad sökaren vill göra och kopplas till rätt sida. Ni godkänner planen innan vi börjar.",
          "Första åtgärderna: tekniska fel och de sidor som har störst chans att klättra tas först.",
          "Löpande arbete: nya texter, förbättringar och länkar, med en rapport och ett videomöte varje månad.",
        ],
        after: [
          "Eftersom vi även [bygger webbplatser](/tjanster/webbdesign) gör vi de tekniska ändringarna själva. Ni behöver inte skicka vidare en lista till någon annan utvecklare.",
        ],
      },
      {
        h2: "Varför börjar allt med en SEO-analys?",
        body: [
          "Alla uppdrag börjar med en SEO-analys: en genomgång av teknik, indexering, sökord, innehåll och länkar, jämfört med de företag som syns före er i dag. Ni får en prioriterad åtgärdslista där varje åtgärd är sorterad efter effekt och arbetsinsats.",
          "Analysen kan också köpas separat. Läs mer om vad som ingår, eller beställ en gratis SEO-check, på sidan om [SEO-analys](/tjanster/seo-analys).",
        ],
      },
      {
        h2: "Hur väljer vi sökord i en sökordsanalys?",
        body: [
          "Ett bra sökord säger något om vad personen vill. Den som skriver ”vad är SEO” vill lära sig. Den som skriver ”SEO-hjälp för småföretag” letar efter någon att anlita. Vi prioriterar sökord där sökaren är nära ett beslut, även om volymen är lägre.",
          "Vi tittar både på korta, breda sökord och på längre fraser med färre sökningar. De längre fraserna är ofta lättare att ranka på och ger besökare som vet vad de vill ha.",
          "Varje sökord får en egen sida. Om två sidor försöker ranka på samma ord konkurrerar de med varandra, och då brukar ingen av dem lyckas. Det kallas kannibalisering och är ett av de vanligaste felen vi hittar.",
        ],
      },
      {
        h2: "Vad ingår i teknisk SEO?",
        body: ["Teknisk SEO handlar om att Google ska kunna hitta, läsa och förstå sajten. Är grunden fel hjälper inga texter, så den kommer först:"],
        bullets: [
          "Laddtid och Core Web Vitals, till exempel bilder som är för stora och skript som bromsar.",
          "Rätt sidor i Googles index och fel sidor utanför.",
          "Tydlig sajtstruktur med logiska adresser och interna länkar.",
          "Strukturerad data (schema) så att Google och AI-tjänster förstår vad sidan handlar om.",
          "Omdirigeringar när sidor flyttas, så att ingen trafik går förlorad.",
          "Kontroll av att innehållet syns även när sajten bygger mycket på JavaScript.",
        ],
      },
      {
        h2: "Hur hjälper innehåll och on-page SEO en sida att ranka?",
        body: [
          "En sida förtjänar att ranka när den svarar bättre på frågan bakom sökordet än de sidor som redan ligger högt. Därför börjar vi alltid med att se vad som rankar i dag, och skriver sedan något som är tydligare, mer konkret och bättre anpassat till er kund.",
          "On-page betyder också detaljerna: en titel och metabeskrivning som får folk att klicka, rubriker som följer det läsaren undrar, och en tydlig uppmaning om vad besökaren ska göra härnäst. En sida som rankar men inte ger några förfrågningar är inte klar.",
          "Vi skriver tjänstesidor, guider och artiklar och länkar ihop dem så att de stärker varandra.",
        ],
      },
      {
        h2: "Hur bygger vi länkar utan köpta länkpaket?",
        body: [
          "Länkar från andra webbplatser är fortfarande en viktig signal för Google. En relevant länk från en sajt i er bransch väger tyngre än många länkar från okända sajter.",
          "Vi skaffar länkar genom branschkataloger, samarbeten, gästartiklar och innehåll som andra vill hänvisa till. Vi köper inga länkpaket och använder inga länknätverk, eftersom det kan ge ett straff från Google som kostar mer än det någonsin gav.",
        ],
      },
      {
        h2: "Hur syns ert företag i AI-sök (GEO)?",
        body: [
          "Allt fler ställer sina frågor till ChatGPT, Gemini eller Perplexity, och Google visar AI-översikter överst i många sökningar. Då räcker det inte att ranka. Ert företag behöver också vara den källa som AI-tjänsten väljer att citera.",
          "Arbetet kallas GEO (generative engine optimization) och bygger på samma grund som vanlig SEO: sidor som svarar direkt på frågan, rubriker formulerade som frågor, fakta med tydliga källor och att ert företag nämns på andra trovärdiga sajter.",
        ],
      },
      {
        h2: "När behöver ni lokal SEO och en Google Företagsprofil?",
        body: [
          "Har ni kunder i ett visst område, som en ort, en kommun eller en region, är lokal SEO ofta det snabbaste sättet att få fler samtal. Det handlar om att synas i Google Maps och i kartrutan överst i sökresultatet.",
          "Vi går igenom och fyller i er Google Företagsprofil, ser till att namn, adress och telefonnummer är lika överallt, hjälper er att få fler omdömen och bygger sidor på sajten som beskriver ert område.",
          "Läs mer om hur vi arbetar som [SEO-byrå i Göteborg](/seo-byra-goteborg) och som [SEO-byrå i Stockholm](/seo-byra-stockholm).",
        ],
      },
      {
        h2: "Hur skiljer sig SEO för e-handel, tjänsteföretag och B2B?",
        body: [
          "Upplägget skiljer sig beroende på vad ni säljer. En webbutik behöver kategorisidor och produktsidor som rankar, och en teknisk grund som klarar filter och många produkter. Ett tjänsteföretag behöver tydliga sidor per tjänst och ofta lokal synlighet.",
          "För B2B kan sökord med mycket få sökningar vara de mest värdefulla, eftersom en enda ny kund kan vara värd mycket. Vi anpassar planen efter det.",
        ],
        after: ["Behöver ni en ny butik som är byggd för att synas? Läs om vår [webbyrå för e-handel](/tjanster/e-handel)."],
      },
      {
        h2: "Vad kostar en SEO-byrå?",
        body: [
          "Priset beror på hur stor sajten är, hur hård konkurrensen är i er bransch och hur mycket som ska göras varje månad. Som riktmärke ligger månadsavtal hos svenska SEO-byråer ofta mellan 3 000 och 15 000 kr i månaden eller mer, och konsulter som tar timpris tar ofta mellan 600 och 1 500 kr i timmen.",
          "Vi erbjuder tre upplägg:",
        ],
        table: {
          head: ["Upplägg", "Vad det innebär", "Passar när"],
          rows: [
            ["SEO-analys", "En genomgång med prioriterad åtgärdslista, engångspris", "Ni vill veta vad som behöver göras innan ni bestämmer er"],
            ["Löpande SEO", "Månadsupplägg för analys, åtgärder, texter och rapport", "Ni vill växa stadigt och slippa göra arbetet själva"],
            ["Engångsinsats", "En avgränsad uppgift, till exempel teknisk SEO eller en flytt av sajten", "Ni har ett specifikt problem som ska lösas"],
          ],
        },
        after: ["Efter en kort genomgång får ni en skriftlig offert. Ni betalar aldrig för arbete ni inte har godkänt. Se mer om vad som påverkar priset under [priser](/priser)."],
      },
      {
        h2: "Hur lång tid tar SEO?",
        body: [
          "Tekniska fel kan ge effekt redan efter några veckor när Google har läst om sidorna. Nya sidor och texter tar oftast längre tid, och för de flesta småföretag syns den tydliga skillnaden efter några månader.",
          "Hur snabbt det går beror på konkurrensen, hur sajten ser ut i dag och hur mycket som görs varje månad. Vi mäter från första dagen, så ni kan följa utvecklingen själva.",
        ],
      },
      {
        h2: "SEO-byrå, frilansare eller göra det själv?",
        body: [
          "Att göra SEO själv går, men tar tid och kräver att man hänger med i förändringar hos Google. En stor byrå kan mycket men är ofta dyr för ett litet företag, och kontakten går via en säljare eller projektledare.",
          "Hos oss pratar ni direkt med de två personer som gör jobbet. Ni får byråns arbetssätt med en frilansares närhet och pris.",
        ],
      },
      {
        h2: "Vilka varningssignaler ska du se upp med när du väljer SEO-byrå?",
        body: ["De flesta SEO-byråer är seriösa, men några lovar mer än de kan hålla. Var försiktig om byrån:"],
        ordered: true,
        bullets: [
          "Garanterar förstaplatsen på Google eller ett exakt antal besökare. Ingen kan styra Googles algoritm, och placeringar förändras när Google och konkurrenterna förändras.",
          "Inte förklarar vad som görs. Varje åtgärd ska synas i en rapport. Transparens är grundkravet.",
          "Saknar referenser. Be om exempel på liknande uppdrag och prata gärna med en tidigare kund.",
          "Vill äga era konton och er data. Search Console, Analytics och innehållet ska tillhöra er, även om ni slutar samarbeta.",
          "Kräver lång bindningstid direkt. En rimlig byrå låter resultaten tala för sig.",
          "Inte har ett tydligt scope. Offerten ska säga exakt vad som ingår varje månad.",
        ],
        after: [
          "Det vi kan lova är ett tydligt arbetssätt, realistiska mål och rapporter som visar exakt vad som har gjorts och vad det har gett.",
        ],
      },
      {
        h2: "Hur mäter vi resultat?",
        body: [
          "Vi använder Google Search Console för att se klick, visningar och placeringar, och Google Analytics 4 för att se vad besökarna gör och hur många som hör av sig. Placeringar för era viktigaste sökord följs varje vecka.",
          "Varje månad får ni en kort rapport på svenska: vad som har gjorts, vad som har förändrats och vad vi gör härnäst.",
        ],
      },
    ],
    faq: [
      { q: "Vad kostar SEO för ett småföretag?", a: "Det beror på sajtens storlek och konkurrensen i er bransch. Månadsavtal hos svenska SEO-byråer ligger ofta mellan 3 000 och 15 000 kr i månaden eller mer. Efter en kort genomgång får ni vår skriftliga offert för analysen eller för löpande SEO." },
      { q: "Hur lång tid tar det innan vi syns bättre på Google?", a: "Tekniska förbättringar kan märkas efter några veckor. Nytt innehåll tar oftast några månader. Vi mäter från dag ett så att ni ser utvecklingen." },
      { q: "Kan ni garantera en förstaplats?", a: "Nej, det kan ingen ärligt lova. Vi lovar ett tydligt arbetssätt och rapporter som visar vad som har gjorts och vilken effekt det har haft." },
      { q: "Arbetar ni med företag i hela Sverige?", a: "Ja. Vi arbetar på distans och har möten via video, så det spelar ingen roll var i Sverige ni finns." },
      { q: "Kan vi köpa bara en SEO-analys?", a: "Ja. Analysen kan köpas separat. Ni får en prioriterad åtgärdslista som ni kan genomföra själva eller låta oss göra." },
      { q: "Gör ni lokal SEO och Google Företagsprofil?", a: "Ja. Vi optimerar er profil, ser till att uppgifterna stämmer överallt och bygger sidor för det område där era kunder finns." },
      { q: "Vilka plattformar arbetar ni med?", a: "Främst WordPress, Shopify och Next.js, men SEO-analysen fungerar för alla plattformar." },
      { q: "Vad är skillnaden mellan SEO och Google Ads?", a: "Google Ads ger besökare så länge ni betalar per klick. SEO bygger organisk synlighet som fortsätter ge trafik utan klickkostnad, men tar längre tid att bygga upp. Många företag kombinerar båda." },
      { q: "Är det bindningstid?", a: "Vi rekommenderar att ge SEO några månader, men villkoren står tydligt i offerten innan ni bestämmer er." },
    ],
  },
  {
    slug: "seo-analys",
    name: "SEO-analys",
    short: "Gratis SEO-check eller komplett SEO-analys med prioriterad åtgärdslista.",
    image: "/img/seo-dashboard.webp",
    metaTitle: "SEO-analys: testa hemsidan med gratis SEO-check",
    projectsLabel: "SEO",
    supportTitle: "Vill ni veta var er sajt står?",
    primaryCta: { href: "#kontakt", label: "Få en gratis SEO-check" },
    formTitle: "Få en gratis SEO-check",
    formLead: "Skicka er webbadress och berätta vad ni vill synas på. Vi tittar på sajten och mejlar de viktigaste förbättringarna inom en arbetsdag. Det kostar ingenting och ni binder er inte till något.",
    metaDescription:
      "Testa din hemsidas SEO gratis. Vi kontrollerar indexering, hastighet, sökord och länkar och skickar en prioriterad åtgärdslista inom en arbetsdag.",
    h1: "SEO-analys av din hemsida",
    tagline: "Gratis SEO-check eller komplett analys av er sökmotoroptimering, med en plan för vad som ska göras först.",
    intro:
      "Vill du veta varför din hemsida inte syns på Google? Skicka webbadressen så gör vi en gratis SEO-check och mejlar en kort, prioriterad åtgärdslista inom en arbetsdag. Behöver du gå djupare gör vi en komplett SEO-analys med teknisk revision, sökord och konkurrentanalys.",
    bullets: [
      "Gratis SEO-check av startsidan och de viktigaste sidorna.",
      "Indexering, laddningstid, Core Web Vitals och mobilvänlighet.",
      "Sökord och sökintention: vad ni rankar på och vad ni borde ranka på.",
      "Titlar, metadata, interna länkar och bakåtlänkar.",
      "Prioriterad åtgärdslista på svenska, sorterad efter effekt.",
    ],
    heroImage: "/img/seo-dashboard.webp",
    techTitle: "Vilka verktyg använder vi i analysen?",
    techIntro: "Vi kombinerar data från verktygen med en manuell genomgång och prioriterar efter era affärsmål.",
    tech: [
      { name: "Search Console", text: "Indexering, klick och visningar" },
      { name: "PageSpeed", text: "Laddningstid och Core Web Vitals" },
      { name: "Lighthouse", text: "Prestanda och tillgänglighet" },
      { name: "Semrush", text: "Sökord och konkurrenter" },
      { name: "Analytics 4", text: "Besök och konverteringar" },
    ],
    whyTitle: "Varför gör vi analysen manuellt?",
    whyImage: "/img/web-dev-workspace.webp",
    why: [
      "Automatiska verktyg ger långa listor, men vi säger vad som är viktigast för just er.",
      "Allt förklaras på svenska, utan onödig jargong.",
      "Ni får veta vad ni kan göra själva och vad som kräver hjälp.",
      "Ingen inloggning behövs för den gratis checken.",
      "Inget säljtryck: åtgärdslistan är er att använda hur ni vill.",
    ],
    stepsTitle: "Hur går SEO-analysen till?",
    steps: [
      { title: "Skicka webbadressen", text: "Berätta gärna vad ni vill synas på och vilka konkurrenter ni ser." },
      { title: "Vi analyserar", text: "Data från Search Console, PageSpeed Insights och våra SEO-verktyg plus en manuell genomgång." },
      { title: "Prioriterad plan", text: "Ni får veta vad som är viktigast först. Genomförandet tar vi i en separat offert om ni vill." },
    ],
    alts: [
      { image: "/img/content-writing-workspace.webp", title: "En hälsokontroll för er webbplats", body: "Analysen visar vad som hindrar och vad som hjälper sidorna att synas högt på Google, och jämför med de sajter som ligger före er i sökresultaten." },
      { image: "/img/ecommerce-dashboard.webp", title: "Fungerar för alla plattformar", body: "WordPress, Shopify, WooCommerce, Wix eller egen kod: analysen fungerar oavsett vad sajten är byggd i.", reverse: true },
      { image: "/img/about-hero.webp", title: "Från analys till genomförande", body: "Vill ni ha hjälp efteråt gör vi åtgärderna själva, eftersom vi både bygger webbplatser och arbetar med SEO." },
    ],
    centeredTitle: "Vet vad som ska göras innan ni lägger pengar på det",
    centeredBody: "En bra SEO-analys sparar tid och pengar, eftersom ni börjar med de åtgärder som faktiskt påverkar synligheten.",
    sections: [
      {
        h2: "Vad är en SEO-analys?",
        body: [
          "En SEO-analys är en hälsokontroll av din webbplats. Vi går igenom allt som påverkar hur Google hittar, förstår och rankar dina sidor, och jämför med de sajter som ligger före dig i sökresultaten.",
          "Resultatet är inte en lång lista med fel, utan en prioriterad åtgärdslista: vad du ska göra först för att få mer organisk trafik, och varför.",
        ],
        after: ["Vill du veta hur en analys går till steg för steg? Läs vår [guide till sökmotoroptimering](/guide/sokmotoroptimering)."],
      },
      {
        h2: "Vad kontrollerar vi i en SEO-analys?",
        bullets: [
          "Indexering: kan Google hitta och spara alla viktiga sidor? Vi kontrollerar robots.txt, sitemap, noindex och omdirigeringar.",
          "Teknisk hälsa och laddningstid: Core Web Vitals, laddningstid och mobilvänlighet.",
          "Sökord och sökintention: vilka sökord sidorna rankar på i dag och vilka de borde ranka på.",
          "Titlar, metadata och innehåll: saknade eller dubbla titlar, svaga metabeskrivningar och tunna sidor.",
          "Interna länkar: hänger sidorna ihop så att både Google och besökaren hittar de viktigaste sidorna?",
          "Bakåtlänkar och auktoritet: vilka sajter som länkar till er och om något i länkprofilen är en risk.",
          "Lokal synlighet: Google Business Profile och att företagsuppgifterna stämmer överallt.",
          "Konkurrentanalys: var luckorna finns jämfört med de sajter som rankar högst.",
        ],
      },
      {
        h2: "Vilka problem hittar vi oftast?",
        body: ["Varje webbplats är olika, men vissa problem dyker upp om och om igen:"],
        bullets: [
          "Sidor som inte är indexerade, ofta på grund av en inställning som blev kvar från utvecklingen.",
          "Två sidor som tävlar om samma sökord, så att båda rankar sämre.",
          "Tunna tjänstesidor med några rader text som inte svarar på kundens frågor.",
          "Stora bildfiler som gör sidan långsam i mobilen.",
          "Titlar som bara innehåller företagsnamnet och varken berättar för Google eller besökaren vad sidan handlar om.",
          "Gamla adresser utan omdirigeringar efter ett byte av hemsida, så att värdet från gamla sidor och länkar försvinner.",
        ],
        after: ["Det positiva är att många av de här felen går snabbt att rätta när man väl vet om dem."],
      },
      {
        h2: "Gratis SEO-check eller komplett SEO-analys?",
        table: {
          head: ["", "Gratis SEO-check", "Komplett SEO-analys"],
          rows: [
            ["Omfattning", "Startsidan och de viktigaste sidorna", "Hela webbplatsen"],
            ["Teknik", "Indexering, hastighet, mobil", "Fullständig teknisk revision"],
            ["Sökord", "Snabb kontroll av huvudsökord", "Sökordsanalys med sökvolym och konkurrens"],
            ["Konkurrenter", "Ingår inte", "Jämförelse med de fem som rankar högst"],
            ["Leverans", "Kort åtgärdslista via e-post", "Rapport med prioriterad plan och genomgång via video"],
            ["Pris", "Gratis", "Fast pris i offert"],
          ],
        },
      },
      {
        h2: "Hur kan ni testa er hemsida själv gratis?",
        body: ["Vill ni börja på egen hand finns det bra gratis verktyg från Google:"],
        bullets: [
          "Google Search Console visar vilka sidor som är indexerade, vilka sökningar som ger visningar och klick, och eventuella fel.",
          "PageSpeed Insights mäter laddningstid och Core Web Vitals för både mobil och dator.",
        ],
        after: ["Verktygen ger mycket data, men de säger inte vad som är viktigast för just ert företag. Där gör en manuell analys skillnad, eftersom vi prioriterar utifrån era affärsmål, inte utifrån en automatisk poäng."],
      },
      {
        h2: "Vad kostar en SEO-analys?",
        body: [
          "Den gratis SEO-checken kostar ingenting. En komplett SEO-analys är ett projekt med fast pris som beror på hur stor webbplatsen är och hur många sökord och konkurrenter vi ska gå igenom. Ni får alltid priset i en skriftlig offert innan vi börjar.",
          "Vill ni sedan ha hjälp löpande kan analysen bli starten på ett samarbete med vår [SEO-byrå](/tjanster/seo).",
        ],
      },
    ],
    faq: [
      { q: "Hur lång tid tar en SEO-analys?", a: "Den gratis checken får ni inom en arbetsdag. En komplett analys tar längre tid och beror på webbplatsens storlek. Ni får en tidsplan i offerten." },
      { q: "Vad får jag i rapporten?", a: "En prioriterad åtgärdslista med det som hindrar sidorna från att ranka, förklarat på svenska, och vad ni bör göra först." },
      { q: "Är den gratis SEO-checken verkligen gratis?", a: "Ja. Ni betalar ingenting och binder er inte till något." },
      { q: "Behöver ni inloggning till vår webbplats?", a: "Inte för den gratis checken. För en komplett analys är läsbehörighet till Google Search Console och Google Analytics till stor hjälp, men ni behåller alltid kontrollen över era konton." },
      { q: "Vad händer efter analysen?", a: "Ni kan genomföra åtgärderna själva, med er egen webbyrå eller med oss. Det är ert val." },
    ],
  },
  {
    slug: "webbdesign",
    name: "Webbdesign",
    short: "Hemsidor, WordPress-sajter, landningssidor och webbutiker för småföretag.",
    image: "/img/web-dev-workspace.webp",
    metaTitle: "Hemsida för företag: webbdesign som syns i Google",
    projectsLabel: "webbdesign och utveckling",
    supportTitle: "Hjälp med er hemsida?",
    metaDescription:
      "Hemsida för företag med SEO från start: WordPress, Shopify, WooCommerce eller Next.js. Mobilanpassat och snabbt, tydlig offert och ni äger allt.",
    h1: "Hemsida för företag med webbdesign och utveckling",
    tagline: "En hemsida som ser proffsig ut, laddar snabbt och ger förfrågningar.",
    intro:
      "Vi designar och bygger hemsidor för företag i hela Sverige, från en enkel företagssajt till webbutiker i Shopify och WooCommerce och skräddarsydda sajter i Next.js. Ni får en skriftlig offert innan vi börjar och en sajt som är byggd för att synas i Google.",
    bullets: [
      "Design som passar ert varumärke och är lika tydlig på telefonen som på datorn.",
      "Snabb laddning och ren kod som gör det lättare att ranka.",
      "Ni kan själva ändra texter och bilder efter lansering.",
      "SEO-grund från start: rubriker, metadata, sitemap och omdirigeringar.",
      "Underhåll och support efter lansering om ni vill.",
    ],
    heroImage: "/img/services-hero.webp",
    techTitle: "Vilka plattformar och tekniker bygger vi med?",
    techIntro: "Vi väljer plattform efter vad ni behöver, inte tvärtom.",
    tech: [
      { name: "WordPress", text: "Hemsidor ni uppdaterar själva" },
      { name: "Elementor", text: "Visuell sidbyggare" },
      { name: "Shopify", text: "Webbutiker" },
      { name: "WooCommerce", text: "E-handel i WordPress" },
      { name: "Next.js", text: "Snabba moderna sajter" },
      { name: "React", text: "Interaktiva gränssnitt" },
      { name: "Tailwind", text: "Ren och snabb CSS" },
      { name: "HTML/CSS", text: "Egen kod" },
    ],
    whyTitle: "Varför väljer småföretag oss för sin hemsida?",
    whyImage: "/img/web-dev-workspace.webp",
    why: [
      "Offert och tidsplan skriftligt innan vi börjar.",
      "SEO-grunden ingår alltid och är inget tillägg.",
      "Ni äger sajten, domänen och innehållet.",
      "Ni kan själva ändra texter och bilder.",
      "Support och underhåll efter lansering om ni vill.",
    ],
    stepsTitle: "Hur kommer ni igång med er nya hemsida?",
    steps: [
      { title: "Videomöte", text: "Vi går igenom verksamheten, målgruppen och vad hemsidan ska uppnå." },
      { title: "Förslag och design", text: "Ni får förslag, offert och en design att godkänna innan bygget." },
      { title: "Bygge och lansering", text: "Vi bygger i en testmiljö, lanserar och visar hur ni sköter sajten." },
    ],
    alts: [
      { image: "/img/homepage-hero.webp", title: "En hemsida som passar er verksamhet", body: "En frisör, en byggfirma och en webbutik behöver olika sidor och funktioner. Vi utgår från hur era kunder väljer leverantör och bygger sajten efter det." },
      { image: "/img/shopify-dashboard.webp", title: "Flexibelt, från enkel sajt till webbutik", body: "Börja med en enkel företagssajt och bygg ut när det behövs, med fler sidor, bokning eller en webbutik. Sajten är byggd för att kunna växa.", reverse: true },
      { image: "/img/portfolio-hero.webp", title: "Snabb, säker och lätt att sköta", body: "Ren kod, komprimerade bilder och uppdaterade system gör sajten snabb och säker. Med underhåll sköter vi uppdateringar och säkerhetskopior åt er." },
    ],
    centeredTitle: "Design, bygge och SEO på ett ställe",
    centeredBody: "När samma team designar, bygger och optimerar för Google behöver ni inte koordinera flera leverantörer. Ni får en färdig hemsida som är redo att ge förfrågningar.",
    sections: [
      {
        h2: "Vad är webbdesign, och vad gör vi?",
        body: [
          "Webbdesign är både hur en hemsida ser ut och hur den fungerar: var besökaren hittar det den söker, hur tydligt erbjudandet är och hur lätt det är att ta kontakt. En snygg sida som ingen förstår ger inga kunder.",
          "Vi tar hand om hela vägen (struktur, design, bygge, texter och den tekniska grunden för SEO), så att ni får en färdig sajt i stället för ett antal delar som ska pusslas ihop.",
        ],
      },
      {
        h2: "Bygga hemsidan själv eller anlita en webbyrå?",
        body: [
          "Det första många företagare funderar på är om de ska bygga hemsidan själva med en hemsidebyggare eller ta hjälp. Båda vägarna kan vara rätt. Det beror på vad sajten ska klara av.",
        ],
        table: {
          head: ["", "Hemsidebyggare (t.ex. Wix, Webnode, one.com)", "WordPress som ni bygger själva", "Webbyrå bygger åt er"],
          rows: [
            ["Kostnad att komma igång", "Från några hundralappar i månaden", "Programvaran är gratis, men domän och webbhotell köps separat", "Byråbyggda hemsidor kostar ofta mellan 25 000 och 350 000 kr"],
            ["Er egen tid", "Mycket", "Mest", "Lite"],
            ["SEO", "Grundläggande", "Bra, om den sätts upp rätt", "Byggs in från start"],
            ["Flexibilitet", "Begränsad till verktygets funktioner", "Mycket stor med teman och plugins", "Byggs efter era behov"],
            ["Ägande", "Sajten bor kvar hos verktyget", "Ni äger allt", "Hos oss äger ni allt"],
          ],
        },
        after: [
          "Räkna på totalkostnaden över två till tre år, inte bara på vad det kostar att bygga. Licenser, webbhotell, underhåll och den tid ni själva lägger ner blir ofta större än själva byggkostnaden.",
          "En hemsidebyggare kan räcka om ni precis har startat och behöver en enkel sida med kontaktuppgifter. En webbyrå passar när hemsidan ska vara en del av försäljningen, när ni vill synas på Google för era tjänster, få in förfrågningar varje vecka eller sälja produkter.",
        ],
      },
      {
        h2: "Vad gör en bra hemsida för företag?",
        body: ["Oavsett hur sajten byggs finns det några saker som skiljer en hemsida som ger affärer från en som bara finns:"],
        ordered: true,
        bullets: [
          "Den säger direkt vad ni gör och för vem. Besökaren ska förstå på några sekunder om hon har kommit rätt.",
          "Varje tjänst har en egen sida, så att både kunden och Google hittar rätt.",
          "Den fungerar i mobilen, där de flesta besökare finns.",
          "Den laddar snabbt, så att besökare inte lämnar innan de har sett erbjudandet.",
          "Den bygger förtroende med riktiga bilder, tydliga kontaktuppgifter, kundomdömen och exempel på tidigare arbete.",
          "Det är lätt att ta nästa steg, med ett tydligt formulär, telefonnummer eller en bokningsknapp på varje sida.",
        ],
      },
      {
        h2: "Vad kan vi bygga åt er?",
        body: ["Vi bygger det som passar er verksamhet och budget:"],
        table: {
          head: ["Typ av webbplats", "Passar för"],
          rows: [
            ["Hemsida för småföretag", "Företag som vill presentera sina tjänster och få fler förfrågningar"],
            ["WordPress-hemsida", "Den som vill kunna uppdatera allt innehåll själv i ett välkänt system"],
            ["Landningssida", "En kampanj, en ny tjänst eller annonser som ska leda till ett tydligt mål"],
            ["Webbutik", "Försäljning online i Shopify eller WooCommerce, med betalning och frakt"],
            ["Ny design av befintlig sajt", "En sajt som känns gammal, är långsam eller inte ger några kontakter"],
          ],
        },
      },
      {
        h2: "Plattform: WordPress, Shopify, WooCommerce eller Next.js?",
        body: ["Vi bygger på flera plattformar och väljer efter vad ni behöver, inte efter vad som är enklast för oss:"],
        bullets: [
          "WordPress passar de flesta tjänsteföretag. Det är ett flexibelt CMS som ni kan uppdatera själva.",
          "WooCommerce gör en WordPress-sajt till en webbutik, bra när ni vill ha hemsida och butik i samma system.",
          "Shopify passar när försäljningen står i centrum och ni vill ha en stabil e-handel med betalningar och lager på ett ställe.",
          "Next.js och React passar när ni vill ha en mycket snabb, skräddarsydd sajt eller egna funktioner och integrationer.",
        ],
        after: ["Ska ni sälja på nätet? Läs mer om hur vi bygger [webbutiker i Shopify och WooCommerce](/tjanster/e-handel)."],
      },
      {
        h2: "Hur kan sidstrukturen se ut?",
        body: ["Så här kan en enkel men stark struktur se ut för ett tjänsteföretag, till exempel en elektriker eller en redovisningsbyrå:"],
        bullets: [
          "Startsida: vem ni är, vad ni gör, var ni verkar och en tydlig knapp för att kontakta er.",
          "En sida per tjänst: vad tjänsten innebär, hur det går till, ungefärligt pris och vanliga frågor.",
          "Om oss: människorna bakom företaget, erfarenhet och arbetssätt.",
          "Referenser: genomförda uppdrag och kundomdömen, med kundens tillstånd.",
          "Kontakt: formulär, telefon, e-post och vilka områden ni täcker.",
          "Blogg eller guider: svar på frågor som kunderna ställer innan de köper, med länkar till rätt tjänstesida.",
        ],
        after: ["Strukturen gör det lätt att växa: en ny tjänst blir en ny sida, utan att resten av sajten behöver göras om."],
      },
      {
        h2: "Varför är hemsidan så viktig?",
        body: [
          "De flesta kunder kollar upp ett företag på nätet innan de hör av sig. Hemsidan avgör på några sekunder om ni verkar seriösa, och om besökaren stannar eller går vidare till nästa sökträff.",
          "En bra hemsida jobbar dygnet runt: den svarar på vanliga frågor, visar vad ni har gjort och gör det enkelt att ta nästa steg.",
        ],
      },
      {
        h2: "Hur går ett webbprojekt till?",
        body: ["Alla projekt följer samma steg, så att ni vet var vi är och vad som händer härnäst:"],
        ordered: true,
        bullets: [
          "Videomöte: vi går igenom verksamheten, målgruppen, nuvarande sajt och konkurrenter.",
          "Förslag och offert: ni får ett skriftligt förslag med sidor, funktioner, tidsplan och pris.",
          "Struktur och design: vi tar fram sidornas upplägg och utseende som ni godkänner.",
          "Bygge: vi bygger i en testmiljö där ni kan klicka runt och lämna synpunkter.",
          "Innehåll: texter och bilder läggs in och anpassas för sökmotorer.",
          "Lansering: vi kopplar domän, formulär och statistik och visar hur ni uppdaterar sajten.",
        ],
      },
      {
        h2: "Hur bygger vi en hemsida som syns i Google och AI-sök?",
        body: [
          "Det är mycket billigare att bygga rätt från början än att rätta till det i efterhand. Därför får varje sida en tydlig rubrikstruktur, titel och metabeskrivning, snabb laddning, en sitemap och strukturerad data.",
          "Byter ni från en gammal sajt flyttar vi med de gamla adresserna med omdirigeringar, så att ni inte tappar den trafik ni redan har. Vill ni sedan växa vidare kan vi fortsätta med [löpande SEO](/tjanster/seo).",
        ],
      },
      {
        h2: "Vad kostar en hemsida?",
        body: [
          "Priset beror främst på hur många sidor sajten ska ha och vilka funktioner som behövs. Bokning, inloggning, avancerade formulär och kopplingar till andra system tar mest tid. En webbutik blir oftast dyrare än en vanlig hemsida, eftersom betalning, frakt och produkter ska sättas upp.",
          "Som jämförelse kostar enkla hemsidebyggare från några hundralappar i månaden, medan byråbyggda hemsidor ofta ligger mellan 25 000 och 350 000 kr.",
          "Efter första mötet får ni en skriftlig offert. Vill ni lägga till något längre fram får ni en ny offert innan vi gör det.",
        ],
        after: ["Se vad som påverkar priset under [priser](/priser), eller läs vår [guide till att bygga hemsida för företag](/guide/bygga-hemsida-foretag) om ni funderar på att bygga själva."],
      },
      {
        h2: "Hur lång tid tar ett hemsideprojekt?",
        body: [
          "En mindre företagssajt brukar ta några veckor från start till lansering. En webbutik eller en sajt med många sidor tar längre tid.",
          "Den största faktorn är ofta innehållet: när texter, bilder och synpunkter kommer in. Vi sätter tidsplanen i förslaget och stämmer av den varje vecka.",
        ],
      },
      {
        h2: "Vad måste en modern hemsida klara?",
        body: ["Det här är grundkrav i dag, inte tillägg:"],
        bullets: [
          "Mobilanpassning: de flesta besök kommer från telefonen.",
          "Snabb laddning, som påverkar både besökarna och Google.",
          "Tillgänglighet, så att sidan fungerar med skärmläsare och tangentbord.",
          "Säker uppkoppling (https) och uppdaterade system.",
          "Cookie-ruta och integritetspolicy som följer GDPR.",
        ],
      },
      {
        h2: "Vilka misstag gör företag när de bygger hemsida?",
        bullets: [
          "Designen kommer före innehållet. En snygg mall fylld med texter som skrivs i sista stund ger sällan resultat. Börja med budskapet.",
          "SEO läggs till i efterhand. Att rätta struktur, adresser och rubriker efter lansering tar mer tid än att göra rätt från början.",
          "Ingen tänker på mobilen. Sajten testas på en stor skärm men används mest i telefonen.",
          "Gammal sajt stängs utan omdirigeringar. Då försvinner sidor som redan hade placeringar och länkar.",
          "Ingen äger uppdateringen. En hemsida som inte uppdateras på flera år tappar både förtroende och synlighet.",
        ],
        after: ["Vill ni veta hur er nuvarande sajt står sig innan ni bygger nytt? Börja med en [gratis SEO-analys](/tjanster/seo-analys)."],
      },
      {
        h2: "Vad händer med underhåll och support efter lansering?",
        body: [
          "En hemsida behöver skötas. Plugins och system behöver uppdateras, säkerhetskopior tas och små ändringar göras. Annars blir sajten långsammare och mer sårbar för varje månad.",
          "Vill ni slippa tänka på det erbjuder vi underhåll som ett månadsavtal: uppdateringar, säkerhetskopior, övervakning och en viss tid för ändringar varje månad.",
        ],
      },
      {
        h2: "Hur väljer ni rätt leverantör för er hemsida?",
        body: ["Titta på det här innan ni bestämmer er:"],
        bullets: [
          "Tidigare arbeten som liknar det ni behöver.",
          "En skriftlig offert och en tidsplan.",
          "Att ni äger sajten, domänen och innehållet efteråt.",
          "Att SEO finns med från början och inte är ett dyrt tillägg.",
          "Vad som händer efter lansering: support, ändringar och uppdateringar.",
        ],
        after: ["En bra leverantör förklarar varför den föreslår en viss lösning, inte bara hur den ser ut.", "Har ni företaget i Västsverige? Läs om vår [webbyrå i Göteborg](/webbyra-goteborg)."],
      },
    ],
    faq: [
      { q: "Vad kostar en hemsida för ett företag?", a: "Det beror på antal sidor och funktioner. Byråbyggda hemsidor kostar ofta mellan 25 000 och 350 000 kr. Efter ett kort videomöte får ni vår skriftliga offert." },
      { q: "Är WordPress bra för SEO?", a: "Ja, om sajten byggs rätt. WordPress ger full kontroll över titlar, metadata, adresser och struktur, och vi sätter upp den tekniska grunden från start." },
      { q: "Kan ni skriva texterna?", a: "Ja. Vi skriver texter som är anpassade både för era kunder och för Google, och ni godkänner allt innan publicering." },
      { q: "Hur snabbt kan en ny hemsida vara klar?", a: "En mindre företagssajt tar oftast några veckor. En webbutik eller en större sajt tar längre tid. Tidsplanen står i förslaget." },
      { q: "Kan vi uppdatera hemsidan själva?", a: "Ja. Vi bygger så att ni kan ändra texter och bilder själva, och vi visar hur det går till vid lanseringen." },
      { q: "Bygger ni webbutiker?", a: "Ja, i Shopify eller WooCommerce, med betalning, frakt och produktsidor som är anpassade för Google." },
      { q: "Vem äger hemsidan när den är klar?", a: "Det gör ni: sajten, domänen och allt innehåll." },
      { q: "Ingår SEO när ni bygger en hemsida?", a: "Den tekniska SEO-grunden ingår alltid: rubriker, metadata, sitemap, laddtid och omdirigeringar från gamla adresser. Löpande SEO kan läggas till." },
      { q: "Ingår underhåll efter lansering?", a: "Det kan läggas till som ett månadsavtal med uppdateringar, säkerhetskopior och ändringar." },
      { q: "Arbetar ni med företag i hela Sverige?", a: "Ja. Vi arbetar på distans och har alla möten via video." },
    ],
  },
  {
    slug: "e-handel",
    name: "E-handel",
    short: "Webbutiker i Shopify och WooCommerce, med betalning, frakt och SEO från start.",
    image: "/img/shopify-dashboard.webp",
    metaTitle: "Webbyrå för e-handel: Shopify och WooCommerce",
    projectsLabel: "e-handel",
    supportTitle: "Hjälp med er webbutik?",
    metaDescription:
      "Webbyrå för e-handel: vi bygger webbutiker i Shopify och WooCommerce med Klarna, frakt och SEO från start. Skriftlig offert och ni äger butiken.",
    h1: "Webbyrå för e-handel och webbutiker",
    tagline: "En webbutik som är lätt att handla i, enkel att sköta och byggd för att synas på Google.",
    intro:
      "Vi bygger webbutiker för småföretag i hela Sverige, i Shopify eller WooCommerce. Ni får betalning, frakt, produktsidor och SEO på plats från start, en skriftlig offert innan vi börjar och en butik som ni äger och kan sköta själva.",
    bullets: [
      "Webbutik i Shopify eller WooCommerce, beroende på vad ni behöver.",
      "Betalning med kort, Klarna och andra vanliga betalsätt i Sverige.",
      "Frakt, moms, villkor och ångerrätt uppsatta enligt svenska regler.",
      "Produkt- och kategorisidor som är byggda för att synas på Google.",
      "Genomgång av hur ni lägger in produkter och hanterar ordrar själva.",
    ],
    heroImage: "/img/shopify-dashboard.webp",
    techTitle: "Vilka plattformar bygger vi webbutiker i?",
    techIntro: "Vi väljer plattform efter sortiment, budget och vem som ska sköta butiken.",
    tech: [
      { name: "Shopify", text: "Webbutik med allt inbyggt" },
      { name: "WooCommerce", text: "E-handel i WordPress" },
      { name: "Klarna", text: "Faktura och delbetalning" },
      { name: "Search Console", text: "Synlighet på Google" },
      { name: "Analytics 4", text: "Köp och konvertering" },
    ],
    whyTitle: "Varför väljer småföretag oss för sin webbutik?",
    whyImage: "/img/ecommerce-dashboard.webp",
    why: [
      "Offert och tidsplan skriftligt innan vi börjar.",
      "SEO för produkter och kategorier ingår från start.",
      "Ni äger butiken, domänen och all kunddata.",
      "Ni lär er sköta produkter och ordrar själva.",
    ],
    stepsTitle: "Hur kommer ni igång med er webbutik?",
    steps: [
      { title: "Videomöte", text: "Vi går igenom sortiment, kunder, betalsätt och frakt." },
      { title: "Förslag och design", text: "Ni får val av plattform, offert och en design att godkänna." },
      { title: "Bygge och lansering", text: "Vi bygger i en testmiljö, testar köp från början till slut och lanserar." },
    ],
    alts: [
      { image: "/img/shopify-dashboard.webp", title: "Rätt plattform från början", body: "Ett litet sortiment som ska ut snabbt passar ofta i Shopify. En butik som redan har en WordPress-sajt eller behöver mycket egen anpassning passar ofta i WooCommerce. Vi förklarar skillnaden innan ni bestämmer er." },
      { image: "/img/ecommerce-dashboard.webp", title: "Byggd för att sälja och synas", body: "Tydliga produktsidor, en enkel kassa och kategorier som matchar det kunderna söker efter ger både fler köp och bättre placeringar på Google.", reverse: true },
    ],
    centeredTitle: "Webbutik och SEO på ett ställe",
    centeredBody: "När samma team bygger butiken och arbetar med SEO behöver ni inte samordna flera leverantörer. Butiken är redo att synas på Google från första dagen.",
    sections: [
      {
        h2: "Vad gör en webbyrå för e-handel?",
        body: [
          "En webbyrå för e-handel planerar, designar och bygger er webbutik och ser till att allt runt omkring fungerar: betalning, frakt, moms, villkor och kopplingar till andra system. Målet är en butik där kunden hittar rätt produkt och kan betala utan krångel.",
          "Vi tar också hand om grunden för SEO, eftersom en butik som inte syns på Google behöver betala för varje besök via annonser. Kategorier, produktsidor och tekniska inställningar byggs så att Google kan läsa och visa dem.",
        ],
      },
      {
        h2: "Shopify eller WooCommerce, vilken plattform passar er?",
        body: ["Båda fungerar bra för svenska småföretag. Skillnaden ligger i hur mycket ni vill sköta själva och hur mycket butiken behöver anpassas:"],
        table: {
          head: ["", "Shopify", "WooCommerce"],
          rows: [
            ["Kostnad", "Månadsavgift till Shopify, hosting ingår", "Tillägget är gratis, webbhotell och tillägg köps separat"],
            ["Drift och säkerhet", "Shopify sköter servrar och uppdateringar", "Ni eller vi sköter uppdateringar och säkerhetskopior"],
            ["Anpassning", "Stor genom appar och teman", "Mycket stor, allt i WordPress går att ändra"],
            ["Passar när", "Ni vill komma igång snabbt och sköta butiken enkelt", "Ni redan har WordPress eller behöver egna funktioner"],
          ],
        },
        after: ["Är ni osäkra hjälper vi er att välja efter sortiment, budget och vem som ska sköta butiken. Läs också om hur vi bygger [hemsidor för företag](/tjanster/webbdesign)."],
      },
      {
        h2: "Vad ingår när vi bygger er webbutik?",
        body: ["Varje webbutik som vi bygger har samma grund:"],
        bullets: [
          "Design som visar era produkter tydligt, lika bra på telefonen som på datorn.",
          "Produktsidor med bilder, pris, lagerstatus, leveranstid och en tydlig köpknapp.",
          "Kategorier och filter som gör det lätt att hitta rätt produkt.",
          "Kassa med kort, Klarna och de betalsätt era kunder förväntar sig.",
          "Fraktalternativ, fraktpriser och leveransvillkor.",
          "Köpvillkor, integritetspolicy och cookiebanner.",
          "Grundläggande SEO: titlar, metabeskrivningar, strukturerad data för produkter och sitemap.",
          "Analys av besök och köp i Google Analytics.",
        ],
      },
      {
        h2: "Vilka regler gäller för en webbutik i Sverige?",
        body: [
          "En svensk webbutik som säljer till konsumenter behöver följa några regler. Vi ser till att butiken är uppsatt efter dem, men ansvaret för villkoren ligger hos er som säljare.",
        ],
        bullets: [
          "Ångerrätt: konsumenter har normalt 14 dagars ångerrätt vid köp på nätet, och det ska stå i villkoren.",
          "Tydliga priser: totalpriset med moms och eventuella fraktkostnader ska visas innan kunden betalar.",
          "Köpvillkor och kontaktuppgifter: vem som säljer, hur man reklamerar och hur man når er.",
          "Personuppgifter: hur ni hanterar kunddata enligt GDPR.",
          "Cookies: samtycke innan ni sätter cookies som inte är nödvändiga, till exempel för statistik och annonser.",
        ],
        after: ["Konsumentverket har mer information om vad som gäller vid handel på nätet."],
      },
      {
        h2: "Hur får en webbutik fler besökare från Google?",
        body: [
          "De flesta webbutiker får sina bästa besökare från sökningar på kategorier och produkter, som ”vinterjacka dam” eller ”ekologiskt kaffe”. Därför börjar vi med att ta reda på vad era kunder söker efter och bygger kategorierna efter det.",
          "Det här gör störst skillnad för en webbutik:",
        ],
        ordered: true,
        bullets: [
          "Kategorisidor med en kort, unik text som svarar på vad kunden letar efter.",
          "Egna produkttexter i stället för tillverkarens text, som många andra butiker också använder.",
          "Snabba sidor med komprimerade bilder, eftersom långsamma butiker tappar både köp och placeringar.",
          "Strukturerad data för produkter, så att pris och lagerstatus kan visas direkt i sökresultaten.",
          "Interna länkar mellan kategorier, produkter och guider.",
        ],
        after: ["Vill ni växa vidare efter lanseringen kan vi fortsätta med [SEO för er webbutik](/tjanster/seo). Vill ni först veta var butiken står i dag kan ni beställa en [gratis SEO-check](/tjanster/seo-analys)."],
      },
      {
        h2: "Vad kostar en webbutik?",
        body: [
          "Priset beror på hur många produkter och kategorier butiken ska ha, vilken plattform ni väljer och vilka kopplingar som behövs, till exempel till lager, bokföring eller affärssystem. Flytt av produkter och kunder från en gammal butik tar också tid.",
          "Utöver bygget tillkommer löpande kostnader: månadsavgift för Shopify eller webbhotell för WooCommerce, appar eller tillägg, avgifter för betalning och domän. Vi går igenom alla kostnader i offerten, så att ni vet vad butiken kostar att driva och inte bara att bygga.",
        ],
        after: ["Se mer om prisnivåer under [priser](/priser)."],
      },
      {
        h2: "Kan ni flytta vår befintliga webbutik?",
        body: [
          "Ja. Vi flyttar produkter, kategorier, kunder och ordrar där plattformen tillåter det, och sätter upp omdirigeringar från alla gamla adresser. Det gör att ni behåller de placeringar på Google som butiken redan har.",
          "Före flytten listar vi alla sidor som får besök i dag, och efter flytten följer vi upp i Search Console att Google har hittat de nya adresserna.",
        ],
      },
      {
        h2: "Hur väljer ni rätt webbyrå för e-handel?",
        body: ["Titta på det här innan ni bestämmer er:"],
        ordered: true,
        bullets: [
          "Att byrån har byggt webbutiker tidigare och kan visa dem.",
          "Att offerten säger vad som ingår, och vad butiken kostar att driva varje månad.",
          "Att ni äger butiken, domänen och kunddata.",
          "Att SEO för kategorier och produkter ingår från början.",
          "Vad som händer efter lansering: support, uppdateringar och ändringar.",
        ],
        after: ["Se exempel på vårt arbete under [referenser](/referenser)."],
      },
    ],
    faq: [
      { q: "Ska vi välja Shopify eller WooCommerce?", a: "Shopify passar när ni vill komma igång snabbt och slippa sköta servrar. WooCommerce passar när ni redan har WordPress eller behöver mycket egen anpassning. Vi hjälper er att välja." },
      { q: "Vad kostar det att bygga en webbutik?", a: "Det beror på antal produkter, plattform och kopplingar. Ni får en skriftlig offert efter första mötet, med både bygget och de löpande kostnaderna." },
      { q: "Kan kunderna betala med Klarna?", a: "Ja. Klarna finns för både Shopify och WooCommerce, tillsammans med kortbetalning och andra vanliga betalsätt i Sverige." },
      { q: "Kan vi lägga in produkter själva?", a: "Ja. Ni får en genomgång av hur ni lägger in produkter, ändrar priser och hanterar ordrar." },
      { q: "Ingår SEO när ni bygger webbutiken?", a: "Ja. Titlar, metabeskrivningar, kategoristruktur, strukturerad data för produkter och sitemap ingår från början. Löpande SEO efter lansering är ett eget upplägg." },
      { q: "Kan ni flytta vår gamla webbutik?", a: "Ja. Vi flyttar produkter och kategorier och sätter upp omdirigeringar från de gamla adresserna, så att ni behåller er synlighet på Google." },
      { q: "Vem äger webbutiken när den är klar?", a: "Det gör ni: butiken, domänen, produkterna och all kunddata." },
      { q: "Hur lång tid tar det att bygga en webbutik?", a: "En mindre webbutik brukar ta några veckor. En butik med många produkter eller kopplingar till andra system tar längre tid. Tidsplanen står i förslaget." },
      { q: "Hjälper ni till med villkor och ångerrätt?", a: "Vi sätter upp sidor för köpvillkor, ångerrätt och integritet och visar vad som brukar ingå. Innehållet i villkoren är ert ansvar som säljare." },
    ],
  },
];

export function getService(slug) {
  return SERVICES.find((s) => s.slug === slug);
}
