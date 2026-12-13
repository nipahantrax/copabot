/**
 * Structured Bolivian 9-department tourism, lodging, local business, and emergency directory.
 *
 * Designed as an extensible repository layer: each hotel, hostal, and local commerce
 * record carries `sponsored` and `partnerTag` metadata so future commercial alliances
 * and paid placements can rank naturally inside both the UI cards and CopaBot replies.
 */

export type Sector = "Andino" | "Valles" | "Oriente y Amazonía";

export type Attraction = {
  name: string;
  cost: string;
  tip: string;
  history: string;
  img: string;
};

export type LodgingPartner = {
  id: string;
  name: string;
  kind: "Hotel" | "Hostal" | "Eco-Lodge";
  tier: "Económico" | "Ejecutivo" | "Boutique";
  pricePerNightBs: number;
  zone: string;
  address: string;
  phone: string;
  amenities: string[];
  /** True when featured as a commercial partner slot in future ad placements. */
  sponsored?: boolean;
  partnerTag?: string;
};

export type BusinessPartner = {
  id: string;
  name: string;
  category: "Gastronomía" | "Tour Operador" | "Comercio" | "Salud";
  specialty: string;
  address: string;
  hours: string;
  priceRange: string;
  sponsored?: boolean;
  partnerTag?: string;
};

export type EmergencyDirectory = {
  police: string;
  ambulance: string;
  fire: string;
  childProtection: string;
  terminalName: string;
  terminalAddress: string;
  terminalPhone: string;
  localHospital: string;
};

export type DepartmentGuide = {
  city: string;
  department: string;
  sector: Sector;
  landmark: string;
  aliases: string[];
  intro: string;
  altitude: string;
  climate: string;
  languages: string;
  traditions: string;
  attractions: Attraction[];
  lodgings: LodgingPartner[];
  businesses: BusinessPartner[];
  emergencies: EmergencyDirectory;
  foodPerDay: number;
  lodgingPerNight: number;
  tips: string[];
};

const NATIONAL_EMERGENCY_BASE = {
  police: "110",
  ambulance: "165 / 168",
  fire: "119",
  childProtection: "156 (Defensoría de la Niñez)",
} as const;

