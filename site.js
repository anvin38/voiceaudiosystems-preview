const previewBasePath = "/voiceaudiosystems-preview";
const pageLocation = window.location.pathname.startsWith(previewBasePath) ? window.location.pathname.slice(previewBasePath.length) || "/" : window.location.pathname;
const rawPath = decodeURI(pageLocation).replace(/\/+$/, "") || "/";
const isEnglish = rawPath === "/en" || rawPath.startsWith("/en/");
const language = isEnglish ? "en" : "it";
const routePath = isEnglish ? (rawPath.slice(3) || "/") : rawPath;
const main = document.getElementById("main-content");

const routes = {
  it: {
    home: "/",
    about: "/chisiamo",
    story: "/lanostrastoria",
    products: "/prodotti",
    radio: "/radiovoice",
    contact: "/contatti",
    privacy: "/informativasullaprivacy",
    terms: "/terminiecondizioni",
    shipping: "/politicadispedizione",
    refunds: "/politicadirimborso",
    accessibility: "/dichiarazionediaccessibilita"
  },
  en: {
    home: "/en",
    about: "/en/chisiamo",
    contact: "/en/contatti"
  }
};

const t = language === "en" ? {
  home: "Home",
  about: "About us",
  products: "Audio systems",
  radio: "Radio Voice",
  contact: "Contact",
  book: "Book now",
  reserve: "Request a quote",
  learn: "Discover more",
  services: "Services",
  solutionsTitle: "Tailor-made audio solutions for every need",
  intro: "Our many years of experience in the sector allow us to offer reliable, technologically advanced devices that improve listening in every setting.",
  benefit1: "Rental and sale of audio guides and radio guides",
  benefit2: "Audio systems for events, museums and guided tours",
  benefit3: "Technical support and professional assistance",
  benefit4: "Collection in Rome, Florence, Milan and Venice, or delivery throughout Italy",
  clients: "Our clients over the years",
  faq: "Frequently asked questions",
  footerNote: "Clear audio. Attentive service. Since 2008.",
  call: "Call us",
  email: "Email",
  seeProducts: "Explore our solutions",
  requestInfo: "Ask us for information",
  firstName: "First name",
  lastName: "Last name",
  phone: "Phone",
  message: "Your message",
  send: "Send message",
  requestBooking: "Send booking request",
  rentalDate: "First rental day",
  rentalTime: "Rental time",
  rentalDays: "Total rental days",
  receivers: "Number of receivers",
  transmitters: "Number of transmitters / speakers",
  delivery: "Delivery or meeting place",
  collection: "Collection place",
  promo: "Promo code",
  extraNotes: "Additional notes",
  where: "Where we are",
  locationText: "We serve Rome, Venice and Milan, with rental and sales for guided tours, conferences and company visits. We can also ship Voice radios to your city.",
  allItaly: "Delivery throughout Italy",
  productsTitle: "Our audio systems",
  receiversTitle: "Our receivers",
  transmittersTitle: "Our transmitters",
  faqAnswers: [
    "We offer radio transmitters, audio receivers, two-way radios and audio guides for conventions, museums, guided tours, corporate meetings and other events.",
    "Daily rental is generally intended for a specific event; long-term rental is arranged for continued use. Contact us to discuss the right duration.",
    "We deliver the devices directly to the event at the agreed time. We collect them after use, or according to the arrangements for longer rentals.",
    "Yes. We sell new and used devices, and can provide after-sales maintenance and repair depending on the selected device.",
    "Technical support can be arranged on request to help the devices work correctly during your event.",
    "If a device develops a problem, we aim to replace it promptly. Depending on the tour, we also provide spare radios in proportion to the group size.",
    "Yes. We can provide maintenance and repairs, or replace a device if it is still covered by warranty.",
    "Rates depend on quantity, rental duration and the service required. Contact us for a tailored quote.",
    "No security deposit is required for rentals.",
    "We arrange delivery and collection in several locations. Contact us to check availability in your area.",
    "Call, email or complete the form on this site to request a tailored quote."
  ],
  services: [
    ["Tour guide systems", "Wireless systems let guides and tour operators speak clearly while visitors move freely, even in busy or noisy places.", "artboard-1-copia-3-d5fffaa94.png"],
    ["Audio guides", "Audio guide options for museums, attractions and other visits, with or without a screen and for different amounts of content.", "logo-cuffie-ac21121e2.png"],
    ["Conventions and conferences", "Audio solutions designed to help businesses communicate with clients, partners and colleagues.", "artboard-1-copia-5-d5fffa4d5.png"],
    ["Simultaneous and consecutive interpreting", "Reliable audio equipment that helps interpreters deliver clear, uninterrupted translations.", "artboard-1-copia-d5fffa6b2.png"],
    ["Company visits", "Simple, intuitive audio systems for sharing your company’s work, story and message with visitors.", "artboard-1-copia-2-d5fffab49.png"]
  ]
} : {
  home: "Home",
  about: "Chi siamo",
  products: "Soluzioni audio",
  radio: "Radio Voice",
  contact: "Contatti",
  book: "Prenota ora",
  reserve: "Richiedi un preventivo",
  learn: "Scopri di più",
  services: "Servizi",
  solutionsTitle: "Soluzioni audio su misura per ogni esigenza",
  intro: "La nostra esperienza pluriennale nel settore ci permette di offrirti dispositivi affidabili e tecnologicamente avanzati per migliorare l’esperienza di ascolto in qualsiasi contesto.",
  benefit1: "Noleggio e vendita di audioguide e radioguide",
  benefit2: "Sistemi audio per eventi, musei e tour guidati",
  benefit3: "Supporto tecnico e assistenza professionale",
  benefit4: "Ritiro a mano su Roma, Firenze, Milano e Venezia o spedizione in tutta Italia",
  clients: "I nostri clienti negli anni",
  faq: "FAQ · Domande frequenti",
  footerNote: "Audio chiaro. Attenzione alle persone. Dal 2008.",
  call: "Chiamaci",
  email: "Email",
  seeProducts: "Scopri le nostre soluzioni",
  requestInfo: "Scrivici per informazioni",
  firstName: "Nome",
  lastName: "Cognome",
  phone: "Telefono",
  message: "Il tuo messaggio",
  send: "Invia il tuo messaggio",
  requestBooking: "Invia la richiesta di prenotazione",
  rentalDate: "Primo giorno di noleggio",
  rentalTime: "Orario di noleggio",
  rentalDays: "Totale giorni di noleggio",
  receivers: "Numero di apparecchi radioriceventi",
  transmitters: "Numero di trasmettitori / speaker",
  delivery: "Luogo di consegna o appuntamento",
  collection: "Luogo di ritiro",
  promo: "Codice promozionale",
  extraNotes: "Note extra",
  where: "Dove siamo",
  locationText: "Siamo presenti nelle principali città europee come Roma, Venezia e Milano, offrendo servizi di noleggio e vendita di audioguide e sistemi audio per tour guidati, convegni e visite aziendali. Richiedi ora le radio Voice nella tua città: le invieremo comodamente tramite corriere.",
  allItaly: "Spedizioni in tutta Italia",
  productsTitle: "Noleggio e vendita · I nostri prodotti",
  receiversTitle: "Le nostre riceventi",
  transmittersTitle: "Le nostre trasmittenti",
  faqAnswers: [
    "Offriamo una vasta gamma di radiotrasmettitori, audio riceventi, radioline e audioguide ideali per convegni, musei, tour guidati, meeting aziendali e altri eventi.",
    "Il noleggio è solitamente a breve termine e destinato a eventi specifici, mentre l’affitto può essere a lungo termine per un uso continuativo nel tempo.",
    "Ci occupiamo della consegna dei dispositivi direttamente sul luogo dell’evento all’orario concordato. Al termine dell’utilizzo, li ritiriamo lo stesso giorno o in base agli accordi presi per noleggi a lungo termine.",
    "Sì, vendiamo dispositivi nuovi o usati e garantiamo un servizio di assistenza post-vendita per manutenzione e riparazioni in base al tipo di dispositivo scelto.",
    "Se richiesto, possiamo offrire supporto tecnico per garantire il corretto funzionamento dei dispositivi durante il tuo evento.",
    "Se un dispositivo presenta problemi, ci impegniamo a sostituirlo tempestivamente; in base al tour vengono consegnate radio aggiuntive in proporzione al numero dei partecipanti.",
    "Sì, possiamo fornire servizi di manutenzione e riparazione. Se il dispositivo è ancora in garanzia, può essere sostituito.",
    "Le tariffe variano in base al numero di dispositivi, alla durata del noleggio (mezza giornata o giornata intera) e alle esigenze specifiche. Contattaci per un preventivo personalizzato.",
    "No, in nessun caso viene richiesto un deposito cauzionale.",
    "Effettuiamo consegne e ritiri in diverse località. Contattaci per verificare la disponibilità del servizio nella tua zona.",
    "Puoi contattarci tramite telefono, email o compilando il modulo sul sito per ricevere un preventivo personalizzato."
  ],
  services: [
    ["Accessori per Tour Radioguide", "I nostri sistemi audio wireless offrono a guide e tour operator un modo semplice ed efficace per migliorare l’esperienza dei loro clienti. Consentono ai visitatori di muoversi liberamente senza perdere informazioni preziose, garantendo una comunicazione chiara anche in ambienti rumorosi o affollati. Ideali per gruppi di qualsiasi dimensione, ottimizzano i costi e riducono le interferenze grazie alla nostra tecnologia all’avanguardia.", "artboard-1-copia-3-d5fffaa94.png"],
    ["Audioguide", "Sia poco o tantissimo contenuto, necessità di uno schermo o meno, abbiamo una soluzione per l’audioguida adatta alle esigenze del tuo museo, attrazione o qualsiasi altra applicazione che si possa immaginare. Scegli tra diversi modelli dalle marche più affidabili.", "logo-cuffie-ac21121e2.png"],
    ["Convegni e Conferenze", "Voice Audio Systems offre soluzioni audio che permettono al tuo business di comunicare facilmente con il suo pubblico, siano clienti, partner o colleghi. Offriamo soluzioni audio studiate appositamente per convegni e conferenze.", "artboard-1-copia-5-d5fffa4d5.png"],
    ["Traduzioni Simultanee e consecutive", "In un mondo sempre più collegato, ci troviamo spesso sia nel settore turistico sia nel mondo del business a dover superare barriere linguistiche. I nostri sistemi audio sono studiati per facilitare la traduzione simultanea, fornendo al traduttore un audio di alta qualità per una traduzione veloce e senza interruzioni.", "artboard-1-copia-d5fffa6b2.png"],
    ["Visite Aziendali", "Vorresti mettere in mostra la tua azienda? Un tour aziendale può servire per promuovere la tua attività, informare il pubblico o raccontare la sua storia. I nostri sistemi audioguide possono aiutarti a comunicare il messaggio in modo chiaro, con una tecnologia semplice e intuitiva da utilizzare.", "artboard-1-copia-2-d5fffab49.png"]
  ]
};

