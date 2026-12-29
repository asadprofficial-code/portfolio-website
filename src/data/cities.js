// Stadssidor (tjänst × stad). Samma fält som tjänstesidorna i services.js, plus path, parent och city.
// Bara sanna lokala fakta: vi har inget kontor i städerna och arbetar på distans, och det står på varje sida.
export const CITY_PAGES = [
  {
    path: "/sv-se/seo-byra-goteborg",
    parent: "seo",
    parentName: "SEO",
    city: "Göteborg",
    slug: "seo-byra-goteborg",
    name: "SEO-byrå Göteborg",
    projectsLabel: "SEO",
    supportTitle: "Vill ni synas bättre i Göteborg?",
    metaTitle: "SEO-byrå Göteborg: sökmotoroptimering för småföretag",
    metaDescription:
      "SEO-byrå för småföretag i Göteborg med omnejd: sökmotoroptimering, lokal SEO och Google Företagsprofil. Skriftlig offert och rapport varje månad.",
    h1: "SEO-byrå i Göteborg för småföretag",
    tagline: "Sökmotoroptimering för företag i Göteborg, Mölndal, Kungsbacka och resten av regionen.",
    intro:
      "Vi hjälper småföretag i Göteborg att synas när kunderna söker på Google och i AI-tjänster. Vi arbetar på distans med möten via video, gör det tekniska arbetet själva och visar resultatet i en rapport varje månad.",
    bullets: [
      "SEO-analys av er sajt jämfört med de företag som rankar i Göteborg i dag.",
      "Sökord för Göteborg och de orter där era kunder faktiskt finns, som Mölndal, Partille eller Kungälv.",
      "Google Företagsprofil och lokala uppgifter som stämmer överallt.",
      "Tekniska ändringar, texter och interna länkar som vi gör själva.",
      "Månadsrapport på svenska med klick, placeringar och förfrågningar.",
    ],
    heroImage: "/img/seo-dashboard.webp",
    techTitle: "Vilka verktyg använder vi för SEO i Göteborg?",
    techIntro: "Samma verktyg som i allt vårt SEO-arbete, med sökdata filtrerad på Göteborg och närliggande orter.",
    tech: [
      { name: "Search Console", text: "Klick och placeringar" },
      { name: "Analytics 4", text: "Besök och förfrågningar" },
      { name: "Semrush", text: "Sökord och konkurrenter" },
      { name: "Företagsprofil", text: "Synlighet i Google Maps" },
      { name: "PageSpeed", text: "Laddtid och Core Web Vitals" },
    ],
    whyTitle: "Varför väljer företag i Göteborg oss för SEO?",
    whyImage: "/img/content-writing-workspace.webp",
    why: [
      "Ni pratar direkt med den som gör jobbet, utan säljare emellan.",
      "Skriftlig offert innan vi börjar, och ni äger alla konton och all data.",
      "Vi bygger sidor för orterna där era kunder finns, inte bara för stadens namn.",
      "Inga köpta länkar och inga löften om förstaplatser.",
    ],
    stepsTitle: "Hur kommer ni igång med SEO i Göteborg?",
    steps: [
      { title: "Videomöte", text: "Vi går igenom sajten, era tjänster och vilka områden i Göteborg ni vill få kunder från." },
      { title: "Analys och plan", text: "Ni får en prioriterad åtgärdslista och en skriftlig offert." },
      { title: "Start", text: "Vi börjar med det som ger störst effekt och rapporterar varje månad." },
    ],
    alts: [
      { image: "/img/web-dev-workspace.webp", title: "En plan för just ert område", body: "Ett företag som jobbar på Hisingen och ett som tar uppdrag i hela Västra Götaland behöver olika sidor och sökord. Planen utgår från var era kunder finns." },
      { image: "/img/ecommerce-dashboard.webp", title: "Uppföljning i siffror", body: "Varje åtgärd följs upp i Search Console och Analytics. Ser vi att något inte ger effekt ändrar vi det och berättar varför.", reverse: true },
    ],
    centeredTitle: "SEO för Göteborg, gjort på distans",
    centeredBody: "Ni behöver inte träffa oss på ett kontor för att synas i Göteborg. Det som avgör är sajten, er Google Företagsprofil och att ert företag nämns på rätt ställen.",
    sections: [
      {
        h2: "Vad gör en SEO-byrå för ett företag i Göteborg?",
        body: [
          "En SEO-byrå ser till att ert företag syns i Googles vanliga sökresultat och i kartan när någon i Göteborg söker efter det ni erbjuder. Det betyder en sajt som Google kan läsa, sidor som svarar på det kunderna söker efter och en Google Företagsprofil som är komplett.",
          "Göteborg är Sveriges näst största stad, och många söker med ett område i stället för staden: Mölndal, Partille, Kungsbacka, Kungälv eller Lerum. Därför börjar vi med att ta reda på vilka orter och sökord som ger kunder till just er, innan vi skriver en enda rad.",
        ],
      },
      {
        h2: "Hur fungerar lokal SEO i Göteborg?",
        body: [
          "Lokal SEO handlar om att synas i kartrutan och i Google Maps, där de flesta som söker efter en tjänst i närheten klickar först. Google väger in avstånd, hur väl er profil matchar sökningen och hur känt och omtyckt företaget är.",
          "För ett företag i Göteborg innebär det i praktiken:",
        ],
        bullets: [
          "En Google Företagsprofil med rätt kategori, tjänster, öppettider och bilder från verkligheten.",
          "Serviceområden som stämmer med var ni faktiskt tar uppdrag, till exempel Hisingen, Mölndal eller Kungsbacka.",
          "Samma namn, adress och telefonnummer på sajten, i profilen och i kataloger som Hitta.se och Eniro.",
          "Omdömen från riktiga kunder, som ni ber om efter varje avslutat jobb.",
          "En sida på sajten per tjänst, och egna sidor för orter där ni har riktiga uppdrag att visa.",
        ],
      },
      {
        h2: "Vilka områden i Göteborg söker era kunder i?",
        body: [
          "Göteborgsregionen består av 13 kommuner, och kunderna söker ofta med den ort eller stadsdel där de bor. Den som bor i Mölnlycke skriver sällan Göteborg i sökrutan, utan Mölnlycke eller Härryda. Därför tar vi reda på vilka orter som ger er förfrågningar innan vi bygger några sidor.",
          "Det här är områden som ofta finns med i sökningar i regionen:",
        ],
        bullets: [
          "Stadsdelar i Göteborg: Centrum, Majorna, Linnéstaden, Haga, Hisingen, Frölunda, Örgryte och Angered.",
          "Kommuner söder och öster om staden: Mölndal, Härryda, Kungsbacka, Partille och Lerum.",
          "Kommuner norr om staden: Kungälv, Ale och Lilla Edet.",
          "Kusten och öarna: Öckerö, Stenungsund och Tjörn.",
        ],
        after: [
          "Vi bygger bara egna sidor för orter där ni har riktiga uppdrag, kunder eller referenser att visa. En sida som bara byter ut ortens namn hjälper varken Google eller kunden.",
        ],
      },
      {
        h2: "Vilka sökningar ger kunder i Göteborg?",
        body: ["De flesta som letar efter en tjänst i Göteborg söker på något av de här sätten, och vi går igenom alla i sökordsanalysen:"],
        bullets: [
          "Tjänst och stad, som ”elektriker göteborg” eller ”redovisningsbyrå i göteborg”.",
          "Tjänst och ort eller stadsdel, som ”tandläkare mölndal” eller ”frisör hisingen”.",
          "Tjänst och ”nära mig”, där Google utgår från var personen befinner sig.",
          "Frågor, som ”vad kostar en takläggare i göteborg”, som en tydlig sida kan svara på direkt.",
        ],
        after: [
          "En del skriver göteborg utan prickar över ö. Google förstår oftast att det är samma sak, men vi kontrollerar hur sökresultaten ser ut för båda stavningarna innan vi väljer sökord.",
        ],
      },
      {
        h2: "Vilka företag i Göteborg hjälper vi?",
        body: [
          "Vi arbetar främst med småföretag: tjänsteföretag som hantverkare, konsulter och kliniker, lokala butiker och webbutiker som säljer i hela Sverige.",
          "Göteborg har ett starkt näringsliv inom fordonsindustri, logistik och handel, med Volvo och Göteborgs hamn som stora namn. Många mindre företag i regionen säljer till andra företag. För dem kan sökord med få sökningar i månaden vara de mest värdefulla, eftersom en enda ny kund kan vara värd mycket. Vi anpassar planen efter det.",
        ],
      },
      {
        h2: "Vad ingår i vår sökmotoroptimering i Göteborg?",
        body: ["Arbetet följer samma ordning som i [vår SEO-tjänst](/sv-se/tjanster/seo), med fokus på er region:"],
        ordered: true,
        bullets: [
          "SEO-analys: teknik, indexering, innehåll och länkar, jämfört med de företag som rankar i Göteborg i dag.",
          "Sökordsanalys: vilka sökningar i Göteborg och närliggande orter som leder till förfrågningar.",
          "Teknisk SEO: laddtid, mobilvänlighet, sitemap och strukturerad data som visar var ni verkar.",
          "Innehåll: tjänstesidor och ortssidor som svarar på kundens frågor, med rubriker formulerade som frågor.",
          "Lokala länkar och omnämnanden: kataloger, branschorganisationer och samarbetspartners i regionen.",
          "Rapport varje månad: vad som har gjorts, vad som har förändrats och vad som händer härnäst.",
        ],
        after: [
          "Vet ni inte var ni står i dag kan ni börja med en [gratis SEO-check](/sv-se/tjanster/seo-analys).",
        ],
      },
      {
        h2: "Vad kostar en SEO-byrå i Göteborg?",
        body: [
          "Priset beror på hur stor sajten är, hur hård konkurrensen är i er bransch och hur mycket som ska göras varje månad. Som riktmärke ligger månadsavtal hos svenska SEO-byråer ofta mellan 3 000 och 15 000 kr i månaden eller mer, och konsulter som tar timpris tar ofta mellan 600 och 1 500 kr i timmen.",
          "Hos oss kan ni välja mellan tre upplägg:",
        ],
        table: {
          head: ["Upplägg", "Vad det innebär", "Passar när"],
          rows: [
            ["SEO-analys", "En genomgång med prioriterad åtgärdslista, engångspris", "Ni vill veta vad som behöver göras först"],
            ["Löpande SEO", "Månadsupplägg för analys, åtgärder, texter och rapport", "Ni vill växa stadigt i Göteborg utan att göra arbetet själva"],
            ["Lokal SEO", "Google Företagsprofil, lokala uppgifter och ortssidor", "Ni har kunder i ett avgränsat område"],
          ],
        },
        after: ["Efter en kort genomgång får ni en skriftlig offert. Ni betalar aldrig för arbete ni inte har godkänt."],
      },
      {
        h2: "Måste en SEO-byrå finnas i Göteborg?",
        body: [
          "Nej. Google rankar er sajt, inte byråns adress. Det som spelar roll är att byrån förstår vilka områden och sökningar som är viktiga för er och gör arbetet ordentligt.",
          "Vi har inget kontor i Göteborg. Vi arbetar på distans med möten via video och svarar inom en arbetsdag. Det gör att ni får en direkt kontakt med den som gör jobbet, utan resor och utan mellanhänder.",
        ],
      },
      {
        h2: "Hur lång tid tar det att synas i Göteborg?",
        body: [
          "Tekniska fel kan ge effekt redan efter några veckor när Google har läst om sidorna. En komplett Google Företagsprofil kan märkas i kartan ganska snabbt. Nya sidor och texter tar oftast några månader.",
          "Hur snabbt det går beror på konkurrensen i er bransch i Göteborg och hur sajten ser ut i dag. Vi mäter från första dagen, så att ni kan följa utvecklingen själva.",
        ],
      },
      {
        h2: "Hur väljer ni rätt SEO-byrå i Göteborg?",
        body: ["Be byrån visa hur de skulle arbeta med just er, och var försiktig om byrån:"],
        ordered: true,
        bullets: [
          "Garanterar förstaplatsen på Google. Ingen kan lova det ärligt.",
          "Inte kan förklara vad som görs varje månad.",
          "Vill äga era konton, er Google Företagsprofil eller ert innehåll.",
          "Kräver lång bindningstid innan ni har sett något resultat.",
          "Bara byter ut stadens namn på färdiga sidor. Google kan se sidor som saknar riktigt innehåll om orten.",
        ],
        after: ["Läs gärna mer om hur vi bygger [hemsidor för företag](/sv-se/tjanster/webbdesign) och om vår [webbyrå i Göteborg](/sv-se/webbyra-goteborg)."],
      },
      {
        h2: "Arbetar ni även i andra städer?",
        body: ["Ja. Vi hjälper företag i hela Sverige och har egna sidor för de städer där efterfrågan är störst:"],
        bullets: [
          "[SEO-byrå i Stockholm](/sv-se/seo-byra-stockholm) för företag i Storstockholm.",
          "[Webbyrå i Göteborg](/sv-se/webbyra-goteborg) om ni behöver en ny hemsida som är byggd för att synas.",
          "[SEO för hela Sverige](/sv-se/tjanster/seo) om era kunder inte finns på en enda ort.",
          "[Gratis SEO-check](/sv-se/tjanster/seo-analys) om ni först vill se var sajten står i dag.",
        ],
      },
    ],
    faq: [
      { q: "Har ni kontor i Göteborg?", a: "Nej. Vi arbetar på distans och har möten via video. Det påverkar inte hur ert företag syns i Göteborg, eftersom Google rankar er sajt och er företagsprofil." },
      { q: "Vad kostar SEO för ett företag i Göteborg?", a: "Månadsavtal hos svenska SEO-byråer ligger ofta mellan 3 000 och 15 000 kr i månaden eller mer. Efter en kort genomgång får ni vår skriftliga offert." },
      { q: "Kan ni hjälpa oss att synas i Mölndal, Partille eller Kungsbacka?", a: "Ja. Vi bygger sidor och serviceområden för de orter där ni tar uppdrag, så länge ni har riktiga kunder och uppdrag där att visa." },
      { q: "Hjälper ni till med Google Företagsprofil?", a: "Ja. Vi går igenom kategori, tjänster, serviceområden, bilder och uppgifter och visar hur ni samlar omdömen från riktiga kunder." },
      { q: "Kan ni garantera en förstaplats i Göteborg?", a: "Nej, det kan ingen ärligt lova. Vi lovar ett tydligt arbetssätt och rapporter som visar vad som har gjorts och vad det har gett." },
      { q: "Kan vi börja med bara en analys?", a: "Ja. SEO-analysen kan köpas separat, och den gratis SEO-checken kostar ingenting." },
      { q: "Behöver vi en egen sida för varje ort runt Göteborg?", a: "Nej. Börja med en stark sida per tjänst. Egna ortssidor lönar sig bara där ni har riktiga uppdrag och kunder, till exempel i Mölndal eller Kungsbacka." },
      { q: "Vad behöver ni från oss för att komma igång?", a: "Tillgång till sajten, Search Console, Google Analytics och er Google Företagsprofil, och en lista över era tjänster och de orter där ni tar uppdrag." },
      { q: "Fungerar SEO för företag som säljer till andra företag i Göteborg?", a: "Ja. Sökorden har ofta färre sökningar, men varje förfrågan kan vara värd mycket. Vi väljer sökord efter vad en ny kund är värd för er, inte bara efter antal sökningar." },
    ],
  },
  {
    path: "/sv-se/seo-byra-stockholm",
    parent: "seo",
    parentName: "SEO",
    city: "Stockholm",
    slug: "seo-byra-stockholm",
    name: "SEO-byrå Stockholm",
    projectsLabel: "SEO",
    supportTitle: "Vill ni synas bättre i Stockholm?",
    metaTitle: "SEO-byrå i Stockholm för småföretag",
    metaDescription:
      "SEO-byrå för småföretag i Stockholm: sökmotoroptimering, lokal SEO och Google Företagsprofil för hela Storstockholm. Skriftlig offert och månadsrapport.",
    h1: "SEO-byrå i Stockholm för småföretag",
    tagline: "Sökmotoroptimering för småföretag i Stockholm, från innerstaden till Solna, Nacka och Täby.",
    intro:
      "Vi hjälper småföretag i Stockholm att synas på Google och i AI-tjänster när kunderna söker efter det de erbjuder. Vi arbetar på distans med möten via video, gör det tekniska arbetet själva och rapporterar varje månad.",
    bullets: [
      "SEO-analys av er sajt jämfört med de företag som rankar i Stockholm i dag.",
      "Sökord för stadsdelar och kommuner där era kunder finns, som Södermalm, Solna eller Nacka.",
      "Google Företagsprofil och lokala uppgifter som stämmer överallt.",
      "Tekniska ändringar, texter och interna länkar som vi gör själva.",
      "Månadsrapport på svenska med klick, placeringar och förfrågningar.",
    ],
    heroImage: "/img/seo-dashboard.webp",
    techTitle: "Vilka verktyg använder vi för SEO i Stockholm?",
    techIntro: "Samma verktyg som i allt vårt SEO-arbete, med sökdata filtrerad på Stockholm och närliggande kommuner.",
    tech: [
      { name: "Search Console", text: "Klick och placeringar" },
      { name: "Analytics 4", text: "Besök och förfrågningar" },
      { name: "Semrush", text: "Sökord och konkurrenter" },
      { name: "Företagsprofil", text: "Synlighet i Google Maps" },
      { name: "PageSpeed", text: "Laddtid och Core Web Vitals" },
    ],
    whyTitle: "Varför väljer småföretag i Stockholm oss för SEO?",
    whyImage: "/img/content-writing-workspace.webp",
    why: [
      "Ni pratar direkt med den som gör jobbet, utan säljare emellan.",
      "Skriftlig offert innan vi börjar, och ni äger alla konton och all data.",
      "Vi väljer sökord som ett litet företag kan vinna, inte bara de dyraste.",
      "Inga köpta länkar och inga löften om förstaplatser.",
    ],
    stepsTitle: "Hur kommer ni igång med SEO i Stockholm?",
    steps: [
      { title: "Videomöte", text: "Vi går igenom sajten, era tjänster och vilka delar av Stockholm ni vill få kunder från." },
      { title: "Analys och plan", text: "Ni får en prioriterad åtgärdslista och en skriftlig offert." },
      { title: "Start", text: "Vi börjar med det som ger störst effekt och rapporterar varje månad." },
    ],
    alts: [
      { image: "/img/web-dev-workspace.webp", title: "Sökord som ett litet företag kan vinna", body: "De bredaste sökorden i Stockholm tas ofta av stora byråer och kedjor. Vi letar efter sökningar med tydlig köpavsikt där ett mindre företag har en ärlig chans." },
      { image: "/img/ecommerce-dashboard.webp", title: "Uppföljning i siffror", body: "Varje åtgärd följs upp i Search Console och Analytics. Ser vi att något inte ger effekt ändrar vi det och berättar varför.", reverse: true },
    ],
    centeredTitle: "SEO för Stockholm, gjort på distans",
    centeredBody: "Ni behöver inte träffa oss på ett kontor för att synas i Stockholm. Det som avgör är sajten, er Google Företagsprofil och att ert företag nämns på rätt ställen.",
    sections: [
      {
        h2: "Vad gör en SEO-byrå för ett småföretag i Stockholm?",
        body: [
          "En SEO-byrå ser till att ert företag syns i Googles vanliga sökresultat och i kartan när någon i Stockholm söker efter det ni erbjuder. Det betyder en sajt som Google kan läsa, sidor som svarar på det kunderna söker efter och en Google Företagsprofil som är komplett.",
          "Konkurrensen i Stockholm är ofta hårdare än i resten av landet, eftersom fler företag slåss om samma sökningar. Därför börjar vi med att hitta de sökningar där ert företag faktiskt kan synas, i stället för att jaga de bredaste orden.",
        ],
      },
      {
        h2: "Hur fungerar lokal SEO i Stockholm?",
        body: [
          "Lokal SEO handlar om att synas i kartrutan och i Google Maps. I en stor stad spelar avståndet stor roll: den som söker på Södermalm får ofta andra företag i kartan än den som söker i Kista eller Täby.",
          "För ett företag i Stockholm innebär det i praktiken:",
        ],
        bullets: [
          "En Google Företagsprofil med rätt kategori, tjänster, öppettider och bilder från verkligheten.",
          "Serviceområden som stämmer med var ni tar uppdrag, till exempel innerstaden, Solna, Sundbyberg eller Nacka.",
          "Samma namn, adress och telefonnummer på sajten, i profilen och i kataloger som Hitta.se och Eniro.",
          "Omdömen från riktiga kunder, som ni ber om efter varje avslutat jobb.",
          "Egna sidor för stadsdelar och kommuner där ni har riktiga uppdrag att visa.",
        ],
      },
      {
        h2: "Vilka delar av Stockholm söker era kunder i?",
        body: [
          "Stockholms län har 26 kommuner, och i Stockholms stad söker många med stadsdelen i stället för staden. Den som bor i Bromma skriver ofta ”bromma” i sökrutan, och den som bor i Täby skriver sällan Stockholm alls. Därför tar vi reda på vilka områden som ger er förfrågningar innan vi bygger några sidor.",
          "Det här är områden som ofta finns med i sökningar i Storstockholm:",
        ],
        bullets: [
          "Innerstaden: Södermalm, Kungsholmen, Vasastan, Östermalm och Norrmalm.",
          "Västerort och söderort: Bromma, Vällingby, Hägersten, Älvsjö och Farsta.",
          "Kommuner norr om staden: Solna, Sundbyberg, Danderyd, Täby, Sollentuna och Järfälla.",
          "Kommuner öster och söder om staden: Nacka, Lidingö, Huddinge, Haninge och Södertälje.",
        ],
        after: [
          "Vi bygger bara egna sidor för områden där ni har riktiga uppdrag, kunder eller referenser att visa. En sida som bara byter ut namnet på stadsdelen hjälper varken Google eller kunden.",
        ],
      },
      {
        h2: "Hur kan ett litet företag konkurrera på Google i Stockholm?",
        body: [
          "De bredaste sökorden i Stockholm, som bara tjänst och stad, är ofta upptagna av stora företag och byråer med många länkar. Ett litet företag vinner oftare på att vara bäst för en smalare sökning.",
          "Det gör vi i praktiken så här:",
        ],
        ordered: true,
        bullets: [
          "Vi väljer sökord med en tydlig tjänst och ett avgränsat område, som ”badrumsrenovering bromma” i stället för bara ”badrum stockholm”.",
          "Vi skriver sidor som svarar bättre på kundens frågor än det som rankar i dag, med pris, arbetssätt och exempel.",
          "Vi ser till att Google Företagsprofilen är komplett, eftersom kartan ofta syns före de vanliga resultaten.",
          "Vi skaffar omnämnanden från lokala kataloger, branschorganisationer och samarbetspartners i stället för att köpa länkar.",
        ],
      },
      {
        h2: "Vilka företag i Stockholm hjälper vi?",
        body: [
          "Vi arbetar främst med småföretag: tjänsteföretag som hantverkare, konsulter, kliniker och salonger, lokala butiker och webbutiker som säljer i hela Sverige.",
          "Stockholm har många företag inom tjänster, IT och handel, från Kista i norr till Södertälje i söder. För ett litet företag här är det sällan rätt att försöka ranka på bara stadens namn. Det lönar sig oftare att synas för en tydlig tjänst i ett avgränsat område.",
        ],
      },
      {
        h2: "Vad ingår i vår sökmotoroptimering i Stockholm?",
        body: ["Arbetet följer samma ordning som i [vår SEO-tjänst](/sv-se/tjanster/seo), med fokus på Stockholm:"],
        ordered: true,
        bullets: [
          "SEO-analys: teknik, indexering, innehåll och länkar, jämfört med de företag som rankar i Stockholm i dag.",
          "Sökordsanalys: vilka sökningar i Stockholm och era kommuner som leder till förfrågningar.",
          "Teknisk SEO: laddtid, mobilvänlighet, sitemap och strukturerad data som visar var ni verkar.",
          "Innehåll: tjänstesidor och områdessidor som svarar på kundens frågor.",
          "Omnämnanden och länkar: kataloger, branschorganisationer och samarbetspartners.",
          "Rapport varje månad: vad som har gjorts, vad som har förändrats och vad som händer härnäst.",
        ],
        after: [
          "Vet ni inte var ni står i dag kan ni börja med en [gratis SEO-check](/sv-se/tjanster/seo-analys).",
        ],
      },
      {
        h2: "Vad kostar en SEO-byrå i Stockholm?",
        body: [
          "Priset beror på hur stor sajten är, hur hård konkurrensen är i er bransch och hur mycket som ska göras varje månad. Som riktmärke ligger månadsavtal hos svenska SEO-byråer ofta mellan 3 000 och 15 000 kr i månaden eller mer, och konsulter som tar timpris tar ofta mellan 600 och 1 500 kr i timmen.",
          "Hos oss kan ni välja mellan tre upplägg:",
        ],
        table: {
          head: ["Upplägg", "Vad det innebär", "Passar när"],
          rows: [
            ["SEO-analys", "En genomgång med prioriterad åtgärdslista, engångspris", "Ni vill veta vad som behöver göras först"],
            ["Löpande SEO", "Månadsupplägg för analys, åtgärder, texter och rapport", "Ni vill växa stadigt utan att göra arbetet själva"],
            ["Lokal SEO", "Google Företagsprofil, lokala uppgifter och områdessidor", "Ni har kunder i några stadsdelar eller kommuner"],
          ],
        },
        after: ["Efter en kort genomgång får ni en skriftlig offert. Ni betalar aldrig för arbete ni inte har godkänt."],
      },
      {
        h2: "Måste en SEO-byrå finnas i Stockholm?",
        body: [
          "Nej. Google rankar er sajt, inte byråns adress. Det som spelar roll är att byrån förstår vilka områden och sökningar som är viktiga för er och gör arbetet ordentligt.",
          "Vi har inget kontor i Stockholm. Vi arbetar på distans med möten via video och svarar inom en arbetsdag. Ni får direktkontakt med den som gör jobbet och slipper betala för en dyr adress i innerstaden.",
        ],
      },
      {
        h2: "Hur lång tid tar det att synas i Stockholm?",
        body: [
          "Tekniska fel kan ge effekt redan efter några veckor. En komplett Google Företagsprofil kan märkas i kartan ganska snabbt. Nya sidor och texter tar oftast några månader, och i Stockholm ofta längre än i en mindre stad eftersom konkurrensen är hårdare.",
          "Vi mäter från första dagen, så att ni kan följa utvecklingen själva.",
        ],
      },
      {
        h2: "Hur väljer ni rätt SEO-byrå i Stockholm?",
        body: ["Det finns många SEO-byråer i Stockholm. Be byrån visa hur de skulle arbeta med just er, och var försiktig om byrån:"],
        ordered: true,
        bullets: [
          "Garanterar förstaplatsen på Google. Ingen kan lova det ärligt.",
          "Inte kan förklara vad som görs varje månad.",
          "Vill äga era konton, er Google Företagsprofil eller ert innehåll.",
          "Kräver lång bindningstid innan ni har sett något resultat.",
          "Säljer paket med länkar i stället för en plan för er sajt.",
        ],
        after: ["Har ni kunder i västra Sverige också? Läs om vår [SEO-byrå i Göteborg](/sv-se/seo-byra-goteborg)."],
      },
      {
        h2: "Arbetar ni även i andra städer?",
        body: ["Ja. Vi hjälper företag i hela Sverige och har egna sidor för de städer där efterfrågan är störst:"],
        bullets: [
          "[SEO-byrå i Göteborg](/sv-se/seo-byra-goteborg) för företag i Göteborgsregionen.",
          "[Webbyrå i Göteborg](/sv-se/webbyra-goteborg) om ni behöver en ny hemsida som är byggd för att synas.",
          "[SEO för hela Sverige](/sv-se/tjanster/seo) om era kunder inte finns på en enda ort.",
          "[Gratis SEO-check](/sv-se/tjanster/seo-analys) om ni först vill se var sajten står i dag.",
        ],
      },
    ],
    faq: [
      { q: "Har ni kontor i Stockholm?", a: "Nej. Vi arbetar på distans och har möten via video. Det påverkar inte hur ert företag syns i Stockholm, eftersom Google rankar er sajt och er företagsprofil." },
      { q: "Vad kostar SEO för ett företag i Stockholm?", a: "Månadsavtal hos svenska SEO-byråer ligger ofta mellan 3 000 och 15 000 kr i månaden eller mer. Efter en kort genomgång får ni vår skriftliga offert." },
      { q: "Kan ni hjälpa oss att synas i en viss stadsdel eller kommun?", a: "Ja. Vi bygger sidor och serviceområden för de delar av Stockholm där ni tar uppdrag, så länge ni har riktiga kunder och uppdrag där att visa." },
      { q: "Hjälper ni till med Google Företagsprofil?", a: "Ja. Vi går igenom kategori, tjänster, serviceområden, bilder och uppgifter och visar hur ni samlar omdömen från riktiga kunder." },
      { q: "Kan ni garantera en förstaplats i Stockholm?", a: "Nej, det kan ingen ärligt lova. Vi lovar ett tydligt arbetssätt och rapporter som visar vad som har gjorts och vad det har gett." },
      { q: "Kan vi börja med bara en analys?", a: "Ja. SEO-analysen kan köpas separat, och den gratis SEO-checken kostar ingenting." },
      { q: "Är det svårare att synas på Google i Stockholm?", a: "Ofta ja, eftersom fler företag konkurrerar om samma sökningar. Därför börjar vi med smalare sökord, som en tydlig tjänst i en viss stadsdel eller kommun." },
      { q: "Vad behöver ni från oss för att komma igång?", a: "Tillgång till sajten, Search Console, Google Analytics och er Google Företagsprofil, och en lista över era tjänster och de områden där ni tar uppdrag." },
      { q: "Behöver vi en egen sida för varje stadsdel?", a: "Nej. Börja med en stark sida per tjänst. Egna sidor för stadsdelar och kommuner lönar sig bara där ni har riktiga uppdrag och kunder att visa." },
    ],
  },
  {
    path: "/sv-se/webbyra-goteborg",
    parent: "webbdesign",
    parentName: "Webbdesign",
    city: "Göteborg",
    slug: "webbyra-goteborg",
    name: "Webbyrå Göteborg",
    projectsLabel: "webbdesign och utveckling",
    supportTitle: "Behöver ni en ny hemsida i Göteborg?",
    metaTitle: "Webbyrå i Göteborg: hemsidor för småföretag",
    metaDescription:
      "Webbyrå för småföretag i Göteborg: hemsidor och webbutiker i WordPress, Shopify och Next.js med SEO från start. Skriftlig offert, ni äger allt.",
    h1: "Webbyrå i Göteborg för småföretag",
    tagline: "Hemsidor och webbutiker för företag i Göteborg, byggda för att synas på Google.",
    intro:
      "Vi designar och bygger hemsidor och webbutiker för småföretag i Göteborg med omnejd. Vi arbetar på distans med möten via video, skriver texterna med SEO från start och lämnar över en sajt som ni äger och kan sköta själva.",
    bullets: [
      "Hemsidor för tjänsteföretag, butiker och webbutiker i WordPress, Shopify, WooCommerce eller Next.js.",
      "Texter och sidstruktur för de sökningar som era kunder i Göteborg gör.",
      "Mobilanpassat, snabbt och med teknisk SEO från första dagen.",
      "Skriftlig offert och tidsplan innan vi börjar.",
      "Ni äger sajten, domänen och allt innehåll.",
    ],
    heroImage: "/img/homepage-hero.webp",
    techTitle: "Vilka plattformar bygger vi hemsidor i?",
    techIntro: "Vi väljer plattform efter vad ert företag behöver, inte tvärtom.",
    tech: [
      { name: "WordPress", text: "Hemsidor som ni uppdaterar själva" },
      { name: "WooCommerce", text: "Webbutik i WordPress" },
      { name: "Shopify", text: "Webbutik med betalning och frakt" },
      { name: "Next.js", text: "Snabba skräddarsydda sajter" },
      { name: "Figma", text: "Design innan vi bygger" },
    ],
    whyTitle: "Varför väljer företag i Göteborg oss som webbyrå?",
    whyImage: "/img/web-dev-workspace.webp",
    why: [
      "Samma team designar, bygger och sköter SEO.",
      "Ni pratar direkt med den som bygger sajten.",
      "Skriftlig offert och tidsplan, inga överraskningar på fakturan.",
      "Ni äger allt och kan byta leverantör när ni vill.",
    ],
    stepsTitle: "Hur kommer ni igång med en ny hemsida?",
    steps: [
      { title: "Videomöte", text: "Vi går igenom verksamheten, kunderna i Göteborg och vad hemsidan ska uppnå." },
      { title: "Förslag och design", text: "Ni får förslag, offert och en design att godkänna innan bygget." },
      { title: "Bygge och lansering", text: "Vi bygger i en testmiljö, lanserar och visar hur ni sköter sajten." },
    ],
    alts: [
      { image: "/img/portfolio-hero.webp", title: "En hemsida som passar er verksamhet", body: "En hantverkare på Hisingen, en klinik i Mölndal och en webbutik som säljer i hela landet behöver olika sidor och funktioner. Vi bygger efter er verksamhet, inte efter en färdig mall." },
      { image: "/img/shopify-dashboard.webp", title: "Från enkel sajt till webbutik", body: "Börja med en enkel företagssajt och bygg ut när det behövs, med fler sidor, bokning eller en webbutik.", reverse: true },
    ],
    centeredTitle: "Webbdesign och SEO på ett ställe",
    centeredBody: "När samma team designar, bygger och optimerar för Google behöver ni inte samordna flera leverantörer. Sajten är redo att synas i Göteborg från dag ett.",
    sections: [
      {
        h2: "Vad gör en webbyrå för ett företag i Göteborg?",
        body: [
          "En webbyrå planerar, designar och bygger er hemsida så att besökarna förstår vad ni gör och hör av sig. En bra webbyrå tänker också på hur sajten ska synas på Google, så att den inte bara ser bra ut utan också hittas.",
          "Vi tar hand om hela vägen: struktur, design, texter, bygge och den tekniska grunden för SEO. För ett företag i Göteborg betyder det också sidor och texter som nämner de områden där ni faktiskt arbetar.",
        ],
      },
      {
        h2: "Vilka företag i Göteborg bygger vi hemsidor för?",
        body: [
          "Vi bygger främst för småföretag: hantverkare, konsulter, kliniker, salonger, lokala butiker och webbutiker som säljer i hela Sverige. Många har en äldre sajt som är långsam, svår att uppdatera eller inte syns på Google.",
          "Göteborg har många företag som säljer till andra företag, inom till exempel industri, logistik och tjänster. För dem är hemsidan ofta det första en ny kund ser, och den behöver visa erfarenhet, referenser och en tydlig väg till kontakt.",
        ],
      },
      {
        h2: "Vad ingår när vi bygger er hemsida?",
        body: ["Varje hemsida som vi bygger har samma grund:"],
        bullets: [
          "Design som visar vad ni gör och för vem på några sekunder.",
          "Mobilanpassning, eftersom de flesta besök kommer från telefonen.",
          "Snabb laddning och teknisk SEO: rubriker, titlar, metabeskrivningar, sitemap och strukturerad data.",
          "Tydliga kontaktvägar: formulär, telefon och knappar på varje sida.",
          "Cookiebanner och integritetspolicy enligt GDPR.",
          "En genomgång av hur ni uppdaterar sajten själva.",
        ],
      },
      {
        h2: "Vad ska en hemsida för ett företag i Göteborg innehålla?",
        body: ["Utöver grunden ovan finns det några saker som gör stor skillnad för ett företag som vill få kunder i Göteborgsregionen:"],
        bullets: [
          "En tydlig rad högst upp om vad ni gör och var, till exempel ”Elektriker i Göteborg, Mölndal och Partille”.",
          "Kontaktuppgifter som stämmer med er Google Företagsprofil: namn, adress, telefon och öppettider.",
          "En sida per tjänst, så att varje sida kan svara på en sak och synas för rätt sökning.",
          "Egna sidor för orter där ni har riktiga uppdrag att visa, som Hisingen, Kungsbacka eller Kungälv.",
          "Bilder från era egna jobb och omdömen från riktiga kunder, i stället för bildbanksbilder.",
          "Strukturerad data som berättar för Google vilket område ni arbetar i.",
        ],
      },
      {
        h2: "Hur snabb behöver en hemsida vara?",
        body: [
          "Google mäter hur snabbt och stabilt en sida laddar med måtten Core Web Vitals. Riktvärdena är att det största innehållet ska visas inom 2,5 sekunder, att sidan ska svara på ett klick inom 200 millisekunder och att innehållet inte ska hoppa runt medan sidan laddar.",
          "Vi bygger med komprimerade bilder, lite kod och snabb hosting, och testar varje sida i PageSpeed innan lansering. En snabb sajt ger bättre förutsättningar på Google, och färre besökare lämnar innan de har sett vad ni erbjuder.",
        ],
      },
      {
        h2: "Vilken plattform passar ert företag?",
        body: ["Valet beror på vad sajten ska klara och vem som ska uppdatera den:"],
        table: {
          head: ["Plattform", "Passar för", "Bra att veta"],
          rows: [
            ["WordPress", "Tjänsteföretag som vill uppdatera själva", "Stort utbud av tillägg, kräver uppdateringar"],
            ["Shopify", "Webbutiker som vill komma igång snabbt", "Månadsavgift, betalning och frakt ingår"],
            ["WooCommerce", "Webbutik i en befintlig WordPress-sajt", "Mer flexibelt, mer underhåll"],
            ["Next.js", "Skräddarsydda och mycket snabba sajter", "Kräver utvecklare för större ändringar"],
          ],
        },
        after: ["Läs mer om plattformarna och vad som skiljer dem på sidan om [hemsida för företag](/sv-se/tjanster/webbdesign)."],
      },
      {
        h2: "Hur bygger vi en hemsida som syns i Göteborg?",
        body: [
          "Vi börjar med att ta reda på vad era kunder söker efter och var de finns. Många i Göteborgsregionen söker med ort i stället för stad, till exempel Mölndal, Partille, Kungälv eller Kungsbacka. Sidstrukturen byggs efter det: en sida per tjänst och egna sidor för orter där ni har riktiga uppdrag att visa.",
          "Byter ni från en gammal sajt flyttar vi med de gamla adresserna med omdirigeringar, så att ni inte tappar den trafik ni redan har. Vill ni sedan växa vidare kan vi fortsätta med [SEO i Göteborg](/sv-se/seo-byra-goteborg).",
        ],
      },
      {
        h2: "Vad kostar en hemsida i Göteborg?",
        body: [
          "Priset beror främst på hur många sidor sajten ska ha och vilka funktioner som behövs. Bokning, inloggning och kopplingar till andra system tar mest tid. En webbutik blir oftast dyrare än en vanlig hemsida, eftersom betalning, frakt och produkter ska sättas upp.",
          "Som jämförelse kostar enkla hemsidebyggare från några hundralappar i månaden, medan byråbyggda hemsidor ofta ligger mellan 25 000 och 350 000 kr. Efter första mötet får ni en skriftlig offert.",
        ],
      },
      {
        h2: "Hur lång tid tar det att bygga en hemsida?",
        body: [
          "En mindre företagssajt brukar ta några veckor från start till lansering. En webbutik eller en sajt med många sidor tar längre tid.",
          "Den största faktorn är ofta innehållet: när texter, bilder och synpunkter kommer in. Vi sätter tidsplanen i förslaget och stämmer av den varje vecka.",
        ],
      },
      {
        h2: "Vad händer efter att hemsidan har lanserats?",
        body: [
          "En hemsida är inte färdig den dag den publiceras. Vi kontrollerar att Google kan hitta och läsa alla sidor, skickar in sitemap i Search Console och följer upp de första veckorna så att inget har gått förlorat vid en flytt.",
          "Efter lanseringen kan ni välja hur mycket hjälp ni vill ha:",
        ],
        bullets: [
          "Ni uppdaterar sajten själva, och hör av er när ni behöver hjälp med något större.",
          "Vi sköter uppdateringar av plattform, tillägg och säkerhetskopior löpande.",
          "Vi fortsätter med [SEO i Göteborg](/sv-se/seo-byra-goteborg) så att sajten växer i sökresultaten.",
        ],
        after: ["Vad som ingår och vad det kostar står i offerten, så att ni vet det innan projektet börjar."],
      },
      {
        h2: "Måste webbyrån finnas i Göteborg?",
        body: [
          "Nej. En hemsida byggs och lanseras på nätet, och möten fungerar lika bra via video. Det viktiga är att byrån förstår er verksamhet och era kunder.",
          "Vi har inget kontor i Göteborg. Vi arbetar på distans och svarar inom en arbetsdag, och ni har samma kontaktperson från första mötet till lansering.",
        ],
      },
      {
        h2: "Hur väljer ni rätt webbyrå i Göteborg?",
        body: ["Titta på det här innan ni bestämmer er:"],
        ordered: true,
        bullets: [
          "Tidigare arbeten som liknar det ni behöver.",
          "Att offerten säger exakt vad som ingår, och vad som kostar extra.",
          "Att ni äger domänen, sajten och innehållet.",
          "Att SEO ingår från början, inte som ett tillägg efter lansering.",
          "Vad som händer efter lansering: support, ändringar och uppdateringar.",
        ],
        after: ["Se exempel på vårt arbete under [referenser](/sv-se/referenser)."],
      },
      {
        h2: "Arbetar ni även i andra städer?",
        body: ["Ja. Vi bygger hemsidor och arbetar med SEO för företag i hela Sverige:"],
        bullets: [
          "[Hemsida för företag](/sv-se/tjanster/webbdesign) om ni vill läsa mer om hur vi bygger, oavsett ort.",
          "[SEO-byrå i Göteborg](/sv-se/seo-byra-goteborg) om ni redan har en sajt och vill synas bättre.",
          "[SEO-byrå i Stockholm](/sv-se/seo-byra-stockholm) för företag i Storstockholm.",
        ],
      },
    ],
    faq: [
      { q: "Har ni kontor i Göteborg?", a: "Nej. Vi arbetar på distans och har möten via video, med samma kontaktperson genom hela projektet." },
      { q: "Vad kostar en hemsida för ett företag i Göteborg?", a: "Byråbyggda hemsidor ligger ofta mellan 25 000 och 350 000 kr beroende på antal sidor och funktioner. Ni får en skriftlig offert efter första mötet." },
      { q: "Hur lång tid tar det att bygga en hemsida?", a: "En mindre företagssajt tar oftast några veckor. En webbutik eller en större sajt tar längre tid." },
      { q: "Kan ni ta över eller flytta vår befintliga sajt?", a: "Ja. Vi flyttar innehållet och sätter upp omdirigeringar från de gamla adresserna, så att ni behåller den trafik ni har." },
      { q: "Vem äger hemsidan när den är klar?", a: "Det gör ni: sajten, domänen och allt innehåll." },
      { q: "Kan ni skriva texterna?", a: "Ja. Vi skriver texter som är anpassade både för era kunder och för Google, och ni godkänner allt innan publicering." },
      { q: "Kan ni bygga en webbutik för ett företag i Göteborg?", a: "Ja. Vi bygger webbutiker i Shopify och WooCommerce, med betalning, frakt och produktsidor som är optimerade för Google." },
      { q: "Ingår SEO när ni bygger hemsidan?", a: "Ja. Teknisk SEO, sidstruktur, titlar, metabeskrivningar, sitemap och strukturerad data ingår från början. Löpande SEO efter lansering är ett eget upplägg." },
      { q: "Kan vi uppdatera hemsidan själva?", a: "Ja. Ni får en genomgång av hur ni ändrar texter, bilder och sidor, och vi finns kvar om ni behöver hjälp." },
    ],
  },
];

export const getCityPage = (slug) => CITY_PAGES.find((c) => c.slug === slug);