export const BOLIVIA_DEPARTMENTS: DepartmentGuide[] = [
  {
    city: "La Paz",
    department: "La Paz",
    sector: "Andino",
    landmark: "Illimani · Teleférico",
    aliases: ["la paz", "lapaz", "lpz", "el alto", "illimani"],
    intro:
      "Sede de gobierno entre montañas andinas, famosa por su red de teleféricos y el imponente Illimani.",
    altitude: "3.640 m s. n. m.",
    climate: "Frío seco · 6 °C a 17 °C",
    languages: "Español, aymara y quechua",
    traditions: "Gran Poder (mayo-junio), Alasita (24 de enero) y cholas paceñas.",
    attractions: [
      {
        name: "Mi Teleférico",
        cost: "Bs. 3 por línea",
        tip: "La línea roja al atardecer tiene las mejores vistas.",
        history:
          "Inaugurado en 2014, es la red de teleféricos urbanos más grande del mundo, con más de 30 km de líneas que unen La Paz con El Alto.",
        img: "teleferico",
      },
      {
        name: "Valle de la Luna",
        cost: "Bs. 15",
        tip: "Ve temprano para evitar el sol fuerte.",
        history:
          "Formaciones de arcilla erosionadas durante siglos; su nombre lo puso el astronauta Neil Armstrong al compararlo con el paisaje lunar.",
        img: "lapaz-luna",
      },
      {
        name: "Calle Jaén",
        cost: "Bs. 20 (museos)",
        tip: "Varios museos en una sola cuadra colonial.",
        history:
          "Calle colonial del siglo XVIII donde vivió Pedro Domingo Murillo, héroe de la independencia paceña de 1809.",
        img: "lapaz-jaen",
      },
      {
        name: "Mercado de las Brujas",
        cost: "Gratis",
        tip: "Artesanías y amuletos andinos.",
        history:
          "Mercado tradicional donde las yatiris (curanderas aymaras) venden ofrendas para la Pachamama, tradición viva del mundo andino.",
        img: "lapaz-brujas",
      },
      {
        name: "Mirador Killi Killi",
        cost: "Gratis",
        tip: "Vista panorámica de toda la ciudad.",
        history:
          "Antiguo cerro sagrado aymara convertido en mirador; desde aquí se aprecia la geografía única de la ciudad hundida en un cañón.",
        img: "lapaz-killikilli",
      },
    ],
    lodgings: [
      {
        id: "lp-hotel-1",
        name: "Hostal Illimani Central",
        kind: "Hostal",
        tier: "Económico",
        pricePerNightBs: 110,
        zone: "Zona Terminal / Av. Perú",
        address: "Av. Montes esq. Uruguay #420 (a 3 cuadras de la Terminal)",
        phone: "(2) 228-4100 (ref.)",
        amenities: ["WiFi", "Ducha caliente 24h", "Mate de coca de bienvenida"],
        sponsored: true,
        partnerTag: "Espacio Aliado",
      },
      {
        id: "lp-hotel-2",
        name: "Hotel Mirador del Prado",
        kind: "Hotel",
        tier: "Ejecutivo",
        pricePerNightBs: 240,
        zone: "El Prado / Centro",
        address: "Av. 16 de Julio #1580, Centro",
        phone: "(2) 231-9200 (ref.)",
        amenities: ["Desayuno buffet", "Calefacción", "Traslado a Terminal"],
      },
    ],
    businesses: [
      {
        id: "lp-biz-1",
        name: "Cafetería Altiplano & Salteñas",
        category: "Gastronomía",
        specialty: "Salteñas paceñas, api morado con pastel y café de Yungas",
        address: "Calle Sagárnaga #214, Zona Rosario",
        hours: "07:00 – 20:30",
        priceRange: "Bs. 18 – 45",
        sponsored: true,
        partnerTag: "Comercio Recomendado",
      },
      {
        id: "lp-biz-2",
        name: "Andes Express Tours",
        category: "Tour Operador",
        specialty: "Salidas diarias a Tiwanaku, Chacaltaya y Valle de la Luna",
        address: "Calle Linares #185, Centro",
        hours: "08:00 – 19:00",
        priceRange: "Bs. 90 – 260",
      },
    ],
    emergencies: {
      ...NATIONAL_EMERGENCY_BASE,
      terminalName: "Terminal de Buses La Paz (Central)",
      terminalAddress: "Av. Perú esq. Av. Uruguay, Zona Challapampa",
      terminalPhone: "(2) 228-6061",
      localHospital: "Hospital de Clínicas · Av. Saavedra #2245, Miraflores",
    },
    foodPerDay: 60,
    lodgingPerNight: 120,
    tips: [
      "Aclimátate el primer día: camina despacio y toma mate de coca.",
      "El domingo hay feria en El Alto, una de las más grandes de Sudamérica.",
    ],
  },
  {
    city: "Cochabamba",
    department: "Cochabamba",
    sector: "Valles",
    landmark: "Cristo de la Concordia",
    aliases: ["cochabamba", "cbba", "cocha", "llacta"],
    intro: "La capital gastronómica de Bolivia, en un valle de clima templado y eterna primavera.",
    altitude: "2.558 m s. n. m.",
    climate: "Templado · 13 °C a 25 °C",
    languages: "Español y quechua",
    traditions:
      "Fiesta de la Virgen de Urkupiña en Quillacollo (agosto) y la cultura de la buena mesa.",
    attractions: [
      {
        name: "Cristo de la Concordia",
        cost: "Bs. 10 (teleférico)",
        tip: "Sube en teleférico o por las escalinatas.",
        history:
          "Inaugurado en 1994, mide 34,20 m y supera en altura al Cristo Redentor de Río de Janeiro; es el segundo cristo más alto de Sudamérica.",
        img: "cristo",
      },
      {
        name: "La Cancha",
        cost: "Gratis",
        tip: "Uno de los mercados más grandes del país.",
        history:
          "Mercado popular con décadas de historia donde converge el comercio del valle, el Chapare y el altiplano.",
        img: "cbba-cancha",
      },
      {
        name: "Palacio Portales",
        cost: "Bs. 20",
        tip: "Jardines hermosos, visita guiada incluida.",
        history:
          "Mansión del barón del estaño Simón I. Patiño, construida entre 1915 y 1927 con materiales traídos de Europa; nunca fue habitada.",
        img: "cbba-portales",
      },
      {
        name: "Laguna Alalay",
        cost: "Gratis",
        tip: "Paseo tranquilo para caminar o andar en bici.",
        history:
          "Laguna urbana recuperada tras años de contaminación, hoy refugio de aves migratorias y pulmón verde de la ciudad.",
        img: "cbba-alalay",
      },
      {
        name: "Parque Nacional Tunari",
        cost: "Bs. 30 aprox.",
        tip: "Senderismo con vistas espectaculares.",
        history:
          "Cordillera que protege las fuentes de agua del valle cochabambino; su cima supera los 5.000 m s. n. m.",
        img: "cbba-tunari",
      },
    ],
    lodgings: [
      {
        id: "cb-hotel-1",
        name: "Hostal Jardín del Valle",
        kind: "Hostal",
        tier: "Económico",
        pricePerNightBs: 95,
        zone: "Zona Terminal / Av. Ayacucho",
        address: "Av. Aroma #340 (a pasos de la Terminal)",
        phone: "(4) 425-7810 (ref.)",
        amenities: ["WiFi fibra", "Patio central", "Recepción 24h"],
        sponsored: true,
        partnerTag: "Espacio Aliado",
      },
      {
        id: "cb-hotel-2",
        name: "Hotel Boutique Cala Cala",
        kind: "Hotel",
        tier: "Boutique",
        pricePerNightBs: 260,
        zone: "Cala Cala / El Prado",
        address: "Av. Ballivián #710, El Prado",
        phone: "(4) 448-2190 (ref.)",
        amenities: ["Desayuno valluno", "Piscina temperada", "Estacionamiento"],
      },
    ],
    businesses: [
      {
        id: "cb-biz-1",
        name: "Quinta Tradición Llajta",
        category: "Gastronomía",
        specialty: "Pique macho, silpancho cochabambino y chicharrón de domingo",
        address: "Av. América Oeste #512, Zona Norte",
        hours: "11:30 – 22:00",
        priceRange: "Bs. 35 – 85",
        sponsored: true,
        partnerTag: "Comercio Recomendado",
      },
      {
        id: "cb-biz-2",
        name: "Farmacia y Óptica Terminal",
        category: "Salud",
        specialty: "Botiquín de viaje, hidratantes y atención continua",
        address: "Av. Ayacucho esq. Punata #112",
        hours: "07:00 – 23:00",
        priceRange: "Bs. 10 – 120",
      },
    ],
    emergencies: {
      ...NATIONAL_EMERGENCY_BASE,
      terminalName: "Terminal de Buses Cochabamba",
      terminalAddress: "Av. Ayacucho entre Punata y Aroma",
      terminalPhone: "(4) 422-0550",
      localHospital: "Hospital Clínico Viedma · Av. Aniceto Arce esq. Oquendo",
    },
    foodPerDay: 50,
    lodgingPerNight: 100,
    tips: [
      "No te vayas sin probar el silpancho, el pique macho y la chicha.",
      "El clima es agradable casi todo el año; lleva una chaqueta ligera para la noche.",
    ],
  },
  {
    city: "Santa Cruz",
    department: "Santa Cruz",
    sector: "Oriente y Amazonía",
    landmark: "Plaza 24 de Septiembre",
    aliases: ["santa cruz", "scz", "camba", "santa cruz de la sierra"],
    intro:
      "La ciudad más grande y dinámica de Bolivia, puerta del oriente tropical y la Chiquitanía.",
    altitude: "416 m s. n. m.",
    climate: "Cálido tropical · 22 °C a 33 °C",
    languages: "Español y guaraní; en la Chiquitanía se preservan lenguas chiquitanas",
    traditions:
      "Carnaval cruceño, misiones jesuíticas de la Chiquitanía (Patrimonio de la Humanidad) y la música barroca chiquitana.",
    attractions: [
      {
        name: "Plaza 24 de Septiembre",
        cost: "Gratis",
        tip: "El corazón de la ciudad, con la catedral al frente.",
        history:
          "Plaza fundacional de la ciudad; su nombre recuerda el levantamiento cruceño de 1810 contra el dominio español.",
        img: "scz-plaza",
      },
      {
        name: "Biocentro Güembé",
        cost: "Bs. 120 aprox.",
        tip: "Mariposario, piscinas y lagunas: día completo.",
        history:
          "Reserva ecológica privada con el mariposario más grande de Bolivia, creada para conservar el bosque tropical a las afueras de la ciudad.",
        img: "scz-guembe",
      },
      {
        name: "Lomas de Arena",
        cost: "Bs. 50 (tour)",
        tip: "Dunas de arena a minutos de la ciudad.",
        history:
          "Parque regional de dunas formadas por vientos del sur sobre antiguos cauces fluviales; se practica sandboard.",
        img: "scz-lomas",
      },
      {
        name: "Jardín Botánico",
        cost: "Bs. 20",
        tip: "Bosque chiquitano con senderos y miradores.",
        history:
          "Reserva de 186 hectáreas que protege el bosque seco chiquitano, uno de los ecosistemas más amenazados del país.",
        img: "scz-jardin",
      },
      {
        name: "Samaipata",
        cost: "Bs. 100-150",
        tip: "Fuerte ceremonial preincaico.",
        history:
          "El Fuerte de Samaipata es la mayor roca tallada del mundo, centro ceremonial de culturas mojeñas, incas y españoles; Patrimonio de la Humanidad desde 1998.",
        img: "scz-samaipata",
      },
    ],
    lodgings: [
      {
        id: "scz-hotel-1",
        name: "Hostal Palmeras Bimodal",
        kind: "Hostal",
        tier: "Económico",
        pricePerNightBs: 115,
        zone: "Av. Brasil / Terminal Bimodal",
        address: "Av. Brasil esq. 3er Anillo Interno #240",
        phone: "(3) 346-8800 (ref.)",
        amenities: ["Aire acondicionado", "WiFi", "Check-in flexible"],
        sponsored: true,
        partnerTag: "Espacio Aliado",
      },
      {
        id: "scz-hotel-2",
        name: "Hotel Equipetrol Suites",
        kind: "Hotel",
        tier: "Ejecutivo",
        pricePerNightBs: 310,
        zone: "Equipetrol",
        address: "Av. San Martín #195, Equipetrol",
        phone: "(3) 341-5520 (ref.)",
        amenities: ["Piscina", "A/C", "Desayuno tropical"],
      },
    ],
    businesses: [
      {
        id: "scz-biz-1",
        name: "Cabaña Típica Oriente",
        category: "Gastronomía",
        specialty: "Majadito batido, cuñapé, sonso y jugos de achachairú",
        address: "Av. Monseñor Rivero #318",
        hours: "08:00 – 22:30",
        priceRange: "Bs. 25 – 75",
        sponsored: true,
        partnerTag: "Comercio Recomendado",
      },
      {
        id: "scz-biz-2",
        name: "Chiquitania & Samaipata Expeditions",
        category: "Tour Operador",
        specialty: "Full day a Samaipata, Lomas de Arena y Misiones Jesuíticas",
        address: "Calle René Moreno #142, Casco Viejo",
        hours: "08:30 – 18:30",
        priceRange: "Bs. 120 – 380",
      },
    ],
    emergencies: {
      ...NATIONAL_EMERGENCY_BASE,
      terminalName: "Terminal Bimodal de Santa Cruz",
      terminalAddress: "Av. Intermodal entre Av. Brasil y Tres Pasos al Frente",
      terminalPhone: "(3) 348-8482",
      localHospital: "Hospital Universitario Japonés · 3er Anillo Externo, Av. Japón",
    },
    foodPerDay: 55,
    lodgingPerNight: 110,
    tips: [
      "Hace calor: hidrátate y usa protector solar.",
      "Prueba el majadito y la sopa de maní, platos típicos cruceños.",
    ],
  },
  {
    city: "Sucre",
    department: "Chuquisaca",
    sector: "Valles",
    landmark: "Ciudad blanca",
    aliases: ["sucre", "chuquisaca", "ciudad blanca"],
    intro:
      "La capital constitucional de Bolivia, Ciudad Patrimonio de la Humanidad de arquitectura blanca colonial.",
    altitude: "2.810 m s. n. m.",
    climate: "Templado soleado · 10 °C a 22 °C",
    languages: "Español y quechua",
    traditions:
      "Cuna de la independencia boliviana (1825), chocolate artesanal y la feria de Tarabuco.",
    attractions: [
      {
        name: "Casa de la Libertad",
        cost: "Bs. 15",
        tip: "La cuna de la independencia.",
        history:
          "En su Salón de la Independencia se firmó el Acta de Independencia de Bolivia el 6 de agosto de 1825.",
        img: "sucre-libertad",
      },
      {
        name: "Parque Cretácico",
        cost: "Bs. 30",
        tip: "La mayor huella de dinosaurios del mundo.",
        history:
          "Cal Orck'o conserva más de 5.000 huellas de dinosaurios de hace 68 millones de años en un muro calizo de 1,5 km.",
        img: "sucre-cretacico",
      },
      {
        name: "La Recoleta",
        cost: "Gratis",
        tip: "La mejor vista de la ciudad blanca.",
        history:
          "Convento franciscano fundado en 1601; su mirador de arcos blancos es la postal clásica de Sucre.",
        img: "sucre-recoleta",
      },
      {
        name: "Mercado Central",
        cost: "Gratis",
        tip: "Jugos y comida típica a buen precio.",
        history:
          "Mercado histórico donde se prueban las salteñas sucrenses y los jugos de frutas del valle.",
        img: "sucre-mercado",
      },
      {
        name: "Tarabuco",
        cost: "Bs. 20 (transporte)",
        tip: "Feria dominical famosa por sus tejidos.",
        history:
          "Pueblo yampara cuyos tejidos con figuras simbólicas son de los más finos de los Andes; en marzo se celebra el Pujllay, Patrimonio de la Humanidad.",
        img: "sucre-tarabuco",
      },
    ],
    lodgings: [
      {
        id: "ch-hotel-1",
        name: "Casona Colonial Plaza 25",
        kind: "Hotel",
        tier: "Boutique",
        pricePerNightBs: 195,
        zone: "Casco Viejo",
        address: "Calle Nicolás Ortiz #48 (media cuadra de Plaza 25 de Mayo)",
        phone: "(4) 645-3320 (ref.)",
        amenities: ["Patio colonial", "Desayuno con chocolate artesanal", "WiFi"],
        sponsored: true,
        partnerTag: "Espacio Aliado",
      },
      {
        id: "ch-hotel-2",
        name: "Hostal Recoleta Mirador",
        kind: "Hostal",
        tier: "Económico",
        pricePerNightBs: 85,
        zone: "La Recoleta",
        address: "Pasaje Iturricha #104",
        phone: "(4) 644-1190 (ref.)",
        amenities: ["Cocina compartida", "Terraza", "Agua caliente"],
      },
    ],
    businesses: [
      {
        id: "ch-biz-1",
        name: "Chocolatería Artesanal Charcas",
        category: "Comercio",
        specialty: "Bombones sucrenses rellenos de singani, quinua y maracuyá",
        address: "Calle Arenales #120, Centro",
        hours: "09:00 – 21:00",
        priceRange: "Bs. 20 – 95",
        sponsored: true,
        partnerTag: "Comercio Recomendado",
      },
    ],
    emergencies: {
      ...NATIONAL_EMERGENCY_BASE,
      terminalName: "Terminal de Buses de Sucre",
      terminalAddress: "Av. Ostria Gutiérrez s/n, Zona Villa Rosario",
      terminalPhone: "(4) 645-2029",
      localHospital: "Hospital Santa Bárbara · Calle Destacamento 130 #50",
    },
    foodPerDay: 45,
    lodgingPerNight: 90,
    tips: [
      "Camina el centro histórico: casi todo está cerca.",
      "Prueba el chocolate sucrense y las salteñas de la mañana.",
    ],
  },
  {
    city: "Potosí",
    department: "Potosí",
    sector: "Andino",
    landmark: "Cerro Rico",
    aliases: ["potosi", "potosí", "villa imperial", "uyuni"],
    intro:
      "La Villa Imperial junto al legendario Cerro Rico, una de las ciudades más altas del mundo.",
    altitude: "4.090 m s. n. m.",
    climate: "Frío andino · -2 °C a 14 °C",
    languages: "Español y quechua",
    traditions: "Cultura minera viva, la Ch'utillos (agosto) y la devoción al Tío de la mina.",
    attractions: [
      {
        name: "Cerro Rico",
        cost: "Bs. 100-150 (tour)",
        tip: "Visita guiada a una mina activa.",
        history:
          'Montaña de plata que financió al imperio español durante dos siglos; se estima que de sus vetas salió plata para "construir un puente hasta Madrid".',
        img: "cerro",
      },
      {
        name: "Casa Nacional de Moneda",
        cost: "Bs. 40",
        tip: "Uno de los museos más importantes de Sudamérica.",
        history:
          "Fundada en 1572, aquí se acuñaron las monedas de plata que circularon por todo el mundo; su maquinaria de madera original aún se conserva.",
        img: "pt-moneda",
      },
      {
        name: "Torre de la Compañía",
        cost: "Bs. 10",
        tip: "Mirador con vista al Cerro Rico.",
        history:
          "Torre jesuítica del siglo XVIII, uno de los ejemplos más elegantes del barroco mestizo andino.",
        img: "pt-torre",
      },
      {
        name: "Convento Santa Teresa",
        cost: "Bs. 30",
        tip: "Arte colonial impresionante.",
        history:
          "Convento carmelita de 1685, hoy museo de arte sacro con una de las pinacotecas coloniales más ricas de Bolivia.",
        img: "pt-teresa",
      },
      {
        name: "Centro histórico",
        cost: "Gratis",
        tip: "Se recorre a pie.",
        history:
          "Potosí fue en el siglo XVII una de las ciudades más grandes y ricas del mundo, con más habitantes que París o Londres.",
        img: "pt-centro",
      },
    ],
    lodgings: [
      {
        id: "pt-hotel-1",
        name: "Hostal Plata Real",
        kind: "Hostal",
        tier: "Económico",
        pricePerNightBs: 90,
        zone: "Centro Histórico",
        address: "Calle Hoyos #78, Centro",
        phone: "(2) 622-4150 (ref.)",
        amenities: ["Estufa eléctrica", "WiFi", "Guardaequipaje"],
        sponsored: true,
        partnerTag: "Espacio Aliado",
      },
    ],
    businesses: [
      {
        id: "pt-biz-1",
        name: "Fogón Minero & Kalapurka",
        category: "Gastronomía",
        specialty: "Kalapurka tradicional con piedra caliente y cazuela potosina",
        address: "Calle Quijarro #62, Centro",
        hours: "11:00 – 21:00",
        priceRange: "Bs. 25 – 60",
      },
    ],
    emergencies: {
      ...NATIONAL_EMERGENCY_BASE,
      terminalName: "Nueva Terminal de Buses Potosí",
      terminalAddress: "Av. Las Banderas, Zona Huachacalla",
      terminalPhone: "(2) 624-3122",
      localHospital: "Hospital Daniel Bracamonte · Av. Italia s/n",
    },
    foodPerDay: 40,
    lodgingPerNight: 80,
    tips: [
      "Hace frío todo el año: lleva ropa abrigada.",
      "La altura es fuerte: descansa el primer día y toma mate de coca.",
    ],
  },
  {
    city: "Oruro",
    department: "Oruro",
    sector: "Andino",
    landmark: "Capital del folklore",
    aliases: ["oruro", "folklore", "socavon", "sajama"],
    intro:
      "La capital del folklore de Bolivia, sede del Carnaval de Oruro, Obra Maestra del Patrimonio de la Humanidad.",
    altitude: "3.706 m s. n. m.",
    climate: "Frío seco altiplánico · 0 °C a 16 °C",
    languages: "Español, aymara y quechua",
    traditions:
      "Carnaval de Oruro (febrero), la diablada, la morenada y la devoción a la Virgen del Socavón.",
    attractions: [
      {
        name: "Santuario del Socavón",
        cost: "Gratis",
        tip: "Corazón del Carnaval.",
        history:
          "Santuario de la Virgen del Socavón, patrona de los mineros; cada Carnaval, decenas de miles de danzantes peregrinan hasta su altar.",
        img: "or-socavon",
      },
      {
        name: "Museo Etnográfico Minero",
        cost: "Bs. 15",
        tip: "Historia minera y de la diablada.",
        history:
          "Museo subterráneo en una galería minera real que muestra la vida del minero y el origen de la diablada.",
        img: "or-museo",
      },
      {
        name: "Virgen del Socavón (mirador)",
        cost: "Bs. 5",
        tip: "Mirador sobre toda la ciudad.",
        history:
          "Monumento de 45 m inaugurado en 2013 en el cerro Pie de Gallo, con capilla y vistas panorámicas.",
        img: "or-virgen",
      },
      {
        name: "Mercado Fermín López",
        cost: "Gratis",
        tip: "Comida altiplánica y trucha.",
        history:
          "Mercado tradicional famoso por sus puestos de comida típica: api con pastel, charque y trucha del altiplano.",
        img: "or-mercado",
      },
      {
        name: "Parque Nacional Sajama",
        cost: "Bs. 150-200",
        tip: "Nevado más alto de Bolivia y aguas termales.",
        history:
          "Primer parque nacional de Bolivia (1939); alberga el nevado Sajama (6.542 m), bosques de queñua más altos del mundo y termas naturales.",
        img: "or-sajama",
      },
    ],
    lodgings: [
      {
        id: "or-hotel-1",
        name: "Hotel Folklore Plaza",
        kind: "Hotel",
        tier: "Ejecutivo",
        pricePerNightBs: 145,
        zone: "Centro / Plaza 10 de Febrero",
        address: "Calle Adolfo Mier #310",
        phone: "(2) 525-4400 (ref.)",
        amenities: ["Calefacción", "Desayuno", "WiFi"],
        sponsored: true,
        partnerTag: "Espacio Aliado",
      },
    ],
    businesses: [
      {
        id: "or-biz-1",
        name: "Charquekan & Rostro Asado Don Tito",
        category: "Gastronomía",
        specialty: "Charquekan orureño con mote, huevo y queso altiplánico",
        address: "Calle Bolívar #490, Centro",
        hours: "10:00 – 21:00",
        priceRange: "Bs. 25 – 55",
      },
    ],
    emergencies: {
      ...NATIONAL_EMERGENCY_BASE,
      terminalName: "Terminal de Buses Hernando Siles",
      terminalAddress: "Av. Villarroel esq. Brasil",
      terminalPhone: "(2) 527-9535",
      localHospital: "Hospital General San Juan de Dios · Calle San Felipe s/n",
    },
    foodPerDay: 40,
    lodgingPerNight: 80,
    tips: [
      "En Carnaval (febrero) reserva con mucha anticipación: los precios suben.",
      "El clima es frío y seco; abrigo todo el año.",
    ],
  },
  {
    city: "Tarija",
    department: "Tarija",
    sector: "Valles",
    landmark: "San Roque · Ruta del Vino",
    aliases: ["tarija", "chapaco", "vino", "san jacinto"],
    intro:
      "La tierra chapaca de los valles del sur, famosa por sus viñedos de altura, su hospitalidad y su clima cálido.",
    altitude: "1.854 m s. n. m.",
    climate: "Templado cálido · 14 °C a 27 °C",
    languages: "Español",
    traditions: "Fiesta de San Roque (septiembre), Vendimia chapaca (marzo) y cueca tarijeña.",
    attractions: [
      {
        name: "Ruta del Vino",
        cost: "Bs. 50-100 (tour)",
        tip: "Bodegas con degustación.",
        history:
          "Tarija produce el 90% del vino boliviano; sus viñedos a más de 1.800 m s. n. m. son de los más altos del mundo, con tradición desde el siglo XVI.",
        img: "tj-vino",
      },
      {
        name: "Casa Dorada",
        cost: "Bs. 10",
        tip: "Mansión histórica en el centro.",
        history:
          "Residencia art déco de 1930 de la familia Navajas, símbolo de la época de esplendor tarijeño; hoy casa de la cultura.",
        img: "tj-casa",
      },
      {
        name: "Loma de San Juan",
        cost: "Gratis",
        tip: "Vista del valle de Tarija.",
        history:
          "Cerro donde se libró la batalla de la Tablada en 1817, gesta independentista recordada cada 15 de abril.",
        img: "tj-loma",
      },
      {
        name: "Represa de San Jacinto",
        cost: "Bs. 10 (bote)",
        tip: "Paseo en bote y restaurantes de pescado.",
        history:
          "Embalse construido en los años 70 para regar el valle; hoy es el paseo dominical favorito de los tarijeños.",
        img: "tj-represa",
      },
      {
        name: "Plaza Luis de Fuentes",
        cost: "Gratis",
        tip: "El centro social de la ciudad.",
        history:
          "Plaza principal desde la fundación de la ciudad en 1574 por Luis de Fuentes y Vargas, rodeada de naranjos y la catedral.",
        img: "tj-plaza",
      },
    ],
    lodgings: [
      {
        id: "tj-hotel-1",
        name: "Posada Viñedos del Sur",
        kind: "Hotel",
        tier: "Boutique",
        pricePerNightBs: 180,
        zone: "Centro / San Roque",
        address: "Calle General Trigo #312",
        phone: "(4) 664-7100 (ref.)",
        amenities: ["Cata de bienvenida", "Jardín con naranjos", "WiFi"],
        sponsored: true,
        partnerTag: "Espacio Aliado",
      },
    ],
    businesses: [
      {
        id: "tj-biz-1",
        name: "Bodega & Restaurante Valle Chapaco",
        category: "Gastronomía",
        specialty: "Saice tarijeño, cangrejitos en San Jacinto y vinos de altura",
        address: "Calle 15 de Abril #245",
        hours: "11:00 – 23:00",
        priceRange: "Bs. 30 – 90",
        sponsored: true,
        partnerTag: "Comercio Recomendado",
      },
    ],
    emergencies: {
      ...NATIONAL_EMERGENCY_BASE,
      terminalName: "Terminal de Buses Tarija",
      terminalAddress: "Av. Froilán Tejerina, Zona Torrecillas",
      terminalPhone: "(4) 663-6508",
      localHospital: "Hospital Regional San Juan de Dios · Calle Bolívar #142",
    },
    foodPerDay: 45,
    lodgingPerNight: 90,
    tips: [
      "Prueba el vino y el singani tarijeño directamente en las bodegas.",
      "En marzo está la vendimia: música, uva y fiesta chapaca.",
    ],
  },
  {
    city: "Trinidad",
    department: "Beni",
    sector: "Oriente y Amazonía",
    landmark: "Laguna Suárez · Río Mamoré",
    aliases: ["trinidad", "beni", "laguna suarez", "mamore", "moxos"],
    intro:
      "Capital del Beni, corazón de las pampas y selvas amazónicas de Moxos, famosa por su cultura hidráulica y sus ríos navegables.",
    altitude: "155 m s. n. m.",
    climate: "Tropical húmedo · 23 °C a 34 °C",
    languages: "Español, mojeño trinitario y mojeño ignaciano",
    traditions:
      "Chope Piesta Santísima Trinidad (mayo-junio), danza de los Macheteros y ganadería beniana.",
    attractions: [
      {
        name: "Laguna Suárez",
        cost: "Gratis",
        tip: "Ideal al atardecer para paseo en canoa y cena típica.",
        history:
          "Laguna artificial precolombina de origen moxeño a 5 km de Trinidad; hoy principal balneario y mirador natural beniano.",
        img: "beni-suarez",
      },
      {
        name: "Ríos Mamoré e Ibare",
        cost: "Bs. 60-120 (tour fluvial)",
        tip: "Avistamiento de bufeos (delfines rosados de río).",
        history:
          "Vías fluviales históricas que conectan la Amazonía boliviana, hábitat del bufeo boliviano y aves ribereñas.",
        img: "beni-mamore",
      },
      {
        name: "Cultura Moxos y Lomas",
        cost: "Bs. 20",
        tip: "Visita el Museo Etnoarqueológico Kenneth Lee.",
        history:
          "La civilización hidráulica de Moxos construyó miles de islas artificiales, canales y camellones agrícolas antes de la época colonial.",
        img: "beni-moxos",
      },
    ],
    lodgings: [
      {
        id: "bn-hotel-1",
        name: "Eco-Hotel Laguna del Beni",
        kind: "Eco-Lodge",
        tier: "Ejecutivo",
        pricePerNightBs: 165,
        zone: "Camino a Laguna Suárez",
        address: "Av. del Mar s/n, camino a Laguna Suárez km 2",
        phone: "(3) 462-3100 (ref.)",
        amenities: ["A/C", "Piscina", "Mosquiteros y WiFi"],
        sponsored: true,
        partnerTag: "Espacio Aliado",
      },
      {
        id: "bn-hotel-2",
        name: "Hostal Moxos Central",
        kind: "Hostal",
        tier: "Económico",
        pricePerNightBs: 90,
        zone: "Centro / Plaza Ballivián",
        address: "Calle Antonio Vaca Díez #188",
        phone: "(3) 462-1890 (ref.)",
        amenities: ["A/C", "Desayuno con masaco", "Recepción 24h"],
      },
    ],
    businesses: [
      {
        id: "bn-biz-1",
        name: "Parrillada y Pescadería Mamoré",
        category: "Gastronomía",
        specialty: "Pacú a la parrilla, keperí beniano y masaco de plátano",
        address: "Av. 6 de Agosto #310, Trinidad",
        hours: "11:00 – 22:30",
        priceRange: "Bs. 30 – 80",
        sponsored: true,
        partnerTag: "Comercio Recomendado",
      },
    ],
    emergencies: {
      ...NATIONAL_EMERGENCY_BASE,
      terminalName: "Terminal de Buses de Trinidad",
      terminalAddress: "Av. Panamericana s/n, Zona Nueva Trinidad",
      terminalPhone: "(3) 462-2380",
      localHospital: "Hospital Presidente Germán Busch · Av. 18 de Noviembre s/n",
    },
    foodPerDay: 50,
    lodgingPerNight: 105,
    tips: [
      "Lleva repelente de insectos, ropa fresca y protector solar.",
      "Prueba el keperí beniano, el pacú y el horneado típico de yuca.",
    ],
  },
  {
    city: "Cobija",
    department: "Pando",
    sector: "Oriente y Amazonía",
    landmark: "La Perla del Acre",
    aliases: ["cobija", "pando", "acre", "manuripi", "perla del acre"],
    intro:
      "La Perla del Acre, capital amazónica del norte de Bolivia rodeada de bosques de castaña, siringa y reservas naturales.",
    altitude: "235 m s. n. m.",
    climate: "Ecuatorial cálido húmedo · 24 °C a 34 °C",
    languages: "Español y portugués fronterizo",
    traditions: "Zafra de la castaña amazónica, Feria de la Siringa y cultura fronteriza del Acre.",
    attractions: [
      {
        name: "Puente Internacional y Río Acre",
        cost: "Gratis",
        tip: "Paseo peatonal fronterizo hacia Brasiléia al atardecer.",
        history:
          "El río Acre marca la frontera viva entre Bolivia y Brasil y fue escenario de la histórica campaña del Acre en 1902.",
        img: "pando-acre",
      },
      {
        name: "Reserva Nacional Manuripi",
        cost: "Bs. 150-250 (excursión)",
        tip: "Lleva binoculares para aves y monos amazónicos.",
        history:
          "Área protegida de más de 740.000 hectáreas que resguarda bosques primarios de castaña (Bertholletia excelsa) y fauna silvestre.",
        img: "pando-manuripi",
      },
      {
        name: "Plaza Germán Busch",
        cost: "Gratis",
        tip: "Visita el Monumento a la Castañera y los puestos de açaí.",
        history:
          "Centro cívico de Cobija rodeado de palmeras amazónicas y memoria de los siringueros pandinos.",
        img: "pando-plaza",
      },
    ],
    lodgings: [
      {
        id: "pn-hotel-1",
        name: "Hotel Amazónico del Acre",
        kind: "Hotel",
        tier: "Ejecutivo",
        pricePerNightBs: 170,
        zone: "Centro / Av. 9 de Febrero",
        address: "Av. 9 de Febrero #215, Cobija",
        phone: "(3) 842-2110 (ref.)",
        amenities: ["A/C", "Desayuno con frutas amazónicas", "WiFi"],
        sponsored: true,
        partnerTag: "Espacio Aliado",
      },
      {
        id: "pn-hotel-2",
        name: "Hostal La Castañera",
        kind: "Hostal",
        tier: "Económico",
        pricePerNightBs: 95,
        zone: "Barrio Mapajo",
        address: "Calle Teniente Coronel Cornejo #102",
        phone: "(3) 842-3450 (ref.)",
        amenities: ["Ventilador / A/C", "WiFi", "Traslado Terminal"],
      },
    ],
    businesses: [
      {
        id: "pn-biz-1",
        name: "Sabores de la Selva & Açaí",
        category: "Gastronomía",
        specialty: "Tambakí a la parrilla, crema de copoazú y bowl de açaí pandino",
        address: "Av. Teniente Coronel Cornejo #260",
        hours: "09:00 – 22:00",
        priceRange: "Bs. 25 – 75",
        sponsored: true,
        partnerTag: "Comercio Recomendado",
      },
    ],
    emergencies: {
      ...NATIONAL_EMERGENCY_BASE,
      terminalName: "Terminal Interdepartamental de Cobija",
      terminalAddress: "Av. Internacional km 3, Zona Barrio Paraíso",
      terminalPhone: "(3) 842-4190",
      localHospital: "Hospital Roberto Galindo Terán · Av. 9 de Febrero s/n",
    },
    foodPerDay: 55,
    lodgingPerNight: 110,
    tips: [
      "Hidrátate constantemente y lleva ropa ligera de secado rápido.",
      "Prueba los jugos y postres de copoazú, majo y açaí amazónico.",
    ],
  },
];