const pathFor = (key) => routes[language][key] || routes.it[key];
const companyNames = [
  "AGTAR · Guide turistiche abilitate Roma",
  "FAI · Fondo per l’Ambiente Italiano",
  "Gruppo Generali",
  "Electrolux Italia",
  "CoopCulture",
  "Banca d’Italia",
  "Ciao Florence",
  "Fondazione Livio IV · Castello Odescalchi",
  "Bucintoro Viaggi",
  "University of Washington Rome Center",
  "University of Dallas",
  "The Catholic University of America",
  "John Cabot University",
  "Sapienza Università di Roma",
  "Università Roma Tre",
  "Università di Firenze",
  "Università degli Studi di Milano",
  "Università Bocconi",
  "Università Ca’ Foscari Venezia"
];

const faqQuestions = language === "en" ? [
  "What devices do you offer for rental and sale?",
  "What is the difference between daily and long-term rental?",
  "How do delivery and collection work?",
  "Can I buy the devices instead of renting them?",
  "Do you provide technical support during an event?",
  "What happens if a device breaks during a rental?",
  "Do you maintain or repair devices you sell?",
  "What are the rental or purchase rates?",
  "Is a security deposit required?",
  "Which areas do you serve?",
  "How can I book or request a quote?"
] : [
  "Quali tipi di dispositivi offrite per il noleggio e la vendita?",
  "Qual è la differenza tra noleggio giornaliero e noleggio a lunga durata?",
  "Come funziona il servizio di consegna e ritiro?",
  "Posso acquistare i dispositivi invece di noleggiarli?",
  "Fornite assistenza tecnica durante l’evento?",
  "Cosa succede se un dispositivo si guasta durante il noleggio?",
  "Effettuate manutenzione e riparazioni sui dispositivi venduti?",
  "Quali sono le tariffe per il noleggio o l’acquisto?",
  "È necessario un deposito cauzionale per il noleggio?",
  "In quali aree geografiche operate?",
  "Come posso prenotare un noleggio o richiedere un preventivo?"
];

const formField = (name, label, type = "text", required = false) =>
  "<label class='field'><span>" + label + (required ? " <b>*</b>" : "") + "</span><input name='" + name + "' type='" + type + "'" + (required ? " required" : "") + "></label>";

function contactForm() {
  return "<form class='form-grid' data-mail-form data-form-type='contact' data-subject='" + (language === "en" ? "Website enquiry" : "Richiesta dal sito") + "'><div class='form-trap' aria-hidden='true'><label>Leave this field empty<input name='website' type='text' tabindex='-1' autocomplete='off'></label></div>" +
    formField("Nome", t.firstName, "text", true) +
    formField("Cognome", t.lastName, "text", true) +
    formField("Telefono", t.phone, "tel") +
    formField("Email", "Email", "email", true) +
    "<label class='field field--wide'><span>" + t.message + " *</span><textarea name='Messaggio' rows='5' required></textarea></label>" +
    "<div class='field--wide form-actions'><button class='button button--primary' type='submit'>" + t.send + "</button><p class='form-hint'>" + (language === "en" ? "Your email app will open with the message ready to send." : "Si aprirà il tuo programma email con il messaggio già compilato.") + "</p></div></form>";
}

function bookingForm() {
  return "<form class='form-grid' data-mail-form data-form-type='booking' data-subject='" + (language === "en" ? "Radio guide booking request" : "Richiesta di noleggio radioguide") + "'><div class='form-trap' aria-hidden='true'><label>Leave this field empty<input name='website' type='text' tabindex='-1' autocomplete='off'></label></div>" +
    formField("Primo giorno di noleggio", t.rentalDate, "date", true) +
    formField("Orario di noleggio", t.rentalTime, "time") +
    formField("Totale giorni", t.rentalDays, "number", true) +
    formField("Numero riceventi", t.receivers, "number", true) +
    formField("Numero trasmettitori", t.transmitters, "number") +
    formField("Luogo di consegna", t.delivery, "text", true) +
    formField("Luogo di ritiro", t.collection) +
    formField("Nome", t.firstName, "text", true) +
    formField("Cognome", t.lastName, "text", true) +
    formField("Telefono", t.phone, "tel", true) +
    formField("Email", "Email", "email", true) +
    formField("Codice promozionale", t.promo) +
    "<label class='field field--wide'><span>" + t.extraNotes + "</span><textarea name='Note extra' rows='4'></textarea></label>" +
    "<div class='field--wide form-actions'><button class='button button--primary' type='submit'>" + t.requestBooking + "</button><p class='form-hint'>" + (language === "en" ? "We will confirm availability and the details by email." : "Disponibilità e dettagli vengono confermati via email.") + "</p></div></form>";
}

function headerMarkup() {
  const active = routePath === "/chisiamo" ? "about" : routePath === "/prodotti" ? "products" : routePath === "/radiovoice" ? "radio" : routePath === "/contatti" ? "contact" : "";
  const homeHref = pathFor("home");
  const translatedRoute = routePath === "/chisiamo" ? "/en/chisiamo" : routePath === "/contatti" ? "/en/contatti" : "/en";
  const languageHref = isEnglish ? (routePath === "/chisiamo" ? "/chisiamo" : routePath === "/contatti" ? "/contatti" : "/") : translatedRoute;
  return "<header class='site-header'><div class='header-inner'>" +
    "<a class='brand' href='" + homeHref + "' aria-label='Voice Audio Systems'>" +
    "<img src='/assets/gettyimages-1823979425_b-d5fffaa5e.png' alt='Voice Audio Systems'></a>" +
    "<button class='menu-toggle' type='button' aria-label='" + (language === "en" ? "Open menu" : "Apri il menu") + "' aria-expanded='false' data-menu-toggle><span></span><span></span></button>" +
    "<nav class='main-nav' data-main-nav aria-label='" + (language === "en" ? "Main navigation" : "Navigazione principale") + "'>" +
    "<a href='" + homeHref + "'>" + t.home + "</a>" +
    "<a href='" + pathFor("about") + "'" + (active === "about" ? " aria-current='page'" : "") + ">" + t.about + "</a>" +
    "<a href='" + pathFor("home") + "#servizi'>" + (language === "en" ? "Services" : "Servizi") + "</a>" +
    "<a href='" + pathFor("products") + "'" + (active === "products" ? " aria-current='page'" : "") + ">" + t.products + "</a>" +
    "<a href='" + pathFor("contact") + "'" + (active === "contact" ? " aria-current='page'" : "") + ">" + t.contact + "</a>" +
    "<a href='" + pathFor("about") + "'>" + (language === "en" ? "Work with us" : "Lavora con Noi") + "</a>" +
    "<a href='" + pathFor("home") + "#faq'>FAQ</a>" +
    "</nav><div class='header-tools'><button class='search-trigger' type='button' data-search-open aria-label='" + (language === "en" ? "Search" : "Cerca") + "' aria-expanded='false'><span></span></button><a class='language-switch' href='" + languageHref + "' lang='" + (isEnglish ? "it" : "en") + "' aria-label='" + (language === "en" ? "Switch to Italian" : "Passa all’inglese") + "'>" + (isEnglish ? "🇮🇹" : "🇬🇧") + "</a>" +
    "<a class='button button--small button--primary header-book' href='" + pathFor("contact") + "#prenotazione'>" + t.book + "</a><form class='search-panel' data-search-form hidden><label class='visually-hidden' for='site-search'>" + (language === "en" ? "Search the site" : "Cerca nel sito") + "</label><input id='site-search' name='q' type='search' placeholder='" + (language === "en" ? "What are you looking for?" : "Cosa stai cercando?") + "' required><button type='submit' aria-label='" + (language === "en" ? "Search" : "Cerca") + "'>↗</button></form></div></div></header>";
}

