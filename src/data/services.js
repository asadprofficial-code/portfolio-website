import { AI_SV_SERVICES } from "@/data/aiSearchSv";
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
        after: ["Vill ni först förstå grunderna? Läs vår [guide till sökmotoroptimering](/sv-se/guide/sokmotoroptimering)."],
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
          "Eftersom vi även [bygger webbplatser](/sv-se/tjanster/webbdesign) gör vi de tekniska ändringarna själva. Ni behöver inte skicka vidare en lista till någon annan utvecklare.",
        ],
      },
      {
        h2: "Varför börjar allt med en SEO-analys?",
        body: [
          "Alla uppdrag börjar med en SEO-analys: en genomgång av teknik, indexering, sökord, innehåll och länkar, jämfört med de företag som syns före er i dag. Ni får en prioriterad åtgärdslista där varje åtgärd är sorterad efter effekt och arbetsinsats.",
          "Analysen kan också köpas separat. Läs mer om vad som ingår, eller beställ en gratis SEO-check, på sidan om [SEO-analys](/sv-se/tjanster/seo-analys). Vill ni hellre ha en personlig kontakt som gör jobbet, läs om hur vi arbetar som [SEO-konsult](/sv-se/tjanster/seo-konsult).",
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
        after: ["Läs mer om hur vi arbetar som [AI SEO-byrå](/sv-se/tjanster/ai-seo), med [AEO](/sv-se/tjanster/aeo) och som [GEO-byrå](/sv-se/tjanster/geo)."],
      },
      {
        h2: "När behöver ni lokal SEO och en Google Företagsprofil?",
        body: [
          "Har ni kunder i ett visst område, som en ort, en kommun eller en region, är lokal SEO ofta det snabbaste sättet att få fler samtal. Det handlar om att synas i Google Maps och i kartrutan överst i sökresultatet.",
          "Vi går igenom och fyller i er Google Företagsprofil, ser till att namn, adress och telefonnummer är lika överallt, hjälper er att få fler omdömen och bygger sidor på sajten som beskriver ert område.",
          "Läs mer om hur vi arbetar som [SEO-byrå i Göteborg](/sv-se/seo-byra-goteborg) och som [SEO-byrå i Stockholm](/sv-se/seo-byra-stockholm).",
        ],
      },
      {
        h2: "Hur skiljer sig SEO för e-handel, tjänsteföretag och B2B?",
        body: [
          "Upplägget skiljer sig beroende på vad ni säljer. En webbutik behöver kategorisidor och produktsidor som rankar, och en teknisk grund som klarar filter och många produkter. Ett tjänsteföretag behöver tydliga sidor per tjänst och ofta lokal synlighet.",
          "För B2B kan sökord med mycket få sökningar vara de mest värdefulla, eftersom en enda ny kund kan vara värd mycket. Vi anpassar planen efter det.",
        ],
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
        after: ["Efter en kort genomgång får ni en skriftlig offert. Ni betalar aldrig för arbete ni inte har godkänt. Se mer om vad som påverkar priset under [priser](/sv-se/priser)."],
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
        after: ["Vill du veta hur en analys går till steg för steg? Läs vår [guide till sökmotoroptimering](/sv-se/guide/sokmotoroptimering)."],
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
          "Vill ni sedan ha hjälp löpande kan analysen bli starten på ett samarbete med vår [SEO-byrå](/sv-se/tjanster/seo).",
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
    slug: "seo-konsult",
    name: "SEO-konsult",
    short: "Personlig SEO-hjälp: ni arbetar direkt med den som gör jobbet.",
    image: "/img/about-hero.webp",
    metaTitle: "SEO-konsult för småföretag: personlig hjälp med SEO",
    projectsLabel: "SEO",
    supportTitle: "Vill ni ha en SEO-konsult som gör jobbet?",
    primaryCta: { href: "#kontakt", label: "Boka ett kort videomöte" },
    formTitle: "Prata med en SEO-konsult",
    formLead:
      "Skicka er webbadress och berätta vad ni vill synas på. Vi svarar inom en arbetsdag med de viktigaste förbättringarna och ett förslag på hur vi kan hjälpa till. Det kostar ingenting och ni binder er inte till något.",
    metaDescription:
      "Anlita en SEO-konsult som gör jobbet själv: analys, sökord, teknisk SEO och texter. Direktkontakt, tydlig offert och ingen lång bindningstid.",
    h1: "SEO-konsult för småföretag",
    tagline: "Personlig hjälp med sökmotoroptimering, från analys till genomförande, utan byråns mellanled.",
    intro:
      "En SEO-konsult hjälper ditt företag att synas högre på Google genom att analysera sajten, välja rätt sökord och genomföra förbättringarna. Hos oss pratar du direkt med de som gör arbetet. Du får en tydlig plan, en skriftlig offert och samma kontaktperson hela vägen.",
    bullets: [
      "SEO-analys och en prioriterad plan för just er sajt.",
      "Sökordsanalys: vad era kunder söker på och vilka sidor som ska ranka.",
      "Teknisk SEO: indexering, laddningstid och struktur.",
      "Texter och innehåll som svarar på kundernas frågor.",
      "Löpande uppföljning med rapport i klartext.",
    ],
    heroImage: "/img/about-hero.webp",
    techTitle: "Vilka verktyg använder vi?",
    techIntro: "Vi kombinerar verktygens data med en manuell genomgång och prioriterar efter era mål.",
    tech: [
      { name: "Search Console", text: "Indexering, klick och visningar" },
      { name: "Semrush", text: "Sökord och konkurrenter" },
      { name: "PageSpeed", text: "Laddningstid och Core Web Vitals" },
      { name: "Analytics 4", text: "Besök och förfrågningar" },
      { name: "Lighthouse", text: "Prestanda och tillgänglighet" },
    ],
    whyTitle: "Varför välja en SEO-konsult i stället för en stor byrå?",
    whyImage: "/img/web-dev-workspace.webp",
    why: [
      "Ni pratar med den som gör jobbet, inte med en säljare.",
      "Ni betalar för arbete, inte för en stor organisation.",
      "Planen är gjord för er sajt, inte ett standardpaket.",
      "Vi kan både SEO och webbutveckling, så åtgärderna blir gjorda.",
      "Ingen lång bindningstid innan ni har sett vad arbetet ger.",
    ],
    stepsTitle: "Hur går det till att anlita oss som SEO-konsult?",
    steps: [
      { title: "Kort videomöte", text: "Vi går igenom sajten, era mål och vilka kunder ni vill nå." },
      { title: "Analys och plan", text: "Ni får en prioriterad plan och en skriftlig offert." },
      { title: "Genomförande", text: "Vi gör arbetet och rapporterar varje månad vad som har hänt." },
    ],
    alts: [
      {
        image: "/img/seo-dashboard.webp",
        title: "Från analys till genomförande",
        body: "Många SEO-konsulter levererar en rapport och lämnar resten till er. Vi gör åtgärderna själva, eftersom vi både bygger webbplatser och arbetar med SEO.",
      },
      {
        image: "/img/content-writing-workspace.webp",
        title: "Texter som svarar på frågor",
        body: "Vi skriver tjänstesidor och artiklar som svarar på det kunderna söker efter, så att både Google och besökarna förstår vad ni erbjuder.",
        reverse: true,
      },
    ],
    centeredTitle: "En tydlig plan i stället för ett standardpaket",
    centeredBody: "Ni får veta vad som ska göras, i vilken ordning och varför, innan ni lägger pengar på det.",
    sections: [
      {
        h2: "Vad gör en SEO-konsult?",
        body: [
          "En SEO-konsult arbetar med att få ett företags webbplats att synas högre i Googles organiska sökresultat, alltså de resultat som inte är annonser. Arbetet börjar med en analys av sajten och konkurrenterna och fortsätter med de åtgärder som ger störst effekt.",
          "I praktiken handlar det om att rätt sidor rankar på rätt sökord, att Google kan hitta och förstå sajten, att innehållet svarar på kundernas frågor och att andra sajter länkar till er.",
        ],
      },
      {
        h2: "Vad ingår när ni anlitar oss som SEO-konsult?",
        body: ["Upplägget anpassas efter er sajt, men arbetet bygger på samma delar:"],
        bullets: [
          "SEO-analys: indexering, laddningstid, sökord, innehåll och länkar. Läs mer om vår [SEO-analys](/sv-se/tjanster/seo-analys).",
          "Sökordsanalys: vilka sökord kunderna använder, hur svåra de är och vilken sida som ska ranka på vilket sökord.",
          "Teknisk SEO: robots.txt, sitemap, omdirigeringar, strukturerad data och Core Web Vitals.",
          "Innehåll: tjänstesidor, guider och texter som svarar först och förklarar sedan.",
          "Lokal SEO: Google Företagsprofil och lokala sidor för de orter ni arbetar i.",
          "Uppföljning: en månadsrapport med klick, visningar, placeringar och förfrågningar.",
        ],
      },
      {
        h2: "Vad är skillnaden mellan en SEO-konsult och en SEO-byrå?",
        body: [
          "En SEO-byrå har ofta flera roller, som säljare, projektledare och specialister, och arbetar med standardpaket. En SEO-konsult arbetar närmare kunden, ofta som en del av teamet, och tar ansvar för hela arbetet själv.",
          "Vi är ett litet team, så ni får det bästa av båda: direktkontakt med de som gör jobbet och kompetens inom både SEO och webbutveckling. Vill ni ha ett större upplägg kan ni läsa om våra tjänster inom [SEO för företag](/sv-se/tjanster/seo).",
        ],
      },
      {
        h2: "När behöver ett företag en SEO-konsult?",
        body: ["En SEO-konsult gör störst nytta i de här lägena:"],
        bullets: [
          "Sajten får få besök från Google trots att ni har bra tjänster.",
          "Trafiken har minskat efter en ny hemsida eller ett byte av plattform.",
          "Ni vet inte vilka sökord ni ska satsa på eller vilka sidor som saknas.",
          "Ni har en marknadsavdelning eller en utvecklare som behöver en tydlig plan.",
          "Ni vill ha hjälp en kortare period i stället för ett långt byråavtal.",
        ],
      },
      {
        h2: "Hur arbetar vi som SEO-konsult?",
        ordered: true,
        body: ["Vi följer samma ordning i varje uppdrag, eftersom de första stegen avgör vad som ger mest:"],
        bullets: [
          "Vi går igenom era mål, era kunder och vad som har gjorts tidigare.",
          "Vi analyserar sajten, sökorden och konkurrenterna som ligger före er.",
          "Ni får en prioriterad plan med vad som ska göras först och varför.",
          "Vi genomför åtgärderna, eller skriver tydliga instruktioner till er utvecklare.",
          "Vi följer upp i Search Console och Analytics och justerar planen varje månad.",
        ],
      },
      {
        h2: "Hur lång tid tar det innan SEO ger resultat?",
        body: [
          "Tekniska fel som stoppar indexeringen kan ge effekt inom några veckor. Nya sidor och texter brukar ta några månader innan de når sin placering, och det går fortare i branscher med svag konkurrens.",
          "Ingen kan ärligt lova en viss placering på Google. Vi lovar ett tydligt arbetssätt och visar varje månad vad som har gjorts och vad det har gett.",
        ],
      },
      {
        h2: "Vad kostar en SEO-konsult?",
        body: [
          "Priset beror på hur stor sajten är, hur mycket som behöver göras och hur hård konkurrensen är. Ni kan börja med en analys till fast pris och sedan välja om ni vill ha löpande hjälp.",
          "Ni får en skriftlig offert efter ett kort möte, och ni betalar bara för arbete som ni har godkänt. Läs mer om prisnivåer på sidan [Priser](/sv-se/priser).",
        ],
      },
    ],
    faq: [
      { q: "Vad gör en SEO-konsult?", a: "En SEO-konsult analyserar er webbplats och konkurrenterna, tar fram en plan och genomför förbättringar så att sajten syns högre i Googles organiska sökresultat." },
      { q: "Vad är skillnaden mellan en SEO-konsult och en SEO-byrå?", a: "En konsult arbetar närmare kunden och tar ansvar för hela arbetet själv. En byrå har ofta fler roller och standardpaket. Hos oss pratar ni direkt med de som gör jobbet." },
      { q: "Arbetar ni på distans?", a: "Ja. Vi arbetar med företag i hela Sverige och har alla möten via video." },
      { q: "Kan ni göra åtgärderna själva?", a: "Ja. Vi bygger också webbplatser, så vi kan göra de flesta åtgärderna i WordPress, Shopify, WooCommerce och Next.js." },
      { q: "Behöver vi binda oss länge?", a: "Nej. Bindningstiden står i offerten, och vi rekommenderar inte långa avtal innan ni har sett vad arbetet ger." },
      { q: "Kan ni lova en förstaplats på Google?", a: "Nej, det kan ingen ärligt lova. Vi lovar ett tydligt arbetssätt och en rapport varje månad." },
      { q: "Hur snabbt svarar ni?", a: "Inom en arbetsdag, oftast med ett förslag på tid för ett kort videomöte." },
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
          "Byter ni från en gammal sajt flyttar vi med de gamla adresserna med omdirigeringar, så att ni inte tappar den trafik ni redan har. Vill ni sedan växa vidare kan vi fortsätta med [löpande SEO](/sv-se/tjanster/seo).",
        ],
      },
      {
        h2: "Vad kostar en hemsida?",
        body: [
          "Priset beror främst på hur många sidor sajten ska ha och vilka funktioner som behövs. Bokning, inloggning, avancerade formulär och kopplingar till andra system tar mest tid. En webbutik blir oftast dyrare än en vanlig hemsida, eftersom betalning, frakt och produkter ska sättas upp.",
          "Som jämförelse kostar enkla hemsidebyggare från några hundralappar i månaden, medan byråbyggda hemsidor ofta ligger mellan 25 000 och 350 000 kr.",
          "Efter första mötet får ni en skriftlig offert. Vill ni lägga till något längre fram får ni en ny offert innan vi gör det.",
        ],
        after: ["Se vad som påverkar priset under [priser](/sv-se/priser), eller läs vår [guide till att bygga hemsida för företag](/sv-se/guide/bygga-hemsida-foretag) om ni funderar på att bygga själva."],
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
        after: ["Vill ni veta hur er nuvarande sajt står sig innan ni bygger nytt? Börja med en [gratis SEO-analys](/sv-se/tjanster/seo-analys)."],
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
        after: ["En bra leverantör förklarar varför den föreslår en viss lösning, inte bara hur den ser ut.", "Har ni företaget i Västsverige? Läs om vår [webbyrå i Göteborg](/sv-se/webbyra-goteborg)."],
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
];

// AI SEO, AEO och GEO (UTKAST 30 dec 2026): src/data/aiSearchSv.js
SERVICES.push(...AI_SV_SERVICES);

export function getService(slug) {
  return SERVICES.find((s) => s.slug === slug);
}
