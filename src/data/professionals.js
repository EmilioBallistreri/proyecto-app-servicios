export const professionals = [
  {
    id: 1,
    name: "Arq. Valeria Santoro",
    specialty: "Arquitecto",
    location: "Nueva Córdoba, Córdoba",
    rating: 4.9,
    reviewsCount: 38,
    price: 32000,
    bio: "Especialista en diseño de interiores moderno, reformas residenciales sostenibles y dirección de obra. Más de 8 años creando espacios funcionales y estéticos.",
    experience: "8 años",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
    coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
    portfolio: [
      { 
        title: "Reforma de Loft Moderno", 
        desc: "Rediseño completo de un espacio industrial de 120m² optimizando luz natural.",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=400"
      },
      { 
        title: "Terraza Verde Urbana", 
        desc: "Integración de espacios verdes y áreas recreativas en edificio residencial.",
        image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=400"
      }
    ],
    reviews: [
      { id: 1, author: "Mariana R.", rating: 5, date: "10 Jul 2026", comment: "Valeria hizo un trabajo increíble con la reforma de nuestra cocina. Muy profesional y respetó los plazos pactados." },
      { id: 2, author: "Esteban L.", rating: 4.8, date: "24 Jun 2026", comment: "Excelente criterio de diseño. Supo aprovechar cada rincón de luz natural en el departamento." }
    ],
    contactInfo: { phone: "+54 11 5829-3011", email: "v.santoro@servilink.com" },
    badges: ['super_provider', 'certified'],
    transport: 'walking'
  },
  {
    id: 2,
    name: "Carlos Gómez",
    specialty: "Carpintero",
    location: "Cerro de las Rosas, Córdoba",
    rating: 4.8,
    reviewsCount: 54,
    price: 18000,
    bio: "Mobiliario a medida en maderas macizas y melaminas. Especialista en vestidores, alacenas de cocina y restauración de muebles antiguos.",
    experience: "15 años",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200",
    coverImage: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=600",
    portfolio: [
      { 
        title: "Cocina en Roble Macizo", 
        desc: "Diseño e instalación de amoblamiento completo estilo rústico-moderno.",
        image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=400"
      },
      { 
        title: "Vestidor Inteligente", 
        desc: "Optimización de espacio interior con iluminación LED integrada.",
        image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=400"
      }
    ],
    reviews: [
      { id: 1, author: "Gisela M.", rating: 5, date: "15 Jul 2026", comment: "El vestidor superó mis expectativas. Las terminaciones son perfectas y el sistema de guías invisibles funciona bárbaro." },
      { id: 2, author: "Juan P.", rating: 4.6, date: "02 Jul 2026", comment: "Excelente artesano. Restauró una mesa familiar antigua y la dejó como nueva." }
    ],
    contactInfo: { phone: "+54 11 4920-8833", email: "carlos.gomez@servilink.com" },
    badges: ['super_provider', 'fast_responder'],
    transport: 'car'
  },
  {
    id: 3,
    name: "Martín Benítez",
    specialty: "Plomero",
    location: "General Paz, Córdoba",
    rating: 4.7,
    reviewsCount: 89,
    price: 14000,
    bio: "Instalaciones de agua fría y caliente en termofusión. Detección de filtraciones con tecnología ultrasónica y reparación de pérdidas de gas o agua.",
    experience: "10 años",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    coverImage: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=600",
    portfolio: [
      { 
        title: "Instalación en Edificio Nuevo", 
        desc: "Tendido de cañerías por termofusión para 8 departamentos.",
        image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=400"
      },
      { 
        title: "Reparación de Colector", 
        desc: "Reemplazo de colector central de agua con bypass de seguridad.",
        image: "https://images.unsplash.com/photo-1542013936693-8848e5740a7a?auto=format&fit=crop&q=80&w=400"
      }
    ],
    reviews: [
      { id: 1, author: "Roberto F.", rating: 5, date: "12 Jul 2026", comment: "Tenía una filtración en la losa que dos plomeros no pudieron encontrar. Martín vino con el detector ultrasónico y resolvió el problema en una tarde." },
      { id: 2, author: "Clara S.", rating: 4.4, date: "18 Jun 2026", comment: "Muy cumplidor y ordenado. Cambió toda la grifería del baño rápidamente." }
    ],
    contactInfo: { phone: "+54 11 6390-1122", email: "martin.plomeria@servilink.com" },
    badges: ['certified', 'fast_responder'],
    transport: 'motorcycle'
  },
  {
    id: 4,
    name: "Sebastián López",
    specialty: "Gasista",
    location: "Alta Córdoba, Córdoba",
    rating: 4.9,
    reviewsCount: 72,
    price: 16500,
    bio: "Gasista matriculado de primera categoría. Habilitación de medidores, planos de instalaciones, colocación de estufas, termotanques y calderas.",
    experience: "12 años",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    coverImage: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600",
    portfolio: [
      { 
        title: "Instalación de Caldera Dual", 
        desc: "Colocación y puesta a punto de caldera para calefacción por radiadores.",
        image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=400"
      },
      { 
        title: "Habilitación Metrogas", 
        desc: "Adecuación de ventilaciones y planos para reconexión de servicio.",
        image: "https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&q=80&w=400"
      }
    ],
    reviews: [
      { id: 1, author: "Alejandro B.", rating: 5, date: "14 Jul 2026", comment: "Habilitó la red de gas de mi casa después de estar cortado el servicio por una fuga. Excelente asesoramiento técnico y planos impecables." },
      { id: 2, author: "Marta G.", rating: 4.8, date: "28 May 2026", comment: "Instaló una estufa de tiro balanceado. Muy prolijo con la ventilación y la terminación de la pared." }
    ],
    contactInfo: { phone: "+54 11 3344-9988", email: "seba.gasista@servilink.com" },
    badges: ['super_provider', 'certified', 'fast_responder'],
    transport: 'car'
  },
  {
    id: 5,
    name: "Hugo Rodríguez",
    specialty: "Sodero",
    location: "Nueva Córdoba, Córdoba",
    rating: 4.6,
    reviewsCount: 112,
    price: 6000,
    bio: "Reparto de soda en sifones de vidrio tradicionales y botellones de agua mineralizada a domicilio. Servicio puntual y personalizado en zona norte y CABA.",
    experience: "20 años",
    avatar: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=200",
    coverImage: "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=600",
    portfolio: [
      { 
        title: "Reparto Semanal", 
        desc: "Entrega de soda en cajones tradicionales a más de 80 hogares y oficinas.",
        image: "https://images.unsplash.com/photo-1608889175123-8ec330b86f84?auto=format&fit=crop&q=80&w=400"
      }
    ],
    reviews: [
      { id: 1, author: "Nicolás D.", rating: 5, date: "09 Jul 2026", comment: "El reparto semanal es súper puntual. La soda de vidrio tradicional fría de sifón no tiene comparación." }
    ],
    contactInfo: { phone: "+54 11 2899-7766", email: "hugo.sodas@servilink.com" },
    badges: ['super_provider'],
    transport: 'car'
  },
  {
    id: 6,
    name: "Ing. Laura Méndez",
    specialty: "Electricista",
    location: "Villa Belgrano, Córdoba",
    rating: 4.9,
    reviewsCount: 65,
    price: 22000,
    bio: "Instalaciones eléctricas industriales y residenciales matriculada. Automatización del hogar (domótica), armado de tableros trifásicos y firmas de conformidad COPIME.",
    experience: "9 años",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200",
    coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600",
    portfolio: [
      { 
        title: "Domótica en Residencia", 
        desc: "Integración de control de luces, persianas y climatización vía smartphone.",
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=400"
      },
      { 
        title: "Tablero de Transferencia", 
        desc: "Montaje de tablero automático para generador eléctrico de 50 KVA.",
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400"
      }
    ],
    reviews: [
      { id: 1, author: "Daniel T.", rating: 5, date: "07 Jul 2026", comment: "Laura hizo la instalación de domótica en casa y el resultado es increíble. Todo automatizado y funcionando perfecto." },
      { id: 2, author: "Patricia V.", rating: 4.8, date: "15 Jun 2026", comment: "Muy técnica e inteligente. Armó el tablero trifásico industrial de la fábrica con todas las normas de seguridad vigentes." }
    ],
    contactInfo: { phone: "+54 11 9988-7766", email: "l.mendez@servilink.com" },
    badges: ['super_provider', 'certified'],
    transport: 'electric_bike'
  },
  {
    id: 7,
    name: "Esteban Russo",
    specialty: "Carpintero",
    location: "Cofico, Córdoba",
    rating: 4.8,
    reviewsCount: 40,
    price: 19500,
    bio: "Especialista en decks exteriores, pérgolas de madera tratada y muelles. Diseño resistente a la intemperie con maderas duras de excelente calidad.",
    experience: "11 años",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
    coverImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600",
    portfolio: [
      { 
        title: "Pérgola y Deck en Lapacho", 
        desc: "Construcción de galería exterior con terminación de laca poliuretánica náutica.",
        image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=400"
      },
      { 
        title: "Muelle Flotante", 
        desc: "Muelle de madera dura suspendido para costa de río.",
        image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=400"
      }
    ],
    reviews: [
      { id: 1, author: "Gonzalo F.", rating: 5, date: "29 Jun 2026", comment: "El deck de madera de lapacho quedó bellísimo en el patio. Esteban es muy prolijo con los encastres y las terminaciones." }
    ],
    contactInfo: { phone: "+54 11 5011-2244", email: "esteban.decks@servilink.com" }
  },
  {
    id: 8,
    name: "Patricia Gómez",
    specialty: "Arquitecto",
    location: "Alberdi, Córdoba",
    rating: 4.7,
    reviewsCount: 29,
    price: 35000,
    bio: "Restauración de fachadas históricas y diseño de espacios comerciales con identidad única. Fusión de lo clásico y lo contemporáneo.",
    experience: "7 años",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
    coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600",
    portfolio: [
      { 
        title: "Café Boutique San Telmo", 
        desc: "Remodelación de local comercial conservando muros de ladrillo original de 1900.",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=400"
      },
      { 
        title: "Oficinas Coworking", 
        desc: "Adaptación de antiguo galpón a oficinas colaborativas open-concept.",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400"
      }
    ],
    reviews: [
      { id: 1, author: "Paula G.", rating: 4.8, date: "18 Jun 2026", comment: "Patricia entendió a la perfección la identidad de marca que buscábamos para el café. Gran diseño arquitectónico." }
    ],
    contactInfo: { phone: "+54 11 7600-4411", email: "p.gomez@servilink.com" }
  },
  {
    id: 9,
    name: "Daniel Carrizo",
    specialty: "Plomero",
    location: "Güemes, Córdoba",
    rating: 4.5,
    reviewsCount: 62,
    price: 12500,
    bio: "Atención de urgencias las 24 horas. Desobstrucciones de cañerías, limpieza de tanques de agua y cambio de griferías y sanitarios.",
    experience: "6 años",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200",
    coverImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600",
    portfolio: [
      { 
        title: "Desobstrucción Mecánica", 
        desc: "Limpieza de colector cloacal principal mediante máquina rotativa.",
        image: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=400"
      },
      { 
        title: "Renovación de Baño", 
        desc: "Instalación de juego completo de sanitarios y grifería monocomando.",
        image: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&q=80&w=400"
      }
    ],
    reviews: [
      { id: 1, author: "Federico K.", rating: 4.7, date: "24 Jun 2026", comment: "Vino un domingo a la noche por una urgencia de caño roto en cocina. Súper rápido y cobró una tarifa muy razonable." }
    ],
    contactInfo: { phone: "+54 11 3811-9900", email: "daniel.plomeria@servilink.com" }
  },
  {
    id: 10,
    name: "Claudio Marín",
    specialty: "Electricista",
    location: "General Paz, Córdoba",
    rating: 4.8,
    reviewsCount: 78,
    price: 17000,
    bio: "Electricista instalador matriculado. Cableados completos de viviendas, cortocircuitos urgentes, instalación de iluminación LED y puesta a tierra con jabalina.",
    experience: "14 años",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    coverImage: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=600",
    portfolio: [
      { 
        title: "Recableado en PH", 
        desc: "Reemplazo integral de cables antiguos de tela por normalizados con térmicas.",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=400"
      },
      { 
        title: "Iluminación de Fachada", 
        desc: "Proyecto lumínico exterior con reflectores LED cálidos programados.",
        image: "https://images.unsplash.com/photo-1565538810844-1e1194116c07?auto=format&fit=crop&q=80&w=400"
      }
    ],
    reviews: [
      { id: 1, author: "Valentina C.", rating: 5, date: "10 Jul 2026", comment: "Excelente electricista. Encontró el cortocircuito en el patio en pocos minutos y arregló la térmica dañada." }
    ],
    contactInfo: { phone: "+54 11 6022-7755", email: "claudio.elect@servilink.com" }
  },
  {
    id: 11,
    name: "Walter Blanco",
    specialty: "Gasista",
    location: "Urca, Córdoba",
    rating: 4.7,
    reviewsCount: 45,
    price: 15000,
    bio: "Instalador de redes de gas natural y envasado. Reparación de estufas tiro balanceado, hornos industriales y pruebas de hermeticidad de cañerías.",
    experience: "11 años",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200",
    coverImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600",
    portfolio: [
      { 
        title: "Instalación Comercial", 
        desc: "Montaje de cañerías de gas de 2 pulgadas para panificadora industrial.",
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=400"
      },
      { 
        title: "Servicio Técnico Estufas", 
        desc: "Limpieza y cambio de termocuplas y pilotos antes de la temporada invernal.",
        image: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=400"
      }
    ],
    reviews: [
      { id: 1, author: "Mauricio G.", rating: 4.9, date: "15 Jun 2026", comment: "Muy profesional. Realizó la limpieza de la caldera familiar y ahora calienta el doble de rápido gastando menos gas." }
    ],
    contactInfo: { phone: "+54 11 3322-1100", email: "walter.gas@servilink.com" }
  },
  {
    id: 12,
    name: "Sodera El Manantial",
    specialty: "Sodero",
    location: "Alta Córdoba, Córdoba",
    rating: 4.8,
    reviewsCount: 145,
    price: 5500,
    bio: "Distribuidora familiar con más de 30 años de trayectoria. Ofrecemos agua desmineralizada, soda en sifón descartable y retornable. Entregas programadas.",
    experience: "30 años",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
    coverImage: "https://images.unsplash.com/photo-1528740569068-3a471e99d3f9?auto=format&fit=crop&q=80&w=600",
    portfolio: [
      { 
        title: "Distribución Corporativa", 
        desc: "Abastecimiento de dispensers de agua fría/calor a 12 oficinas corporativas.",
        image: "https://images.unsplash.com/photo-1608889175123-8ec330b86f84?auto=format&fit=crop&q=80&w=400"
      }
    ],
    reviews: [
      { id: 1, author: "Sofía M.", rating: 5, date: "11 Jul 2026", comment: "Excelente sodera familiar, siempre con una sonrisa. Sifones de vidrio impecables y a buen precio." }
    ],
    contactInfo: { phone: "+54 11 4788-9900", email: "contacto@elmanantial.com" }
  }
];