function footerMarkup() {
  const links = ["privacy", "terms", "shipping", "refunds", "accessibility"];
  const labels = language === "en"
    ? ["Privacy", "Terms", "Shipping", "Refunds", "Accessibility"]
    : ["Privacy", "Termini e condizioni", "Spedizione", "Rimborsi", "Accessibilità"];
  return "<footer class='site-footer'><div class='footer-top wrap'>" +
    "<div class='footer-brand'><a class='brand brand--footer' href='" + pathFor("home") + "'><img src='/assets/gettyimages-1823979425_b-d5fffaa5e.png' alt='Voice Audio Systems'></a><p>" + t.footerNote + "</p><div class='social-links'><a href='https://www.instagram.com/voiceaudiosystems/' target='_blank' rel='noreferrer'>Instagram ↗</a><a href='https://www.facebook.com/VoiceAudioSystems' target='_blank' rel='noreferrer'>Facebook ↗</a></div></div>" +
    "<div class='footer-company'><h2>Voice Guideman srl</h2><p>Studio Legale:<br>Via Nicola Garrone 126<br>Rome (RM) 00166 Italy</p><p>REA RM-1375344<br>PARTITA IVA 12453101003</p></div>" +
    "<div class='footer-contact'><h2>" + t.contact + "</h2><a href='mailto:info@voiceaudiosystems.com'>info@voiceaudiosystems.com</a><a href='tel:+393290267647'>+39 329 0267 647</a><a href='" + pathFor("contact") + "'>" + t.where + " ↗</a></div></div>" +
    "<div class='footer-bottom wrap'><span>© " + new Date().getFullYear() + " Voice Audio Systems</span><div>" +
    links.map((key, index) => "<a href='" + pathFor(key) + "'>" + labels[index] + "</a>").join("") +
    "</div></div></footer>";
}

function homePage() {
  const serviceCards = t.services.map((service, index) =>
    "<article class='service-card'><div class='service-icon'><img src='/assets/" + service[2] + "' alt='' loading='lazy'></div><div class='service-card__body'><span class='eyebrow'>0" + (index + 1) + " / " + (language === "en" ? "SERVICE" : "SERVIZIO") + "</span><h3>" + service[0] + "</h3><p>" + service[1] + "</p><a class='text-link' href='" + pathFor("contact") + "'>" + t.requestInfo + " <span aria-hidden='true'>↗</span></a></div></article>"
  ).join("");
  const clients = companyNames.slice(0, 9).map((name) => "<span class='client-mark'>" + name + "</span>").join("");
  const institutions = companyNames.slice(9).concat(["L.C.S. Giulio Cesare di Roma"]).map((name) => "<span class='client-mark'>" + name + "</span>").join("");
  const faqs = faqQuestions.map((question, index) => "<details class='faq-item'><summary><span>" + String(index + 1).padStart(2, "0") + "</span>" + question + "</summary><p>" + t.faqAnswers[index] + "</p></details>").join("");
  return "<section class='hero'><div class='hero-copy'><img class='hero-logo' src='/assets/gettyimages-1823979425_b-d5fffaa5e.png' alt='Voice Audio Systems'><span class='eyebrow eyebrow--lime'>" + (language === "en" ? "Professional audio systems · Italy" : "Sistemi audio professionali · Italia") + "</span><h1>" + (language === "en" ? "Voice Audio Systems offers advanced audio solutions for guided tours, events and simultaneous interpretation in Italy’s most distinguished cities, including Rome, Venice and Milan." : "Voice Audio Systems offre soluzioni audio all’avanguardia per tour guidati, eventi e traduzioni simultanee nelle città più prestigiose d’Italia come Roma, Venezia e Milano.") + "</h1><p>" + (language === "en" ? "Audio solutions for guided tours, events and simultaneous interpreting in Rome, Venice, Milan and across Italy." : "Soluzioni audio per visite guidate, eventi e traduzioni simultanee a Roma, Venezia, Milano e in tutta Italia.") + "</p><div class='hero-actions'><a class='button button--lime' href='" + pathFor("contact") + "#prenotazione'>" + t.book + " <span aria-hidden='true'>↗</span></a><a class='button button--outline-light' href='" + pathFor("about") + "'>" + t.learn + "</a></div><div class='hero-meta'><span>● " + (language === "en" ? "Since 2008" : "Dal 2008") + "</span><span>● " + (language === "en" ? "Across Italy" : "In tutta Italia") + "</span></div></div><div class='hero-image'><img src='/assets/voice-audio-system-90-d5fffac08.jpg' alt='" + (language === "en" ? "A child using a Voice audio guide on a tour" : "Una bambina utilizza un’audioguida Voice durante una visita") + "'><div class='hero-stamp'><span>VOiCE</span><small>audio systems</small></div></div></section>" +
    "<section class='section section-intro wrap'><div class='section-heading'><span class='eyebrow'>" + (language === "en" ? "WHAT WE DO" : "COSA FACCIAMO") + "</span><h2>" + t.solutionsTitle + "</h2></div><div class='intro-copy'><p>" + t.intro + "</p><ul class='check-list'><li>" + t.benefit1 + "</li><li>" + t.benefit2 + "</li><li>" + t.benefit3 + "</li><li>" + t.benefit4 + "</li></ul><a class='text-link' href='" + pathFor("products") + "'>" + t.seeProducts + " <span aria-hidden='true'>↗</span></a></div></section>" +
    "<section class='section section-services' id='servizi'><div class='wrap'><div class='section-heading section-heading--center'><span class='eyebrow'>" + (language === "en" ? "AUDIO FOR EVERY OCCASION" : "AUDIO PER OGNI OCCASIONE") + "</span><h2>" + t.services + "</h2></div><div class='service-grid'>" + serviceCards + "</div></div></section>" +
    "<section class='section section-reviews'><div class='wrap reviews-inner'><div class='section-heading section-heading--center'><span class='eyebrow'>" + (language === "en" ? "VOICE AUDIO SYSTEMS" : "VOICE AUDIO SYSTEMS") + "</span><h2>Dicono di Noi</h2></div><a class='button button--outline' href='https://www.google.com/search?q=Voice+Audio+Systems+reviews' target='_blank' rel='noreferrer'>" + (language === "en" ? "Read our Google reviews" : "Leggi le recensioni su Google") + " ↗</a></div></section>" +
    "<section class='section section-booking home-contact'><div class='wrap contact-main'><div class='section-heading'><span class='eyebrow eyebrow--lime'>" + (language === "en" ? "CONTACT US" : "CONTATTACI") + "</span><h2>" + (language === "en" ? "Contact us" : "Contattaci") + "</h2></div><div class='form-card'>" + contactForm() + "</div></div></section>" +
    "<section class='section section-faq' id='faq'><div class='wrap faq-layout'><div class='section-heading'><span class='eyebrow'>" + (language === "en" ? "HERE TO HELP" : "SIAMO QUI PER AIUTARTI") + "</span><h2>" + t.faq + "</h2><p>" + (language === "en" ? "Have another question? Get in touch and we’ll help you find the right audio setup." : "Hai un’altra domanda? Contattaci: ti aiutiamo a trovare la soluzione audio più adatta.") + "</p><a class='text-link' href='" + pathFor("contact") + "'>" + t.contact + " <span aria-hidden='true'>↗</span></a></div><div class='faq-list'>" + faqs + "</div></div></section>" +
    "<section class='section section-clients wrap'><div class='section-heading section-heading--center'><span class='eyebrow'>" + (language === "en" ? "OUR CLIENTS" : "I NOSTRI CLIENTI NEGLI ANNI") + "</span><h2>" + (language === "en" ? "Our clients" : "I nostri clienti") + "</h2></div><div class='client-grid'>" + clients + "</div><div class='section-heading section-heading--center institution-heading'><h2>" + (language === "en" ? "Universities and educational institutions" : "Università ed enti formativi") + "</h2></div><div class='client-grid'>" + institutions + "</div></section>";
}