export const SECTORS: Sector[] = ["Andino", "Valles", "Oriente y Amazonía"];

/** Finds a department guide matching any city, department, or landmark alias in text. */
export function findDepartmentGuide(text: string): DepartmentGuide | null {
  const normalized = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  return (
    BOLIVIA_DEPARTMENTS.find((g) =>
      g.aliases.some((alias) => {
        const cleanAlias = alias
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");
        return normalized.includes(cleanAlias);
      }),
    ) ?? null
  );
}

/** Extracts an optional numeric budget in Bolivianos (Bs. 20 - 100,000) from free text. */
export function extractBudget(text: string): number | null {
  const m = text.replace(/[.,](?=\d{3}\b)/g, "").match(/(\d+)\s*(bs|bolivianos?)?/i);
  if (!m) return null;
  const n = Number(m[1]);
  return n >= 20 && n <= 100000 ? n : null;
}

/** Returns sponsored lodgings and businesses first so partner slots surface cleanly. */
export function listPartnerDirectory(guide: DepartmentGuide) {
  const lodgings = [...guide.lodgings].sort(
    (a, b) => Number(Boolean(b.sponsored)) - Number(Boolean(a.sponsored)),
  );
  const businesses = [...guide.businesses].sort(
    (a, b) => Number(Boolean(b.sponsored)) - Number(Boolean(a.sponsored)),
  );
  return { lodgings, businesses };
}

