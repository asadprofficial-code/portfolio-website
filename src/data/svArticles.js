// Svenska artiklar (29 dec 2026) från seo/portfolio/articles. Ett frågesökord per artikel, länkar till tjänstesidorna.
// liveFrom: the page, its menu link and its sitemap entry appear in builds from that date (UTC).
export const SV_ARTICLES = [
  {
    "slug": "varfor-syns-inte-min-hemsida-pa-google",
    "name": "Varför syns inte min hemsida på Google",
    "metaTitle": "Varför syns inte min hemsida på Google? 8 vanliga orsaker",
    "metaDescription": "Syns inte din hemsida på Google? Här är de vanligaste orsakerna, hur du kontrollerar varje sak själv och vad du gör för att börja synas.",
    "h1": "Varför syns inte min hemsida på Google?",
    "tagline": "Syns inte din hemsida på Google? Här är de vanligaste orsakerna, hur du kontrollerar varje sak själv och vad du gör för att börja synas.",
    "published": "2027-01-10",
    "heroImage": "/img/seo-dashboard.webp",
    "ctaTitle": "Vill ni ha hjälp att synas på Google?",
    "answer": "De vanligaste orsakerna är att Google inte har hittat sidan än, att något på sajten blockerar Google, eller att sidan inte matchar det kunderna söker på. Allt går att kontrollera gratis på några minuter, och det mesta går att åtgärda. Börja med att söka på site:dinadress.se i Google. Får du inga träffar alls har Google inte indexerat sajten. Får du träffar men hittar inte dig själv på dina sökord är problemet ett annat: sajten finns i Google men rankar för lågt.",
    "sections": [
      {
        "h2": "Har Google hittat din hemsida?",
        "body": [
          "En ny hemsida kan ta några dagar till några veckor innan den syns. Google hittar nya sidor genom länkar och genom sitemaps. Om ingen länkar till sajten och ingen sitemap är inskickad kan det ta lång tid.",
          "Så gör du:"
        ],
        "bullets": [
          "Skapa ett gratis konto i Google Search Console och verifiera din webbplats.",
          "Skicka in din sitemap, oftast på adressen /sitemap.xml.",
          "Använd URL-inspektionen för startsidan och klicka på Begär indexering."
        ],
        "ordered": true
      },
      {
        "h2": "Blockerar sajten Google?",
        "body": [
          "Det här är en vanlig orsak efter en ny hemsida, eftersom utvecklare ofta stänger av indexeringen medan sajten byggs och sedan glömmer att slå på den igen.",
          "Kontrollera tre saker:"
        ],
        "table": {
          "head": [
            "Var",
            "Vad du letar efter",
            "Vad det betyder"
          ],
          "rows": [
            [
              "dinadress.se/robots.txt",
              "Disallow: /",
              "Hela sajten är blockerad för sökmotorer"
            ],
            [
              "Källkoden på sidan",
              "noindex",
              "Sidan ber Google att inte visas"
            ],
            [
              "WordPress, Inställningar, Läsa",
              "Rutan \"Be sökmotorer att inte indexera\"",
              "Hela sajten är dold"
            ]
          ]
        },
        "after": [
          "Om du hittar något av detta, ta bort blockeringen och begär indexering igen i Search Console."
        ]
      },
      {
        "h2": "Matchar dina sidor det kunderna söker på?",
        "body": [
          "Många hemsidor för småföretag har en startsida och en sida som heter Tjänster, men ingen sida för varje tjänst. Google rankar sidor, inte företag. Om ingen sida handlar om \"takläggare i Uppsala\" kommer du inte att synas när någon söker på det.",
          "Gör en sida för varje viktig tjänst, och skriv tjänsten och orten i sidans titel och huvudrubrik. Svara på de frågor kunderna ställer innan de hör av sig, till exempel pris, tid och vad som ingår."
        ]
      },
      {
        "h2": "Är konkurrensen för hård för dina sökord?",
        "body": [
          "Ett brett sökord som \"advokat\" eller \"webbyrå\" är svårt för en ny sajt. Mer specifika sökord, som tjänst plus ort eller tjänst plus ett problem, är ofta lättare och ger kunder som vill köpa.",
          "Testa själv: sök på ditt sökord och titta på de tio första träffarna. Är det bara stora kedjor och kataloger behöver du ett mer specifikt sökord att börja med."
        ]
      },
      {
        "h2": "Har sajten tekniska problem?",
        "body": [
          "En långsam sajt, trasiga länkar eller många sidor med samma innehåll gör det svårare att ranka. Testa sajten gratis i PageSpeed Insights och se Sidindexering i Search Console. Där står vilka sidor Google har valt bort och varför."
        ]
      },
      {
        "h2": "Saknas din Google Företagsprofil?",
        "body": [
          "Om du har kunder i ett visst område är kartan i Google ofta det första kunderna ser. Den fylls av Google Företagsprofiler, inte av hemsidor. Skapa eller ta över din profil, välj rätt kategori och fyll i tjänster, område och öppettider."
        ]
      },
      {
        "h2": "Är sajten för ny eller för okänd?",
        "body": [
          "Google litar mer på sajter som andra länkar till. En helt ny sajt utan länkar behöver tid. Börja med det enkla: din Företagsprofil, branschkataloger och leverantörer eller samarbetspartner som kan länka till dig."
        ]
      },
      {
        "h2": "Har du kontrollerat allt men syns ändå inte?",
        "body": [
          "Då behöver sajten en genomgång där man ser på teknik, innehåll och konkurrenter tillsammans. Vår [SEO-analys](/sv-se/tjanster/seo-analys) går igenom just detta och ger dig en lista med vad som ska göras först. Begreppen som dyker upp förklaras i vår [SEO-ordlista](/sv-se/ordlista)."
        ]
      }
    ],
    "faq": [
      {
        "q": "Hur lång tid tar det innan en ny hemsida syns på Google?",
        "a": "Oftast några dagar till några veckor efter att den har indexerats. Att ranka högt på konkurrensutsatta sökord tar oftast flera månader."
      },
      {
        "q": "Kostar det något att synas på Google?",
        "a": "Att synas i de vanliga sökresultaten är gratis. Det som kostar är arbetet med sajten, eller annonser om du väljer Google Ads."
      },
      {
        "q": "Räcker det att ha en hemsida för att synas?",
        "a": "Nej. Sajten måste vara indexerad, tekniskt i ordning och ha sidor som svarar på det kunderna söker på."
      }
    ],
    "liveFrom": "2027-01-10",
    "menuLabel": "Varför syns inte hemsidan?"
  },
  {
    "slug": "vad-ar-on-page-seo",
    "name": "Vad är on page SEO",
    "metaTitle": "Vad är on page SEO? Så optimerar du varje sida steg för steg",
    "metaDescription": "On page SEO är det du gör på själva sidan för att ranka högre: titel, rubriker, text, bilder och länkar. Så går du igenom en sida steg för steg.",
    "h1": "Vad är on page SEO?",
    "tagline": "On page SEO är det du gör på själva sidan för att ranka högre: titel, rubriker, text, bilder och länkar.",
    "published": "2027-01-14",
    "heroImage": "/img/seo-dashboard.webp",
    "ctaTitle": "Vill ni ha hjälp att synas på Google?",
    "answer": "On page SEO är allt du gör på själva sidan för att den ska ranka högre i Google: sidans titel, rubriker, text, bilder, interna länkar och hur snabbt den laddar. Det är den del av SEO som du har full kontroll över, eftersom allt sker på din egen sajt. Motsatsen är off page SEO, som handlar om det som händer utanför sajten, till exempel länkar från andra webbplatser och din Google Företagsprofil.",
    "sections": [
      {
        "h2": "Vad ingår i on page SEO?",
        "table": {
          "head": [
            "Del",
            "Vad du gör",
            "Varför det spelar roll"
          ],
          "rows": [
            [
              "Sökord",
              "Väljer ett huvudsökord per sida",
              "Google förstår vad sidan handlar om"
            ],
            [
              "Titel",
              "Skriver sökordet tidigt i sidans titel, högst cirka 60 tecken",
              "Titeln visas i sökresultatet"
            ],
            [
              "Metabeskrivning",
              "En tydlig anledning att klicka, högst cirka 155 tecken",
              "Fler klick från samma placering"
            ],
            [
              "Huvudrubrik (H1)",
              "En H1 per sida med sökordet",
              "Bekräftar sidans ämne"
            ],
            [
              "Underrubriker",
              "Frågor som kunderna ställer",
              "Lätt att läsa och svarar på sökningar"
            ],
            [
              "Text",
              "Svaret först, sedan detaljerna",
              "Besökaren och Google hittar svaret direkt"
            ],
            [
              "Bilder",
              "Komprimerade, med alt-text",
              "Snabbare sida och bättre tillgänglighet"
            ],
            [
              "Interna länkar",
              "Länkar till relaterade sidor",
              "Google hittar och förstår sajtens struktur"
            ],
            [
              "Schema",
              "Strukturerad data, till exempel FAQ eller tjänst",
              "Kan ge rikare sökresultat"
            ]
          ]
        }
      },
      {
        "h2": "Hur gör man on page SEO på en sida?",
        "bullets": [
          "Välj ett huvudsökord som ingen annan sida på sajten redan använder.",
          "Sök på ordet i Google och läs de tre första sidorna. Notera vilka frågor de svarar på.",
          "Skriv titeln och H1 med sökordet tidigt.",
          "Börja texten med ett kort och direkt svar.",
          "Skriv underrubriker som frågor och svara direkt under varje.",
          "Lägg till bilder med alt-text och komprimera dem.",
          "Länka till två eller tre relaterade sidor på din sajt, och se till att andra sidor länkar hit.",
          "Kontrollera sidan i PageSpeed Insights och på mobilen."
        ],
        "ordered": true
      },
      {
        "h2": "Vad är skillnaden mellan on page SEO och teknisk SEO?",
        "body": [
          "On page SEO handlar om innehållet och strukturen på varje sida. Teknisk SEO handlar om hela sajten: indexering, sitemap, robots.txt, laddtid och omdirigeringar. De överlappar, till exempel när det gäller laddtid och schema, men en sajt behöver båda."
        ]
      },
      {
        "h2": "Vilka misstag är vanligast?",
        "bullets": [
          "Samma sökord på flera sidor, så att sidorna konkurrerar med varandra.",
          "En sida för alla tjänster i stället för en sida per tjänst.",
          "Titlar som bara är företagets namn.",
          "Text som handlar om företaget i stället för om kundens fråga.",
          "Stora bilder som gör sidan långsam på mobilen."
        ]
      },
      {
        "h2": "Hur vet man om on page SEO fungerar?",
        "body": [
          "Följ sidan i Google Search Console under Resultat. Titta på visningar, klick och genomsnittlig position för sidans sökord, och jämför månad för månad. En sida som får många visningar men få klick behöver oftast en bättre titel och metabeskrivning."
        ]
      },
      {
        "h2": "Vill du ha hjälp?",
        "body": [
          "On page SEO ingår i vår [SEO-tjänst](/sv-se/tjanster/seo), och en [SEO-analys](/sv-se/tjanster/seo-analys) visar vilka sidor som ska förbättras först. Orden i den här guiden förklaras i [SEO-ordlistan](/sv-se/ordlista)."
        ]
      }
    ],
    "faq": [
      {
        "q": "Är on page SEO samma sak som sökmotoroptimering?",
        "a": "Det är en del av sökmotoroptimering. De andra delarna är teknisk SEO och off page SEO."
      },
      {
        "q": "Hur lång tid tar on page SEO för en sida?",
        "a": "För en befintlig sida räcker ofta en till två timmar. En ny sida tar längre tid, eftersom texten ska skrivas."
      },
      {
        "q": "Kan jag göra on page SEO själv i WordPress?",
        "a": "Ja. Ett tillägg som Yoast eller Rank Math hjälper dig med titel, metabeskrivning och schema."
      }
    ],
    "liveFrom": "2027-01-14",
    "menuLabel": "Vad är on page SEO?"
  }
];