function galleryMarkup(title, images, prefix) {
  return "<section class='gallery-section wrap'><div class='section-heading'><span class='eyebrow'>" + (language === "en" ? "VOICE AUDIO SYSTEMS" : "VOICE AUDIO SYSTEMS") + "</span><h2>" + title + "</h2></div><div class='photo-grid'>" +
    images.map((image, index) => "<figure class='device-photo'><img src='/assets/" + image + "' alt='" + prefix + " " + (index + 1) + "' loading='lazy'><figcaption>" + prefix + " " + String(index + 1).padStart(2, "0") + "</figcaption></figure>").join("") +
    "</div></section>";
}

function productsPage() {
  const receivers = [
    "voice-audio-system-dispositivi-15-ac21121a1.jpg",
    "voice-audio-system-dispositivi-29-ac2112319.jpg",
    "voice-audio-system-dispositivi-30-ac2112505.jpg",
    "voice-audio-system-dispositivi-38-ac21128f3.jpg",
    "voice-audio-system-dispositivi-13-ac2112f6a.jpg"
  ];
  const transmitters = [
    "voice-audio-system-dispositivi-14-ac21125e6.jpg",
    "voice-audio-system-dispositivi-12-ac21127ea.jpg",
    "voice-audio-system-dispositivi-10-ac2112992.jpg",
    "voice-audio-system-dispositivi-11-ac21127a4.jpg",
    "voice-audio-system-dispositivi-9-ac211221c.jpg"
  ];
  return "<section class='page-hero page-hero--products'><div class='page-hero__copy'><span class='eyebrow eyebrow--lime'>" + (language === "en" ? "RENTAL AND SALES" : "NOLEGGIO E VENDITA") + "</span><h1>" + t.productsTitle + "</h1><p>" + t.intro + "</p><a class='button button--lime' href='" + pathFor("contact") + "#prenotazione'>" + t.book + " <span aria-hidden='true'>↗</span></a></div><img src='/assets/voice-audio-system-dispositivi-49-d5fffa4ac.png' alt='" + (language === "en" ? "Voice audio guide equipment" : "Dispositivi Voice Audio Systems") + "'></section>" +
    "<section class='section section-narrow wrap'><div class='section-heading section-heading--center'><span class='eyebrow'>" + (language === "en" ? "DEVICES FOR YOUR GROUP" : "DISPOSITIVI PER IL TUO GRUPPO") + "</span><h2>" + (language === "en" ? "A simple setup. Clear listening." : "Semplici da usare. Chiari da ascoltare.") + "</h2><p>" + (language === "en" ? "We help tour operators, guides, schools and event teams choose the equipment that suits their group." : "Aiutiamo tour operator, guide, scuole e organizzatori a scegliere l’attrezzatura adatta al proprio gruppo.") + "</p></div><div class='product-highlights'><article><span class='highlight-number'>01</span><h3>" + (language === "en" ? "Guided tours" : "Visite guidate") + "</h3><p>" + (language === "en" ? "Wireless receivers and transmitters for groups of different sizes." : "Riceventi e trasmettitori wireless per gruppi di diverse dimensioni.") + "</p></article><article><span class='highlight-number'>02</span><h3>" + (language === "en" ? "Museums and audio guides" : "Musei e audioguide") + "</h3><p>" + (language === "en" ? "A range of audio guide devices for museums and attractions." : "Dispositivi audioguida per musei e attrazioni.") + "</p></article><article><span class='highlight-number'>03</span><h3>" + (language === "en" ? "Events and conferences" : "Eventi e conferenze") + "</h3><p>" + (language === "en" ? "Equipment and support for multilingual meetings and events." : "Attrezzatura e supporto per riunioni ed eventi multilingue.") + "</p></article></div></section>" +
    galleryMarkup(t.receiversTitle, receivers, language === "en" ? "Receiver" : "Ricevente") +
    galleryMarkup(t.transmittersTitle, transmitters, language === "en" ? "Transmitter" : "Trasmettitore") +
    "<section class='section section-booking' id='prenotazione'><div class='wrap booking-layout'><div class='section-heading'><span class='eyebrow'>" + (language === "en" ? "PLAN YOUR RENTAL" : "ORGANIZZA IL NOLEGGIO") + "</span><h2>" + (language === "en" ? "Request Voice radios for your group" : "Prenota ora le tue radio Voice") + "</h2><p>" + (language === "en" ? "Tell us the dates, group size and delivery location. We will reply to confirm availability and a tailored quote." : "Indicaci date, numero di partecipanti e luogo di consegna. Ti risponderemo con disponibilità e un preventivo su misura.") + "</p><a class='text-link' href='" + pathFor("contact") + "'>" + t.contact + " <span aria-hidden='true'>↗</span></a></div><div class='form-card'>" + bookingForm() + "</div></div></section>";
}

function aboutPage() {
  return "<section class='page-hero page-hero--about'><div class='page-hero__copy'><span class='eyebrow eyebrow--lime'>" + (language === "en" ? "VOICE GUIDEMAN SRL" : "VOICE GUIDEMAN SRL") + "</span><h1>" + (language === "en" ? "Good communication starts with good listening." : "Una buona comunicazione inizia da un buon ascolto.") + "</h1><p>" + (language === "en" ? "Since 2008, Voice Audio Systems has supported guided tours, events, museums and multilingual meetings with reliable audio equipment and attentive service." : "Dal 2008 Voice Audio Systems supporta visite guidate, eventi, musei e incontri multilingue con attrezzature affidabili e un servizio attento.") + "</p><a class='button button--lime' href='" + pathFor("story") + "'>" + (language === "en" ? "Our story" : "La nostra storia") + " <span aria-hidden='true'>↗</span></a></div><div class='page-hero__photo'><img src='/assets/voice-audio-system-86-d5fffa18b.jpg' alt='" + (language === "en" ? "Voice Audio Systems in use" : "I dispositivi Voice Audio Systems in uso") + "'></div></section>" +
    "<section class='section wrap story-intro'><div class='story-stat'><strong>2008</strong><span>" + (language === "en" ? "The year Voice began" : "L’anno in cui nasce Voice") + "</span></div><div><span class='eyebrow'>" + (language === "en" ? "OUR EXPERIENCE" : "LA NOSTRA ESPERIENZA") + "</span><h2>" + (language === "en" ? "The right solution for every group." : "La soluzione giusta per ogni gruppo.") + "</h2><p>" + (language === "en" ? "We know how much listening quality matters. Our team helps guides, tour operators, companies and museums choose reliable equipment and provides practical support around the event." : "Sappiamo quanto sia importante la qualità dell’ascolto. Aiutiamo guide, tour operator, aziende e musei a scegliere dispositivi affidabili, con un supporto concreto prima e durante il servizio.") + "</p><p>" + (language === "en" ? "From city tours to conferences in complex environments, we shape the service around the people who use it." : "Dai tour in città ai convegni in ambienti complessi, costruiamo il servizio intorno alle persone che lo utilizzeranno.") + "</p></div></section>" +
    "<section class='section section-values'><div class='wrap'><div class='section-heading section-heading--center'><span class='eyebrow'>" + (language === "en" ? "WHAT GUIDES US" : "I NOSTRI PUNTI FERMI") + "</span><h2>" + (language === "en" ? "Reliable audio, thoughtful service." : "Audio affidabile, servizio attento.") + "</h2></div><div class='value-grid'><article><span>01</span><h3>" + (language === "en" ? "Reliability" : "Affidabilità") + "</h3><p>" + (language === "en" ? "Equipment is prepared to help groups communicate clearly throughout the visit." : "Prepariamo i dispositivi per aiutare i gruppi a comunicare con chiarezza durante la visita.") + "</p></article><article><span>02</span><h3>" + (language === "en" ? "Practical support" : "Supporto concreto") + "</h3><p>" + (language === "en" ? "We help with setup, delivery and technical assistance when requested." : "Aiutiamo con la preparazione, la consegna e l’assistenza tecnica quando richiesta.") + "</p></article><article><span>03</span><h3>" + (language === "en" ? "Tailored service" : "Servizio su misura") + "</h3><p>" + (language === "en" ? "We match equipment and logistics to the group, venue and event." : "Adattiamo dispositivi e logistica al gruppo, alla sede e all’evento.") + "</p></article></div></div></section>" +
    "<section class='section section-jobs wrap'><div class='section-heading'><span class='eyebrow'>" + (language === "en" ? "WORK WITH US" : "LAVORA CON NOI") + "</span><h2>" + (language === "en" ? "Join the Voice team" : "Entra a far parte del team Voice") + "</h2><p>" + (language === "en" ? "We are interested in meeting runners, coordinators and local logistics partners." : "Siamo interessati a conoscere runner, coordinatori e partner logistici locali.") + "</p></div><div class='job-list'><article><span class='eyebrow'>01</span><h3>Runner</h3><p>" + (language === "en" ? "Prepare, deliver and collect radio receivers for guided tours. Punctuality, flexibility and teamwork are essential." : "Preparazione, consegna e ritiro delle radio per le visite guidate. Cerchiamo puntualità, flessibilità e capacità di lavorare in team.") + "</p></article><article><span class='eyebrow'>02</span><h3>" + (language === "en" ? "Area logistics partner" : "Responsabile logistico di zona") + "</h3><p>" + (language === "en" ? "We consider partnerships in areas not yet covered." : "Valutiamo partnership nelle aree non ancora coperte.") + "</p></article><article><span class='eyebrow'>03</span><h3>" + (language === "en" ? "Venice coordinator" : "Coordinatore · Venezia") + "</h3><p>" + (language === "en" ? "Support the team and help keep daily operations efficient and punctual." : "Affianca il team e contribuisci a rendere le attività quotidiane efficienti e puntuali.") + "</p></article></div><a class='button button--outline' href='mailto:info@voiceaudiosystems.com?subject=" + encodeURIComponent(language === "en" ? "Work with Voice" : "Lavora con Voice") + "'>" + (language === "en" ? "Send your application" : "Invia la tua candidatura") + " ↗</a></section>";
}

