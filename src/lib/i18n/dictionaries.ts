export type Locale = "nl" | "en";

export const LOCALE_COOKIE = "tdp_lang";
export const DEFAULT_LOCALE: Locale = "nl";

export type Dictionary = {
  common: {
    bookIntro: string;
    bookEigen: string;
    learnMore: string;
    developedBy: string;
  };
  nav: {
    services: string;
    howItWorks: string;
    about: string;
    blog: string;
    contact: string;
    packRonde: string;
    eigenRonde: string;
    werkwijze: string;
    tijdenTarieven: string;
    packRegels: string;
    faq: string;
    aboutTdp: string;
    loopband: string;
    overnachting: string;
  };
  header: {
    about: string;
    packRonde: string;
    eigenRonde: string;
    tijdenTarieven: string;
    bookIntro: string;
    login: string;
    logoAlt: string;
  };
  footer: {
    kvk: string;
    vat: string;
    more: string;
    legal: string;
  };
  home: {
    // Alt-tekst van het grote logo boven in de hero
    badge: string;
    heroTitleBefore: string;
    heroTitleEm: string;
    heroText: string;
    bookIntro: string;
    howItWorks: string;
    slideLabel: string;
    slides: { alt: string }[];
    floatGroups: string[];
    floatGps: string[];
    // Klikbare labels onder de hero; een extra label is één regel erbij
    highlights: { label: string; href: string }[];
    whyTitle: string;
    reasons: { title: string; text: string }[];
    stepsTitle: string;
    steps: { title: string; text: string }[];
    offersTitle: string;
    offers: {
      label: string;
      title: string;
      text: string;
      price: string;
      priceUnit: string;
      button: string;
      // Regel onder de prijs (alleen de Pack Ronde); wordt niet meer getoond, vervangen door includedList
      included?: string;
      // Kopje en vinkjeslijst onder de prijs
      includedLabel: string;
      includedList: string[];
    }[];
    reviewsTitle: string;
    // Voorgelezen tekst bij de vijf sterren
    reviewsStars: string;
    // text is altijd de Nederlandse originele tekst; translation alleen in het Engels
    reviews: { name: string; text: string; translation?: string }[];
    reviewsLink: string;
    instagramTitle: string;
    instagramFollow: string;
    ctaTitle: string;
    ctaText: string;
  };
  contact: {
    title: string;
    intro: string;
    faqLink: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    success: string;
    error: string;
  };
  blog: {
    title: string;
    intro: string;
    readMore: string;
    back: string;
  };
};

