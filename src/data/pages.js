// Fristående informativa sidor (pris och ordlista). Samma fält som guiderna i guides.js.
// Egna priser per projektstorlek (30 dec 2026), samma paket som de engelska prissidorna (src/data/pricing.js).
// SEO-analysen har inget eget pris: den ingår i varje paket.
const PAKET = [
  { name: "Litet projekt", size: "1 till 10 sidor", min: 150, max: 250, price: "$150 till $250", fit: "Lokala företag och enkla tjänstesajter",
    includes: ["Fullständig SEO-analys första månaden", "On-page-rättningar på alla sidor", "Optimering av Google Företagsprofil", "Månadsrapport"] },
  { name: "Mellanstort projekt", size: "10 till 50 sidor", min: 250, max: 400, price: "$250 till $400", fit: "Växande tjänsteföretag och företagssajter",
    includes: ["Fullständig SEO-analys första månaden", "Tekniska rättningar och on-page", "Sökordsplan för era viktigaste tjänster", "Nytt eller förbättrat innehåll varje månad", "Månadsrapport"] },
  { name: "Stort projekt", size: "50 till 200 sidor", min: 400, max: 700, price: "$400 till $700", fit: "Företag med flera orter, SaaS och innehållssajter",
    includes: ["Fullständig SEO-analys första månaden", "Teknisk SEO och sajtstruktur", "Innehåll för era viktigaste sidor", "Plan för interna länkar", "Månadsrapport med nästa steg"] },
  { name: "Mycket stort projekt", size: "200+ sidor", min: 700, max: 1200, price: "$700 till $1 200+", fit: "Stora kataloger, register och stora företagssajter",
    includes: ["Fullständig SEO-analys första månaden", "Genomsökning och indexering i stor skala", "Rättningar i mallar för hela sektioner", "Innehåll och interna länkar sektion för sektion", "Månadsrapport med nästa steg"] },
];