function storyPage() {
  return "<section class='page-hero page-hero--story'><div class='page-hero__copy'><span class='eyebrow eyebrow--lime'>VOICE TOUR · VOICE GUIDE TOUR · VOICE AUDIO SYSTEMS</span><h1>" + (language === "en" ? "A voice for every language." : "Facciamo ascoltare tutte le lingue del mondo.") + "</h1><p>" + (language === "en" ? "Since 2008, Voice Guideman has rented radio receivers and audio guides for tours, events, museums and multilingual interpretation." : "Dal 2008 Voice Guideman noleggia radio riceventi e audioguide per visite guidate, eventi, musei e traduzioni multilingua.") + "</p></div><div class='page-hero__photo'><img src='/assets/voice-audio-system-90-d5fffac08.jpg' alt='" + (language === "en" ? "A young visitor listening to a tour guide" : "Una giovane visitatrice ascolta la guida") + "'></div></section><section class='section wrap story-text'><span class='eyebrow'>" + (language === "en" ? "OUR STORY" : "LA NOSTRA STORIA") + "</span><h2>" + (language === "en" ? "Professional, punctual and made around you." : "Puntualità, professionalità e un servizio su misura.") + "</h2><p>" + (language === "en" ? "Listening quality matters. That is why we focus on reliable devices and attentive support, with a smile. Whether your needs involve tours, conferences or events in complex environments, we help you find the right solution." : "Sappiamo quanto sia importante la qualità dell’ascolto: per questo garantiamo dispositivi affidabili e un supporto attento, sempre con il sorriso. Qualunque sia la vostra esigenza — tour, conferenze, eventi in ambienti complessi — abbiamo la soluzione giusta per voi.") + "</p><p>" + (language === "en" ? "Voice Audio Systems is the continuation of VoiceTour and VoiceGuideTour. We are Italian, and we help every language be heard." : "Voice Audio Systems è la continuazione di VoiceTour e VoiceGuideTour. Siamo italiani e facciamo ascoltare tutte le lingue del mondo.") + "</p><a class='button button--primary' href='" + pathFor("contact") + "'>" + t.contact + " ↗</a></section>";
}

const radioFeatures = language === "en" ? [
  ["Wireless", ["Two-way radio transmission", "Range over 120 metres in line of sight", "Clear communication in busy environments"]],
  ["Interface", ["Clear display with LED indicators", "Built-in microphone", "Talk-back button for guides and PTT button for group members", "Adjustable headset volume"]],
  ["Group control", ["Remote grouping and quick channel changes", "Simple talk-back controls", "Out-of-range audio alert", "HAC setting for hearing aid compatibility"]],
  ["Power", ["One AA battery", "Over 25 hours of operating time", "Low-battery alert", "Charging station and microphone accessories available"]]
] : [
  ["Wireless", ["Trasmissione radio bidirezionale", "Portata oltre 120 metri in linea di vista", "Comunicazione chiara anche in ambienti rumorosi"]],
  ["Interfaccia", ["Display chiaro con indicatori LED", "Microfono integrato", "Pulsante talk-back per la guida e PTT per i partecipanti", "Volume dell’auricolare regolabile"]],
  ["Gestione del gruppo", ["Raggruppamento da remoto e cambio rapido del canale", "Controlli semplici per la funzione talk-back", "Avviso acustico di fuori portata", "Impostazione HAC per apparecchi acustici"]],
  ["Alimentazione", ["Una batteria AA", "Oltre 25 ore di autonomia", "Avviso di batteria scarica", "Stazioni di ricarica e accessori microfono disponibili"]]
];

function radioPage() {
  const featureCards = radioFeatures.map((feature, index) => "<article class='feature-card'><span class='highlight-number'>0" + (index + 1) + "</span><h2>" + feature[0] + "</h2><ul>" + feature[1].map((item) => "<li>" + item + "</li>").join("") + "</ul></article>").join("");
  return "<section class='page-hero page-hero--radio'><div class='page-hero__copy'><span class='eyebrow eyebrow--lime'>VOICE · " + (language === "en" ? "TWO-WAY TOUR GUIDE SYSTEM" : "SISTEMA BIDIREZIONALE PER VISITE GUIDATE") + "</span><h1>The Radio Voice</h1><p>" + (language === "en" ? "A two-way guide system that lets guides and participants hear one another, even in busy streets, factories and crowded events." : "Un sistema bidirezionale che permette a guide e partecipanti di ascoltarsi, anche su strade trafficate, in fabbriche e in eventi affollati.") + "</p><p>" + (language === "en" ? "Each participant can ask a question with a button press. Guides keep control of group communication, while the out-of-range alert helps visitors stay together." : "Ogni partecipante può fare una domanda premendo un pulsante. Le guide mantengono il controllo delle comunicazioni e l’avviso di fuori portata aiuta il gruppo a restare insieme.") + "</p><a class='button button--lime' href='" + pathFor("contact") + "#prenotazione'>" + t.reserve + " ↗</a></div><div class='page-hero__photo page-hero__photo--device'><img src='/assets/voice-audio-system-dispositivi-49-d5fffa4ac.png' alt='The Radio Voice audio system'></div></section>" +
    "<section class='section wrap radio-stats'><div><strong>120 m+</strong><span>" + (language === "en" ? "line-of-sight range" : "portata in linea di vista") + "</span></div><div><strong>25 h+</strong><span>" + (language === "en" ? "operating time" : "autonomia") + "</span></div><div><strong>2-way</strong><span>" + (language === "en" ? "group communication" : "comunicazione di gruppo") + "</span></div></section>" +
    "<section class='section section-values'><div class='wrap'><div class='section-heading section-heading--center'><span class='eyebrow'>" + (language === "en" ? "DESIGNED FOR GROUPS" : "PENSATA PER I GRUPPI") + "</span><h2>" + (language === "en" ? "One system. Clear conversations." : "Un sistema. Conversazioni chiare.") + "</h2></div><div class='feature-grid'>" + featureCards + "</div></div></section>" +
    "<section class='section wrap radio-accessories'><div class='radio-accessories__photo'><img src='/assets/voice-audio-system-dispositivi-14-ac21125e6.jpg' alt='" + (language === "en" ? "Radio Voice equipment" : "Dispositivi Radio Voice") + "' loading='lazy'></div><div><span class='eyebrow'>" + (language === "en" ? "COMFORT AND FLEXIBILITY" : "COMFORT E FLESSIBILITÀ") + "</span><h2>" + (language === "en" ? "Choose the microphone that suits your tour." : "Scegli il microfono più adatto al tuo tour.") + "</h2><p>" + (language === "en" ? "Choose a headset microphone for hands-free use or a discreet lapel microphone. Both options are designed to give guides comfort and flexibility." : "Scegli un microfono con cuffia per lavorare a mani libere oppure un microfono lavalier a clip per un uso discreto. Entrambe le opzioni offrono comfort e flessibilità alla guida.") + "</p><a class='button button--primary' href='" + pathFor("contact") + "'>" + t.requestInfo + " ↗</a></div></section>";
}

