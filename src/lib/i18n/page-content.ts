export type Locale = "nl" | "en";

type TitleParts = {
  titleBefore: string;
  titleEm: string;
};

type PriceItem = {
  label: string;
  /** Kleine toevoeging onder het label, in normaal gewicht (bijvoorbeeld het maximum aantal honden) */
  note?: string;
  /** Eén regel, of meerdere regels onder elkaar (bijvoorbeeld per regio) */
  value: string | string[];
};

type BlogSection = {
  heading?: string;
  paragraphs: string[];
};

type BlogPostContent = {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  excerpt: string;
  sections: BlogSection[];
};

type TermsClause = {
  n: string;
  text: string;
};

type TermsArticle = {
  title: string;
  clauses: TermsClause[];
};

export type PageContent = {
  marquee: string[];
  legalLabels: {
    terms: string;
    privacy: string;
    company: string;
  };
  packRonde: {
    badge: string;
    title: string;
    intro: string;
    howTitle: string;
    howText: string;
    subscription: {
      title: string;
      text: string;
      includedLabel: string;
      included: string[];
      // Wordt niet meer getoond; vervangen door termsLabel en terms
      notice: string;
      termsLabel: string;
      terms: { label: string; value: string }[];
    };
    noSubscription: {
      title: string;
      text: string;
      ratesLinkLabel: string;
    };
  };
  eigenRonde: {
    badge: string;
    title: string;
    intro: string;
    blocks: { title: string; text: string }[];
    // Kop en zin boven de knop "Bekijk tijden en tarieven"; alleen getoond als ze er zijn
    ratesTitle?: string;
    ratesText?: string;
  };
  werkwijze: {
    badge: string;
    title: string;
    intro: string;
    introMeeting: { title: string; text: string };
    portal: { title: string; text: string };
    sessionHeading: string;
    sessionSteps: { title: string; text: string }[];
    // Uitklapper onder de laatste stap (Wandelverslag); alleen getoond als hij er is
    reportExample?: { summary: string; placeholder: string };
    busHeading: string;
    busFeatures: string[];
    treadmill: { title: string; text: string };
  };
  tijden: {
    badge: string;
    title: string;
    intro: string;
    ratesHeading: string;
    rates: PriceItem[];
    blocks: { title: string; text: string }[];
    availabilityHeading: string;
    rounds: PriceItem[];
    areaNoteBefore: string;
    areaNoteLink: string;
    areaNoteAfter: string;
    closedNote: string;
    // Blok Annuleren tussen Overnachting en Kennismaking, met een link naar de Algemene Voorwaarden
    cancel: { title: string; textBefore: string; linkLabel: string; textAfter: string; points: string[]; illness: string };
  };
  packRegels: {
    badge: string;
    title: string;
    intro: string;
    blocks: { title: string; text: string }[];
    fullTerms: {
      title: string;
      textBefore: string;
      linkLabel: string;
      textAfter: string;
    };
  };
  overOns: {
    badge: string;
    titleBefore: string;
    titleEm: string;
    intro: string;
    valuesHeading: string;
    values: { title: string; text: string }[];
    aboutHeading: string;
    aboutParagraphs: string[];
    credentials: string[];
  };
  loopband: {
    badge: string;
    title: string;
    intro: string;
    blocks: { title: string; text: string }[];
    ctaText: string;
  };
  privacy: {
    title: string;
    intro: string;
    paragraphs: string[];
    questionsBefore: string;
    questionsAfter: string;
  };
  company: {
    title: string;
    intro: string;
    labels: {
      company: string;
      area: string;
      email: string;
      phone: string;
      kvk: string;
      vat: string;
      contact: string;
    };
    values: {
      company: string;
      area: string;
      contactForm: string;
    };
  };
  terms: {
    title: string;
    intro: string;
    articles: TermsArticle[];
    seeAlsoBefore: string;
    packRulesLabel: string;
    questionsLabel: string;
  };
  faq: {
    badge: string;
    title: string;
    intro: string;
    items: { q: string; a: string }[];
    ctaTitle: string;
    ctaButton: string;
  };
  blog: {
    title: string;
    intro: string;
    readMore: string;
    back: string;
    posts: BlogPostContent[];
  };
  comingSoon: {
    eyebrow: string;
    titleBefore: string;
    titleEm: string;
    intro: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    error: string;
    submit: string;
    loading: string;
    instagramLabel: string;
  };
  ctaDefaults: {
    readyJoin: TitleParts;
    readyStart: TitleParts;
    readyHappy: TitleParts;
    readyEigen: TitleParts & { buttonLabel: string };
  };
  overnachting: {
    badge: string;
    title: string;
    intro: string;
    blocks: { title: string; text: string }[];
  };
};