export const PRISER = {
  name: "Priser",
  metaTitle: "SEO-priser: månadspaket efter sajtens storlek",
  metaDescription:
    "Våra SEO-priser efter sajtens storlek: från $150 till $1 200+ i månaden, med SEO-analys, AI-sök (AEO och GEO), innehåll och rapporter inräknade.",
  h1: "SEO-priser efter projektets storlek",
  tagline: "Månadspaket från $150, efter hur stor er sajt är. SEO-analysen och AI-sök (AEO och GEO) ingår alltid.",
  published: "2026-12-23",
  updated: "2026-12-30",
  updatedLabel: "30 december 2026",
  heroImage: "/img/services-hero.webp",
  ctaTitle: "Vill ni ha en offert?",
  facts: [
    ["Pris per månad", "$150 till $1 200+ (USD), efter sajtens storlek"],
    ["SEO-analys", "Ingår första månaden, utan extra avgift"],
    ["AI-sök (AEO och GEO)", "Ingår i alla paket"],
    ["Engångsjobb", "Fast pris per jobb"],
    ["Betalning", "Månadsvis i förskott; engångsjobb 50 % före och 50 % vid leverans"],
    ["Offert", "Skriftlig, innan arbetet börjar"],
    ["Svarstid", "Inom en arbetsdag"],
  ],
  answer:
    "Löpande SEO hos oss kostar från $150 till $1 200+ i månaden, beroende på hur stor sajten är. Varje paket omfattar SEO för Google och optimering för AI-sök (AEO och GEO) i verktyg som Googles AI-översikter och ChatGPT. Paketet börjar med en fullständig SEO-analys första månaden, utan extra kostnad, och fortsätter med rättningar, innehåll och en månadsrapport. Engångsjobb, som en ny sida eller en ny hemsida, får ett fast pris per projekt.",
  sections: [
    {
      h2: "Vad kostar SEO i månaden?",
      body: ["Välj det paket som passar er sajts storlek. Var i spannet ert pris hamnar beror på hur hård konkurrensen är och hur mycket analysen visar att det finns att göra."],
      plans: PAKET,
      perLabel: "per månad",
      planCta: { href: "/sv-se/kontakta-oss", label: "Be om offert" },
      after: ["Alla priser gäller per månad och anges i amerikanska dollar (USD). SEO-analysen ingår i varje paket, så det finns ingen separat avgift för den."],
    },
    {
      h2: "Vad ingår i alla SEO-paket?",
      body: ["Varje paket innehåller både SEO och arbete för AI-sök till en månadsavgift:"],
      bullets: [
        "En fullständig [SEO-analys](/sv-se/tjanster/seo-analys) första månaden, utan extra kostnad.",
        "Tekniska rättningar: indexering, laddtid, omdirigeringar, strukturerad data och trasiga länkar.",
        "On-page-SEO: titlar, metabeskrivningar, rubriker och interna länkar.",
        "Innehåll: nya sidor eller omskrivna texter för de sökord som ger er kunder.",
        "Optimering för AI-sök (AEO och GEO): sidor som svarar direkt på frågor, FAQ och strukturerad data, så att Googles AI-översikter, ChatGPT och Perplexity kan förstå och citera ert företag.",
        "Google Företagsprofil för företag med lokala kunder.",
        "En månadsrapport på enkel svenska: vad vi gjorde, vad som hände, hur AI-verktyg beskriver ert företag och vad som kommer härnäst.",
      ],
    },
    {
      h2: "Vad händer den första månaden?",
      body: [
        "Den första månaden går till analysen och de viktigaste rättningarna. Vi kontrollerar hur Google läser och indexerar sajten, vilka sidor som rankar, var konkurrenterna ligger före och vad som är trasigt. Sedan rättar vi det som ger störst effekt först.",
        "Från andra månaden handlar arbetet om innehåll, interna länkar och löpande förbättringar av de sidor som ger förfrågningar och försäljning.",
      ],
    },
    {
      h2: "Vad kostar engångsjobb och en ny hemsida?",
      body: [
        "Alla jobb behöver inte ett månadspaket. Att bygga eller skriva om en sida, flytta sajten till en ny plattform eller bygga en ny hemsida prissätts som ett projekt. Vi går igenom vad jobbet innebär och ger er ett fast pris.",
        "Läs mer om vad en ny sajt innehåller på sidan om [hemsida för företag](/sv-se/tjanster/webbdesign).",
      ],
    },
    {
      h2: "Vad påverkar priset inom ett paket?",
      bullets: [
        "Hur hård konkurrensen är i er bransch och på er ort.",
        "Sajtens tekniska skick och plattform.",
        "Hur många sidor som behöver nya eller omskrivna texter.",
        "Om ni finns på en ort eller flera.",
      ],
    },
    {
      h2: "Hur fungerar betalningen?",
      bullets: [
        "Månadspaket betalas i förskott, i början av varje månad.",
        "Engångsjobb betalas med 50 % innan arbetet börjar och 50 % när det är klart.",
        "Varje projekt börjar med ett kort skriftligt avtal med uppgifter, tidsplan och pris.",
        "Offerten visar tydligt hur moms gäller för ert projekt.",
      ],
    },
    {
      h2: "Vilka gör arbetet?",
      body: [
        "Ni har kontakt direkt med dem som gör jobbet: Asad Amin, grundare, som bygger hemsidor och skriver innehåll, och Aqsa, medgrundare, som leder SEO-analyser och teknisk SEO. [Träffa teamet](/sv-se/om-oss#team).",
      ],
    },
    {
      h2: "Hur fungerar vår offert?",
      ordered: true,
      body: ["Så går det till att få ett pris från oss:"],
      bullets: [
        "Ni skickar er webbadress och berättar vad ni vill uppnå, via formuläret eller e-post.",
        "Vi går igenom sajten gratis och svarar inom en arbetsdag.",
        "Ni får en skriftlig offert med paket, uppgifter och pris.",
        "Vi börjar när ni har godkänt offerten och den första betalningen är gjord.",
      ],
    },
    {
      h2: "Vilka löpande kostnader har en hemsida?",
      body: ["Vårt pris gäller vårt arbete. Utöver det betalar ni själva för:"],
      bullets: [
        "Domän, oftast några hundra kronor om året.",
        "Webbhotell eller plattformsavgift, beroende på verktyg.",
        "Licenser för teman, tillägg eller appar som sajten använder.",
      ],
      after: ["Domän, konton och innehåll står i ert namn, så att ni äger dem."],
    },
  ],
  faq: [
    { q: "Ingår SEO-analysen i priset?", a: "Ja. Varje paket börjar med en fullständig SEO-analys första månaden. Den har ingen separat avgift." },
    { q: "Ingår optimering för AI-sök (AEO och GEO) i priset?", a: "Ja. AEO (answer engine optimization) och GEO (generative engine optimization) ingår i varje paket utan extra avgift. Arbetet bygger på SEO och hjälper Googles AI-översikter, ChatGPT och Perplexity att hitta, förstå och nämna ert företag." },
    { q: "Varför spelar AI-sök roll för vårt företag?", a: "Allt fler kunder frågar AI-verktyg som ChatGPT och Googles AI-översikter innan de besöker en hemsida. En studie från Ahrefs 2025 av 75 000 varumärken visade att hur ofta ett varumärke nämns på webben var den faktor som hängde starkast ihop med att synas i Googles AI-översikter. Därför håller vi i alla paket era företagsuppgifter lika på hemsidan, i Google Företagsprofil och i kataloger." },
    { q: "Varför är varje paket ett prisspann och inte ett fast pris?", a: "Två sajter av samma storlek kan behöva helt olika mycket arbete. Analysen och er marknad avgör var i spannet ni hamnar, och offerten ger ett fast pris per månad." },
    { q: "Kan vi köpa ett engångsjobb utan månadspaket?", a: "Ja. En enskild sida, en omskrivning eller en flytt av sajten får ett fast pris och betalas med 50 % i förskott och 50 % vid leverans." },
    { q: "Hur lång tid tar det innan SEO ger resultat?", a: "De flesta sajter ser de första förändringarna inom några månader, och tydlig tillväxt tar oftast tre till sex månader. I hårda branscher tar det längre tid." },
    { q: "Är den första SEO-checken gratis?", a: "Ja. Den gratis SEO-checken kostar ingenting och ni binder er inte till något." },
    { q: "Kan ni garantera en förstaplats på Google eller att ChatGPT nämner oss?", a: "Nej. Ingen kan lova en placering på Google eller en plats i ett AI-svar. Varje månad visar vi vad vi har gjort, vad som har hänt med trafik och förfrågningar och hur AI-verktyg beskriver er." },
    { q: "Finns det bindningstid?", a: "Det står i offerten. Vi rekommenderar inte långa bindningstider innan ni har sett vad arbetet ger." },
  ],
};