function contactPage() {
  return "<section class='page-title-band'><div class='wrap'><span class='eyebrow eyebrow--lime'>" + (language === "en" ? "WE’RE HERE TO HELP" : "SIAMO QUI PER AIUTARTI") + "</span><h1>" + (language === "en" ? "Contact us now." : "Contattaci Ora") + "</h1><p>" + (language === "en" ? "Looking to rent or buy high-quality tour guide systems? Call +39 329 0267 647 or use the forms below to learn about our services." : "Desideri noleggiare o acquistare radioguide di alta qualità? Chiama il 329 0267 647, compila il modulo sottostante per ricevere maggiori informazioni sui nostri servizi o inviaci un’email a info@voiceaudiosystems.com.") + "</p></div></section>" +
    "<section class='section wrap contact-main'><div class='contact-intro'><span class='eyebrow'>" + (language === "en" ? "CONTACT US" : "CONTATTACI") + "</span><h2>" + (language === "en" ? "Request information" : "Richiedi informazioni") + "</h2><p>" + (language === "en" ? "Call +39 329 0267 647, email us, or send a message with the form. We’ll reply with information about our services." : "Chiama il 329 0267 647, compila il modulo sottostante per ricevere maggiori informazioni sui nostri servizi o inviaci un’email a info@voiceaudiosystems.com.") + "</p><a class='contact-direct' href='tel:+393290267647'><span>01</span>+39 329 0267 647</a><a class='contact-direct' href='mailto:info@voiceaudiosystems.com'><span>02</span>info@voiceaudiosystems.com</a></div><div class='form-card'><h2>" + (language === "en" ? "Send us a message" : "Scrivici un messaggio") + "</h2>" + contactForm() + "</div></section>" +
    "<section class='section section-booking' id='prenotazione'><div class='wrap booking-layout'><div class='section-heading'><span class='eyebrow'>" + (language === "en" ? "READY TO BOOK?" : "HAI GIÀ LE IDEE CHIARE?") + "</span><h2>" + (language === "en" ? "Request your radio guides" : "Prenota le tue radio Voice") + "</h2><p>" + (language === "en" ? "If you already know what you need, rent our devices directly by completing this form." : "Se invece hai già le idee chiare, noleggia direttamente i nostri dispositivi compilando questo modulo.") + "</p></div><div class='form-card'>" + bookingForm() + "</div></div></section>" +
    "<section class='section wrap location-section'><div class='location-copy'><span class='eyebrow'>" + t.where + "</span><h2>" + (language === "en" ? "Based in Rome, serving Italy." : "A Roma, al servizio di tutta Italia.") + "</h2><p>" + t.locationText + "</p><a class='text-link' href='https://maps.google.com/?q=Via+Nicola+Garrone+126+Roma' target='_blank' rel='noreferrer'>Via Nicola Garrone 126, 00166 Roma ↗</a></div><div class='location-cards'><article><img src='/assets/consegna-colorato-ac21121db.png' alt='' loading='lazy'><h3>Roma</h3></article><article><img src='/assets/venezia-colorato-ac211236a.png' alt='' loading='lazy'><h3>Venezia</h3></article><article><img src='/assets/di-zona-colorato-ac211280e.png' alt='' loading='lazy'><h3>Milano</h3></article></div></section>";
}

