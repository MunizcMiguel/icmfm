/* ICMFM XXII · Gijón 2027: single-page app with one "window" per section (no build step). */
(() => {
  "use strict";

  /* ---------------- Configuration: edit here ---------------- */
  const CONF = {
    short: "ICMFM XXII",
    name: "XXII International Colloquium on Mechanical Fatigue of Metals",
    start: "2027-09-08T09:00:00+02:00",
    end: "2027-09-10T19:00:00+02:00",
    email: "secretary@icmfm22.org",
    cif: "Q3318001I",
    venue: "Hotel Abba Playa Gijón",
    venueAddress: "Paseo del Doctor Fleming 37, 33203 Gijón",
    venueWeb: "https://www.abbahoteles.com/en/abba-playa-gijon-hotel/hotel",
    address: ["ICMFM XXII Secretariat", "Department of Construction and Manufacturing Engineering", "Polytechnic School of Engineering of Gijón, University of Oviedo", "Campus de Viesques, 33203 Gijón, Asturias, Spain"],
    mapEmbed: "https://www.openstreetmap.org/export/embed.html?bbox=-5.6620%2C43.5340%2C-5.6250%2C43.5480&layer=mapnik&marker=43.5408%2C-5.6434",
    mapLink: "https://www.openstreetmap.org/?mlat=43.5408&mlon=-5.6434#map=16/43.5408/-5.6434",
  };

  const PHOTOS = {
    laboral: {
      src: "assets/img/laboral.webp", small: "assets/img/laboral-800.webp", w: 1600, h: 684,
      alt: "The Universidad Laboral de Gijón, a monumental sandstone complex with a tall central tower",
      credit: "Photo: David Álvarez López, CC BY 2.0", license: "https://creativecommons.org/licenses/by/2.0/",
      page: "https://commons.wikimedia.org/wiki/File:Universidad_Laboral._Gij%C3%B3n.jpg",
    },
    cimadevilla: {
      src: "assets/img/cimadevilla.webp", small: "assets/img/cimadevilla-800.webp", w: 1600, h: 504,
      alt: "The fishermen's quarter of Cimadevilla and the old harbour of Gijón seen from the sea",
      credit: "Photo: FDV, CC BY-SA 3.0", license: "https://creativecommons.org/licenses/by-sa/3.0/",
      page: "https://commons.wikimedia.org/wiki/File:Cimadevilla-261213.jpg",
    },
  };

  /* Carousel photos (Wikimedia Commons, cropped to 16:7). Files: assets/img/slides/<slug>-1600.webp and -800.webp */
  const SLIDES = {
    "cimadevilla-aerea": { caption: "Cimadevilla and the Santa Catalina headland", alt: "Elevated view of the old quarter of Cimadevilla, its church and the Santa Catalina headland surrounded by blue sea", artist: "Torres05", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Vista_elevada_de_Cimadevilla_y_el_Cerro_de_Santa_Catalina,_Gij%C3%B3n.jpg" },
    "san-pedro-playa": { caption: "San Lorenzo beach and the church of San Pedro", alt: "Golden sand of San Lorenzo beach at low tide, with the church of San Pedro and Cimadevilla in the background", artist: "mandoft", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", page: "https://commons.wikimedia.org/wiki/File:Gij%C3%B3n,_Principado_de_Asturias_(40965192404).jpg" },
    "muro-noche": { caption: "The San Lorenzo promenade at dusk", alt: "The lit seafront promenade of San Lorenzo curving towards Cimadevilla under a deep blue evening sky", artist: "David Álvarez López", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://commons.wikimedia.org/wiki/File:Paseo_del_muro._Playa_de_San_Lorenzo_(21731075830).jpg" },
    "costa-regatas": { caption: "The Cantabrian Sea from Cimadevilla", alt: "Calm blue sea beside the Real Club Astur de Regatas building on the rocks of Cimadevilla, with ships on the horizon", artist: "mandoft", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", page: "https://commons.wikimedia.org/wiki/File:Gij%C3%B3n,_Principado_de_Asturias_(27806398058).jpg" },
    "santa-catalina-bahia": { caption: "The bay of San Lorenzo from Santa Catalina", alt: "Grass paths on the Santa Catalina headland looking across the bay to San Lorenzo beach and the city", artist: "Enric", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:095_Cam%C3%ADn_de_la_Fontica,_Cerro_de_Santa_Catalina_(Cimavilla,_Gij%C3%B3n),_al_fons_la_platja_de_San_Lorenzo.jpg" },
    "atardecer-san-lorenzo": { caption: "Sunset over San Lorenzo beach", alt: "The sun setting behind the seafront buildings of San Lorenzo, reflected on the wet sand", artist: "David Álvarez López", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://commons.wikimedia.org/wiki/File:Gij%C3%B3n_sunset_2018_-_30420345968.jpg" },
    "cimadevilla": { caption: "Cimadevilla and the old harbour", alt: "The fishermen's quarter of Cimadevilla rising above the old harbour of Gijón", artist: "FDV", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", page: "https://commons.wikimedia.org/wiki/File:Cimadevilla-261213.jpg" },
    "laboral-patio": { caption: "Courtyard of the Universidad Laboral", alt: "The great courtyard of the Universidad Laboral with its church and tall tower under a bright sky", artist: "Torres05", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", page: "https://commons.wikimedia.org/wiki/File:Patio_de_la_Universidad_Laboral_de_Gij%C3%B3n_desde_la_biblioteca.jpg" },
    "san-lorenzo": { caption: "San Lorenzo beach", alt: "Waves on the long sandy beach of San Lorenzo, with the seafront promenade and city buildings", artist: "Mentxuwiki", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Playa_de_San_Lorenzo_en_Gij%C3%B3n_2.jpg" },
    "elogio": { caption: "Elogio del Horizonte, by Eduardo Chillida", alt: "Chillida's concrete sculpture Elogio del Horizonte on top of the Santa Catalina headland", artist: "David Álvarez López", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://commons.wikimedia.org/wiki/File:Elogio_del_Horizonte._Gij%C3%B3n_(2).jpg" },
    "laboral-noche": { caption: "Universidad Laboral at dusk", alt: "Illuminated arcades and the tower of the Universidad Laboral seen from its gardens at dusk", artist: "Victorcamblorprieto", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Universidad_Laboral_de_Gij%C3%B3n_desde_los_jardines.jpg" },
    "puerto": { caption: "The marina at sunset", alt: "Sailing boats moored in Gijón marina, reflected in calm water at sunset", artist: "David Álvarez López", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://commons.wikimedia.org/wiki/File:Puerto_deportivo._Gij%C3%B3n.jpg" },
    "laboral-torre": { caption: "Universidad Laboral", alt: "The monumental sandstone complex of the Universidad Laboral with its central tower", artist: "David Álvarez López", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://commons.wikimedia.org/wiki/File:Universidad_Laboral._Gij%C3%B3n.jpg" },
    "laboral-fachada": { caption: "Main façade of the Universidad Laboral", alt: "Columned façade of the Universidad Laboral crowned by a sculpted coat of arms", artist: "Superchilum", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Universidad_Laboral_de_Gij%C3%B3n_07.jpg" },
    "laboral-vista": { caption: "The Universidad Laboral and the Asturian hills", alt: "Distant view of the Universidad Laboral and its tower against green hills", artist: "David Álvarez López", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://commons.wikimedia.org/wiki/File:Panoramica-universidad-laboral.jpg" },
    /* Added December 2026: Gijón at sunset and Asturias. */
    "san-lorenzo-anochecer": { caption: "San Lorenzo beach at dusk", alt: "Long exposure of the lit seafront of San Lorenzo beach at dusk, with waves washing over the rocks under a purple sky", artist: "David Álvarez López", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://commons.wikimedia.org/wiki/File:Gij%C3%B3n_-_Long_exposure_cloudy_sunset.jpg" },
    "puerto-atardecer": { caption: "Sunset over the marina", alt: "Panorama of Gijón marina at sunset, with pink clouds and moored sailing boats reflected in still water", artist: "David Álvarez López", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://commons.wikimedia.org/wiki/File:Atardecer_en_el_puerto_deportivo._Gij%C3%B3n._-_Flickr_-_David_A.L..jpg" },
    "panorama-atardecer": { caption: "Golden hour in the old harbour", alt: "The sun setting behind the masts of the boats in the old harbour of Gijón, reflected on the water", artist: "David Álvarez López", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://commons.wikimedia.org/wiki/File:Panorama_of_Gij%C3%B3n_at_sunset1.jpg" },
    "puerto-dorado": { caption: "The marina in golden light", alt: "Sailing boats in Gijón marina under an orange sunset sky", artist: "David Álvarez López", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://commons.wikimedia.org/wiki/File:Panorama_of_Gij%C3%B3n_at_sunset3.jpg" },
    "san-lorenzo-ocaso": { caption: "Sunset on the San Lorenzo promenade", alt: "The setting sun behind the seafront buildings of San Lorenzo, with waves on the sand and the promenade railing", artist: "David Álvarez López", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://commons.wikimedia.org/wiki/File:Playa_de_San_Lorenzo._Gij%C3%B3n.jpg" },
    "san-pedro-olas": { caption: "Waves at San Lorenzo and the church of San Pedro", alt: "Waves breaking on San Lorenzo beach in front of the church of San Pedro and the houses of Cimadevilla in warm evening light", artist: "Hernán Piñera", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", page: "https://commons.wikimedia.org/wiki/File:Gij%C3%B3n_(8367694351).jpg" },
    "santa-catalina-acantilado": { caption: "The cliffs of the Santa Catalina headland", alt: "Green-topped limestone cliffs of the Santa Catalina headland dropping into the clear turquoise sea", artist: "Falk2", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:S00_092_Gijon,_Bater%C3%ADa_de_Santa_Catalina.jpg" },
    "gijon-picos-nevados": { caption: "Gijón and the snow-capped Cantabrian Mountains", alt: "The rooftops of Gijón seen from Santa Catalina, with snow-covered mountains on the horizon", artist: "Montserrat Boix", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", page: "https://commons.wikimedia.org/wiki/File:Gij%C3%B3n_desde_el_Cerro_de_Santa_Catalina.jpg" },
    "elogio-cielo": { caption: "Elogio del Horizonte against the sky", alt: "Eduardo Chillida's monumental concrete sculpture Elogio del Horizonte framing the sea and the clouds", artist: "Ángel M. Felicísimo", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", page: "https://commons.wikimedia.org/wiki/File:Eduardo_Chillida,_1990_(52704616329).jpg" },
    "ast-lago-ercina": { caption: "Lake Ercina, Lakes of Covadonga", alt: "The glacial Lake Ercina surrounded by green pastures and limestone peaks in the Picos de Europa", artist: "Zarateman", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", page: "https://commons.wikimedia.org/wiki/File:Covadonga_-_Lago_Ercina_2.jpg" },
    "ast-covadonga": { caption: "Basilica of Covadonga", alt: "The pink stone neo-Romanesque basilica of Covadonga among green, forested mountains", artist: "Zarateman", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", page: "https://commons.wikimedia.org/wiki/File:Covadonga_-_Bas%C3%ADlica_de_Santa_Mar%C3%ADa_la_Real_02.jpg" },
    "ast-picos-sotres": { caption: "Picos de Europa National Park", alt: "A footpath leading towards the mountain village of Sotres beneath the jagged peaks of the Picos de Europa", artist: "Mick Stephenson", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", page: "https://commons.wikimedia.org/wiki/File:SotresPanorama.jpg" },
    "ast-cudillero": { caption: "Cudillero at nightfall", alt: "The colourful houses of the fishing village of Cudillero climbing the hillside around its small square, lit at nightfall", artist: "Marc Darkin", license: "CC BY-SA 3.0 ES", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/es/deed.en", page: "https://commons.wikimedia.org/wiki/File:CUDILLERO_ANOCHECER.jpg" },
    "ast-silencio": { caption: "Playa del Silencio", alt: "A secluded pebble cove enclosed by steep layered cliffs and turquoise water on the western coast of Asturias", artist: "C.lingg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", page: "https://commons.wikimedia.org/wiki/File:Beach_playa_de_silencio.jpg" },
    "ast-naranco": { caption: "Santa María del Naranco, Oviedo", alt: "The ninth-century Pre-Romanesque palace of Santa María del Naranco on a green lawn on the slopes above Oviedo", artist: "Paquitoalfaro73", license: "CC BY-SA 3.0 ES", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/es/deed.en", page: "https://commons.wikimedia.org/wiki/File:Santa_Mar%C3%ADa_del_Naranco._Oviedo.jpg" },
    "ast-cangas-puente": { caption: "The medieval bridge of Cangas de Onís", alt: "The tall stone arch of the bridge of Cangas de Onís over the river Sella, with the Victory Cross hanging beneath it", artist: "Javier Montes", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", page: "https://commons.wikimedia.org/wiki/File:Puente_Romano_de_Cangas_de_On%C3%ADs.tif" },
    "ast-gulpiyuri": { caption: "Gulpiyuri, an inland beach", alt: "The tiny Gulpiyuri beach, a pool of sea water and sand surrounded by rocks and meadows, away from the shore", artist: "Fernando Vázquez", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/", page: "https://commons.wikimedia.org/wiki/File:Playa_de_Gulpiyuri_-_panoramio.jpg" },
    "ast-catedral-oviedo": { caption: "Oviedo Cathedral", alt: "The Gothic façade and tower of San Salvador Cathedral in Oviedo under a deep blue sky", artist: "javier.losa", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", page: "https://commons.wikimedia.org/wiki/File:Catedral_de_Oviedo_2010.JPG" },
  };

  const DATES = [
    // kind: "open" (something opens or is published), "deadline", "main" (the colloquium itself)
    { iso: "2027-01-10", label: "Call for abstracts opens · templates available", kind: "open" },
    { iso: "2027-01-31", label: "Special session proposals deadline", kind: "deadline" },
    { iso: "2027-02-01", label: "Registration opens", kind: "open" },
    { iso: "2027-02-28", label: "Abstract submission deadline", kind: "deadline", key: true },
    { iso: "2027-03-31", label: "Notification of abstract acceptance", kind: "open", key: true },
    { iso: "2027-05-15", label: "Early-bird registration deadline", kind: "deadline", key: true },
    { iso: "2027-05-31", label: "Full paper submission (optional)", kind: "deadline", key: true },
    { iso: "2027-07-15", label: "Final programme published", kind: "open" },
    { iso: "2027-09-08", end: "2027-09-10", label: "ICMFM XXII Colloquium in Gijón", kind: "main", main: true, key: true },
  ];

  const TOPICS = [
    "Cyclic plasticity and internal structure", "Low, high and very high cycle fatigue", "Mechanisms of fatigue damage",
    "Fatigue thresholds", "Short and long crack growth", "Life prediction", "Fatigue modelling",
    "Variable amplitude loading", "Thermal fatigue", "Multiaxial fatigue", "Fatigue in biomaterials",
    "High-temperature fatigue", "Corrosion fatigue", "Environmentally assisted fatigue",
    "Fatigue of additively manufactured metals", "Probabilistic and data-driven fatigue assessment",
  ];

  const CHAIRS = [
    { name: "Alfonso Fernández-Canteli", aff: "University of Oviedo, Spain" },
    { name: "Miguel Muñiz-Calvente", aff: "University of Oviedo, Spain" },
    { name: "Diego Díaz-Salamanca", aff: "University of Oviedo, Spain" },
  ];
  const COLLABORATORS = [
    { name: "Abílio M. P. de Jesus", aff: "University of Porto (FEUP / INEGI), Portugal" },
    { name: "José A. F. O. Correia", aff: "University of Porto (FEUP / INEGI), Portugal" },
    { name: "Stanislav Seitl", aff: "Institute of Physics of Materials, Czech Academy of Sciences, Czech Republic" },
    { name: "Grzegorz Lesiuk", aff: "Wrocław University of Science and Technology, Poland" },
  ];

  const HISTORY = [
    { ed: "Origins", year: "1968", place: "First colloquium, Brno" },
    { ed: "I–XII", year: "1972–1994", place: "Biennial, from Brno to Miskolc (Hungary)", gapAfter: "12-year break (1994–2006)" },
    { ed: "XIII", year: "2006", place: "Ternopil, Ukraine" },
    { ed: "XIV", year: "2008", place: "Varna, Bulgaria" },
    { ed: "XV", year: "2010", place: "Opole, Poland" },
    { ed: "XVI", year: "2012", place: "Brno, Czech Republic" },
    { ed: "XVII", year: "2014", place: "Verbania, Italy" },
    { ed: "XVIII", year: "2016", place: "Gijón, Spain", tag: "Previous Gijón edition" },
    { ed: "XIX", year: "2018", place: "Porto, Portugal" },
    { ed: "XX", year: "2021", place: "Wrocław, Poland (online)" },
    { ed: "XXI", year: "2023", place: "Brno, Czech Republic" },
    { ed: "XXII", year: "2027", place: "Gijón, Spain", current: true, tag: "This edition" },
  ];

  const GIJON_HIGHLIGHTS = [
    {
      slug: "atardecer-san-lorenzo",
      kicker: "The venue",
      title: "Hotel Abba Playa, on San Lorenzo beach",
      text: "The colloquium takes place at the Hotel Abba Playa Gijón, at the eastern end of San Lorenzo beach and next to Isabel la Católica park. The seafront promenade leads from the hotel to the old town in about 20 minutes on foot.",
    },
    {
      slug: "cimadevilla-aerea",
      kicker: "Old town and coast",
      title: "Cimadevilla and the Santa Catalina headland",
      text: "The old fishermen's quarter sits on a small peninsula between the beach and the harbour. At the top of the headland stands Eduardo Chillida's sculpture Elogio del Horizonte, with wide views of the coast. The Roman baths of Campo Valdés are at its foot.",
    },
    {
      slug: "laboral-fachada",
      kicker: "Architecture",
      title: "Universidad Laboral and the Botanical Garden",
      text: "Built between 1948 and 1956, the Universidad Laboral is one of the largest buildings in Spain and today houses the city's arts centre and university facilities. The Atlantic Botanical Garden lies right next to it.",
    },
    {
      slug: "puerto",
      kicker: "Food and drink",
      title: "Cider and local food",
      text: "Asturian cider culture is on UNESCO's list of Intangible Cultural Heritage, and Gijón has dozens of sidrerías where cider is poured from a height. Local dishes include fabada, fresh fish from the Cantabrian Sea and Asturian cheeses such as Cabrales.",
    },
  ];

  const ASTURIAS = [
    { slug: "ast-lago-ercina", kicker: "Picos de Europa", title: "The Lakes of Covadonga", text: "Two glacial lakes, Enol and Ercina, sit at over 1,000 m in the heart of Spain's oldest national park, created in 1918. Easy paths lead to views of limestone peaks and grazing cattle." },
    { slug: "ast-covadonga", kicker: "Heritage", title: "Covadonga", text: "The Holy Cave and the basilica of Covadonga mark the birthplace of the Kingdom of Asturias in the 8th century. It is the gateway to the lakes, about 1 h 15 min by car from Gijón." },
    { slug: "ast-naranco", kicker: "UNESCO World Heritage", title: "Pre-Romanesque Oviedo", text: "Santa María del Naranco and San Miguel de Lillo, built in the 9th century, are among the finest early medieval buildings in Europe. Oviedo, with its cathedral and old town, is 30 minutes from Gijón." },
    { slug: "ast-cudillero", kicker: "Fishing villages", title: "Cudillero and the coast", text: "Brightly painted houses tumble down to the harbour in Cudillero. Lastres, Luarca and Tazones keep the same seafaring character, with fresh fish served by the port." },
    { slug: "ast-silencio", kicker: "Coast", title: "Wild beaches and cliffs", text: "Coves such as Playa del Silencio, cliffs, sea stacks and the blowholes of Llanes line more than 300 km of coast, much of it protected." },
    { slug: "ast-picos-sotres", kicker: "Mountains", title: "Hiking in the Picos de Europa", text: "From gentle walks to the famous Cares gorge trail, the Picos de Europa offer some of the best mountain scenery in Spain, with villages such as Sotres and Bulnes." },
    { slug: "ast-cangas-puente", kicker: "History", title: "Cangas de Onís", text: "The first capital of the Asturian kingdom, crossed by the high medieval bridge over the Sella river. In summer the river hosts canoe descents and the international Sella race." },
    { slug: "ast-gulpiyuri", kicker: "Natural wonders", title: "Gulpiyuri inland beach", text: "A tiny beach in the middle of a meadow, about 100 m from the sea and fed through underground channels. It is a protected natural monument near Llanes." },
    { slug: "ast-catedral-oviedo", kicker: "Cities", title: "Oviedo, the capital", text: "The Gothic cathedral of San Salvador keeps the Holy Chamber, part of the UNESCO site. Oviedo is also home to the University of Oviedo, which opened its doors in 1608." },
  ];

  const HOTELS = [
    ["Hotel Abba Playa Gijón", "Colloquium venue · San Lorenzo beach"],
    ["Parador de Gijón Molino Viejo", "Isabel la Católica park"],
    ["Hotel Príncipe de Asturias", "San Lorenzo seafront"],
    ["Hotel Alcomar", "San Lorenzo seafront"],
    ["Hotel Asturias", "Plaza Mayor, old town"],
    ["Hotel Pasaje", "Marina and old town"],
    ["Hotel Don Manuel", "City centre"],
    ["Hotel Pathos", "City centre"],
  ];

  /* ---------------- Icons ---------------- */
  const I = {
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    ticket: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4Z"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    plane: '<path d="M2 16.5 22 9l-3-2-7 2.5L6 5 4 6l4 5-4 1.5-2-1.5-1 1 3 3Z"/>',
    train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l-2-4M15 21l2-4"/><circle cx="9" cy="14" r=".6"/><circle cx="15" cy="14" r=".6"/>',
    bus: '<rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M8 21v-3M16 21v-3"/>',
    ship: '<path d="M3 17l2 3h14l2-3-9-3Z"/><path d="M12 3v11M7 8h10l-1 5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.01"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z"/><path d="M4 19V5"/>',
    download: '<path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 20h16"/>',
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    chevL: '<path d="M15 5l-7 7 7 7"/>',
    chevR: '<path d="M9 5l7 7-7 7"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    play: '<path d="M7 4.5v15l12-7.5Z"/>',
  };
  const icon = (n) => `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">${I[n]}</svg>`;

  /* ---------------- Helpers ---------------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const day = (iso) => new Date(iso + "T12:00:00");
  const fmt = (iso, opts = { day: "numeric", month: "long", year: "numeric" }) => day(iso).toLocaleDateString("en-GB", opts);
  const t = (iso, text) => `<time datetime="${iso}">${text || fmt(iso)}</time>`;
  const tRange = (a, b) => `${t(a, String(day(a).getDate()))}–${t(b)}`;
  const mailto = (subject) => `mailto:${CONF.email}?subject=${encodeURIComponent(subject)}`;
  const ext = (href, text, srText = "") => `<a href="${href}" target="_blank" rel="noopener">${text}<span class="visually-hidden">${srText} (opens in a new tab)</span></a>`;
  const notice = (html) => `<div class="notice" role="note">${icon("alert")}<div>${html}</div></div>`;
  const pageHead = (title, lead) => `<div class="page-head"><h1 class="page-title" tabindex="-1">${title}</h1>${lead ? `<p class="page-lead">${lead}</p>` : ""}</div>`;
  const cardHead = (ic, title, tag = "h2") => `<div class="card-head"><span class="ico">${icon(ic)}</span><${tag} class="h3">${title}</${tag}></div>`;
  const people = (list, cls = "") => `<ul class="committee ${cls}">${list.map((p) => `<li><span class="p-name">${esc(p.name)}</span><span class="p-aff">${esc(p.aff)}</span></li>`).join("")}</ul>`;

  /* Madrid offset for a date: CEST from the last Sunday of March to the last Sunday of October, CET otherwise. */
  const lastSunday = (y, m) => { const d = new Date(Date.UTC(y, m, 0)); return d.getUTCDate() - d.getUTCDay(); };
  const madridOffset = (iso) => {
    const [y, m, d] = iso.split("-").map(Number);
    const summer = (m > 3 && m < 10) || (m === 3 && d >= lastSunday(y, 3)) || (m === 10 && d < lastSunday(y, 10));
    return summer ? "+02:00" : "+01:00";
  };
  const deadline = (iso) => new Date(`${iso}T23:59:59${madridOffset(iso)}`);

  const timelineState = () => {
    const now = new Date();
    let nextFound = false;
    return DATES.map((d) => {
      const past = deadline(d.end || d.iso) < now;
      let next = false;
      if (!past && !nextFound) { next = true; nextFound = true; }
      return { ...d, past, next };
    });
  };

  const tabs = (viewId, label, items) => `
    <div class="tabs" role="tablist" aria-label="${esc(label)}">
      ${items.map((x) => `<button role="tab" type="button" id="tab-${viewId}-${x.id}" data-tab="${x.id}" aria-controls="panel-${viewId}-${x.id}" aria-selected="false" tabindex="-1">${esc(x.label)}</button>`).join("")}
    </div>
    ${items.map((x) => `<div role="tabpanel" id="panel-${viewId}-${x.id}" aria-labelledby="tab-${viewId}-${x.id}" tabindex="0" hidden>${x.html}</div>`).join("")}`;

  /* Year planner: one month grid per month from January to September 2027, Monday first. */
  const KIND_LABEL = { open: "Opening or publication", deadline: "Deadline", main: "Colloquium" };
  const calendar = () => {
    const y = 2027;
    const st = timelineState();
    const key = (yy, m, dd) => `${yy}-${String(m + 1).padStart(2, "0")}-${String(dd).padStart(2, "0")}`;
    const byDay = new Map();
    st.forEach((d) => {
      for (let x = day(d.iso); x <= day(d.end || d.iso); x.setDate(x.getDate() + 1)) byDay.set(key(x.getFullYear(), x.getMonth(), x.getDate()), d);
    });
    const short = (iso) => fmt(iso, { day: "numeric", month: "short" });
    const weekdays = [["Monday", "M"], ["Tuesday", "T"], ["Wednesday", "W"], ["Thursday", "T"], ["Friday", "F"], ["Saturday", "S"], ["Sunday", "S"]];
    const month = (m) => {
      const first = (new Date(y, m, 1).getDay() + 6) % 7;
      const days = new Date(y, m + 1, 0).getDate();
      const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
      while (cells.length % 7) cells.push(null);
      const rows = [];
      for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
      const name = new Date(y, m, 1).toLocaleDateString("en-GB", { month: "long" });
      const events = st.filter((d) => day(d.iso).getMonth() === m && day(d.iso).getFullYear() === y);
      return `<div class="cal-month${events.length ? " has-events" : ""}">
        <table class="cal">
          <caption>${name} <span>${y}</span></caption>
          <thead><tr>${weekdays.map(([a, b]) => `<th scope="col"><abbr title="${a}">${b}</abbr></th>`).join("")}</tr></thead>
          <tbody>${rows.map((w) => `<tr>${w.map((dd) => {
            if (!dd) return "<td></td>";
            const ev = byDay.get(key(y, m, dd));
            if (!ev) return `<td>${dd}</td>`;
            const cls = ["ev", `ev-${ev.kind}`, ev.past ? "is-past" : "", ev.next ? "is-next" : ""].filter(Boolean).join(" ");
            return `<td class="${cls}" title="${esc(ev.label)}">${dd}<span class="visually-hidden">: ${esc(ev.label)}</span></td>`;
          }).join("")}</tr>`).join("")}</tbody>
        </table>
        ${events.length ? `<ul class="cal-events">${events.map((d) => `<li class="ev-${d.kind}${d.past ? " is-past" : ""}"><span class="dot" aria-hidden="true"></span><span>${d.end ? `${t(d.iso, String(day(d.iso).getDate()))}–${t(d.end, short(d.end))}` : t(d.iso, short(d.iso))} · ${esc(d.label)}${d.next ? ' <span class="badge badge-next">Next</span>' : ""}${d.past ? ` <span class="badge badge-past">${d.kind === "deadline" ? "Closed" : "Done"}</span>` : ""}</span></li>`).join("")}</ul>` : ""}
      </div>`;
    };
    return `
      <ul class="cal-legend" aria-label="Legend">
        ${Object.entries(KIND_LABEL).map(([k, l]) => `<li class="ev-${k}"><span class="dot" aria-hidden="true"></span>${l}</li>`).join("")}
      </ul>
      <div class="cal-grid">${Array.from({ length: 9 }, (_, m) => month(m)).join("")}</div>`;
  };

  /* Accessible auto-rotating carousel (WAI-ARIA APG pattern): pauses on hover/focus, has a pause button, no autoplay with reduced motion. */
  const carousel = (id, label, slugs, eager = false) => `
    <section class="carousel" id="${id}" aria-roledescription="carousel" aria-label="${esc(label)}">
      <div class="car-track" aria-live="off">
        ${slugs.map((s, i) => { const p = SLIDES[s]; return `
        <div class="car-slide${i === 0 ? " is-active" : ""}" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${slugs.length}"${i ? " hidden" : ""}>
          <img src="assets/img/slides/${s}-1600.webp" srcset="assets/img/slides/${s}-800.webp 800w, assets/img/slides/${s}-1600.webp 1600w" sizes="(max-width: 1150px) 100vw, 1120px" width="1600" height="700" alt="${esc(p.alt)}" ${i === 0 && eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
          <div class="car-caption"><span class="car-cap">${esc(p.caption)}</span></div>
        </div>`; }).join("")}
      </div>
      <div class="car-ui">
        <button class="car-play" type="button" aria-label="Pause the slide show">${icon("pause")}</button>
        <div class="car-dots">${slugs.map((s, i) => `<button type="button" aria-label="Show photo ${i + 1}: ${esc(SLIDES[s].caption)}"${i === 0 ? ' aria-current="true"' : ""}></button>`).join("")}</div>
      </div>
      <button class="car-arrow car-prev" type="button" aria-label="Previous photo">${icon("chevL")}</button>
      <button class="car-arrow car-next" type="button" aria-label="Next photo">${icon("chevR")}</button>
    </section>`;

  const carouselTimers = [];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const wireCarousels = () => {
    carouselTimers.splice(0).forEach(clearInterval);
    document.querySelectorAll(".carousel").forEach((root) => {
      const slides = [...root.querySelectorAll(".car-slide")];
      const dots = [...root.querySelectorAll(".car-dots button")];
      const track = root.querySelector(".car-track");
      const playBtn = root.querySelector(".car-play");
      let i = 0;
      let playing = !reduceMotion.matches;
      let hold = false; // pointer over or focus inside
      const go = (n) => {
        const prev = slides[i];
        i = (n + slides.length) % slides.length;
        const cur = slides[i];
        if (prev === cur) return;
        cur.hidden = false;
        cur.querySelector("img").loading = "eager";
        void cur.offsetWidth;
        cur.classList.add("is-active");
        prev.classList.remove("is-active");
        setTimeout(() => { if (!prev.classList.contains("is-active")) prev.hidden = true; }, 700);
        dots.forEach((d, k) => (k === i ? d.setAttribute("aria-current", "true") : d.removeAttribute("aria-current")));
        slides[(i + 1) % slides.length].querySelector("img").loading = "eager"; // warm up the next photo
      };
      const setPlaying = (on) => {
        playing = on;
        playBtn.innerHTML = icon(on ? "pause" : "play");
        playBtn.setAttribute("aria-label", on ? "Pause the slide show" : "Play the slide show");
        track.setAttribute("aria-live", on ? "off" : "polite");
      };
      setPlaying(playing);
      root.querySelector(".car-prev").addEventListener("click", () => go(i - 1));
      root.querySelector(".car-next").addEventListener("click", () => go(i + 1));
      dots.forEach((d, k) => d.addEventListener("click", () => go(k)));
      playBtn.addEventListener("click", () => setPlaying(!playing));
      root.addEventListener("pointerenter", () => { hold = true; });
      root.addEventListener("pointerleave", () => { hold = false; });
      root.addEventListener("focusin", () => { hold = true; });
      root.addEventListener("focusout", (e) => { if (!root.contains(e.relatedTarget)) hold = false; });
      let startX = null;
      track.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
      track.addEventListener("touchend", (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
        startX = null;
      });
      slides[1]?.querySelector("img").setAttribute("loading", "eager");
      carouselTimers.push(setInterval(() => {
        if (playing && !hold && !document.hidden && root.offsetParent !== null) go(i + 1);
      }, 6000));
    });
  };

  /* ---------------- Views (one window each, same order as the top menu) ---------------- */
  const VIEWS = [
    { id: "home", label: "Welcome", title: "Welcome", render: () => {
      const st = timelineState();
      return `
      <h1 class="visually-hidden" tabindex="-1">Welcome to ICMFM XXII</h1>
      <div class="hero">
        ${carousel("car-home", "Photos of Gijón", ["san-lorenzo-anochecer", "cimadevilla-aerea", "puerto-atardecer", "gijon-picos-nevados", "san-pedro-olas", "santa-catalina-acantilado", "san-lorenzo-ocaso", "elogio-cielo", "panorama-atardecer"], true)}
        <div class="hero-bar">
          <div>
            <p class="cd-label" id="cdLabel">The colloquium opens in</p>
            <div class="countdown" id="countdown" role="group" aria-labelledby="cdLabel"></div>
          </div>
          <div class="btn-row">
            <a class="btn btn-light" href="#/submissions/abstract">${icon("upload")}Submit an abstract</a>
            <a class="btn btn-light" href="#/dates">${icon("calendar")}Important dates</a>
          </div>
        </div>
      </div>

      <div class="card home-grid">
        <div class="home-main">
          <section aria-labelledby="h-welcome">
            <h2 id="h-welcome">Welcome</h2>
            <div class="prose">
              <p>Fatigue damage is one of the most important types of damage affecting structural materials in industrial service, and it can end in sudden, unexpected fracture. Since metal alloys remain the materials of choice for the most heavily loaded components and structures, every aspect of fatigue keeps the attention of scientists, engineers and designers.</p>
              <p>The <strong>${esc(CONF.name)}</strong> encourages the exchange of knowledge and experience between the communities working on basic and applied research on the fatigue of metals, from microscopic, analytical, simulation and application points of view.</p>
              <p>Eleven years after ICMFM XVIII, the colloquium returns to Gijón, on the Cantabrian coast of northern Spain, on <strong>${tRange("2027-09-08", "2027-09-10")}</strong>, at the ${esc(CONF.venue)}, right on San Lorenzo beach.</p>
            </div>
          </section>
          <section aria-labelledby="h-topics">
            <h2 id="h-topics">Topics of the conference</h2>
            <p>Contributions are welcome on, but not limited to, the following topics:</p>
            <ul class="topics">${TOPICS.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          </section>
          <section aria-labelledby="h-proc">
            <h2 id="h-proc">Proceedings and journal publication</h2>
            <p>Accepted and reviewed papers will be published in an open-access proceedings volume. Authors of selected papers will be invited to submit extended versions to special issues of indexed international journals on fatigue, fracture and structural integrity. <a href="#/submissions/publication">More about publication</a>.</p>
          </section>
        </div>
        <aside class="aside" aria-label="Key information">
          <section aria-labelledby="h-kd">
            <h2 id="h-kd">Important dates</h2>
            <ul class="mini-dates">
              ${st.filter((d) => d.key).map((d) => `<li class="${d.past ? "is-past" : ""} ${d.next ? "is-next" : ""}">${d.end ? tRange(d.iso, d.end) : t(d.iso)}${d.next ? ' <span class="badge badge-next">Next</span>' : ""}${d.past ? '<span class="visually-hidden"> (closed)</span>' : ""}<span>${esc(d.label)}</span></li>`).join("")}
            </ul>
            <a href="#/dates">All dates</a>
          </section>
          <section aria-labelledby="h-cu">
            <h2 id="h-cu">Contact us</h2>
            <p>Conference Secretariat<br><a href="mailto:${CONF.email}">${esc(CONF.email)}</a></p>
            <p class="small muted">Polytechnic School of Engineering of Gijón, Campus de Viesques, 33203 Gijón (Spain)</p>
          </section>
          <section aria-labelledby="h-lang">
            <h2 id="h-lang">Conference language</h2>
            <p>The official language of the colloquium is English. All abstracts, papers, presentations and posters must be in English.</p>
          </section>
        </aside>
      </div>

      <section class="card" aria-labelledby="h-history">
        <h2 class="card-title" id="h-history">A colloquium with history</h2>
        <p class="prose">A founding colloquium on the mechanical fatigue of metals was held in Brno in 1968. It was followed by the numbered series: twelve colloquia held every two years from 1972 until 1994 (XII, Miskolc, Hungary). After a twelve-year break the series restarted in 2006 and opened to participants from every country interested in the fatigue of metallic materials. In 2027 it returns to Gijón, eleven years after ICMFM XVIII.</p>
        <ol class="history-timeline">
          ${HISTORY.map((item) => `
          <li class="ht-item${item.current ? " is-current" : ""}${item.tag && !item.current ? " is-gijon" : ""}${item.gapAfter ? " has-gap" : ""}">
            <span class="ht-dot" aria-hidden="true"></span>
            <span class="ht-year">${esc(item.year)}</span>
            <span class="ht-body">
              <strong class="ht-ed">${esc(item.ed)}</strong>
              <span class="ht-place">${esc(item.place)}</span>
              ${item.tag ? `<span class="badge ${item.current ? "badge-current" : "badge-next"}">${esc(item.tag)}</span>` : ""}
            </span>
          </li>${item.gapAfter ? `<li class="ht-gap" aria-label="${esc(item.gapAfter)}"><span>${esc(item.gapAfter)}</span></li>` : ""}`).join("")}
        </ol>
      </section>

      <section class="card support-card" aria-labelledby="h-support">
        <div class="support-head">
          <div>
            <h2 class="card-title" id="h-support">Organised &amp; supported by</h2>
            <p class="small muted">Hosted in Gijón by the University of Oviedo (Polytechnic School of Engineering of Gijón) in collaboration with international partner universities.</p>
          </div>
          <a class="btn btn-soft" href="${mailto(CONF.short + " – Institutional support & sponsorship")}">${icon("mail")}Institutional support &amp; sponsorship</a>
        </div>
        <div class="partner-strip" role="group" aria-label="Organising institutions">
          <div class="partner-chip"><strong>University of Oviedo</strong><span>Polytechnic School of Engineering of Gijón</span></div>
          <div class="partner-chip"><strong>Gijón · Asturias</strong><span>Host city · Hotel Abba Playa Gijón</span></div>
        </div>
      </section>`;
    } },

    { id: "organization", label: "Organisation", title: "Organisation", render: () => `
      ${pageHead("Organisation")}
      <div class="grid grid-2">
        <div class="card">
          <h2 class="card-title">Organising Committee</h2>
          <p class="role-label">Chairs</p>
          ${people(CHAIRS, "one")}
          <p class="role-label">International collaborators</p>
          ${people(COLLABORATORS, "one")}
        </div>
        <div class="card">
          <h2 class="card-title">Scientific Committee</h2>
          ${notice("The International Scientific Committee will be announced soon.")}
          <p>The committee will bring together researchers on the fatigue of metals from several countries and will be responsible for the peer review of abstracts and papers.</p>
        </div>
      </div>` },

    { id: "dates", label: "Important dates", title: "Important dates", render: () => `
      ${pageHead("Important dates", "All deadlines close at 23:59 Madrid time (CET in winter, CEST in summer) on the date shown.")}
      <div class="card">
        ${calendar()}
        <div class="btn-row"><a class="btn btn-soft" href="assets/icmfm-xxii-dates.ics" download>${icon("download")}Add the colloquium to your calendar (.ics)</a></div>
      </div>` },

    { id: "programme", label: "Programme", title: "Programme", tabs: true, render: () => `
      ${pageHead("Programme")}
      ${tabs("programme", "Programme sections", [
        { id: "overview", label: "Overview", html: `
          <div class="card">
            ${notice(`The detailed schedule will be published by ${t("2027-07-15")}.`)}
            <div class="table-wrap" role="region" aria-labelledby="sched-cap" tabindex="0"><table><caption id="sched-cap" class="visually-hidden">Tentative outline of the three days</caption><thead><tr><th scope="col">Day</th><th scope="col">Outline (tentative)</th></tr></thead><tbody>
            <tr><th scope="row">${t("2027-09-08", "Wed 8 Sep")}</th><td>Registration · Opening · Plenary lecture · Technical sessions · Welcome reception</td></tr>
            <tr><th scope="row">${t("2027-09-09", "Thu 9 Sep")}</th><td>Plenary lecture · Technical and special sessions · Posters · Conference dinner</td></tr>
            <tr><th scope="row">${t("2027-09-10", "Fri 10 Sep")}</th><td>Plenary lecture · Technical sessions · Closing ceremony</td></tr>
            </tbody></table></div>
          </div>` },
        { id: "plenary", label: "Plenary lectures", html: `
          <div class="card">${notice("Plenary speakers will be announced in spring 2027.")}<p class="prose">Each day of the colloquium opens with a plenary lecture by an internationally recognised expert in the fatigue of metals.</p></div>` },
        { id: "special", label: "Special sessions", html: `
          <div class="card prose">
            <p>Proposals for special sessions on emerging or focused topics are welcome. A proposal should include a title, a short description (max. 300 words) and the names and affiliations of the organisers.</p>
            <p>Deadline for proposals: <strong>${t("2027-01-31")}</strong>.</p>
            <a class="btn btn-soft" href="${mailto(CONF.short + " – Special session proposal")}">${icon("mail")}Propose a special session</a>
          </div>` },
      ])}` },

    { id: "submissions", label: "Registration & submissions", title: "Registration and submissions", tabs: true, render: () => `
      ${pageHead("Registration &amp; submissions")}
      ${tabs("submissions", "Registration and submission sections", [
        { id: "registration", label: "Registration", html: `
          <div class="card">
            ${notice(`Online registration opens on ${t("2027-02-01")}. Fees will be published here before then. The early-bird rate applies until ${t("2027-05-15")}.`)}
            <div class="table-wrap" role="region" aria-labelledby="fees-cap" tabindex="0"><table><caption id="fees-cap" class="visually-hidden">Registration fees</caption>
              <thead><tr><th scope="col">Category</th><th scope="col">Early bird*</th><th scope="col">Regular</th><th scope="col">Includes</th></tr></thead><tbody>
              <tr><th scope="row">Participant</th><td>TBA</td><td>TBA</td><td>All sessions, proceedings, coffee breaks, lunches, welcome reception and conference dinner</td></tr>
              <tr><th scope="row">Student**</th><td>TBA</td><td>TBA</td><td>As participant</td></tr>
              <tr><th scope="row">Accompanying person</th><td>TBA</td><td>TBA</td><td>Welcome reception, conference dinner and social programme</td></tr>
            </tbody></table></div>
            <p class="small muted" style="margin-top:10px">* Until ${t("2027-05-15")}. ** Proof of student status required. TBA: to be announced.</p>
            <p>Need an invoice, an institutional payment or an invitation letter for your visa? <a href="${mailto(CONF.short + " – Registration enquiry")}">Contact the secretariat</a>.</p>
          </div>` },
        { id: "abstract", label: "Abstract submission", html: `
          <div class="card">
            ${notice(`The call for abstracts opens on ${t("2027-01-10")}. The official abstract and paper templates (Word and LaTeX) will be available here from that date.`)}
            <ol class="steps">
              <li><strong>Prepare</strong> a one-page abstract in English using the official template.</li>
              <li><strong>Export</strong> it as PDF and name the file <code>ICMFM22_Surname_Abstract.pdf</code>.</li>
              <li><strong>Send</strong> it to <a href="${mailto("Abstract ICMFM XXII")}">${esc(CONF.email)}</a> with the subject “Abstract ICMFM XXII” by ${t("2027-02-28")}.</li>
              <li><strong>Receive</strong> a confirmation of receipt and, by ${t("2027-03-31")}, the notification of acceptance.</li>
            </ol>
            <div class="btn-row"><a class="btn btn-primary" href="${mailto("Abstract ICMFM XXII")}">${icon("mail")}Email your abstract</a></div>
          </div>` },
        { id: "paper", label: "Full paper (optional)", html: `
          <div class="card">
            <p class="prose">Authors of accepted abstracts may submit a full paper of up to 8 pages using the official paper template.</p>
            <ol class="steps">
              <li>Prepare your manuscript with the paper template (8-page limit).</li>
              <li>Send it as PDF to <a href="${mailto("Paper ICMFM XXII")}">${esc(CONF.email)}</a> with the subject “Paper ICMFM XXII”.</li>
              <li>Deadline: ${t("2027-05-31")}. Papers are peer reviewed by the Scientific Committee.</li>
            </ol>
          </div>` },
        { id: "publication", label: "Publication", html: `
          <div class="grid grid-2">
            <div class="card">${cardHead("book", "Proceedings")}<p>Accepted and reviewed papers will be published in an open-access proceedings volume. The publisher will be announced.</p></div>
            <div class="card">${cardHead("globe", "Journal publication of selected papers")}<p>Authors of selected papers will be invited to submit extended versions to special issues of indexed international journals on fatigue, fracture and structural integrity.</p></div>
          </div>` },
      ])}` },

    { id: "venue", label: "Venue & Gijón", title: "Venue and Gijón", tabs: true, render: () => `
      ${pageHead("Venue &amp; Gijón", "The colloquium takes place at the Hotel Abba Playa Gijón, on the seafront of San Lorenzo beach.")}
      ${tabs("venue", "Venue and Gijón sections", [
        { id: "gijon", label: "Gijón & the venue", html: `
          ${carousel("car-venue", "Photos of Gijón", ["san-lorenzo-ocaso", "cimadevilla-aerea", "puerto-dorado", "santa-catalina-bahia", "san-pedro-olas", "atardecer-san-lorenzo", "muro-noche", "elogio", "laboral-torre"])}
          <div class="grid grid-2">
            <div class="card prose">
              <h2 class="card-title">Gijón, Asturias</h2>
              <p>Gijón is a coastal city of about 270,000 people on the Cantabrian Sea, in northern Spain. The colloquium is organised by the Polytechnic School of Engineering of Gijón (University of Oviedo) and held at the <strong>${esc(CONF.venue)}</strong>, at the eastern end of San Lorenzo beach, beside Isabel la Católica park.</p>
              <p>The city centre, the old quarter of Cimadevilla and the marina are all within walking distance along the seafront promenade. City buses (EMTUSA) cover the rest of the city.</p>
              <dl class="city-facts">
                <div><dt>September weather</dt><dd>Mild, around 19–22 °C</dd></div>
                <div><dt>Venue to old town</dt><dd>About 20 min on foot</dd></div>
                <div><dt>Nature</dt><dd>A third of Asturias is protected land</dd></div>
              </dl>
            </div>
            <div class="card">
              <h2 class="card-title">Venue location</h2>
              <div class="map-box" id="mapBox">
                <div>
                  <p>The interactive map is provided by OpenStreetMap and loads only when you ask for it.</p>
                  <button class="btn btn-soft" type="button" id="loadMap">${icon("pin")}Show interactive map</button>
                </div>
              </div>
              <p class="small muted" style="margin-top:10px">${esc(CONF.venue)}, ${esc(CONF.venueAddress)} · ${ext(CONF.mapLink, "Open in OpenStreetMap")} · ${ext(CONF.venueWeb, "Hotel website")}</p>
            </div>
          </div>

          <section class="section" aria-labelledby="h-discover">
            <h2 class="section-title" id="h-discover">Discover Gijón</h2>
            <div class="grid grid-2 city-grid">
              ${GIJON_HIGHLIGHTS.map((item) => {
                const s = SLIDES[item.slug];
                return `
              <article class="card city-card">
                <figure class="city-photo">
                  <img src="assets/img/slides/${item.slug}-800.webp" srcset="assets/img/slides/${item.slug}-800.webp 800w, assets/img/slides/${item.slug}-1600.webp 1600w" sizes="(max-width: 860px) 100vw, 540px" width="800" height="350" alt="${esc(s.alt)}" loading="lazy" decoding="async">
                </figure>
                <div class="city-body">
                  <p class="role-label">${esc(item.kicker)}</p>
                  <h3 class="card-title">${esc(item.title)}</h3>
                  <p>${esc(item.text)}</p>
                </div>
              </article>`;
              }).join("")}
            </div>
          </section>

          <section class="card section" aria-labelledby="h-asturias">
            <h2 class="card-title" id="h-asturias">Stay a few more days in Asturias</h2>
            <p class="prose">If you are travelling with company or can stay longer, Gijón is a good base for the rest of Asturias: the <strong>Picos de Europa National Park</strong> and the sanctuary of <strong>Covadonga</strong> (about 1 h 15 min by car), the Pre-Romanesque churches of <strong>Oviedo</strong>, a UNESCO World Heritage Site (30 min), and fishing villages such as Cudillero and Lastres along the coast.</p>
            <div class="btn-row">
              <a class="btn btn-primary" href="#/asturias">${icon("pin")}Discover Asturias</a>
              <a class="btn btn-soft" href="https://www.visitagijon.es/en/" target="_blank" rel="noopener">${icon("globe")}Visit Gijón (official tourism site)<span class="visually-hidden"> (opens in a new tab)</span></a>
              <a class="btn btn-soft" href="https://www.turismoasturias.es/en/home" target="_blank" rel="noopener">${icon("globe")}Asturias Tourism<span class="visually-hidden"> (opens in a new tab)</span></a>
            </div>
          </section>` },
        { id: "travel", label: "How to reach Gijón", html: `
          <div class="grid grid-2">
            <div class="card">${cardHead("plane", "By plane")}<p><strong>Asturias Airport (OVD)</strong> is about 40 km from Gijón, with daily flights to Madrid and Barcelona and connections to other Spanish and European cities; check current routes at ${ext("https://www.aena.es/en/asturias.html", "aena.es")}. ALSA buses link the airport with Gijón bus station in about 45 minutes.</p><p>Alternative airports: Santander (≈ 190 km), Bilbao (≈ 300 km), A Coruña (≈ 290 km) and Santiago de Compostela (≈ 330 km), all connected to Gijón by bus.</p></div>
            <div class="card">${cardHead("train", "By train")}<p>Since the opening of the Pajares high-speed bypass, trains connect Madrid with Gijón in about 4 hours. Timetables and tickets at ${ext("https://www.renfe.com", "renfe.com")}.</p></div>
            <div class="card">${cardHead("bus", "By bus")}<p>ALSA runs direct coaches to Gijón from Madrid, Bilbao, Santander, A Coruña, Santiago and many other cities: ${ext("https://www.alsa.com", "alsa.com")}.</p><p>Within Gijón, EMTUSA city buses stop on the seafront next to the venue: ${ext("https://www.emtusagijon.es", "emtusagijon.es")}.</p></div>
            <div class="card">${cardHead("ship", "By ferry")}<p>From the UK, ferries sail from Portsmouth and Plymouth to Santander, about two hours by road from Gijón.</p></div>
          </div>` },
      ])}` },

    { id: "asturias", label: "Discover Asturias", title: "Discover Asturias", render: () => `
      <h1 class="visually-hidden" tabindex="-1">Discover Asturias</h1>
      <div class="hero hero-asturias">
        ${carousel("car-asturias", "Photos of Asturias", ["ast-lago-ercina", "ast-silencio", "ast-cudillero", "ast-picos-sotres", "ast-covadonga", "ast-naranco", "ast-gulpiyuri"], true)}
        <div class="hero-bar">
          <div>
            <p class="hero-kicker">Asturias, Natural Paradise</p>
            <p class="hero-title">Mountains, sea and a thousand years of history</p>
          </div>
        </div>
      </div>

      <div class="card asturias-intro">
        <div class="prose">
          <p class="lead">Asturias, on the green north coast of Spain, packs high mountains, wild beaches, Pre-Romanesque monuments and a lively food culture into a small region. Almost everything is within an hour or so of Gijón.</p>
        </div>
        <dl class="ast-facts">
          <div><dt>Spain's first national park</dt><dd>Picos de Europa, 1918</dd></div>
          <div><dt>UNESCO World Heritage</dt><dd>Pre-Romanesque monuments of Oviedo and the Kingdom of Asturias</dd></div>
          <div><dt>Intangible Cultural Heritage</dt><dd>Asturian cider culture (UNESCO, 2024)</dd></div>
          <div><dt>Protected land</dt><dd>About a third of the region</dd></div>
        </dl>
      </div>

      <section class="section" aria-labelledby="h-ast-places">
        <h2 class="section-title" id="h-ast-places">Places to discover</h2>
        <div class="grid grid-3 city-grid ast-grid">
          ${ASTURIAS.map((item) => {
            const s = SLIDES[item.slug];
            return `
          <article class="card city-card">
            <figure class="city-photo">
              <img src="assets/img/slides/${item.slug}-800.webp" srcset="assets/img/slides/${item.slug}-800.webp 800w, assets/img/slides/${item.slug}-1600.webp 1600w" sizes="(max-width: 860px) 100vw, 360px" width="800" height="350" alt="${esc(s.alt)}" loading="lazy" decoding="async">
            </figure>
            <div class="city-body">
              <p class="role-label">${esc(item.kicker)}</p>
              <h3 class="card-title">${esc(item.title)}</h3>
              <p>${esc(item.text)}</p>
            </div>
          </article>`;
          }).join("")}
        </div>
      </section>

      <section class="card section" aria-labelledby="h-ast-plan">
        <h2 class="card-title" id="h-ast-plan">Plan a longer stay</h2>
        <p class="prose">September is a good month to visit: the weather is still mild, the summer crowds are gone and the mountain trails are open. Accompanying persons can enjoy the region during the colloquium, and the secretariat can suggest day trips from Gijón.</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="https://www.turismoasturias.es/en/home" target="_blank" rel="noopener">${icon("globe")}Asturias Tourism (official site)<span class="visually-hidden"> (opens in a new tab)</span></a>
          <a class="btn btn-soft" href="https://www.visitagijon.es/en/" target="_blank" rel="noopener">${icon("globe")}Visit Gijón<span class="visually-hidden"> (opens in a new tab)</span></a>
          <a class="btn btn-soft" href="#/venue/travel">${icon("plane")}How to reach Gijón</a>
        </div>
      </section>` },

    { id: "accommodation", label: "Accommodation", title: "Accommodation", render: () => `
      ${pageHead("Accommodation", "September is still high season on the coast, so we recommend booking early. Any preferential rates agreed with hotels will be announced here.")}
      <div class="card">
        <ul class="hotels">
          ${HOTELS.map(([n, d]) => `<li><span><span class="p-name">${esc(n)}</span><span class="p-aff">${esc(d)}</span></span>${ext(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(n + ", Gijón, Spain")}`, "View on map", ` ${esc(n)}`)}</li>`).join("")}
        </ul>
        <p class="small muted" style="margin-top:16px">The list is for guidance only and is not an endorsement. More options: ${ext("https://www.visitagijon.es/en/", "Visit Gijón")}.</p>
      </div>` },

    { id: "contact", label: "Contact", title: "Contact", render: () => `
      ${pageHead("Contact")}
      <div class="grid grid-2">
        <div class="card">
          ${cardHead("mail", "Conference Secretariat")}
          <p class="copy"><a href="mailto:${CONF.email}">${esc(CONF.email)}</a><button class="copy-btn" type="button" data-copy="${esc(CONF.email)}">Copy address</button></p>
          <p class="visually-hidden" role="status" id="copyStatus"></p>
          <p class="small muted" style="margin-bottom:4px">Postal address</p>
          <address style="font-style:normal">${CONF.address.map(esc).join("<br>")}</address>
        </div>
        <div class="card">
          <h2 class="card-title">Quick links</h2>
          <ul>
            <li><a href="${mailto("Abstract ICMFM XXII")}">Send an abstract</a></li>
            <li><a href="${mailto(CONF.short + " – Special session proposal")}">Propose a special session</a></li>
            <li><a href="${mailto(CONF.short + " – Sponsorship")}">Sponsorship and exhibition</a></li>
            <li><a href="#/legal">Legal notice, privacy and image credits</a></li>
          </ul>
        </div>
      </div>` },
  ];

  const EXTRA = {
    legal: { id: "legal", label: "Legal notice & image credits", title: "Legal notice, privacy and image credits", render: () => `
      ${pageHead("Legal notice, privacy &amp; image credits")}
      <div class="card prose">
        <h2 class="h3">Website owner</h2>
        <p>In accordance with Spanish Law 34/2002 (LSSI-CE), this website is published on behalf of the organising committee of ${esc(CONF.short)} by the University of Oviedo (Universidad de Oviedo), tax ID (CIF) ${esc(CONF.cif)}, Calle San Francisco 3, 33003 Oviedo, Spain. Contact: <a href="mailto:${CONF.email}">${esc(CONF.email)}</a>.</p>
        <h2 class="h3">Data protection</h2>
        <ul>
          <li><strong>Controller:</strong> University of Oviedo, through the ${esc(CONF.short)} organising committee. The University's Data Protection Officer can be contacted through the details published at ${ext("https://www.uniovi.es", "uniovi.es")}.</li>
          <li><strong>Purpose:</strong> managing abstract and paper submissions, registrations and enquiries sent by email, and publishing the programme and proceedings.</li>
          <li><strong>Legal basis:</strong> your consent and the performance of your registration (art. 6.1.a and 6.1.b GDPR); the University's public-interest mission in research dissemination (art. 6.1.e GDPR).</li>
          <li><strong>Recipients:</strong> the Scientific Committee (for peer review) and, for accepted papers, the proceedings publisher. No data is sold or used for marketing.</li>
          <li><strong>Retention:</strong> for the duration of the colloquium and as long as needed to meet legal and accounting obligations; published papers remain in the proceedings.</li>
          <li><strong>Your rights:</strong> access, rectification, erasure, restriction, portability and objection, by writing to the secretariat. You may also lodge a complaint with the Spanish Data Protection Agency (${ext("https://www.aepd.es", "AEPD")}).</li>
        </ul>
        <h2 class="h3">This website</h2>
        <p>The site uses no cookies, analytics, tracking or browser storage. Fonts and images are served from the site itself.</p>
        <p>The site is hosted on GitHub Pages (GitHub, Inc., USA), which processes visitors' IP addresses in its server logs for security purposes, under GitHub's privacy statement and the EU–US Data Privacy Framework. The interactive map (OpenStreetMap) and the hotel links (Google Maps) only contact those services if you click them.</p>
        <h2 class="h3">Image credits</h2>
        <ul>
          <li>Header background, Cimadevilla and the Santa Catalina headland: ${ext(SLIDES["cimadevilla-aerea"].page, "Torres05", " (photo page)")}, cropped and toned. ${ext(SLIDES["cimadevilla-aerea"].licenseUrl, "Licence CC BY-SA 4.0")}</li>
          ${Object.entries(SLIDES).filter(([k]) => USED.has(k)).map(([, p]) => `<li>${esc(p.caption)}: ${ext(p.page, `${esc(p.artist)}`, " (photo page)")}, cropped. ${ext(p.licenseUrl, `Licence ${esc(p.license)}`)}</li>`).join("")}
          <li>Social preview image (og-card.jpg): derived from “Cimadevilla” by FDV, CC BY-SA 3.0; the derivative is likewise offered under ${ext(PHOTOS.cimadevilla.license, "CC BY-SA 3.0")}.</li>
          <li>Map data © OpenStreetMap contributors, ${ext("https://opendatacommons.org/licenses/odbl/", "ODbL")}.</li>
        </ul>
      </div>` },
    notfound: { id: "notfound", label: "Not found", title: "Page not found", render: () => `
      ${pageHead("Page not found", "The address you followed does not match any page of the colloquium website.")}
      <div class="btn-row"><a class="btn btn-primary" href="#/home">${icon("home")}Go to the welcome page</a><a class="btn btn-soft" href="#/contact">${icon("mail")}Contact the secretariat</a></div>` },
  };

  /* Photos actually shown somewhere on the site (for the credits list). */
  const USED = new Set(["cimadevilla-aerea", ...GIJON_HIGHLIGHTS.map((x) => x.slug), ...ASTURIAS.map((x) => x.slug)]);
  VIEWS.forEach((v) => { if (v.id === "home" || v.id === "venue" || v.id === "asturias") { const html = v.render(); for (const m of html.matchAll(/slides\/([\w-]+)-1600\.webp/g)) USED.add(m[1]); } });

  /* ---------------- DOM refs ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const view = $("#view");
  const topnav = $("#topnav");
  const navList = $("#navList");
  const navOffset = () => (getComputedStyle(topnav).position === "sticky" ? topnav.offsetHeight : 0) + 8;
  let countdownTimer = null;

  /* ---------------- Single-row menu with a "More" overflow ---------------- */
  const navMore = $("#navMore");
  const moreBtn = $("#moreBtn");
  const moreList = $("#moreList");
  const navItems = [...navList.children];
  const setMore = (open, returnFocus = false) => {
    moreList.hidden = !open;
    moreBtn.setAttribute("aria-expanded", String(open));
    if (!open && returnFocus) moreBtn.focus();
  };
  const markMore = () => moreBtn.classList.toggle("is-current", !!moreList.querySelector('[aria-current="page"]'));
  // Put every item back in the bar, then move the last ones into "More" until the bar fits on one line.
  const fitNav = () => {
    const hadFocus = moreList.contains(document.activeElement);
    navItems.forEach((li) => navList.appendChild(li));
    navMore.hidden = true;
    if (navList.scrollWidth > navList.clientWidth + 1) {
      navMore.hidden = false;
      while (navList.children.length > 1 && navList.scrollWidth > navList.clientWidth + 1) moreList.prepend(navList.lastElementChild);
    }
    if (navMore.hidden || !moreList.children.length) { navMore.hidden = true; setMore(false, hadFocus); }
    markMore();
  };
  moreBtn.addEventListener("click", () => setMore(moreList.hidden));
  moreList.addEventListener("click", (e) => { if (e.target.closest("a")) setMore(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !moreList.hidden) setMore(false, true); });
  document.addEventListener("click", (e) => { if (!moreList.hidden && !navMore.contains(e.target)) setMore(false); });
  navMore.addEventListener("focusout", (e) => { if (!navMore.contains(e.relatedTarget) && e.relatedTarget) setMore(false); });
  new ResizeObserver(fitNav).observe(topnav);
  document.fonts?.ready.then(fitNav);

  /* Square off the menu bar once it sticks to the top of the viewport. */
  const onScroll = () => topnav.classList.toggle("is-stuck", topnav.getBoundingClientRect().top <= 0 && window.scrollY > 0);
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------------- Skip link ---------------- */
  $("#skipLink").addEventListener("click", (e) => {
    e.preventDefault();
    (view.querySelector("h1") || $("#main")).focus();
  });

  /* ---------------- Behaviours ---------------- */
  const startCountdown = () => {
    const el = $("#countdown");
    clearInterval(countdownTimer);
    if (!el) return;
    const label = $("#cdLabel");
    const start = new Date(CONF.start).getTime();
    const end = new Date(CONF.end).getTime();
    const tick = () => {
      const now = Date.now();
      if (now >= end) { label.hidden = true; el.innerHTML = '<p class="cd-msg">Thank you for joining ICMFM XXII in Gijón.</p>'; clearInterval(countdownTimer); return; }
      if (now >= start) { label.hidden = true; el.innerHTML = '<p class="cd-msg">Happening now at the Hotel Abba Playa Gijón.</p>'; return; }
      let s = Math.floor((start - now) / 1000);
      const d = Math.floor(s / 86400); s %= 86400;
      const h = Math.floor(s / 3600); s %= 3600;
      const m = Math.floor(s / 60);
      el.innerHTML = [[d, "day"], [h, "hour"], [m, "minute"]].map(([n, l]) => `<div><b>${n}</b><small>${l}${n === 1 ? "" : "s"}</small></div>`).join("");
    };
    tick();
    countdownTimer = setInterval(tick, 30000);
  };

  let selectTab = null; // set by wireTabs for the current window
  const wireTabs = (vId, initial) => {
    selectTab = null;
    const list = view.querySelector('[role="tablist"]');
    if (!list) return;
    const tabsEls = [...list.querySelectorAll('[role="tab"]')];
    const select = (tab, { focus = false, push = true } = {}) => {
      tabsEls.forEach((x) => {
        const on = x === tab;
        x.setAttribute("aria-selected", String(on));
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
      if (push) {
        const hash = tab === tabsEls[0] ? `#/${vId}` : `#/${vId}/${tab.dataset.tab}`;
        if (location.hash !== hash) history.replaceState(null, "", hash);
      }
    };
    list.addEventListener("click", (e) => {
      const tab = e.target.closest('[role="tab"]');
      if (tab) select(tab);
    });
    list.addEventListener("keydown", (e) => {
      const i = tabsEls.indexOf(document.activeElement);
      const map = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabsEls.length - 1 };
      if (i >= 0 && e.key in map) { e.preventDefault(); select(tabsEls[(map[e.key] + tabsEls.length) % tabsEls.length], { focus: true }); }
    });
    selectTab = (id) => select(tabsEls.find((x) => x.dataset.tab === id) || tabsEls[0], { push: false });
    selectTab(initial);
  };

  const wireExtras = () => {
    view.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
      const status = $("#copyStatus");
      status.textContent = "";
      let msg;
      try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = "Copied!"; msg = "Email address copied to the clipboard."; }
      catch { b.textContent = "Copy failed"; msg = "Could not copy the email address. Please select it manually."; }
      setTimeout(() => { status.textContent = msg; }, 50);
      setTimeout(() => { b.textContent = "Copy address"; }, 2500);
    }));
    const loadMap = $("#loadMap");
    if (loadMap) loadMap.addEventListener("click", () => {
      const box = $("#mapBox");
      box.innerHTML = `<iframe title="Map showing the location of the Hotel Abba Playa Gijón" src="${CONF.mapEmbed}" referrerpolicy="no-referrer"></iframe>`;
      box.querySelector("iframe").focus();
    });
  };

  /* ---------------- Router ---------------- */
  const parse = () => {
    const h = location.hash;
    if (!h || h === "#" || h === "#/") return { id: "home" };
    const m = h.match(/^#\/([\w-]+)(?:\/([\w-]+))?\/?$/);
    return m ? { id: m[1], sub: m[2] } : null;
  };

  let current = null;
  const render = (focus) => {
    let r = parse();
    if (!r) {
      if (current) return; // in-page anchor while a window is open
      history.replaceState(null, "", "#/home"); // first load with a non-route hash
      r = { id: "home" };
    }
    const idx = VIEWS.findIndex((v) => v.id === r.id);
    const v = idx >= 0 ? VIEWS[idx] : (EXTRA[r.id] || EXTRA.notfound);
    if (current === v.id && v.tabs) { // same window, only the tab changed
      if (selectTab) selectTab(r.sub);
      if (focus) {
        const list = view.querySelector('[role="tablist"]');
        const top = list.getBoundingClientRect().top + window.scrollY - navOffset();
        window.scrollTo({ top, behavior: "instant" });
        list.querySelector('[aria-selected="true"]').focus({ preventScroll: true });
      }
      return;
    }
    current = v.id;

    view.innerHTML = v.render();
    view.classList.remove("is-entering"); void view.offsetWidth; view.classList.add("is-entering");
    document.title = `${v.id === "home" ? "" : v.title + " · "}${CONF.short} · Gijón 2027`;
    navItems.forEach((li) => { const a = li.firstElementChild; a.dataset.id === v.id ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"); });
    markMore();
    setMore(false);

    if (v.id === "home") startCountdown(); else clearInterval(countdownTimer);
    wireTabs(v.id, r.sub);
    wireExtras();
    wireCarousels();
    if (focus) {
      // Bring the new window into view just below the sticky menu, without jumping above the masthead fold.
      const top = $("#main").getBoundingClientRect().top + window.scrollY - navOffset();
      if (window.scrollY > top) window.scrollTo({ top, behavior: "instant" });
      view.querySelector("h1")?.focus({ preventScroll: true });
    }
  };

  window.addEventListener("hashchange", () => render(true));
  render(false);
})();