/** Builds a rich deterministic tourism, lodging, business, and emergency reply for a city. */
export function buildRichTourismReply(text: string, fareHint?: number): string {
  const guide = findDepartmentGuide(text);
  const budget = extractBudget(text);

  if (!guide) {
    return [
      "Conozco los 9 departamentos de Bolivia: La Paz, Cochabamba, Santa Cruz, Sucre (Chuquisaca), Potosí, Oruro, Tarija, Trinidad (Beni) y Cobija (Pando).",
      "Pregúntame por lugares turísticos, hoteles/hostales, comercios, direcciones o teléfonos de emergencia de cualquier departamento.",
    ].join("\n\n");
  }

  const { lodgings, businesses } = listPartnerDirectory(guide);
  const lower = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const wantsHotels = /\bhotel|\bhostal|\balojamiento|\bhospedaje|\bdormir|\blodge/i.test(lower);
  const wantsEmergency =
    /\bemergencia|\bpolicia|\bambulancia|\bbombero|\bhospital|\bauxilio|\bterminal|\bdireccion/i.test(
      lower,
    );
  const wantsBusinesses =
    /\bnegocio|\brestaurante|\bcomida|\bcomer|\bcomercio|\bfarmacia|\btour|\bpublicidad/i.test(
      lower,
    );

  const sections: string[] = [
    `${guide.city} · Dpto. ${guide.department} (${guide.sector}, ${guide.altitude}, ${guide.climate})\n${guide.intro}`,
  ];

  // Attractions (always included unless user only asked specifically for emergency/hotels)
  if (!wantsEmergency || wantsHotels || wantsBusinesses) {
    sections.push(
      "Lugares turísticos:\n" +
        guide.attractions
          .slice(0, 4)
          .map((a) => `• ${a.name} (${a.cost}) — ${a.tip}`)
          .join("\n"),
    );
  }

  // Partner & Recommended Lodgings
  if (wantsHotels || !wantsEmergency) {
    sections.push(
      "Hoteles y hostales recomendados:\n" +
        lodgings
          .map(
            (h) =>
              `• ${h.name} [${h.kind}${h.partnerTag ? ` · ${h.partnerTag}` : ""}] — Bs. ${h.pricePerNightBs}/noche · ${h.address}`,
          )
          .join("\n"),
    );
  }

  // Local Businesses & Gastronomy (also surfaced alongside tourism/hotel queries)
  if (wantsBusinesses || !wantsEmergency) {
    sections.push(
      "Negocios y gastronomía local:\n" +
        businesses
          .map(
            (b) =>
              `• ${b.name} (${b.category}${b.partnerTag ? ` · ${b.partnerTag}` : ""}) — ${b.specialty}. Dir.: ${b.address} (${b.priceRange})`,
          )
          .join("\n"),
    );
  }

  // Terminal & Emergency Contacts
  sections.push(
    [
      "Terminal y emergencias:",
      `• Terminal: ${guide.emergencies.terminalName} — ${guide.emergencies.terminalAddress} (Tel. ${guide.emergencies.terminalPhone})`,
      `• Policía: ${guide.emergencies.police} | Ambulancia: ${guide.emergencies.ambulance} | Bomberos: ${guide.emergencies.fire}`,
      `• Defensoría Niñez: ${guide.emergencies.childProtection}`,
      `• Hospital de ref.: ${guide.emergencies.localHospital}`,
    ].join("\n"),
  );

  if (budget) {
    const fare = fareHint ?? 120;
    const days = Math.max(
      1,
      Math.floor((budget - fare) / (guide.foodPerDay + guide.lodgingPerNight)),
    );
    sections.push(
      `Presupuesto Bs. ${budget}: pasaje ref. ≈ Bs. ${fare}, te alcanza para ~${days} día${days > 1 ? "s" : ""} (comida ≈ Bs. ${guide.foodPerDay}/día + hospedaje ≈ Bs. ${guide.lodgingPerNight}/noche).`,
    );
  }

  sections.push(`Consejos: ${guide.tips.join(" ")}`);
  return sections.join("\n\n");
}