const legalCopy = {
  privacy: {
    it: ["Informativa sulla Privacy", [
      ["1. Titolare del trattamento", "Voice Guideman S.r.l. · info@voiceaudiosystems.com"],
      ["2. Dati raccolti", "Raccogliamo nome e cognome, azienda di appartenenza, email, numero di telefono, contenuto dei messaggi inviati e dati tecnici di navigazione (IP, cookie e log)."],
      ["3. Finalità del trattamento", "I dati sono trattati per rispondere a richieste di contatto, fornire preventivi e informazioni commerciali, gestire rapporti precontrattuali e contrattuali, adempiere agli obblighi legali e fiscali e migliorare il sito e i servizi."],
      ["4. Base giuridica", "Il trattamento si basa sul consenso dell’utente, sull’esecuzione di misure precontrattuali, su obblighi legali e sul legittimo interesse del titolare."],
      ["5. Conservazione dei dati", "I dati vengono conservati per il tempo necessario a gestire la richiesta e successivamente secondo gli obblighi legali e fiscali."],
      ["6. Condivisione dei dati", "I dati possono essere condivisi solo con fornitori tecnici (hosting ed email), partner logistici (corrieri), consulenti fiscali e legali e strumenti di analisi. I dati non vengono venduti a terzi."],
      ["7. Cookie", "Il sito utilizza cookie tecnici e, se presenti, strumenti di analisi statistica in forma aggregata. L’utente può gestire i cookie tramite il proprio browser."],
      ["8. Diritti dell’utente", "L’utente può accedere ai propri dati, richiederne la rettifica o la cancellazione, limitare o opporsi al trattamento e richiedere la portabilità."],
      ["9. Contatti privacy", "Per richieste sulla privacy: info@voiceaudiosystems.com"]
    ]],
    en: ["Privacy notice", [
      ["1. Data controller", "Voice Guideman S.r.l. · info@voiceaudiosystems.com"],
      ["2. Data collected", "We collect your name, company, email address, phone number, message content and technical browsing data such as IP address, cookies and logs."],
      ["3. Why we process data", "We use data to reply to enquiries, provide quotes and commercial information, manage pre-contractual and contractual relationships, meet legal and tax obligations, and improve the website and services."],
      ["4. Legal basis", "Processing is based on your consent, pre-contractual measures, legal obligations and the controller’s legitimate interest."],
      ["5. Data retention", "We keep data for the time needed to manage your enquiry and afterwards as required by legal and tax obligations."],
      ["6. Sharing", "Data may be shared only with technical suppliers (hosting and email), logistics partners (couriers), tax and legal advisers, and analytics tools. We do not sell data to third parties."],
      ["7. Cookies", "The website uses technical cookies and, where present, aggregated statistical analytics. You can manage cookies in your browser."],
      ["8. Your rights", "You may access, correct or request deletion of your data, restrict or object to processing, and request data portability."],
      ["9. Privacy contact", "For privacy enquiries: info@voiceaudiosystems.com"]
    ]]
  },
  terms: {
    it: ["Termini e Condizioni", [
      ["1. Introduzione", "Il presente sito web è gestito da Voice Guideman S.r.l. e ha esclusivamente finalità informativa e di richiesta contatto per servizi professionali di noleggio sistemi audio. L’utilizzo del sito implica l’accettazione dei presenti Termini e Condizioni."],
      ["2. Natura del servizio", "Voice Guideman S.r.l. fornisce esclusivamente servizi di noleggio di apparecchiature audio professionali per eventi, visite guidate, musei, conferenze e attività aziendali. Non è prevista alcuna vendita online né transazione automatica tramite il sito."],
      ["3. Richieste di servizio", "Le richieste avvengono tramite modulo di contatto, email o telefono. Ogni richiesta è soggetta a conferma scritta da parte di Voice Guideman S.r.l. e non costituisce vincolo contrattuale automatico."],
      ["4. Condizioni contrattuali", "Durata, quantità, costi e modalità logistiche vengono definiti caso per caso e formalizzati tramite preventivo o conferma d’ordine."],
      ["5. Responsabilità", "Il cliente è responsabile dell’uso corretto delle apparecchiature secondo quanto indicato nei termini di noleggio. Voice Guideman S.r.l. non è responsabile per utilizzi impropri o non autorizzati."],
      ["6. Legge applicabile", "I presenti Termini sono regolati dalla legge italiana."]
    ]],
    en: ["Terms and conditions", [
      ["1. Introduction", "This website is operated by Voice Guideman S.r.l. for information and enquiries about professional audio equipment rental. Use of the website implies acceptance of these terms."],
      ["2. Services", "Voice Guideman S.r.l. provides professional audio equipment rental for events, guided tours, museums, conferences and company activities. This website does not take online sales or automatic payments."],
      ["3. Service enquiries", "Requests may be sent through the contact form, by email or by phone. Each request is subject to written confirmation and does not create an automatic contractual commitment."],
      ["4. Contract conditions", "Duration, quantities, costs and logistics are agreed for each request and confirmed through a quote or order confirmation."],
      ["5. Responsibility", "Customers are responsible for using the equipment correctly under the rental terms. Voice Guideman S.r.l. is not responsible for improper or unauthorised use."],
      ["6. Applicable law", "These terms are governed by Italian law."]
    ]]
  },
  shipping: {
    it: ["Politica di Spedizione", [
      ["1. Ambito di applicazione", "La presente politica disciplina le modalità di spedizione, consegna e ritiro delle apparecchiature fornite in noleggio da Voice Guideman S.r.l. Il servizio è rivolto esclusivamente a clienti professionali (B2B)."],
      ["2. Modalità di spedizione", "Voice Guideman S.r.l. può fornire il servizio tramite consegna diretta con personale incaricato, spedizione con corrieri nazionali e internazionali selezionati e ritiro a fine noleggio tramite corriere o incaricato. La modalità viene concordata con il cliente in fase di preventivo o conferma del servizio."],
      ["3. Preparazione del materiale", "Le apparecchiature vengono testate prima della spedizione, configurate e pronte all’uso, e imballate in contenitori idonei alla protezione durante il trasporto. A seconda delle esigenze operative possono essere inclusi dispositivi di riserva e accessori come batterie, cavi e caricabatterie."],
      ["4. Tempi di spedizione", "I tempi di consegna dipendono dalla località di destinazione, dalla disponibilità del materiale e dalla complessità del servizio. Le tempistiche vengono sempre comunicate e confermate prima della spedizione."],
      ["5. Costi di spedizione", "I costi di spedizione e ritiro vengono indicati nel preventivo o nella conferma d’ordine e variano in base a destinazione, urgenza e quantità di materiale. Eventuali richieste di modifica del servizio logistico possono comportare costi aggiuntivi."],
      ["6. Consegna del materiale", "Alla ricezione della spedizione, il cliente è tenuto a verificare immediatamente l’integrità dell’imballo, la corrispondenza del materiale ricevuto e gli eventuali danni visibili. Eventuali anomalie devono essere comunicate senza ritardo a Voice Guideman S.r.l."],
      ["7. Responsabilità durante il trasporto e il noleggio", "Dal momento della consegna al cliente fino alla restituzione presso la sede di Voice Guideman S.r.l., il cliente è responsabile della custodia delle apparecchiature, inclusi smarrimento, furto, danneggiamento e mancata restituzione."],
      ["8. Ritiro del materiale", "Al termine del noleggio, il cliente è tenuto a riporre correttamente le apparecchiature nell’imballaggio fornito o equivalente, rendere il materiale disponibile per il ritiro nei tempi concordati e applicare eventuali etichette o istruzioni di reso. Ritardi o mancata disponibilità possono comportare costi aggiuntivi."],
      ["9. Spedizioni internazionali", "Per spedizioni al di fuori del territorio nazionale possono essere richiesti tempi aggiuntivi, possono applicarsi regolamenti doganali o restrizioni locali e il cliente è responsabile della corretta ricezione secondo le normative del paese di destinazione."],
      ["10. Problemi di consegna", "In caso di ritardi del corriere, mancata consegna per assenza del destinatario o indirizzo errato o incompleto, Voice Guideman S.r.l. collaborerà con il corriere per risolvere la situazione, ma non è responsabile per ritardi o disservizi imputabili a terzi. Eventuali costi aggiuntivi derivanti da tali situazioni potranno essere addebitati al cliente."],
      ["11. Assistenza", "Durante tutto il periodo di noleggio è disponibile assistenza tecnica per supporto operativo relativo al materiale spedito."],
      ["12. Contatti", "Per informazioni relative a spedizioni e logistica: info@voiceaudiosystems.com"]
    ]],
    en: ["Shipping policy", [
      ["1. Scope", "This policy covers shipping, delivery and collection of equipment rented from Voice Guideman S.r.l. The service is intended for professional (B2B) customers."],
      ["2. Shipping methods", "Rental equipment may be delivered directly by our staff or by selected national and international couriers, and collected at the end of the rental. The method is agreed in the quote or service confirmation."],
      ["3. Preparing equipment", "Equipment is tested, configured and packed in suitable protective containers. Spare devices and accessories may be included where needed."],
      ["4. Delivery times", "Delivery times depend on destination, equipment availability and service complexity. Timing is confirmed before dispatch."],
      ["5. Shipping costs", "Shipping and collection costs are listed in the quote or order confirmation and vary by destination, urgency and quantity."],
      ["6. Delivery checks", "On receipt, customers should check the package, the equipment received and any visible damage. Issues should be reported promptly."],
      ["7. Responsibility", "From delivery until return to Voice Guideman S.r.l., the customer is responsible for the equipment, including loss, theft, damage or failure to return it."],
      ["8. Collection", "At the end of the rental, customers should repack the equipment in the supplied or equivalent packaging, make it available at the agreed time, and follow return labels or instructions. Delays or unavailability may incur additional costs."],
      ["9. International shipping", "For shipments outside Italy, additional time may be required and local customs rules or restrictions may apply. The customer is responsible for receiving the equipment in accordance with the destination country’s rules."],
      ["10. Delivery problems", "For courier delays, failed delivery when no recipient is present, or an incorrect or incomplete address, Voice Guideman S.r.l. will work with the courier to resolve the issue but is not responsible for third-party delays or service failures. Additional costs arising from these situations may be charged to the customer."],
      ["11. Support", "Technical assistance for the shipped equipment is available throughout the rental period."],
      ["12. Contact", "For shipping and logistics enquiries: info@voiceaudiosystems.com"]
    ]]
  },
  refunds: {
    it: ["Politica di Rimborso", [
      ["1. Ambito di applicazione", "La politica si applica ai servizi di noleggio forniti da Voice Guideman S.r.l."],
      ["2. Natura del servizio", "I servizi sono professionali e su prenotazione e prevedono l’organizzazione di personale e apparecchiature."],
      ["3. Cancellazioni prima dell’esecuzione del servizio", "Le richieste di cancellazione vengono valutate in base allo stato di avanzamento: se la cancellazione avviene prima dell’organizzazione operativa, non sono previsti costi; se il servizio è già stato preparato o pianificato, possono essere addebitati i costi sostenuti; se il materiale è già stato spedito o consegnato, o il personale è già stato inviato, il servizio è considerato eseguito."],
      ["4. Mancata presentazione", "La mancata presenza del cliente nel luogo e all’orario concordati comporta l’addebito dell’intero importo del servizio."],
      ["5. Servizio parzialmente o non utilizzato", "Il mancato utilizzo delle apparecchiature per motivi non imputabili a Voice Guideman S.r.l. non dà diritto a rimborsi."],
      ["6. Servizi difettosi o problemi tecnici", "In caso di problemi tecnici imputabili a Voice Guideman S.r.l., verrà fornita assistenza tecnica o sostituzione del materiale ove possibile. Solo in casi di impossibilità totale di erogazione del servizio potrà essere valutata una riduzione o un rimborso proporzionato."],
      ["7. Costi sostenuti", "I costi già sostenuti per logistica, personale o spedizioni non sono rimborsabili."],
      ["8. Forza maggiore", "Eventi straordinari e indipendenti dalla volontà delle parti saranno gestiti caso per caso in modo equo."],
      ["9. Contatti", "Per informazioni: info@voiceaudiosystems.com"]
    ]],
    en: ["Refund policy", [
      ["1. Scope", "This policy applies to rental services provided by Voice Guideman S.r.l."],
      ["2. Service type", "Services are professional and booked in advance, and require the organisation of staff and equipment."],
      ["3. Cancellations before service", "Cancellations are assessed according to the stage of preparation. No costs apply before operational arrangements begin. Costs already incurred may be charged if the service has been prepared or planned. If equipment has been dispatched or delivered, or staff have been sent, the service is considered performed."],
      ["4. No-show", "If the customer or contact person is not present at the agreed place and time, the full service amount is due."],
      ["5. Partly or unused services", "Equipment not used for reasons outside Voice Guideman S.r.l.’s control is not refundable."],
      ["6. Faulty services or technical problems", "If a technical problem is attributable to Voice Guideman S.r.l., technical support or replacement equipment will be provided where possible. A proportional reduction or refund may be considered only if the service cannot be delivered at all."],
      ["7. Costs incurred", "Costs already incurred for logistics, staff or shipping are not refundable."],
      ["8. Force majeure", "Exceptional events outside the parties’ control will be handled fairly on a case-by-case basis."],
      ["9. Contact", "For information: info@voiceaudiosystems.com"]
    ]]
  },
  accessibility: {
    it: ["Dichiarazione di Accessibilità", [
      ["Impegno", "Voice Guideman S.r.l. si impegna a rendere il proprio sito web accessibile al maggior numero possibile di utenti, indipendentemente da condizioni fisiche o tecnologiche."],
      ["1. Obiettivo", "Garantire un’esperienza digitale inclusiva, semplice e fruibile da tutti gli utenti."],
      ["2. Standard di riferimento", "Il sito è progettato tenendo conto delle linee guida WCAG (Web Content Accessibility Guidelines), ove possibile."],
      ["3. Stato di conformità", "Il sito è parzialmente conforme agli standard di accessibilità sopra indicati a causa di alcune limitazioni tecniche o contenuti di terze parti."],
      ["4. Misure adottate", "Il sito include una struttura chiara dei contenuti, testi leggibili e contrastati, navigazione da tastiera e compatibilità con tecnologie assistive."],
      ["5. Limitazioni", "Alcuni contenuti potrebbero non essere completamente accessibili a causa di integrazioni esterne o limitazioni tecniche."],
      ["6. Feedback", "Per segnalazioni: info@voiceaudiosystems.com"],
      ["7. Aggiornamenti", "La presente dichiarazione può essere aggiornata periodicamente."]
    ]],
    en: ["Accessibility statement", [
      ["Commitment", "Voice Guideman S.r.l. aims to make this website accessible to as many users as possible, regardless of physical or technical circumstances."],
      ["1. Objective", "To provide a simple, inclusive digital experience that all users can access."],
      ["2. Reference standards", "The website is designed with the WCAG (Web Content Accessibility Guidelines) in mind where possible."],
      ["3. Conformance status", "The website is partially conformant because of some technical limitations or third-party content."],
      ["4. Measures", "The site includes a clear content structure, readable text with contrast, keyboard navigation and compatibility with assistive technologies."],
      ["5. Limitations", "Some content may not be fully accessible because of external integrations or technical limitations."],
      ["6. Feedback", "For accessibility feedback: info@voiceaudiosystems.com"],
      ["7. Updates", "This statement may be updated periodically."]
    ]]
  }
};