export const pageContent: Record<Locale, PageContent> = {
  nl: {
    marquee: [
      "Ontzorging van A tot Z",
      "Elektrisch vervoer",
      "GPS-tracking",
      "Loopband aan boord",
      "Verslag na elke wandeling",
    ],
    legalLabels: {
      terms: "Algemene Voorwaarden",
      privacy: "Privacy",
      company: "Bedrijfsinformatie",
    },
    packRonde: {
      badge: "Pack Ronde",
      title: "De groepswandeling, zoals het hoort.",
      intro:
        "Pack Ronde is de groepswandelservice van The Daily Pack in Amsterdam (Noord, Oost en Zuid). Elke week dezelfde dag en hetzelfde tijdslot, met ophalen en thuisbrengen. Kleine groepen, zodat elke hond de aandacht krijgt die hij nodig heeft. Maximaal 4 honden per begeleider in de ochtend, maximaal 3 in de middag.",
      howTitle: "Hoe een ronde verloopt",
      howText:
        "Jouw hond wordt minimaal 60 minuten uitgelaten in het park of bos. We werken zo veel mogelijk met een vaste groep, want dat geeft honden rust en herkenning. We halen jouw hond op rond het afgesproken moment. Door de route en het verkeer kan dat iets eerder of later zijn.",
      subscription: {
        title: "Het abonnement",
        text: "Kies één of meer vaste dagen per week. Jij betaalt elke 4 weken vooraf.",
        includedLabel: "Inbegrepen",
        included: [
          "Ophalen en thuisbrengen",
          "Wandeling in het park of bos",
          "Foto's en video's",
          "Wandelverslag na elke wandeling",
          "Eigen transportbox",
          "GPS-tracker",
        ],
        notice:
          "Een Kennismaking is nodig voor deelname. Het abonnement heeft een opzegtermijn van 4 weken.",
        termsLabel: "Voorwaarden",
        terms: [
          { label: "Kennismaking", value: "Nodig voor deelname" },
          { label: "Opzegtermijn", value: "4 weken" },
        ],
      },
      noSubscription: {
        title: "Liever geen abonnement?",
        text: "Boek een losse wandeling op een moment dat jou uitkomt, onder voorbehoud van beschikbaarheid.",
        ratesLinkLabel: "Bekijk tijden en tarieven",
      },
    },
    eigenRonde: {
      badge: "Eigen Ronde",
      title: "Een wandeling op maat, alleen voor jouw hond.",
      intro:
        "Eigen Ronde is een privéwandeling voor één adres, op afspraak en afhankelijk van beschikbaarheid. We lopen in de buurt van het ophaaladres, doordeweeks en in het weekend. Een abonnement is niet nodig.",
      blocks: [
        {
          title: "Volledige aandacht",
          text: "Jouw hond gaat samen met een begeleider op pad, zonder andere honden. Ideaal voor honden die liever alleen lopen of hun energie kwijt moeten buiten de vaste rondes. Heb je een tweede hond op hetzelfde adres? Die kan mee, tot maximaal twee honden per adres.",
        },
        {
          title: "Hoe het eruitziet",
          text: "We reizen voornamelijk met een elektrische fiets, zodat we wendbaar zijn in de stad. Jouw hond wordt opgehaald en loopt met ons mee naar het dichtstbijzijnde park of veld. Na het thuisbrengen ontvang je het Wandelverslag.",
        },
      ],
      ratesTitle: "Benieuwd naar tijden en kosten?",
      ratesText: "Bekijk wanneer een Eigen Ronde mogelijk is en wat die kost.",
    },
    werkwijze: {
      badge: "Hoe het werkt",
      title: "Zo verloopt een wandeling.",
      intro:
        "Van ophalen tot thuisbrengen regelen wij alles. Elke wandeling begint met een goede basis: we leren jouw hond kennen, zodat we weten wat hij nodig heeft en hoe we hem het beste begeleiden.",
      introMeeting: {
        title: "Eerst kennismaken",
        text: "Voordat een hond meegaat met de Pack Ronde, logeert, of wordt opgehaald zonder dat jij thuis bent, plannen we een gratis Kennismaking van circa 30 minuten. We leren de hond kennen, bespreken jouw wensen en bepalen samen de volgende stap. Vertel ons gerust waar jouw hond op reageert of bang voor is. Daar letten we op, en via het Wandelverslag laten we weten hoe het gaat.",
      },
      portal: {
        title: "Boeken en beheren in jouw portaal",
        text: "Na de Kennismaking regel je alles in jouw eigen portaal: je boekt jouw wandelingen, betaalt, beheert jouw abonnement en ziet het Wandelverslag terug.",
      },
      sessionHeading: "Tijdens de wandeling",
      sessionSteps: [
        {
          title: "Ophalen en onderweg",
          text: "Rond het afgesproken moment halen we jouw hond op. Bij Pack Ronde reist elke hond in een eigen box in onze elektrische bus; bij Eigen Ronde reizen we voornamelijk met een elektrische fiets. Door de kleine groepen zijn de ritten kort.",
        },
        {
          title: "Wandeling",
          text: "Het draait om meer dan beweging: snuffelen, ontdekken en andere honden ontmoeten. Bij Pack Ronde duurt een wandeling minimaal 60 minuten, bij Eigen Ronde 30 of 60 minuten.",
        },
        {
          title: "Thuisbrengen",
          text: "Na de wandeling brengen we jouw hond thuis: moe, voldaan en klaar voor de rest van de dag.",
        },
        {
          title: "Wandelverslag",
          text: "Jij ontvangt een kort verslag met foto's en video's. Aan de hand van vaste punten zie je hoe de dag verliep en hoe jouw hond zich ontwikkelt.",
        },
      ],
      reportExample: {
        summary: "Voorbeeld",
        placeholder: "Voorbeeld volgt.",
      },
      busHeading: "Veilig vervoer in onze elektrische bus",
      busFeatures: [
        "Eigen transportbox per hond",
        "Antislipvloer",
        "Ventilatie, ook wanneer de bus stilstaat",
        "Halsband met GPS-tracker tijdens de wandeling",
        "Vers water",
        "EHBO-kit, schone handdoeken en brandblusser aan boord",
        "Loopplank",
        "Dagelijks schoongemaakt",
      ],
      treadmill: {
        title: "De loopband",
        text: "Een waardevolle aanvulling, geen vast onderdeel. Geschikt voor honden met een schofthoogte tot 60 cm.",
      },
    },
    tijden: {
      badge: "Tijden en tarieven",
      title: "Tijden en tarieven.",
      intro:
        "Alle diensten, prijzen en beschikbare tijden op een rij. Alle prijzen zijn inclusief 21% btw.",
      ratesHeading: "Tarieven",
      rates: [
        { label: "Pack Ronde, abonnement (ma–vr)", value: "€30 per wandeling" },
        { label: "Pack Ronde, losse wandeling doordeweeks", value: "€33 per wandeling" },
        { label: "Eigen Ronde, 30 minuten", value: "€30 per wandeling" },
        { label: "Eigen Ronde, 60 minuten", value: "€50 per wandeling" },
        { label: "Overnachting", value: "€50 per nacht per hond" },
        { label: "Kennismaking", value: "Gratis, eenmalig" },
      ],
      blocks: [
        {
          title: "Pack Ronde",
          text: "Vaste dag en tijd, elke week. Kies één of meer dagen. Je betaalt per periode van 4 weken vooraf: aantal wandelingen per week × 4 × €30. Voorbeeld: 1 dag per week is €120 per 4 weken. Op een dag dat wij gesloten zijn, betaal je die wandeling niet. Werken wij op een feestdag wel, dan komt de feestdagentoeslag van €3 per wandeling erbij. Inbegrepen: ophalen en thuisbrengen, wandeling en Wandelverslag met foto's en video's.",
        },
        {
          title: "Eigen Ronde",
          text: "Privéwandeling voor één adres, op afspraak en afhankelijk van beschikbaarheid, doordeweeks en in het weekend. Maximaal 2 honden; de tweede hond krijgt 50% korting. Inclusief Wandelverslag.",
        },
        {
          title: "Overnachting",
          text: "Jouw hond logeert bij ons. Brengen vanaf 17:00 uur, ophalen tot 10:00 uur. Alleen na een Kennismaking. €50 per nacht per hond, inclusief 21% btw.",
        },
        {
          title: "Kennismaking",
          text: "Nodig bij diensten waarbij meerdere honden samenkomen, zoals de Pack Ronde, bij een Overnachting, en wanneer jij niet thuis bent bij het ophalen en wij een sleutel nodig hebben. Circa 30 minuten, op afspraak.",
        },
      ],
      availabilityHeading: "Wanneer zijn we beschikbaar?",
      rounds: [
        {
          label: "Ochtendronde, ophalen vanaf 10:00 uur",
          note: "(max. 4 honden per begeleider)",
          value: "Amsterdam Noord: maandag t/m vrijdag",
        },
        {
          label: "Middagronde, ophalen vanaf 13:00 uur",
          note: "(max. 3 honden per begeleider)",
          value: [
            "Amsterdam Oost: maandag en woensdag",
            "Amsterdam Zuid: dinsdag, donderdag en vrijdag",
          ],
        },
        { label: "Eigen Ronde of Kennismaking", value: "Op afspraak" },
      ],
      areaNoteBefore:
        "Woon je in een wijk waar we nog geen vaste groepsronde rijden? ",
      areaNoteLink: "Neem contact op",
      areaNoteAfter: ".",
      closedNote:
        "Tijden zijn streeftijden en kunnen door omstandigheden afwijken. Op officiële feestdagen zijn we gesloten, tenzij anders bepaald.",
      cancel: {
        title: "Annuleren",
        textBefore: "Zie de ",
        linkLabel: "Algemene Voorwaarden",
        textAfter: ".",
        points: [
          "Losse boeking (Pack Ronde of Eigen Ronde): annuleren kan tot 24 uur voor de wandeling. Dan krijg je het betaalde bedrag terug, verminderd met 10% administratiekosten. Later annuleren: geen terugbetaling.",
          "Overnachting: annuleren kan tot 48 uur voor het tijdstip van brengen. Dan krijg je het betaalde bedrag terug, verminderd met 10% administratiekosten. Later annuleren: geen terugbetaling.",
          "Abonnement: wandelingen binnen een abonnement worden niet terugbetaald, gecrediteerd of ingehaald.",
        ],
        illness: "Dit geldt ook bij ziekte.",
      },
    },
    packRegels: {
      badge: "Pack Regels",
      title: "Pack Regels.",
      intro:
        "Voor veiligheid, rust en plezier in de groep hanteren we een aantal regels. Door jouw hond aan te melden ga jij hiermee akkoord. Voor aansprakelijkheid, betaling en overige juridische zaken verwijzen we naar de Algemene Voorwaarden.",
      blocks: [
        {
          title: "Gezondheid en toelating",
          text: "Alleen gezonde honden kunnen deelnemen: alle vaccinaties up-to-date (met name hondenziekte, parvo, leptospirose en kennelhoest) en een actuele vlooien- en tekenbehandeling. Honden zijn welkom vanaf 6 maanden. Zieke honden en honden met een besmettelijke aandoening kunnen niet deelnemen tot ze volledig hersteld zijn. Loopse teven nemen niet deel gedurende de hele loopsheid. Honden met agressief gedrag naar andere honden of mensen kunnen worden geweigerd.",
        },
        {
          title: "Gedrag en socialisatie",
          text: "We werken met kleine groepen, zodat socialisatie veilig kan plaatsvinden. Tijdens de Kennismaking beoordelen we gedrag en energie. Wij vragen om open communicatie over temperament en triggers. Brengt een hond de rust of veiligheid van de groep in gevaar, dan kunnen we hem tijdelijk of permanent weigeren.",
        },
        {
          title: "Het Pack-concept",
          text: "Bij een abonnement heeft elke hond een vast tijdslot. Waar mogelijk werken we met een vaste groep. De groep bestaat uit de honden die op dat moment zijn ingepland en kan wijzigen door uitval of nieuwe aanmeldingen.",
        },
        {
          title: "Wat jij van ons mag verwachten",
          text: "We halen op en brengen terug rond het afgesproken moment. Na elke wandeling ontvang je het Wandelverslag met foto's en video's. In geval van nood zijn we altijd bereikbaar. Bij medische noodgevallen gaan we direct met jouw hond naar een dierenarts en informeren we jou meteen.",
        },
        {
          title: "Transport en veiligheid",
          text: "Vervoer in onze volledig ingerichte elektrische bus, met een eigen transportbox per hond, antislipvloer en ventilatie die ook bij stilstand actief blijft. Elke hond draagt tijdens de wandeling een GPS-tracker. EHBO-kit en brandblusser zijn aanwezig. De loopband is geschikt voor honden met een schofthoogte tot 60 cm. Als eigenaar ben jij tijdens de uitlaattijden telefonisch bereikbaar.",
        },
        {
          title: "Planning en annulering",
          text: "Een losse wandeling of Eigen Ronde betaal je bij het boeken. Annuleren kan altijd, tot het moment dat de wandeling begint. Annuleer je tot 24 uur voor de wandeling, dan krijg je het bedrag terug min 10% administratiekosten. Annuleer je later, dan wordt het bedrag niet terugbetaald, ook niet bij ziekte. Annuleren wij zelf, dan krijg je het volledige bedrag terug. Een Kennismaking is gratis en kun je altijd annuleren; een tijdig afbericht (uiterlijk 24 uur van tevoren) waarderen wij. Wandelingen binnen een abonnement kun je ook annuleren, maar die worden niet terugbetaald of gecrediteerd, omdat het abonnement een vaste plek reserveert en geen los recht per wandeling is. Bij Code Oranje of Rood, of bij temperaturen boven 33 graden, passen we de service aan of annuleren we; je wordt hierover altijd direct geïnformeerd. Op officiële feestdagen zijn we gesloten, tenzij anders bepaald.",
        },
      ],
      fullTerms: {
        title: "Volledige voorwaarden",
        textBefore:
          "Voor aansprakelijkheid, betaling, abonnement en sleutelbeheer: zie de ",
        linkLabel: "Algemene Voorwaarden",
        textAfter: ".",
      },
    },
    overOns: {
      badge: "Over ons",
      titleBefore: "Premium, ",
      titleEm: "zoals het hoort.",
      intro:
        "Premium is voor ons geen etiket, maar een manier van werken. Wij vinden dat een hond meer verdient dan een lange rit in een volle bus en een wandeling tussen te veel honden.",
      valuesHeading: "Wat premium bij ons betekent",
      values: [
        {
          title: "Kleine groepen",
          text: "Zo houden we overzicht over elke hond. Niemand blijft ongemerkt achter en niemand wordt meegesleurd.",
        },
        {
          title: "Korte ritten",
          text: "Weinig honden per rit, dus jouw hond zit niet onnodig lang in de bus. Voor sommige honden is dat een spannend moment.",
        },
        {
          title: "Aandacht voor jouw hond",
          text: "Wij letten op wat jouw hond nodig heeft. Reageert hij op fietsers of heeft hij andere eigenschappen waar we rekening mee moeten houden? Dan weten we dat vooraf en houden we het in de gaten.",
        },
        {
          title: "Terugkoppeling",
          text: "Na elke wandeling ontvang je een Wandelverslag met foto's en video's. Ook als je er niet bij bent, weet je hoe het gaat.",
        },
      ],
      aboutHeading: "Over Tim",
      aboutParagraphs: [
        "Tim is oprichter en begeleider van The Daily Pack. Honden horen al zijn hele leven bij hem thuis, en dat is nooit veranderd: tegenwoordig delen Falk en Tutti zijn huis.",
        "Met twee honden thuis weet hij wat een goede wandeling doet. Een hond die zijn energie kwijt kan, is rustiger, ontspannener en fijner in huis. Daarom neemt hij voor elke hond de tijd, en zie jij na afloop hoe de wandeling is verlopen.",
      ],
      credentials: [
        "Vakbekwaamheid voor het houden van honden en katten",
        "EHBO-gecertificeerd",
      ],
    },
    loopband: {
      badge: "Loopband",
      title: "De loopband.",
      intro:
        "Gecontroleerde beweging, focus en stoom afblazen. De loopband is een waardevolle aanvulling op de wandeling, vooral bij slecht weer.",
      blocks: [
        {
          title: "Meer dan alleen beweging",
          text: "De loopband vervangt de wandeling niet, hij vult haar aan. Buiten lopen zorgt voor socialisatie en mentale prikkels; de loopband biedt gecontroleerde, gerichte beweging. De hond werkt aan conditie, balans en lichaamsbesef, zonder afleiding van buiten. Het resultaat is een hond die niet alleen fysiek, maar ook mentaal tot rust komt.",
        },
        {
          title: "Geschikt voor honden tot 60 cm",
          text: "De loopband is geschikt voor honden met een schofthoogte tot 60 cm. Ook bij kou of regen kan de hond zo alsnog voldoende bewegen, op een rustige en gecontroleerde manier.",
        },
        {
          title: "Rustig opbouwen, altijd begeleid",
          text: "Elke hond went op eigen tempo aan de loopband. Het is normaal dat een hond een paar keer moet oefenen. Met de loopplank stapt hij makkelijk en zelfstandig op de band, en omdat de loopband handmatig is, bepaalt de hond zelf de snelheid. Kan jouw hond om welke reden dan ook niet op de loopband? Laat het ons weten, dan houden we daar rekening mee. We zetten de loopband altijd na de wandeling in, als de hond warm en ontspannen is.",
        },
      ],
      ctaText:
        "Begin met een Kennismaking, de eerste stap richting de Pack Ronde.",
    },
    privacy: {
      title: "Privacy.",
      intro:
        "The Daily Pack gaat zorgvuldig om met persoonsgegevens. Deze pagina wordt aangevuld met de volledige privacyverklaring.",
      paragraphs: [
        "Wij verwerken gegevens die nodig zijn voor boekingen, communicatie en het leveren van onze dienst. Denk aan contactgegevens en informatie over jouw hond.",
      ],
      questionsBefore: "Voor vragen over privacy:",
      questionsAfter: ".",
    },
    company: {
      title: "Bedrijfsinformatie.",
      intro:
        "Contactgegevens van The Daily Pack.",
      labels: {
        company: "Bedrijf",
        area: "Werkgebied",
        email: "E-mail",
        phone: "Telefoon",
        kvk: "KvK-nummer",
        vat: "Btw-id",
        contact: "Contact",
      },
      values: {
        company: "The Daily Pack",
        area: "Amsterdam",
        contactForm: "Contactformulier",
      },
    },
    terms: {
      title: "Algemene Voorwaarden.",
      intro:
        "Deze algemene voorwaarden zijn van toepassing op alle overeenkomsten tussen The Daily Pack, hierna te noemen 'de Ondernemer', en de natuurlijke persoon die niet handelt in de uitoefening van een beroep of bedrijf, hierna te noemen 'de Consument', met betrekking tot de hondenuitlaatservice en de Overnachting.",
      articles: [
        {
          title: "Artikel 1 — Definities",
          clauses: [
            {
              n: "1.1",
              text: "Ondernemer: Founder Falk, handelend onder de naam The Daily Pack, gevestigd te Amsterdam, ingeschreven bij de Kamer van Koophandel onder nummer 70835225.",
            },
            {
              n: "1.2",
              text: "Consument: De natuurlijke persoon die niet handelt in de uitoefening van een beroep of bedrijf en die een overeenkomst aangaat of wenst aan te gaan met de Ondernemer.",
            },
            {
              n: "1.3",
              text: "Overeenkomst: De afspraken tussen de Ondernemer en de Consument betreffende het verlenen van de hondenuitlaatservice en de Overnachting.",
            },
            {
              n: "1.4",
              text: "Gasthond: De hond van de Consument waarvoor een overeenkomst wordt of is gesloten.",
            },
          ],
        },
        {
          title: "Artikel 2 — Toepasselijkheid",
          clauses: [
            {
              n: "2.1",
              text: "Deze algemene voorwaarden zijn van toepassing op alle overeenkomsten tussen de Ondernemer en de Consument met betrekking tot de hondenuitlaatservice en de Overnachting.",
            },
            {
              n: "2.2",
              text: "De Ondernemer behoudt zich het recht voor deze voorwaarden en tarieven te wijzigen. Wijzigingen worden ten minste vier weken van tevoren schriftelijk of per e-mail bekendgemaakt.",
            },
            {
              n: "2.3",
              text: "Op deze voorwaarden zijn de bepalingen van het Burgerlijk Wetboek van toepassing.",
            },
          ],
        },
        {
          title: "Artikel 3 — Algemeen",
          clauses: [
            {
              n: "3.1",
              text: "De Ondernemer wordt niet beschouwd als eigenaar van de Gasthond.",
            },
            {
              n: "3.2",
              text: "De Gasthond dient sociaal te zijn richting andere honden en mensen.",
            },
            {
              n: "3.3",
              text: "De Ondernemer behoudt zich het recht voor honden te weigeren indien hij van mening is dat de Gasthond een risico vormt voor andere honden, medewerkers of derden.",
            },
            {
              n: "3.4",
              text: "De Ondernemer behoudt zich het recht voor honden tijdelijk niet te accepteren indien er redelijke gronden zijn om te vermoeden dat de Gasthond een besmettelijke ziekte heeft.",
            },
            {
              n: "3.5",
              text: "De eigenaar dient tijdens de uitlaattijden telefonisch bereikbaar te zijn.",
            },
            {
              n: "3.6",
              text: "Bij aanvang van de dienstverlening dient de eigenaar alle relevante informatie over de Gasthond te verstrekken die van belang is voor een goede en verantwoorde verzorging.",
            },
            {
              n: "3.7",
              text: "Puppy's mogen deelnemen vanaf de leeftijd van 6 maanden.",
            },
            {
              n: "3.8",
              text: "Tijdens de intake dient de eigenaar eerlijk te zijn over het temperament van de Gasthond, waaronder eventuele angst, zindelijkheidsproblemen of reactiviteit. Indien een hond de rust of veiligheid van de groep in gevaar brengt, behoudt de Ondernemer zich het recht voor de Gasthond tijdelijk of permanent te weigeren.",
            },
            {
              n: "3.9",
              text: "Niet-gecastreerde reuen zijn toegestaan, tenzij zij aantoonbaar problemen veroorzaken binnen de groep. De Ondernemer behoudt zich het recht voor niet-gecastreerde reuen te weigeren indien de veiligheid van de groep in het geding is.",
            },
          ],
        },
        {
          title: "Artikel 4 — Gezondheid",
          clauses: [
            {
              n: "4.1",
              text: "De Gasthond dient volledig gevaccineerd te zijn tegen hondenziekte, parvovirus, leptospirose (ziekte van Weil) en kennelhoest. Een vaccinatiebewijs wordt tijdens de intake opgevraagd.",
            },
            {
              n: "4.2",
              text: "De eigenaar is verantwoordelijk voor een preventieve behandeling van de hond tegen vlooien, teken en wormen.",
            },
            {
              n: "4.3",
              text: "Loopse teven mogen gedurende de gehele loopsheid niet deelnemen (ten minste 3 weken).",
            },
            {
              n: "4.4",
              text: "Ook in geval van ziekte gelden de annuleerregels van artikel 8.1.",
            },
            {
              n: "4.5",
              text: "Zieke honden mogen niet deelnemen aan de hondenuitlaatservice.",
            },
            {
              n: "4.6",
              text: "Indien dringende medische zorg nodig is, wordt een dierenarts ingeschakeld, indien mogelijk na overleg met de eigenaar. De kosten hiervan komen voor rekening van de eigenaar.",
            },
          ],
        },
        {
          title: "Artikel 5 — Sleutelbeheer",
          clauses: [
            {
              n: "5.1",
              text: "Waar nodig wordt aan de Ondernemer een huissleutel verstrekt voor het ophalen en terugbrengen van de Gasthond.",
            },
            {
              n: "5.2",
              text: "Sleutels worden niet gekopieerd en niet voorzien van een adres.",
            },
            {
              n: "5.3",
              text: "Sleutels worden alleen meegenomen op de dag(en) waarop de dienst wordt verleend.",
            },
            {
              n: "5.4",
              text: "Sleutels worden uitsluitend gebruikt voor het ophalen en terugbrengen van de Gasthond.",
            },
            {
              n: "5.5",
              text: "Op verzoek van de Consument worden sleutels direct teruggegeven, waarmee het sleutelbeheer wordt beëindigd.",
            },
          ],
        },
        {
          title: "Artikel 6 — Hondenuitlaatservice en Overnachting",
          clauses: [
            {
              n: "6.1",
              text: "De Ondernemer haalt de Gasthond op het afgesproken tijdstip op en brengt deze terug naar het afgesproken adres, tenzij anders overeengekomen. Bij een Overnachting brengt en haalt de Consument de Gasthond zelf, binnen de tijden die in artikel 6.7 staan.",
            },
            {
              n: "6.2",
              text: "De Gasthond wordt, afhankelijk van de afgenomen dienst, vervoerd in een transportbox in de elektrische bus van de Ondernemer, dan wel per elektrische fiets of te voet begeleid.",
            },
            {
              n: "6.3",
              text: "De duur van de hondenuitlaatservice kan om veiligheidsredenen worden aangepast.",
            },
            {
              n: "6.4",
              text: "De Gasthond dient op het afgesproken tijdstip en de afgesproken plaats beschikbaar te zijn. Indien de Gasthond niet beschikbaar is, wordt het betaalde bedrag voor de geplande dienst niet terugbetaald.",
            },
            {
              n: "6.5",
              text: "De Ondernemer is gerechtigd de Gasthond los te laten lopen in daarvoor aangewezen openbare losloopgebieden en/of op afgesloten terreinen, tenzij anders overeengekomen.",
            },
            {
              n: "6.6",
              text: "De Pack Ronde-uitlaatservice vindt uitsluitend doordeweeks plaats. Wandelingen in het weekend zijn alleen op afspraak en op basis van beschikbaarheid.",
            },
            {
              n: "6.7",
              text: "Bij een Overnachting logeert de Gasthond bij de Ondernemer. Per nacht logeert één hond bij de Ondernemer. De Gasthond wordt gebracht vanaf 17:00 uur en opgehaald tot 10:00 uur.",
            },
            {
              n: "6.8",
              text: "Een Overnachting is alleen mogelijk na een Kennismaking. De prijs bedraagt €50 per nacht per hond, inclusief 21% btw. Betaling geschiedt online, nadat de Ondernemer de aanvraag heeft bevestigd.",
            },
          ],
        },
        {
          title: "Artikel 7 — Aansprakelijkheid",
          clauses: [
            {
              n: "7.1",
              text: "De Ondernemer is niet aansprakelijk voor letsel, ziekte, infectie of verlies van de Gasthond, tenzij dit rechtstreeks is veroorzaakt door opzet of grove nalatigheid van de Ondernemer.",
            },
            {
              n: "7.2",
              text: "De Consument blijft te allen tijde wettelijk aansprakelijk voor schade die door de Gasthond wordt toegebracht aan andere honden, personen of eigendommen — vóór, tijdens en na de wandeling.",
            },
            {
              n: "7.3",
              text: "Een aansprakelijkheidsverzekering (WA) is verplicht voor deelname en wordt tijdens de intake opgevraagd.",
            },
            {
              n: "7.4",
              text: "Eventuele kosten voor dierenartsbezoek of schade veroorzaakt door de Gasthond worden op de Consument verhaald.",
            },
            {
              n: "7.5",
              text: "Indien schade ontstaat door een incident tussen meerdere honden, wordt de aansprakelijkheid vastgesteld op basis van de wettelijke risico-aansprakelijkheid (art. 6:179 BW) en de van toepassing zijnde aansprakelijkheidsverzekeringen van de betrokken Consumenten.",
            },
            {
              n: "7.6",
              text: "De Ondernemer is niet aansprakelijk voor schade aan de woning en/of de inboedel veroorzaakt door een natte of vuile hond.",
            },
            {
              n: "7.7",
              text: "In geval van een weglopende hond wordt alles wat redelijkerwijs mogelijk is gedaan om de Gasthond te lokaliseren. Aansprakelijkheid voor verlies is uitgesloten, tenzij grove nalatigheid van de Ondernemer kan worden aangetoond.",
            },
          ],
        },
        {
          title: "Artikel 8 — Boeking & Annulering",
          clauses: [
            {
              n: "8.1",
              text: "Voor losse boekingen (losse Pack Ronde-wandeling, Eigen Ronde) kan de Consument tot het begin van de wandeling annuleren. Bij annuleren tot 24 uur voor de wandeling wordt het betaalde bedrag terugbetaald, verminderd met 10% administratiekosten. Bij annuleren later dan 24 uur voor de wandeling wordt het betaalde bedrag niet terugbetaald. Dit geldt ook in geval van ziekte. Annuleert de Ondernemer een wandeling, dan wordt het volledige bedrag terugbetaald. Een Kennismaking is gratis en kan altijd worden geannuleerd; een tijdig afbericht (uiterlijk 24 uur van tevoren) wordt gewaardeerd. Een Overnachting kan de Consument tot 48 uur voor het tijdstip van brengen annuleren. Bij annuleren tot 48 uur voor het tijdstip van brengen wordt het betaalde bedrag terugbetaald, verminderd met 10% administratiekosten. Bij annuleren later dan 48 uur voor het tijdstip van brengen wordt het betaalde bedrag niet terugbetaald. Dit geldt ook in geval van ziekte.",
            },
            {
              n: "8.2",
              text: "Wandelingen binnen een abonnement kunnen door de Consument worden geannuleerd, maar worden niet terugbetaald, gecrediteerd of ingehaald. Aangezien de plek van de hond wekelijks is gereserveerd, geldt dit ook voor een gemiste wandeling.",
            },
            {
              n: "8.3",
              text: "Een uitzondering hierop is aaneengesloten afwezigheid (zoals een vakantie). Indien de Consument één of meer aaneengesloten weken afwezig is, geldt een reserveringsvergoeding van 50% om de plek van de hond voor de gemiste wandelingen te behouden, mits dit ten minste twee weken van tevoren wordt gemeld.",
            },
            {
              n: "8.4",
              text: "De Ondernemer is gesloten op officiële feestdagen.",
            },
            {
              n: "8.5",
              text: "Bij extreme weersomstandigheden (Code Oranje/Rood of temperaturen boven 33°C) kan de dienst worden aangepast of geannuleerd. De Consument wordt hierover direct via WhatsApp geïnformeerd.",
            },
          ],
        },
        {
          title: "Artikel 9 — Betaling",
          clauses: [
            {
              n: "9.1",
              text: "Betaling van het abonnement geschiedt elke 4 weken vooraf.",
            },
            {
              n: "9.2",
              text: "Het abonnementsbedrag wordt in rekening gebracht ongeacht het aantal daadwerkelijk afgenomen wandelingen. Een uitzondering hierop zijn dagen waarop de Ondernemer gesloten is: die wandelingen worden niet in rekening gebracht. Werkt de Ondernemer op een feestdag wel, dan wordt voor die wandeling een feestdagentoeslag van €3 in rekening gebracht.",
            },
            {
              n: "9.3",
              text: "Bij het uitblijven van betaling ontvangt de Consument een schriftelijke aanmaning met een betalingstermijn van 14 dagen. Indien betaling alsnog uitblijft, is de Ondernemer gerechtigd de wettelijke incassokosten en wettelijke rente in rekening te brengen conform de Wet buitengerechtelijke incassokosten.",
            },
            {
              n: "9.4",
              text: "In geval van langdurige ziekte van de Gasthond (aangetoond met een medische verklaring) kan een ziekteperiode van maximaal 8 weken worden toegekend. Gedurende deze periode wordt 50% van het normale tarief in rekening gebracht.",
            },
            {
              n: "9.5",
              text: "Betaling geschiedt online via het portaal. Losse wandelingen en Eigen Ronde worden bij het boeken vooraf betaald. Terugbetaling bij annulering vindt plaats volgens artikel 8.1.",
            },
          ],
        },
        {
          title: "Artikel 10 — Abonnement & Opzegging",
          clauses: [
            {
              n: "10.1",
              text: "De Ondernemer werkt bij voorkeur met vaste abonnementen om een consistente groepssamenstelling te waarborgen.",
            },
            {
              n: "10.2",
              text: "De opzegtermijn bedraagt vier weken.",
            },
            {
              n: "10.3",
              text: "Bij tussentijdse beëindiging worden reeds betaalde bedragen niet gerestitueerd.",
            },
            {
              n: "10.4",
              text: "Bij herhaaldelijke schending van deze voorwaarden behoudt de Ondernemer zich het recht voor de overeenkomst met onmiddellijke ingang te beëindigen.",
            },
            {
              n: "10.5",
              text: "Bij aanhoudend uitblijven van betaling kan de Ondernemer de overeenkomst eenzijdig beëindigen.",
            },
          ],
        },
        {
          title: "Artikel 11 — Privacy",
          clauses: [
            {
              n: "11.1",
              text: "De Ondernemer verwerkt de persoonsgegevens van de Consument in overeenstemming met de Algemene Verordening Gegevensbescherming (AVG). Persoonsgegevens worden uitsluitend gebruikt voor de uitvoering van de overeenkomst en worden zonder toestemming van de Consument niet met derden gedeeld.",
            },
            {
              n: "11.2",
              text: "De Consument heeft het recht op inzage, rectificatie en verwijdering van zijn persoonsgegevens. Verzoeken kunnen worden ingediend via info@thedailypack.nl.",
            },
          ],
        },
        {
          title: "Artikel 12 — Toepasselijk recht",
          clauses: [
            {
              n: "12.1",
              text: "Op alle overeenkomsten tussen de Ondernemer en de Consument is Nederlands recht van toepassing.",
            },
            {
              n: "12.2",
              text: "Eventuele geschillen worden voorgelegd aan de bevoegde rechter in het arrondissement Amsterdam.",
            },
          ],
        },
      ],
      seeAlsoBefore: "Zie ook de",
      packRulesLabel: "Pack Regels",
      questionsLabel: "Vragen?",
    },
    faq: {
      badge: "Veelgestelde vragen",
      title: "Veelgestelde vragen.",
      intro:
        "Hieronder vind je de antwoorden op de vragen die we het vaakst krijgen.",
      items: [
        {
          q: "In welk gebied zijn jullie actief?",
          a: "De Pack Ronde rijdt op vaste routes in Amsterdam-Noord, Oost en Zuid. Woon je ergens anders? Neem contact met ons op, dan bespreken we de opties. Een Eigen Ronde boek je op afspraak. Daarbij lopen we in de buurt van het ophaaladres.",
        },
        {
          q: "Wanneer is een Kennismaking nodig en wat kost die?",
          a: "Bij diensten waarbij meerdere honden samenkomen, zoals de Pack Ronde, willen we vooraf zeker weten dat jouw hond goed in de groep past. Ook als jij niet thuis bent bij het ophalen is een Kennismaking nodig, omdat we dan een sleutel nodig hebben. We nemen alles één-op-één door en de hond ontmoet de begeleider. De Kennismaking is gratis.",
        },
        {
          q: "Moet ik thuis zijn wanneer mijn hond wordt opgehaald?",
          a: "Nee. Tijdens de Kennismaking spreken we af hoe we toegang krijgen tot de woning, bijvoorbeeld met een sleutel, zodat jouw hond mee kan terwijl jij aan het werk bent.",
        },
        {
          q: "Hoe lang duurt een Pack Ronde?",
          a: "We wandelen minimaal 60 minuten. Inclusief ophalen en thuisbrengen duurt een wandeling circa 2 uur, afhankelijk van het verkeer.",
        },
        {
          q: "Wat houdt het Wandelverslag in?",
          a: "Na elke wandeling ontvang je een korte update over het gedrag en de voortgang van jouw hond, met foto's en/of video's.",
        },
        {
          q: "Is de loopband voor elke hond geschikt?",
          a: "Voor honden met een schofthoogte tot 60 cm wel. Onze loopband is handmatig, dus zonder motor. Dat maakt hem ideaal voor energieke honden, honden met overgewicht en senioren. Omdat hij niet elektrisch is, is hij niet geschikt voor revalidatie.",
        },
        {
          q: "Kan mijn hond bij jullie logeren?",
          a: "Ja, met de Overnachting logeert jouw hond bij ons. Brengen kan vanaf 17:00 uur en ophalen tot 10:00 uur. Een nacht kost €50 per hond, inclusief 21% btw. Alleen na een Kennismaking.",
        },
        {
          q: "Hoe boek ik?",
          a: "Na de Kennismaking boek je jouw wandelingen in jouw eigen portaal. Daar kies je jouw dagen en zie je jouw planning.",
        },
        {
          q: "Hoe betaal ik?",
          a: "Een abonnement betaal je elke 4 weken vooraf. Een losse wandeling of Eigen Ronde betaal je ook vooraf, online bij het boeken. Een Overnachting betaal je online, nadat wij jouw aanvraag hebben bevestigd.",
        },
        {
          q: "Kan ik annuleren?",
          a: "Ja, tot het moment dat de wandeling begint. Tot 24 uur voor de wandeling krijg je het bedrag terug min 10% administratiekosten. Daarna kun je nog wel annuleren, maar wordt het bedrag niet terugbetaald. Een Kennismaking is gratis.",
        },
        {
          q: "Hoe zeg ik mijn abonnement op?",
          a: "Opzeggen kan met een opzegtermijn van 4 weken.",
        },
      ],
      ctaTitle: "Nog een vraag?",
      ctaButton: "Neem direct contact op",
    },
    blog: {
      title: "Blog.",
      intro: "Inzichten over beweging, rust en een voldane hond.",
      readMore: "Lees verder",
      back: "Terug naar blog",
      posts: [
        {
          slug: "hond-moe-maken-waarom-intensief-bewegen-meer-is-dan-energie-kwijt",
          title:
            "Hond moe maken: waarom intensief bewegen meer is dan energie kwijt",
          date: "2026-09-06",
          dateLabel: "6 sep 2026",
          excerpt:
            "Drie blokjes om en de hond zit alsnog te springen tegen de deur. Moe maken lijkt een kwestie van genoeg meters stapelen, maar dat klopt niet helemaal.",
          sections: [
            {
              paragraphs: [
                "Elke hondenbezitter kent het. Drie blokjes om en de hond zit alsnog te springen tegen de deur. Moe maken lijkt een kwestie van genoeg meters stapelen, maar dat klopt niet helemaal. Onderzoek van antropoloog David Raichlen aan de universiteit van Arizona laat zien dat het niet om de afstand gaat, maar om de intensiteit.",
              ],
            },
            {
              heading: "Het bewijs zit in het bloed",
              paragraphs: [
                "Raichlen zette mensen, honden en fretten dertig minuten op een loopband en nam daarna bloed af. Bij zowel de mensen als de honden steeg de hoeveelheid endocannabinoïden flink, dezelfde stofgroep die ook in cannabis voorkomt en een gevoel van euforie oproept. Bij de fretten gebeurde helemaal niets. Een rustige wandeling gaf trouwens ook geen stijging te zien, alleen het stevige tempo deed het verschil.",
                "Dat is opvallend, want het betekent dat de klassieke ronde om het blok simpelweg niet het effect heeft dat veel baasjes ervan verwachten. De hond legt afstand af, maar het systeem dat voor rust en voldoening zorgt komt niet in actie.",
              ],
            },
            {
              heading: "Waarom mens en hond hierin samen optrekken",
              paragraphs: [
                "Raichlen denkt dat dit een evolutionair cadeautje is. Soorten die goed zijn in het afleggen van lange, stevige afstanden, hadden vroeger een streepje voor bij jagen en overleven. De hersenen leerden dat harde inspanning beloond werd met een goed gevoel, zodat het lichaam gemotiveerd bleef om in beweging te komen. Mens en hond deelden die evolutionaire weg, en dat verklaart waarom dit mechanisme bij beiden teruggevonden wordt en bij de fret niet.",
                "Het verklaart ook iets dat elke eigenaar herkent: de bijna absurde opwinding zodra de riem tevoorschijn komt. De hond weet, lang voordat er ook maar één stap gezet is, dat er iets goeds aankomt.",
              ],
            },
            {
              heading: "Wat dit betekent voor de dagelijkse wandeling",
              paragraphs: [
                "Tien minuten sloffend rondjes lopen voorkomt verveling, maar bouwt dat dieperliggende rustgevoel niet op. Daarvoor is een stevig tempo nodig, vol te houden gedurende een langere periode. Niet elke hond kan dat zomaar opbrengen. Conditie bouwt zich op, net als bij mensen, en een hond die nooit de kans krijgt om door te zetten, raakt ook nooit op het niveau waar deze beloning intreedt.",
                "Dat is precies waarom bij The Daily Pack niet gewoon een blokje omgegaan wordt. Een wandeling bestaat uit een groep honden die samen een serieuze afstand aflegt, in een tempo dat aanslaat. Voor de ene hond is dat stevig doorstappen, voor de andere meer een huppelende sukkeldraf, maar het uitgangspunt blijft hetzelfde: genoeg inspanning om dat systeem echt aan het werk te zetten.",
                "Het resultaat is een hond die na de wandeling niet alleen moe is, maar ook merkbaar voldaan. Geen rusteloos gedrag, geen energie die ergens anders een uitweg zoekt, maar een dier dat de rest van de dag tevreden op de bank ligt.",
              ],
            },
            {
              heading: "Meer dan een rondje om het blok",
              paragraphs: [
                "Een hond uitlaten draait niet om vakjes afvinken op de dagplanning. Het gaat om een lichaam en brein die allebei iets nodig hebben dat verder gaat dan wat frisse lucht. De wetenschap bevestigt wat veel hondenbezitters al aanvoelden: een stevige inspanning doet meer dan alleen calorieën verbranden.",
                "Wandel zelf weleens een stevig blokje met de hond erbij en let op het verschil achteraf. De kans is groot dat zowel de hond als de eigenaar zelf dat gevoel van rust merkt.",
              ],
            },
          ],
        },
      ],
    },
    comingSoon: {
      eyebrow: "Amsterdam-Noord",
      titleBefore: "Coming ",
      titleEm: "soon",
      intro:
        "De nieuwe website van The Daily Pack is bijna klaar. Voor een sneak peek, vul het wachtwoord in.",
      passwordLabel: "Wachtwoord",
      passwordPlaceholder: "Wachtwoord",
      error: "Onjuist wachtwoord. Probeer opnieuw.",
      submit: "Bekijk de site",
      loading: "Even geduld…",
      instagramLabel: "Instagram",
    },
    ctaDefaults: {
      readyJoin: {
        titleBefore: "Klaar om ",
        titleEm: "aan te sluiten?",
      },
      readyStart: {
        titleBefore: "Klaar om ",
        titleEm: "te starten?",
      },
      readyHappy: {
        titleBefore: "Klaar voor een voldane en ",
        titleEm: "gelukkige hond?",
      },
      readyEigen: {
        titleBefore: "Klaar voor een ",
        titleEm: "Eigen Ronde?",
        buttonLabel: "Plan een Eigen Ronde",
      },
    },
    overnachting: {
      badge: "Overnachting",
      title: "Overnachting voor jouw hond.",
      intro:
        "Brengen vanaf 17:00 uur, ophalen tot 10:00 uur.",
      blocks: [
        {
          title: "Eerst een Kennismaking",
          text: "Een Overnachting is alleen mogelijk na een Kennismaking. Die is gratis en duurt circa 30 minuten.",
        },
        {
          title: "Prijs en betalen",
          text: "€50 per nacht per hond, inclusief 21% btw. Je betaalt online, nadat wij jouw aanvraag hebben bevestigd.",
        },
        {
          title: "Annuleren",
          text: "Annuleren kan tot 48 uur voor het tijdstip van brengen. Dan wordt het betaalde bedrag terugbetaald, verminderd met 10% administratiekosten. Annuleer je later, dan wordt het bedrag niet terugbetaald.",
        },
      ],
    },
  },

  en: {
    marquee: [
      "Care from A to Z",
      "Electric transport",
      "GPS tracking",
      "Treadmill on board",
      "Report after every walk",
    ],
    legalLabels: {
      terms: "Terms & Conditions",
      privacy: "Privacy",
      company: "Company information",
    },
    packRonde: {
      badge: "Pack Walk",
      // TODO: Engelse versie van de nieuwe kop "De groepswandeling, zoals het hoort." volgt; dit is de oude Engelse kop.
      title: "The group walking service in Amsterdam.",
      // TODO: Engelse versie van de nieuwe introtekst volgt; dit is de oude Engelse tekst.
      intro:
        "Pack Walk is The Daily Pack's group walking service in Amsterdam (Noord, Oost and Zuid). A fixed weekday and time each week, with pick-up and drop-off. Small groups, so every dog gets the attention they need and deserve. Maximum 4 dogs per handler in the morning, maximum 3 in the afternoon.",
      // TODO: Engelse versie van "Hoe een ronde verloopt" volgt; dit is de oude Engelse kop.
      howTitle: "What is Pack Walk?",
      // TODO: Engelse versie van de nieuwe tekst volgt; dit zijn de oude Engelse alinea's.
      howText:
        "Every weekday we head out in several rounds with small groups. Every dog on a subscription has a fixed day and time slot. Where possible we work with a consistent group. That gives the dogs calm and familiarity. Your dog is walked for at least 60 minutes in the park or woods. We pick up your dog around the agreed time. Because of the route and traffic, this can be slightly earlier or later.",
      subscription: {
        // TODO: Engelse versie van "Het abonnement" volgt; dit is de oude Engelse kop.
        title: "How does a subscription work?",
        // TODO: Engelse versie van de nieuwe tekst volgt. Feit al aangepast: elke 4 weken.
        text: "Pack Walk is a subscription with a fixed day and time each week. Choose one or more days. Paid every 4 weeks in advance.",
        includedLabel: "Included",
        // Feit aangepast: loopband is niet meer inbegrepen bij de Pack Ronde.
        included: [
          "Pick-up and drop-off",
          "Walk in the park or woods",
          "Photos and videos",
          "Walk report after every walk",
          "Own transport crate",
          "GPS tracker",
        ],
        // TODO: Engelse versie van de nieuwe tekst volgt. Feit al aangepast: opzegtermijn 4 weken.
        notice:
          "An introduction is required to take part. Subscriptions have a notice period of 4 weeks.",
        termsLabel: "Terms",
        terms: [
          { label: "Introduction", value: "Required to take part" },
          { label: "Notice period", value: "4 weeks" },
        ],
      },
      noSubscription: {
        title: "Prefer not to subscribe?",
        // TODO: Engelse versie van de nieuwe tekst volgt; dit is de oude Engelse tekst.
        text: "The same Pack Walk, but without a fixed commitment. Book a single walk whenever it suits you, subject to availability.",
        ratesLinkLabel: "See times and rates",
      },
    },
    eigenRonde: {
      badge: "Own Round",
      // TODO: Engelse versie van de nieuwe kop "Een sessie op maat, alleen voor jouw hond." volgt; dit is de oude Engelse kop.
      title: "A walk tailored to you.",
      // TODO: Engelse versie van de nieuwe introtekst volgt; dit is de oude Engelse tekst.
      intro:
        "Own Round is a private walk for one address, by appointment and availability. Walking near the pick-up address. Weekdays and weekends. No subscription required.",
      // TODO: Engelse versies van de nieuwe koppen en teksten volgen; dit zijn de oude Engelse teksten.
      blocks: [
        {
          title: "Full attention, one address",
          text: "On an Own Round, the dog goes out with a handler alone — no other dogs. Ideal for dogs that prefer to walk alone or need to burn energy outside the fixed rounds. Have another dog at the same address? They can come along together. Maximum two dogs per address.",
        },
        {
          title: "What does it look like?",
          text: "For Own Round we travel (mainly) by electric bike for maximum flexibility in the city. Your dog is picked up and walks with us to the nearest park or field. After drop-off you receive the Walk Report.",
        },
      ],
      ratesTitle: "Curious about times and costs?",
      ratesText: "See when an Own Round is possible and what it costs.",
    },
    werkwijze: {
      badge: "How it works",
      // TODO: Engelse versie van de nieuwe kop "Zo verloopt een wandeling." volgt; dit is de oude Engelse kop.
      title: "How a walk unfolds.",
      // TODO: Engelse versie van de nieuwe introtekst volgt; dit is de oude Engelse tekst.
      intro:
        "This is how a Pack Walk goes, from pick-up to drop-off. Every walk starts with a solid foundation: we get to know your dog so we know what is needed and how best to support them.",
      introMeeting: {
        // TODO: Engelse versie van "Eerst kennismaken" volgt; dit is de oude Engelse kop.
        title: "Introduction first",
        // TODO: Engelse versie van de nieuwe tekst volgt; dit zijn de oude Engelse alinea's.
        text: "Before a dog can join or stay overnight, we schedule an Introduction — a personal meeting of about 30 minutes. We get to know the dog, discuss your wishes and decide together on the next step. During the Introduction you can share things like what your dog reacts to or is afraid of. We keep an eye on this and report back via the Walk Report on how things are going and the progress.",
      },
      portal: {
        title: "Book and manage in your portal",
        text: "After the Introduction you arrange everything in your own portal: you book your walks, pay, manage your subscription and see the Walk Report.",
      },
      // TODO: Engelse versie van "Tijdens de sessie" volgt; dit is de oude Engelse kop.
      sessionHeading: "What happens during the walk?",
      // TODO: Engelse versies van de ingekorte stappen volgen; dit zijn de oude Engelse teksten.
      sessionSteps: [
        {
          title: "Pick-up and on the way",
          text: "We collect your dog around the agreed time. On a Pack Walk, each dog travels in their own crate in our electric van; on an Own Round we mainly travel by electric bike. Small groups mean short rides, so the dog is not in the van longer than necessary.",
        },
        {
          title: "Walking and socialising",
          text: "It is about more than movement alone: sniffing, exploring and meeting other dogs. The dog uses both body and mind, which leads to a sense of fulfilment. On a Pack Walk, a walk lasts at least 60 minutes; on an Own Round, 30 or 60 minutes.",
        },
        {
          title: "Drop-off",
          text: "After the walk we bring your dog neatly home. Tired, fulfilled and relaxed — ready for the rest of the day. You keep a calm dog, even on your busy days.",
        },
        {
          title: "Walk report",
          text: "Afterwards you receive a short report with photos and videos of the walk. Using a set of fixed points, you see how the day went and how your dog is developing.",
        },
      ],
      // TODO: Engelse versie van reportExample (uitklapper "Bekijk een voorbeeld" bij Walk report) volgt.
      busHeading: "Safe transport in our electric van",
      busFeatures: [
        "Individual crate per dog",
        "Non-slip floor",
        "Ventilation, even when the van is parked",
        "GPS collar during the walk",
        "Fresh water",
        // TODO: Nederlandse tekst iets aangepast ("EHBO-kit, schone handdoeken en brandblusser aan boord"); Engelse versie volgt.
        "First-aid kit, clean towels and a fire extinguisher on board",
        "Loading ramp",
        "Cleaned daily",
      ],
      treadmill: {
        title: "The treadmill",
        // TODO: Engelse versie van de nieuwe tekst volgt; dit is de oude Engelse tekst.
        text: "The treadmill is not a fixed part of every walk, but a valuable addition. Suitable for all dogs with a withers height up to 60 cm.",
      },
    },
    tijden: {
      // TODO: Engelse versie van "Tijden en tarieven" volgt; dit is de oude Engelse naam.
      badge: "Times & Rates",
      // TODO: Engelse versie van de nieuwe kop volgt; dit is de oude Engelse kop.
      title: "Times and Rates.",
      // TODO: Engelse versie van de nieuwe introtekst volgt; dit zijn oude Engelse zinnen.
      intro:
        "Overview of all packages, prices and available times. Prices include 21% VAT.",
      ratesHeading: "Rates",
      // TODO: Engelse versies van de nieuwe labels volgen; samengesteld uit oude Engelse teksten.
      rates: [
        { label: "Pack Walk, Subscription (Mon–Fri)", value: "€30 per walk" },
        { label: "Pack Walk, Single weekday walk", value: "€33 per walk" },
        { label: "Own Round, 30 minutes", value: "€30 per walk" },
        { label: "Own Round, 60 minutes", value: "€50 per walk" },
        { label: "Overnight Stay", value: "€50 per night per dog" },
        { label: "Introduction", value: "Free" },
      ],
      // TODO: Engelse versies van de nieuwe teksten volgen; dit zijn de oude Engelse teksten.
      // Feit al aangepast: betaling elke 4 weken. Het rekenvoorbeeld (€120 per 4 weken) staat nog niet in het Engels.
      blocks: [
        {
          title: "Pack Walk",
          // Feit aangepast: loopband is niet meer inbegrepen bij de Pack Ronde.
          text: "Fixed day and time, every week. Choose one or more days. Paid every 4 weeks in advance. On a day we are closed, you do not pay for that walk. If we do work on a public holiday, a public holiday surcharge of €3 per walk applies. Included: pick-up and drop-off · walk · Walk report with photos and videos",
        },
        {
          title: "Own Round",
          text: "Private walk for one address, by appointment and availability. Walking near the pick-up address. Weekdays and weekends. Includes Walk report. Maximum 2 dogs. 50% off the second dog",
        },
        {
          title: "Overnight Stay",
          text: "Your dog stays with us. Drop-off from 17:00, pick-up until 10:00. Only after an Introduction. €50 per night per dog, including 21% VAT.",
        },
        {
          title: "Introduction",
          text: "Required for services where several dogs come together, such as Pack Walk, for an Overnight Stay, and when you are not at home at pick-up and we need a key. A personal meeting of about 30 minutes, in which we get to know the dog and discuss your wishes. By appointment.",
        },
      ],
      availabilityHeading: "When are we available?",
      // TODO: Engelse versies van de nieuwe teksten volgen; dit zijn de oude Engelse teksten.
      rounds: [
        {
          label: "Morning round — pick-up from 10:00",
          note: "(max 4 dogs per handler)",
          value: "Amsterdam Noord: Monday through Friday",
        },
        {
          label: "Afternoon round — pick-up from 13:00",
          note: "(max 3 dogs per handler)",
          value: [
            "Amsterdam Oost: Monday & Wednesday",
            "Amsterdam Zuid: Tuesday, Thursday & Friday",
          ],
        },
        { label: "Own Round or Introduction", value: "by appointment" },
      ],
      // TODO: Engelse versie van de nieuwe tekst volgt; dit is de oude Engelse tekst.
      areaNoteBefore:
        "Do you live in an area where we don't yet run a fixed group round? Please get in ",
      areaNoteLink: "contact",
      areaNoteAfter: ".",
      // TODO: Engelse versie van de nieuwe tekst volgt; dit zijn de oude Engelse zinnen.
      closedNote:
        "Times are target times and may vary due to circumstances. On official public holidays The Daily Pack is closed, unless otherwise agreed.",
      cancel: {
        title: "Cancelling",
        textBefore: "See the ",
        linkLabel: "Terms & Conditions",
        textAfter: ".",
        points: [
          "Single booking (Pack Walk or Own Round): you can cancel up to 24 hours before the walk. You then get the amount paid back, minus a 10% administration fee. If you cancel later, there is no refund.",
          "Overnight Stay: you can cancel up to 48 hours before drop-off. You then get the amount paid back, minus a 10% administration fee. If you cancel later, there is no refund.",
          "Subscription: walks within a subscription are not refunded, credited or made up.",
        ],
        illness: "This also applies in case of illness.",
      },
    },
    packRegels: {
      badge: "Pack Rules",
      // TODO: Engelse versie van de nieuwe kop volgt; dit is de oude Engelse kop.
      title: "Pack Rules.",
      // TODO: Engelse versie van de nieuwe introtekst volgt; dit is de oude Engelse tekst.
      intro:
        "To guarantee safety, calm and enjoyment within The Daily Pack, we apply a number of important rules. By registering your dog with us, you agree to these terms. For liability, payment and other legal matters we refer to the Terms & Conditions.",
      // TODO: Engelse versies van de nieuwe (ingekorte) teksten volgen; dit zijn de oude Engelse teksten.
      blocks: [
        {
          title: "Health and admission",
          text: "Only healthy dogs may take part: all vaccinations up to date (especially distemper, Parvo, Leptospirosis and Kennel Cough) and flea and tick treatment current. Dogs are welcome from 6 months of age. Sick dogs or dogs with a contagious condition may not take part. Admission resumes once the dog has fully recovered. Bitches in season cannot take part for the full heat cycle. Dogs with aggressive behaviour towards other dogs or people may be refused.",
        },
        {
          title: "Behaviour and socialisation",
          text: "The Daily Pack works with small groups so socialisation, among other things, can take place safely. We assess behaviour and energy during the Introduction. We ask for open communication about temperament and triggers. If a dog endangers the calm or safety of the group, The Daily Pack reserves the right to refuse the dog temporarily or permanently.",
        },
        {
          title: "The Pack concept",
          text: "With a subscription, each dog has a fixed time slot. Where possible we work with a consistent group. That gives the dogs calm and familiarity. The group consists of the dogs scheduled at that time and may change due to cancellations or new registrations.",
        },
        {
          title: "What you can expect from us",
          text: "We pick up and drop off around the agreed time. After every walk you receive the Walk Report with photos and videos. In an emergency we are always reachable. In medical emergencies we go straight to a vet and inform you immediately.",
        },
        {
          title: "Transport and safety",
          text: "Transport in our fully equipped electric van. Each dog travels in their own crate. Non-slip floor, ventilation that stays active even when the van is parked. Every dog wears a GPS tracker during the walk. First-aid kit and fire extinguisher on board. The treadmill is suitable for dogs with a withers height up to 60 cm. The owner must be reachable by phone during walking times.",
        },
        {
          title: "Planning and cancellation",
          text: "A single walk or Own Round is paid when booking. You can always cancel, up to the moment the walk starts. If you cancel up to 24 hours before the walk, you get the amount back minus a 10% administration fee. If you cancel later, the amount is not refunded, also not in case of illness. If we cancel, you get the full amount back. An Introduction is free and you can always cancel it; we appreciate timely notice (at least 24 hours in advance). Walks within a subscription can also be cancelled, but they are not refunded or credited, because the subscription reserves a fixed place rather than a separate right per walk. In Code Orange or Red, or at temperatures above 33°C, we adjust or cancel the service; you are always informed directly. On official public holidays we are closed, unless otherwise agreed.",
        },
      ],
      fullTerms: {
        title: "Full terms",
        // TODO: Engelse versie van de nieuwe tekst volgt; dit is de oude Engelse tekst.
        textBefore:
          "For the full terms on liability, payment, subscription and key management, see the ",
        linkLabel: "Terms & Conditions",
        textAfter: ".",
      },
    },
    overOns: {
      badge: "About",
      // TODO: Engelse versie van de nieuwe kop "Premium, zoals het hoort." volgt; dit is de oude Engelse kop.
      titleBefore: "The story behind ",
      titleEm: "The Daily Pack.",
      // TODO: Engelse versie van de nieuwe introtekst volgt; dit is de oude Engelse tekst.
      intro: "A service for owners who want the best for their dog.",
      valuesHeading: "What premium means to us",
      values: [
        {
          title: "Small groups",
          text: "That way we keep an eye on every dog. No one gets left behind unnoticed and no one gets dragged along.",
        },
        {
          title: "Short rides",
          text: "Few dogs per ride, so your dog does not spend longer in the van than necessary. For some dogs that is an exciting moment.",
        },
        {
          title: "Attention for your dog",
          text: "We pay attention to what your dog needs. Does your dog react to cyclists, or are there other traits we should take into account? Then we know beforehand and keep an eye on it.",
        },
        {
          title: "Feedback",
          text: "After every walk you receive a Walk Report with photos and videos. Even when you are not there, you know how it is going.",
        },
      ],
      // TODO: Engelse versie van "Over Tim" volgt; dit is de oude Engelse kop.
      aboutHeading: "The team",
      // TODO: Engelse versie van de nieuwe tekst over Tim volgt; dit is het oude Engelse citaat.
      aboutParagraphs: [
        "With two dogs at home I know how important good exercise is. A dog that can burn energy feels better: less stress, calmer at home and less reactive. I benefited from that myself on days I was working from home or had to leave for appointments.",
        "I also think it matters that a dog is not travelling for long and that the owner gets feedback. Walking with smaller groups therefore means less time in the van and more attention and focus for every dog.",
      ],
      // TODO: Nederlandse tekst aangepast ("Vakbekwaamheid voor het houden van honden en katten"); Engelse versie volgt.
      credentials: ["Qualified Dog and Cat Keeper", "First-aid certified"],
    },
    loopband: {
      badge: "Treadmill",
      // TODO: Engelse versie van de nieuwe kop volgt; dit is de oude Engelse kop.
      title: "The treadmill.",
      // TODO: Engelse versie van de nieuwe introtekst volgt; dit is de oude Engelse tekst.
      intro:
        "Controlled movement, focus and letting off steam. The treadmill is a valuable addition to the walk in bad weather, for every dog that benefits from it.",
      // TODO: Engelse versies van de nieuwe koppen en teksten volgen; dit zijn de oude Engelse teksten.
      blocks: [
        {
          title: "More than just movement",
          text: "The treadmill does not replace the walk — it complements it. Where outdoor walking provides socialisation and mental stimulation, the treadmill offers controlled, focused exercise. The dog builds fitness, balance and body awareness without outside distractions. The result is an animal that settles both physically and mentally.",
        },
        {
          title: "Suitable for dogs up to 60 cm",
          text: "The treadmill is suitable for dogs with a withers height up to 60 cm. In cold or rain, the dog can still get enough exercise this way, in a calm and controlled way.",
        },
        {
          title: "Build up gently, always supervised",
          text: "Every dog gets used to the treadmill at their own pace and usually does not step on with full confidence straight away. It is therefore normal for a dog to practise a few times. With the ramp, the dog steps onto the belt easily and independently. Because the treadmill is manual, the dog sets the pace themselves. If a dog cannot use the treadmill for any reason, let us know and we will take that into account. When we use the treadmill, we do so after the walk. That way the dog is already warm, relaxed and ready for the next step.",
        },
      ],
      // TODO: Engelse versie van de nieuwe tekst volgt; dit is de oude Engelse tekst.
      ctaText: "Start with an Introduction — the first step for every service.",
    },
    privacy: {
      title: "Privacy.",
      intro:
        "The Daily Pack handles personal data with care. This page will be expanded with the full privacy statement.",
      paragraphs: [
        "We process data needed for bookings, communication and delivering our service. Think contact details and information about your dog.",
      ],
      questionsBefore: "For privacy questions:",
      questionsAfter: ".",
    },
    company: {
      title: "Company information.",
      intro:
        "Contact details for The Daily Pack.",
      labels: {
        company: "Company",
        area: "Service area",
        email: "Email",
        phone: "Phone",
        kvk: "Chamber of Commerce (KvK)",
        vat: "VAT ID",
        contact: "Contact",
      },
      values: {
        company: "The Daily Pack",
        area: "Amsterdam",
        contactForm: "Contact form",
      },
    },
    terms: {
      title: "Terms & Conditions.",
      intro:
        "These terms and conditions apply to all agreements between The Daily Pack, hereinafter 'the Entrepreneur', and the natural person who is not acting in the course of a profession or business, hereinafter 'the Consumer', regarding the dog-walking service and the Overnight Stay.",
      articles: [
        {
          title: "Article 1 — Definitions",
          clauses: [
            {
              n: "1.1",
              text: "Entrepreneur: Founder Falk, trading under the name The Daily Pack, established in Amsterdam, registered with the Chamber of Commerce under number 70835225.",
            },
            {
              n: "1.2",
              text: "Consumer: The natural person who is not acting in the course of a profession or business and who enters into or wishes to enter into an agreement with the Entrepreneur.",
            },
            {
              n: "1.3",
              text: "Agreement: The arrangements between the Entrepreneur and the Consumer concerning the provision of the dog-walking service and the Overnight Stay.",
            },
            {
              n: "1.4",
              text: "Guest dog: The Consumer's dog for which an agreement is or has been concluded.",
            },
          ],
        },
        {
          title: "Article 2 — Applicability",
          clauses: [
            {
              n: "2.1",
              text: "These terms and conditions apply to all agreements between the Entrepreneur and the Consumer relating to the dog-walking service and the Overnight Stay.",
            },
            {
              n: "2.2",
              text: "The Entrepreneur reserves the right to amend these terms and rates. Changes will be announced in writing or by email at least four weeks in advance.",
            },
            {
              n: "2.3",
              text: "The provisions of the Dutch Civil Code apply to these terms.",
            },
          ],
        },
        {
          title: "Article 3 — General",
          clauses: [
            {
              n: "3.1",
              text: "The Entrepreneur is not considered the owner of the Guest dog.",
            },
            {
              n: "3.2",
              text: "The Guest dog must be social towards other dogs and people.",
            },
            {
              n: "3.3",
              text: "The Entrepreneur reserves the right to refuse dogs if he believes the Guest dog poses a risk to other dogs, staff or third parties.",
            },
            {
              n: "3.4",
              text: "The Entrepreneur reserves the right to temporarily refuse dogs if there are reasonable grounds to suspect the Guest dog has a contagious disease.",
            },
            {
              n: "3.5",
              text: "The owner must be reachable by phone during walking times.",
            },
            {
              n: "3.6",
              text: "At the start of the service the owner must provide all relevant information about the Guest dog that is important for proper and responsible care.",
            },
            {
              n: "3.7",
              text: "Puppies may take part from the age of 6 months.",
            },
            {
              n: "3.8",
              text: "During the intake the owner must be honest about the Guest dog's temperament, including any fear, house-training issues or reactivity. If a dog endangers the calm or safety of the group, the Entrepreneur reserves the right to refuse the Guest dog temporarily or permanently.",
            },
            {
              n: "3.9",
              text: "Intact (non-neutered) males are allowed unless they demonstrably cause problems within the group. The Entrepreneur reserves the right to refuse intact males if the safety of the group is at stake.",
            },
          ],
        },
        {
          title: "Article 4 — Health",
          clauses: [
            {
              n: "4.1",
              text: "The Guest dog must be fully vaccinated against distemper, parvovirus, leptospirosis (Weil's disease) and kennel cough. A vaccination certificate will be requested during the intake.",
            },
            {
              n: "4.2",
              text: "The owner is responsible for preventive treatment of the dog against fleas, ticks and worms.",
            },
            {
              n: "4.3",
              text: "Bitches in season may not take part for the entire heat cycle (at least 3 weeks).",
            },
            {
              n: "4.4",
              text: "In case of illness, the cancellation rules of article 8.1 also apply.",
            },
            {
              n: "4.5",
              text: "Sick dogs may not take part in the dog-walking service.",
            },
            {
              n: "4.6",
              text: "If urgent medical care is needed, a veterinarian will be engaged, where possible after consulting the owner. The costs are borne by the owner.",
            },
          ],
        },
        {
          title: "Article 5 — Key management",
          clauses: [
            {
              n: "5.1",
              text: "Where necessary, a house key is provided to the Entrepreneur for collecting and returning the Guest dog.",
            },
            {
              n: "5.2",
              text: "Keys are not copied and are not labelled with an address.",
            },
            {
              n: "5.3",
              text: "Keys are only taken on the day(s) on which the service is provided.",
            },
            {
              n: "5.4",
              text: "Keys are used exclusively for collecting and returning the Guest dog.",
            },
            {
              n: "5.5",
              text: "At the Consumer's request, keys are returned immediately, ending key management.",
            },
          ],
        },
        {
          title: "Article 6 — Dog-walking service and Overnight Stay",
          clauses: [
            {
              n: "6.1",
              text: "The Entrepreneur collects the Guest dog at the agreed time and returns them to the agreed address, unless otherwise agreed. For an Overnight Stay, the Consumer drops off and picks up the Guest dog themselves, within the times set out in article 6.7.",
            },
            {
              n: "6.2",
              text: "Depending on the service booked, the Guest dog is transported in a crate in the Entrepreneur's electric van, or accompanied by electric bike or on foot.",
            },
            {
              n: "6.3",
              text: "The duration of the dog-walking service may be adjusted for safety reasons.",
            },
            {
              n: "6.4",
              text: "The Guest dog must be available at the agreed time and place. If the Guest dog is not available, the amount paid for the scheduled service will not be refunded.",
            },
            {
              n: "6.5",
              text: "The Entrepreneur is entitled to let the Guest dog off-leash in designated public off-leash areas and/or on enclosed grounds, unless otherwise agreed.",
            },
            {
              n: "6.6",
              text: "The Pack Walk service takes place on weekdays only. Weekend walks are by appointment and subject to availability only.",
            },
            {
              n: "6.7",
              text: "With an Overnight Stay, the Guest dog stays with the Entrepreneur. One dog stays with the Entrepreneur per night. The Guest dog is dropped off from 17:00 and picked up until 10:00.",
            },
            {
              n: "6.8",
              text: "An Overnight Stay is only possible after an Introduction. The price is €50 per night per dog, including 21% VAT. Payment is made online, after the Entrepreneur has confirmed the request.",
            },
          ],
        },
        {
          title: "Article 7 — Liability",
          clauses: [
            {
              n: "7.1",
              text: "The Entrepreneur is not liable for injury, illness, infection or loss of the Guest dog, unless directly caused by intent or gross negligence of the Entrepreneur.",
            },
            {
              n: "7.2",
              text: "The Consumer remains legally liable at all times for damage caused by the Guest dog to other dogs, persons or property — before, during and after the walk.",
            },
            {
              n: "7.3",
              text: "Third-party liability insurance (WA) is required for participation and will be requested during the intake.",
            },
            {
              n: "7.4",
              text: "Any veterinary costs or damage caused by the Guest dog will be recovered from the Consumer.",
            },
            {
              n: "7.5",
              text: "If damage arises from an incident between multiple dogs, liability is determined on the basis of statutory strict liability (art. 6:179 Dutch Civil Code) and the applicable liability insurance of the Consumers involved.",
            },
            {
              n: "7.6",
              text: "The Entrepreneur is not liable for damage to the home and/or furnishings caused by a wet or dirty dog.",
            },
            {
              n: "7.7",
              text: "If a dog escapes, everything reasonably possible will be done to locate the Guest dog. Liability for loss is excluded unless gross negligence of the Entrepreneur can be demonstrated.",
            },
          ],
        },
        {
          title: "Article 8 — Booking & cancellation",
          clauses: [
            {
              n: "8.1",
              text: "For single bookings (single Pack Walk, Own Round), the Consumer may cancel until the walk starts. If cancelled up to 24 hours before the walk, the amount paid is refunded minus a 10% administration fee. If cancelled later than 24 hours before the walk, the amount paid is not refunded. This also applies in case of illness. If the Entrepreneur cancels a walk, the full amount is refunded. An Introduction is free and can always be cancelled; timely notice (at least 24 hours in advance) is appreciated. The Consumer may cancel an Overnight Stay up to 48 hours before the drop-off time. If cancelled up to 48 hours before the drop-off time, the amount paid is refunded minus a 10% administration fee. If cancelled later than 48 hours before the drop-off time, the amount paid is not refunded. This also applies in case of illness.",
            },
            {
              n: "8.2",
              text: "Walks within a subscription may be cancelled by the Consumer, but are not refunded, credited or made up. As the dog's place is reserved weekly, this also applies to a missed walk.",
            },
            {
              n: "8.3",
              text: "The only exception is consecutive absence (such as a holiday). If the Consumer is absent for one or more consecutive weeks, a 50% reservation fee applies to keep the dog's place for the missed walks, provided this is reported at least two weeks in advance.",
            },
            {
              n: "8.4",
              text: "The Entrepreneur is closed on official public holidays.",
            },
            {
              n: "8.5",
              text: "In extreme weather (Code Orange/Red or temperatures above 33°C) the service may be adjusted or cancelled. The Consumer will be informed directly via WhatsApp.",
            },
          ],
        },
        {
          title: "Article 9 — Payment",
          clauses: [
            {
              n: "9.1",
              text: "Payment for the subscription is made every 4 weeks in advance.",
            },
            {
              n: "9.2",
              text: "The subscription fee is charged regardless of the number of walks actually taken. An exception is days on which the Entrepreneur is closed: those walks are not charged. If the Entrepreneur does work on a public holiday, a public holiday surcharge of €3 is charged for that walk.",
            },
            {
              n: "9.3",
              text: "If payment is outstanding, the Consumer receives a written reminder with a payment term of 14 days. If payment is still not made, the Entrepreneur is entitled to charge statutory collection costs and statutory interest in accordance with the Extrajudicial Collection Costs Act.",
            },
            {
              n: "9.4",
              text: "In case of prolonged illness of the Guest dog (demonstrated with a medical statement), a sick leave period of up to 8 weeks may be granted. During this period 50% of the normal rate is charged.",
            },
            {
              n: "9.5",
              text: "Payment is made online via the portal. Single walks and Own Round are paid in advance when booking. Refunds on cancellation are made in accordance with article 8.1.",
            },
          ],
        },
        {
          title: "Article 10 — Subscription & termination",
          clauses: [
            {
              n: "10.1",
              text: "The Entrepreneur preferably works with fixed subscriptions to ensure a consistent group composition.",
            },
            {
              n: "10.2",
              text: "The notice period is four weeks.",
            },
            {
              n: "10.3",
              text: "On early termination, amounts already paid will not be refunded.",
            },
            {
              n: "10.4",
              text: "In case of repeated breach of these terms, the Entrepreneur reserves the right to terminate the agreement with immediate effect.",
            },
            {
              n: "10.5",
              text: "In case of persistent non-payment, the Entrepreneur may terminate the agreement unilaterally.",
            },
          ],
        },
        {
          title: "Article 11 — Privacy",
          clauses: [
            {
              n: "11.1",
              text: "The Entrepreneur processes the Consumer's personal data in accordance with the General Data Protection Regulation (GDPR). Personal data are used solely for performing the agreement and are not shared with third parties without the Consumer's consent.",
            },
            {
              n: "11.2",
              text: "The Consumer has the right to access, rectify and erase their personal data. Requests can be submitted via info@thedailypack.nl.",
            },
          ],
        },
        {
          title: "Article 12 — Governing law",
          clauses: [
            {
              n: "12.1",
              text: "Dutch law applies to all agreements between the Entrepreneur and the Consumer.",
            },
            {
              n: "12.2",
              text: "Any disputes will be submitted to the competent court in the district of Amsterdam.",
            },
          ],
        },
      ],
      seeAlsoBefore: "See also the",
      packRulesLabel: "Pack Rules",
      questionsLabel: "Questions?",
    },
    faq: {
      badge: "FAQ",
      // TODO: Engelse versie van de nieuwe kop "Veelgestelde vragen." volgt; dit is de oude Engelse kop.
      title: "Frequently asked questions.",
      // TODO: Engelse versie van de nieuwe introtekst volgt; dit is de oude Engelse tekst.
      intro: "Quick answers to the most frequently asked questions.",
      // TODO: Engelse versies van de nieuwe vragen en antwoorden volgen; dit zijn de oude Engelse teksten.
      items: [
        {
          q: "Where do you operate?",
          a: "The Pack Walk (group walk) is currently available on fixed routes in Amsterdam-Noord, Oost and Zuid. Live elsewhere? Get in touch to discuss the options. Own Round (private walk) can be booked by appointment; we walk near the pick-up address.",
        },
        {
          q: "Why is the introduction required and what does it cost?",
          a: "Because we work in packs, we want to be sure beforehand that your dog fits well in the group. During the introduction we go through everything one-on-one, your dog meets the handler, and we arrange key handover. The introduction is free.",
        },
        {
          q: "Do I need to be home when my dog is picked up?",
          a: "No. During the introduction we discuss how we get access to the home (for example via a key handover), so your dog can join while you are at work.",
        },
        {
          // TODO: Nederlandse tekst aangepast ("We wandelen minimaal 60 minuten."); Engelse versie volgt.
          q: "How long does a Pack Walk last?",
          a: "We walk for a guaranteed minimum of 60 minutes. Including pick-up and drop-off, a full walk takes about 2 hours (depending on traffic).",
        },
        {
          q: "What is the Walk report?",
          a: "After every walk you receive a short update with notes on your dog's behaviour or progress. We also include photos and/or videos so you can enjoy the outing too.",
        },
        {
          q: "Is the treadmill suitable for every dog?",
          a: "In principle yes, as long as the dog has a maximum withers height of 60 cm. Our treadmill is manual (not motor-driven) and ideal for dogs with lots of energy, overweight dogs or seniors. Because it is not electric, it is not suitable for rehabilitation programmes.",
        },
        {
          q: "Can my dog stay overnight with you?",
          a: "Yes. With the Overnight Stay your dog stays with us. Drop-off is from 17:00 and pick-up until 10:00. A night costs €50 per dog, including 21% VAT. Only after an Introduction.",
        },
        {
          // TODO: deze vraag is op de Nederlandse site verwijderd; Engelse versie nog aanpassen.
          q: "Can I book a single treadmill session?",
          a: "Yes. Get in touch via the contact form.",
        },
        {
          q: "How do I book?",
          a: "After the Introduction you book your walks in your own portal. There you choose your days and see your schedule.",
        },
        {
          q: "How do I pay?",
          a: "A subscription is paid every 4 weeks in advance. A single walk or Own Round is also paid in advance, online when booking. You pay for an Overnight Stay online, after we have confirmed your request.",
        },
        {
          q: "Can I cancel?",
          a: "Yes, up to the moment the walk starts. Up to 24 hours before the walk you get the amount back minus a 10% administration fee. After that you can still cancel, but the amount is not refunded. An Introduction is free.",
        },
        {
          q: "How do I cancel my subscription?",
          a: "You can cancel with a notice period of 4 weeks.",
        },
      ],
      ctaTitle: "Any other questions?",
      ctaButton: "Get in touch",
    },
    blog: {
      title: "Blog.",
      intro: "Insights on movement, calm and a fulfilled dog.",
      readMore: "Read more",
      back: "Back to blog",
      posts: [
        {
          slug: "hond-moe-maken-waarom-intensief-bewegen-meer-is-dan-energie-kwijt",
          title:
            "Tiring out your dog: why intense exercise is more than burning energy",
          date: "2026-09-06",
          dateLabel: "6 Sep 2026",
          excerpt:
            "Three loops around the block and the dog is still jumping at the door. Tiring them out seems like a matter of stacking enough metres — but that is not quite right.",
          sections: [
            {
              paragraphs: [
                "Every dog owner knows it. Three loops around the block and the dog is still jumping at the door. Tiring them out seems like a matter of stacking enough metres — but that is not quite right. Research by anthropologist David Raichlen at the University of Arizona shows that it is not about distance, but about intensity.",
              ],
            },
            {
              heading: "The evidence is in the blood",
              paragraphs: [
                "Raichlen put people, dogs and ferrets on a treadmill for thirty minutes and then took blood samples. In both people and dogs, levels of endocannabinoids rose sharply — the same group of compounds found in cannabis that produces a sense of euphoria. In ferrets, nothing happened at all. A gentle walk also showed no rise; only a solid pace made the difference.",
                "That is striking, because it means the classic loop around the block simply does not have the effect many owners expect from it. The dog covers distance, but the system that creates calm and fulfilment never kicks in.",
              ],
            },
            {
              heading: "Why humans and dogs share this",
              paragraphs: [
                "Raichlen thinks this is an evolutionary gift. Species that were good at covering long, steady distances once had an edge in hunting and survival. The brain learned that hard effort was rewarded with a good feeling, so the body stayed motivated to keep moving. Humans and dogs shared that evolutionary path — which explains why this mechanism shows up in both, and not in the ferret.",
                "It also explains something every owner recognises: the almost absurd excitement the moment the lead appears. Long before a single step is taken, the dog knows something good is coming.",
              ],
            },
            {
              heading: "What this means for the daily walk",
              paragraphs: [
                "Ten minutes of ambling around prevents boredom, but it does not build that deeper sense of calm. For that you need a solid pace, sustained over a longer period. Not every dog can manage that straight away. Fitness builds up, just as in people, and a dog that never gets the chance to push through never reaches the level where this reward kicks in.",
                "That is exactly why The Daily Pack does not simply do a quick loop. A walk is a group of dogs covering real distance together, at a pace that lands. For one dog that means a brisk walk; for another more of a bouncing trot — but the principle stays the same: enough effort to really switch that system on.",
                "The result is a dog that after the walk is not only tired, but noticeably fulfilled. No restless behaviour, no energy looking for another outlet — just an animal content to spend the rest of the day on the sofa.",
              ],
            },
            {
              heading: "More than a loop around the block",
              paragraphs: [
                "Walking a dog is not about ticking boxes on the day's schedule. It is about a body and a brain that both need something beyond a bit of fresh air. Science confirms what many dog owners already sensed: solid exercise does more than burn calories.",
                "Try a brisk stretch yourself with the dog along, and notice the difference afterwards. Chances are both dog and owner feel that sense of calm.",
              ],
            },
          ],
        },
      ],
    },
    comingSoon: {
      eyebrow: "Amsterdam-Noord",
      titleBefore: "Coming ",
      titleEm: "soon",
      intro:
        "The new The Daily Pack website is almost ready. For a sneak peek, enter the password.",
      passwordLabel: "Password",
      passwordPlaceholder: "Password",
      error: "Incorrect password. Please try again.",
      submit: "View the site",
      loading: "One moment…",
      instagramLabel: "Instagram",
    },
    ctaDefaults: {
      readyJoin: {
        titleBefore: "Ready to ",
        titleEm: "join?",
      },
      readyStart: {
        titleBefore: "Ready to ",
        titleEm: "get started?",
      },
      readyHappy: {
        titleBefore: "Ready for a fulfilled and ",
        titleEm: "happy dog?",
      },
      readyEigen: {
        titleBefore: "Ready for an ",
        titleEm: "Own Round?",
        buttonLabel: "Plan an Own Round",
      },
    },
    overnachting: {
      badge: "Overnight Stay",
      title: "Overnight stay for your dog.",
      intro:
        "Drop-off from 17:00, pick-up until 10:00.",
      blocks: [
        {
          title: "Introduction first",
          text: "An Overnight Stay is only possible after an Introduction. It is free and takes about 30 minutes.",
        },
        {
          title: "Price and payment",
          text: "€50 per night per dog, including 21% VAT. You pay online, after we have confirmed your request.",
        },
        {
          title: "Cancelling",
          text: "You can cancel up to 48 hours before the drop-off time. The amount paid is then refunded, minus a 10% administration fee. If you cancel later, the amount is not refunded.",
        },
      ],
    },
  },
};

export const blogSlugs = [
  "hond-moe-maken-waarom-intensief-bewegen-meer-is-dan-energie-kwijt",
] as const;

export function getPageContent(locale: Locale) {
  return pageContent[locale];
}