export const dictionaries: Record<Locale, Dictionary> = {
  nl: {
    common: {
      bookIntro: "Plan een Kennismaking",
      bookEigen: "Plan een Eigen Ronde",
      learnMore: "Meer informatie",
      developedBy: "Ontwikkeld door",
    },
    nav: {
      services: "Diensten",
      howItWorks: "Hoe het werkt",
      about: "Over ons",
      blog: "Blog",
      contact: "Contact",
      packRonde: "Pack Ronde",
      eigenRonde: "Eigen Ronde",
      werkwijze: "Werkwijze",
      tijdenTarieven: "Tijden en tarieven",
      packRegels: "Pack Regels",
      faq: "Veelgestelde vragen",
      aboutTdp: "The Daily Pack",
      loopband: "Loopband",
      overnachting: "Overnachting",
    },
    header: {
      about: "Over ons",
      packRonde: "Pack Ronde",
      eigenRonde: "Eigen Ronde",
      tijdenTarieven: "Tijden en tarieven",
      bookIntro: "Plan een Kennismaking",
      login: "Inloggen",
      logoAlt: "Logo van The Daily Pack",
    },
    footer: {
      kvk: "KvK",
      vat: "btw-id",
      more: "Meer",
      legal: "Juridisch",
    },
    home: {
      badge: "Premium hondenservice · Amsterdam",
      heroTitleBefore: "Een uitgelaten hond is een",
      heroTitleEm: "voldane hond.",
      heroText:
        "Geen tijd om jouw hond de wandeling te geven die hij verdient? Wij halen hem op, lopen met een kleine groep in het park of bos en brengen hem moe en ontspannen thuis. Daarna zie jij precies hoe het ging.",
      bookIntro: "Plan een Kennismaking",
      howItWorks: "Zo werkt het",
      slideLabel: "Foto",
      slides: [
        { alt: "Zwarte hond op een blok in het weiland" },
        { alt: "De bus van The Daily Pack met open deur" },
        { alt: "Hond op de loopband in de bus" },
        { alt: "Laadruimte met aparte boxen" },
      ],
      floatGroups: ["Kleine groepen,", "korte ritten"],
      floatGps: ["GPS-", "tracking"],
      highlights: [
        { label: "Groepswandelingen", href: "/diensten/pack-ronde" },
        { label: "Privéwandelingen", href: "/diensten/eigen-ronde" },
        { label: "Overnachting", href: "/diensten/overnachting" },
      ],
      whyTitle: "Waarom The Daily Pack",
      reasons: [
        {
          title: "Meer dan een blokje om",
          text: "Een echte wandeling in het park of bos, met de loopband als aanvulling bij slecht weer. Jouw hond komt fysiek en mentaal voldaan thuis.",
        },
        {
          title: "Kleine groepen, korte ritten",
          text: "Weinig honden per rit en per begeleider. Zo zit jouw hond niet onnodig lang in de bus en houden we overzicht over elke hond.",
        },
        {
          title: "Veilig op pad",
          text: "Vervoer in een elektrische bus met een eigen transportbox per hond, ventilatie die ook bij stilstand werkt en een GPS-tracker tijdens de wandeling.",
        },
        {
          title: "Jij ziet hoe het ging",
          text: "Na elke wandeling ontvang je het Wandelverslag met foto's en video's. Zo weet jij hoe jouw hond zich gedraagt en ontwikkelt, ook als je er niet bij bent.",
        },
      ],
      stepsTitle: "Hoe het werkt",
      steps: [
        {
          title: "Ophalen",
          text: "We halen jouw hond thuis op en rijden naar het park of bos.",
        },
        {
          title: "Wandeling",
          text: "Bewegen, snuffelen en ontdekken, in een kleine groep of alleen.",
        },
        {
          title: "Thuisbrengen",
          text: "Moe, ontspannen en klaar voor de rest van de dag.",
        },
        {
          title: "Wandelverslag",
          text: "Foto's en video's, en hoe de wandeling verliep.",
        },
      ],
      offersTitle: "Het aanbod",
      offers: [
        {
          label: "Groepswandeling (kleine groep)",
          title: "Pack Ronde",
          text: "Elke week dezelfde dag en hetzelfde moment, met ophalen en thuisbrengen. Minimaal 60 minuten in het park of bos. Maximaal 4 honden per begeleider in de ochtend, maximaal 3 in de middag.",
          price: "vanaf €30",
          priceUnit: "per wandeling",
          button: "Bekijk de Pack Ronde",
          included: "Inbegrepen: ophalen en thuisbrengen, eigen transportbox, GPS-tracker en Wandelverslag met foto's en video's.",
          includedLabel: "Inbegrepen",
          includedList: ["Ophalen en thuisbrengen", "Wandelverslag met foto's en video's"],
        },
        {
          label: "Privéwandeling, op afspraak",
          title: "Eigen Ronde",
          text: "Een privéwandeling op een moment dat jou past, voor maximaal twee honden van hetzelfde adres.",
          price: "vanaf €30",
          priceUnit: "per wandeling",
          button: "Bekijk de Eigen Ronde",
          includedLabel: "Inbegrepen",
          includedList: ["Ophalen en thuisbrengen", "Wandelverslag"],
        },
        {
          label: "Op afspraak",
          title: "Overnachting",
          text: "Jouw hond logeert bij ons. Brengen vanaf 17:00 uur, ophalen tot 10:00 uur. Alleen na een Kennismaking.",
          price: "€50",
          priceUnit: "per nacht per hond",
          button: "Bekijk Overnachting",
          includedLabel: "Inbegrepen",
          includedList: ["Slapen", "Uitlaten", "Eten en drinken geven (jij brengt eigen voer mee)"],
        },
      ],
      reviewsTitle: "Reviews",
      reviewsStars: "5 van 5 sterren",
      reviews: [
        {
          name: "Rene",
          text: "Mijn hondje Mindy is al een paar keer met The Daily Pack op pad geweest en zij vindt het geweldig. Tim is zeer betrokken en betrouwbaar. Hij is op tijd, komt zijn afspraken na. Een hele fijne oplossing als je even druk bent. Ook ad hoc afspraken zijn te maken. Heel fijn voor zowel baas, maar zeker voor de hond.",
        },
        {
          name: "Yasmin",
          text: "Wat een fijne oplossing is The Daily Pack!!!! Op drukke dagen is het fijn om te weten dat je hond toch even lekker naar buiten kan. Ideaal ook als je last minute iets te doen hebt. De wandelingen zijn goed geregeld en Tim is heel fijn in het contact. Echt een hondenliefhebber. Mijn hond springt altijd happy de bus in!! Zou The Daily Pack zeker aanraden aan andere hondenbaasjes met een drukke agenda 🙏🙏",
        },
        {
          name: "Ruben",
          text: "Wij zijn als stel overdag vaak erg druk, dus The Daily Pack is voor ons echt een topoplossing! Onze hond krijgt lekker beweging, aandacht en komt altijd voldaan en ontspannen thuis. Superfijn en zeker een aanrader!",
        },
      ],
      reviewsLink: "Bekijk alle reviews op Google",
      ctaTitle: "Klaar om kennis te maken?",
      instagramTitle: "De pack op Instagram",
      instagramFollow: "Volg @thedailypack.dog",
      ctaText: "Zet de eerste stap voor jouw hond.",
    },
    contact: {
      title: "Contact",
      intro:
        "Heb je een vraag of opmerking? Laat een bericht achter, dan reageren we zo snel mogelijk.",
      faqLink: "Misschien staat het antwoord al bij de veelgestelde vragen.",
      name: "Naam",
      email: "E-mail",
      message: "Bericht",
      send: "Verstuur bericht",
      sending: "Versturen…",
      success: "Bedankt! Jouw bericht is verstuurd.",
      error: "Er ging iets mis. Probeer het opnieuw of mail naar info@thedailypack.nl.",
    },
    blog: {
      title: "Blog",
      intro: "Inzichten over beweging, rust en een voldane hond.",
      readMore: "Lees verder",
      back: "Terug naar blog",
    },
  },
  en: {
    common: {
      bookIntro: "Book an Introduction",
      bookEigen: "Plan an Own Round",
      learnMore: "Learn more",
      developedBy: "Developed by",
    },
    nav: {
      services: "Services",
      howItWorks: "How it works",
      about: "About",
      blog: "Blog",
      contact: "Contact",
      packRonde: "Pack Walk",
      eigenRonde: "Own Round",
      werkwijze: "Our approach",
      tijdenTarieven: "Times & Rates",
      packRegels: "Pack Rules",
      faq: "FAQ",
      aboutTdp: "The Daily Pack",
      loopband: "Treadmill",
      overnachting: "Overnight Stay",
    },
    // TODO: Engelse versie van het nieuwe ontwerp moet nog volgen.
    // Waar al Engelse tekst was, staat die hieronder ongewijzigd. Nieuwe
    // onderdelen zonder Engelse tekst staan tijdelijk in het Nederlands.
    header: {
      about: "About",
      packRonde: "Pack Walk",
      eigenRonde: "Own Round",
      tijdenTarieven: "Times & Rates",
      bookIntro: "Book an Introduction",
      login: "Log in",
      logoAlt: "The Daily Pack logo",
    },
    footer: {
      kvk: "KvK",
      vat: "VAT ID",
      more: "More",
      legal: "Legal",
    },
    // TODO: Engelse teksten van de nieuwe homepage moeten nog volgen.
    home: {
      badge: "Premium Dog Service · Amsterdam",
      heroTitleBefore: "Upgrade your",
      heroTitleEm: "dog's day.",
      heroText:
        "No time to walk your dog properly? We take over. Pick-up, a real walk in the woods or park, and home again fulfilled. In small groups or one-on-one with your dog — shorter rides and plenty of attention.",
      bookIntro: "Book an Introduction",
      howItWorks: "Discover how it works",
      slideLabel: "Photo",
      slides: [
        { alt: "Black dog on a block in the meadow" },
        { alt: "The Daily Pack van with its door open" },
        { alt: "Dog on the treadmill in the van" },
        { alt: "Cargo area with separate crates" },
      ],
      floatGroups: ["Small groups,", "short rides"],
      floatGps: ["GPS", "tracking"],
      // TODO: Engelse labels "Group walks" en "Private walks" moeten nog gecontroleerd worden.
      highlights: [
        { label: "Group walks", href: "/diensten/pack-ronde" },
        { label: "Private walks", href: "/diensten/eigen-ronde" },
        { label: "Overnight Stay", href: "/diensten/overnachting" },
      ],
      whyTitle: "Why The Daily Pack?",
      reasons: [
        {
          title: "More than a quick loop",
          text: "A real walk in the park or woods, with the treadmill as support in bad weather. Your dog comes home physically and mentally fulfilled.",
        },
        {
          title: "Small groups, short rides",
          text: "Pick-up and drop-off in small groups. Shorter rides and more personal attention.",
        },
        {
          title: "Safe on the go",
          text: "Transport in our electric van with individual crates, ventilation even when parked, and a GPS tracker during the walk.",
        },
        {
          title: "The walk in view",
          text: "After every walk you receive the Walk Report with photos and/or videos. You see how your dog behaves, develops, responds to the environment, and whether your dog has done their business.",
        },
      ],
      stepsTitle: "How does it work?",
      steps: [
        {
          title: "Pick-up and to the park",
          text: "We collect your dog at home and head to the park or woods.",
        },
        {
          title: "Walking and socialising",
          text: "A walk in the park or woods with a small group. Moving, sniffing, exploring.",
        },
        {
          title: "Drop-off",
          text: "We bring your dog back home. Tired, relaxed and ready for the rest of the day.",
        },
        {
          title: "Walk report",
          text: "Afterwards you receive the Walk Report with photos and videos.",
        },
      ],
      offersTitle: "What's on offer",
      offers: [
        {
          label: "Group walk (small group)",
          title: "Pack Walk",
          text: "Weekdays. Consistency — the same day and time every week. Maximum 4 dogs per handler in the morning, maximum 3 in the afternoon.",
          price: "from €30",
          priceUnit: "per walk",
          button: "View the Pack Walk",
          included: "Included: pick-up and drop-off, own transport crate, GPS tracker and Walk Report with photos and videos.",
          includedLabel: "Included",
          includedList: ["Pick-up and drop-off", "Walk Report with photos and videos"],
        },
        {
          label: "Private walk, by appointment",
          title: "Own Round",
          text: "Book flexibly when it suits you. For up to two dogs from the same address.",
          price: "from €30",
          priceUnit: "per walk",
          button: "View the Own Round",
          includedLabel: "Included",
          includedList: ["Pick-up and drop-off", "Walk Report"],
        },
        {
          label: "By appointment",
          title: "Overnight Stay",
          text: "Your dog stays with us. Drop-off from 17:00, pick-up until 10:00. Only after an Introduction.",
          price: "€50",
          priceUnit: "per night per dog",
          button: "See Overnight Stay",
          includedLabel: "Included",
          includedList: ["Sleeping", "Walks", "Food and water (you bring your own food)"],
        },
      ],
      reviewsTitle: "Reviews",
      reviewsStars: "5 out of 5 stars",
      reviews: [
        {
          name: "Rene",
          text: "Mijn hondje Mindy is al een paar keer met The Daily Pack op pad geweest en zij vindt het geweldig. Tim is zeer betrokken en betrouwbaar. Hij is op tijd, komt zijn afspraken na. Een hele fijne oplossing als je even druk bent. Ook ad hoc afspraken zijn te maken. Heel fijn voor zowel baas, maar zeker voor de hond.",
          translation: "My little dog Mindy has been out with The Daily Pack a few times now and she loves it. Tim is very dedicated and reliable. He is on time and keeps his appointments. A great solution when you are busy. Ad hoc appointments are possible too. Great for the owner, but especially for the dog.",
        },
        {
          name: "Yasmin",
          text: "Wat een fijne oplossing is The Daily Pack!!!! Op drukke dagen is het fijn om te weten dat je hond toch even lekker naar buiten kan. Ideaal ook als je last minute iets te doen hebt. De wandelingen zijn goed geregeld en Tim is heel fijn in het contact. Echt een hondenliefhebber. Mijn hond springt altijd happy de bus in!! Zou The Daily Pack zeker aanraden aan andere hondenbaasjes met een drukke agenda 🙏🙏",
          translation: "What a great solution The Daily Pack is!!!! On busy days it is nice to know your dog can still get out for a good walk. Also ideal if you have something to do last minute. The walks are well organised and Tim is very pleasant to deal with. Truly a dog lover. My dog always hops happily onto the bus!! I would definitely recommend The Daily Pack to other dog owners with a busy schedule 🙏🙏",
        },
        {
          name: "Ruben",
          text: "Wij zijn als stel overdag vaak erg druk, dus The Daily Pack is voor ons echt een topoplossing! Onze hond krijgt lekker beweging, aandacht en komt altijd voldaan en ontspannen thuis. Superfijn en zeker een aanrader!",
          translation: "As a couple we are often very busy during the day, so The Daily Pack is a real top solution for us! Our dog gets plenty of exercise and attention, and always comes home satisfied and relaxed. Superb and definitely recommended!",
        },
      ],
      reviewsLink: "View all reviews on Google",
      ctaTitle: "Ready for a fulfilled dog?",
      instagramTitle: "The pack on Instagram",
      instagramFollow: "Follow @thedailypack.dog",
      ctaText: "Take the first step for your dog today.",
    },
    contact: {
      title: "Contact",
      intro:
        "Have a question or comment? Leave a message and we will reply as soon as possible.",
      // TODO: Engelse versie van de nieuwe tekst volgt; dit is de oude Engelse tekst.
      faqLink: "See the FAQ for quick answers.",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send message",
      sending: "Sending…",
      success: "Thanks! Your message has been sent.",
      error:
        "Something went wrong. Please try again or email info@thedailypack.nl.",
    },
    blog: {
      title: "Blog",
      intro: "Insights on movement, calm and a fulfilled dog.",
      readMore: "Read more",
      back: "Back to blog",
    },
  },
};