function legalPage(key) {
  const documentCopy = legalCopy[key] || legalCopy.terms;
  const title = documentCopy[language][0];
  const sections = documentCopy[language][1].map((section) => "<section class='legal-block'><h2>" + section[0] + "</h2><p>" + section[1] + "</p></section>").join("");
  return "<section class='page-title-band page-title-band--legal'><div class='wrap'><span class='eyebrow eyebrow--lime'>VOICE GUIDEMAN SRL</span><h1>" + title + "</h1></div></section><article class='section wrap legal-copy'>" + sections + "<div class='legal-company'><strong>Voice Guideman srl</strong><br>Via Nicola Garrone 126<br>00166 Roma (RM), Italia<br>REA RM-1375344 · P. IVA 12453101003<br><a href='mailto:info@voiceaudiosystems.com'>info@voiceaudiosystems.com</a></div></article>";
}

function notFoundPage() {
  return "<section class='section wrap not-found'><span class='eyebrow'>404</span><h1>" + (language === "en" ? "This page could not be found." : "Pagina non trovata.") + "</h1><p>" + (language === "en" ? "Try the home page or contact us for help." : "Torna alla home o contattaci per ricevere aiuto.") + "</p><a class='button button--primary' href='" + pathFor("home") + "'>" + t.home + " ↗</a></section>";
}

let pageKey = "home";
if (routePath === "/chisiamo") pageKey = "about";
else if (routePath === "/lanostrastoria") pageKey = "story";
else if (routePath === "/prodotti") pageKey = "products";
else if (routePath === "/radiovoice") pageKey = "radio";
else if (routePath === "/contatti") pageKey = "contact";
else if (routePath === "/informativasullaprivacy") pageKey = "privacy";
else if (routePath === "/terminiecondizioni") pageKey = "terms";
else if (routePath === "/politicadispedizione") pageKey = "shipping";
else if (routePath === "/politicadirimborso") pageKey = "refunds";
else if (routePath === "/dichiarazionediaccessibilita") pageKey = "accessibility";
else if (routePath !== "/") pageKey = "not-found";

const pageRenderers = {
  home: homePage,
  about: aboutPage,
  story: storyPage,
  products: productsPage,
  radio: radioPage,
  contact: contactPage,
  privacy: () => legalPage("privacy"),
  terms: () => legalPage("terms"),
  shipping: () => legalPage("shipping"),
  refunds: () => legalPage("refunds"),
  accessibility: () => legalPage("accessibility"),
  "not-found": notFoundPage
};

const pageTitle = pageKey === "home" ? "Voice Audio Systems"
  : pageKey === "about" ? (language === "en" ? "About us" : "Chi siamo")
  : pageKey === "products" ? (language === "en" ? "Audio systems" : "Prodotti")
  : pageKey === "radio" ? "Radio Voice"
  : pageKey === "contact" ? (language === "en" ? "Contact" : "Contatti")
  : pageKey === "story" ? (language === "en" ? "Our story" : "La nostra storia")
  : pageKey === "privacy" ? (language === "en" ? "Privacy notice" : "Informativa sulla Privacy")
  : pageKey === "terms" ? (language === "en" ? "Terms and conditions" : "Termini e Condizioni")
  : pageKey === "shipping" ? (language === "en" ? "Shipping policy" : "Politica di Spedizione")
  : pageKey === "refunds" ? (language === "en" ? "Refund policy" : "Politica di Rimborso")
  : pageKey === "accessibility" ? (language === "en" ? "Accessibility" : "Accessibilità")
  : "Voice Audio Systems";

document.documentElement.lang = language;
document.title = pageTitle + " | Voice Audio Systems";
document.querySelector("link[rel='canonical']").href = "https://www.voiceaudiosystems.com" + (rawPath.replace(/\/$/, "") || "/");
document.getElementById("site-header").innerHTML = headerMarkup();
main.innerHTML = (pageRenderers[pageKey] || notFoundPage)();
document.getElementById("site-footer").innerHTML = footerMarkup();
document.querySelectorAll("a[href^='/']").forEach((link) => link.setAttribute("href", previewBasePath + link.getAttribute("href")));
document.querySelectorAll("[src^='/assets/']").forEach((image) => image.setAttribute("src", previewBasePath + image.getAttribute("src")));

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("toast--visible");
  window.setTimeout(() => toast.classList.remove("toast--visible"), 3200);
}

function createMailto(subject, fields) {
  const body = fields.map((entry) => entry[0] + ": " + entry[1]).join(String.fromCharCode(10));
  const params = new URLSearchParams();
  params.set("subject", subject);
  params.set("body", body);
  window.location.href = "mailto:info@voiceaudiosystems.com?" + params.toString();
}

document.addEventListener("click", (event) => {
  const searchToggle = event.target.closest("[data-search-open]");
  if (searchToggle) {
    const searchForm = document.querySelector("[data-search-form]");
    const isOpening = searchForm.hidden;
    searchForm.hidden = !isOpening;
    searchToggle.setAttribute("aria-expanded", String(isOpening));
    if (isOpening) searchForm.querySelector("input").focus();
  }

  const menuToggle = event.target.closest("[data-menu-toggle]");
  if (menuToggle) {
    const nav = document.querySelector("[data-main-nav]");
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
  }

});

document.addEventListener("submit", async (event) => {
  const searchForm = event.target.closest("[data-search-form]");
  if (searchForm) {
    event.preventDefault();
    const query = String(new FormData(searchForm).get("q") || "").trim().toLocaleLowerCase();
    const pages = [
      { terms: ["chi siamo", "about us", "storia", "story"], href: pathFor("about") },
      { terms: ["prodotti", "audio systems", "soluzioni audio", "rental", "audioguide", "audioguida"], href: pathFor("products") },
      { terms: ["radio voice", "radio"], href: pathFor("radio") },
      { terms: ["contatti", "contact", "prenotazione", "booking"], href: pathFor("contact") },
    ];
    const match = pages.find((page) => page.terms.some((term) => term.includes(query) || query.includes(term)));
    if (match) window.location.href = previewBasePath + match.href;
    else showToast(language === "en" ? "No matching page found." : "Nessun risultato trovato.");
    return;
  }

  const form = event.target.closest("[data-mail-form]");
  if (!form) return;
  event.preventDefault();
  if (window.location.hostname.endsWith("github.io")) {
    showToast(language === "en" ? "This visual preview does not send messages." : "Questa anteprima non invia messaggi.");
    return;
  }
  const payload = new FormData(form);
  payload.set("formType", form.dataset.formType || "contact");
  payload.set("language", language);
  try {
    const response = await fetch("/send.php", { method: "POST", body: payload, headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Form delivery failed");
    form.reset();
    showToast(language === "en" ? "Thanks. Your message has been sent." : "Grazie, il messaggio è stato inviato.");
  } catch {
    const fields = Array.from(new FormData(form).entries()).filter((entry) => entry[1] !== "" && entry[0] !== "website");
    createMailto(form.dataset.subject || "Voice Audio Systems", fields);
    showToast(language === "en" ? "Your email app will open with your request." : "Si aprirà il tuo programma email con la richiesta.");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const nav = document.querySelector("[data-main-nav]");
    const toggle = document.querySelector("[data-menu-toggle]");
    if (nav && toggle) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  }
});