export const ORDLISTA = {
  name: "SEO-ordlista",
  terms: true,
  metaTitle: "SEO-ordlista: begrepp inom SEO och webb förklarade",
  metaDescription:
    "SEO-ordlista med vanliga begrepp förklarade på enkel svenska: CTR, sökordsoptimering, konverteringsgrad, teknisk SEO, alt-text, nofollow och fler.",
  h1: "SEO-ordlista",
  tagline: "Vanliga ord inom sökmotoroptimering och webb, förklarade på enkel svenska.",
  published: "2026-12-23",
  heroImage: "/img/seo-dashboard.webp",
  ctaTitle: "Vill ni ha hjälp med SEO?",
  answer:
    "Här förklarar vi de begrepp som oftast dyker upp när man arbetar med SEO och hemsidor. Varje ord har ett kort svar först och ett exempel på vad det betyder i praktiken.",
  sections: [
    { term: "CTR", h2: "Vad är CTR?", body: ["CTR, click-through rate, är andelen av dem som ser er sida i sökresultaten som också klickar på den. Den räknas som antal klick delat med antal visningar.", "Om sidan visas 1 000 gånger och får 30 klick är CTR 3 procent. En tydlig titel och metabeskrivning kan höja CTR. Ni ser siffran i Google Search Console."] },
    { term: "Sökordsoptimering", h2: "Vad är sökordsoptimering?", body: ["Sökordsoptimering är att anpassa en sida efter det sökord som kunderna använder, så att Google förstår vad sidan handlar om.", "Det betyder att sökordet finns i titel, huvudrubrik och text på ett naturligt sätt, och att varje sida har ett eget huvudsökord."] },
    { term: "Konverteringsgrad", h2: "Vad är konverteringsgrad?", body: ["Konverteringsgrad är andelen besökare som gör det ni vill, till exempel skickar en förfrågan eller köper något. Den räknas som antal konverteringar delat med antal besök.", "Om 500 besökare ger 10 förfrågningar är konverteringsgraden 2 procent. Ni mäter den i Google Analytics."] },
    { term: "Teknisk SEO", h2: "Vad är teknisk SEO?", body: ["Teknisk SEO är allt som gör att Google kan hitta, läsa och förstå er sajt: laddtid, mobilanpassning, sitemap, omdirigeringar och strukturerad data.", "En sida med bra innehåll kan ändå ranka dåligt om den till exempel är blockerad för Google eller laddar mycket långsamt."] },
    { term: "Alt-text", h2: "Vad är alt-text?", body: ["Alt-text, som ibland kallas alt-tagg, är en kort beskrivning av en bild som skrivs i sidans kod. Den läses upp för personer som använder skärmläsare och hjälper Google att förstå bilden.", "Skriv vad bilden faktiskt visar, till exempel ”nyrenoverat badrum med grått kakel”, i stället för bara ett sökord."] },
    { term: "Indexering", h2: "Vad är indexering?", body: ["Indexering är när Google sparar en sida i sitt register efter att ha läst den. Bara indexerade sidor kan visas i sökresultaten.", "I Google Search Console ser ni vilka sidor som är indexerade och varför vissa inte är det."] },
    { term: "Bakåtlänk", h2: "Vad är en bakåtlänk?", body: ["En bakåtlänk är en länk från en annan webbplats till er. Google ser länkar från relevanta och pålitliga sajter som ett tecken på att er sida är värd att visa.", "En länk från en branschorganisation eller lokal tidning är värd mer än många länkar från okända sajter."] },
    { term: "Nofollow", h2: "Vad betyder nofollow?", body: ["Nofollow är en markering på en länk, rel=\"nofollow\", som säger till Google att sajten inte går i god för den sida länken pekar på. Google ser den som en ledtråd snarare än en regel.", "Betalda länkar ska märkas med rel=\"sponsored\" och länkar i kommentarer och forum med rel=\"ugc\"."] },
    { term: "Metabeskrivning", h2: "Vad är en metabeskrivning?", body: ["Metabeskrivningen är en kort text om sidan som skrivs i koden och ofta visas under titeln i sökresultaten. Den påverkar inte rankningen direkt men kan få fler att klicka.", "Skriv vad sidan erbjuder och varför man ska klicka, på ungefär 150 tecken. Google kan ibland välja en annan text från sidan."] },
    { term: "Core Web Vitals", h2: "Vad är Core Web Vitals?", body: ["Core Web Vitals är Googles mått på hur snabb och stabil en sida är för besökaren: hur snabbt det största innehållet visas, hur snabbt sidan svarar på klick och om innehållet hoppar runt.", "Riktvärdena är 2,5 sekunder för det största innehållet, 200 millisekunder för svar på klick och en låg poäng för hur mycket sidan flyttar sig. Ni kan testa i PageSpeed Insights."] },
    { term: "Canonical", h2: "Vad är en canonical-tagg?", body: ["En canonical-tagg talar om för Google vilken adress som är huvudversionen när samma innehåll finns på flera adresser, till exempel med och utan filter i en webbutik.", "Det hjälper Google att samla signalerna på rätt sida i stället för att dela upp dem på kopior."] },
    { term: "Sökintention", h2: "Vad är sökintention?", body: ["Sökintention är vad personen vill uppnå med sin sökning: hitta information, jämföra alternativ eller köpa och boka.", "Den som söker ”vad är SEO” vill läsa en förklaring, medan den som söker ”seo byrå göteborg” vill hitta en leverantör. Sidan behöver matcha intentionen för att ranka."] },
    { term: "AEO", h2: "Vad är AEO?", body: ["AEO, answer engine optimization, är arbetet med att göra era sidor lätta för svarsmotorer som Google AI Overviews, ChatGPT och Perplexity att läsa och citera. Läs om våra [AEO-tjänster](/sv-se/tjanster/aeo).", "Det handlar om korta, tydliga svar på kundernas frågor, vanliga frågor på sidan och strukturerad data som beskriver era tjänster."] },
    { term: "GEO", h2: "Vad är GEO?", body: ["GEO, generative engine optimization, är arbetet med att AI-verktyg som skriver egna svar ska nämna, beskriva och länka till ert företag på rätt sätt. Läs om hur vi arbetar som [GEO-byrå](/sv-se/tjanster/geo).", "GEO bygger på vanlig SEO: tydliga fakta, samma företagsuppgifter överallt och innehåll som är värt att hänvisa till."] },
  ],
  faq: [],
};
