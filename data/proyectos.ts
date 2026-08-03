export interface ProyectoServicio {
  servicio: string;
  categoria?: string;
}

export interface Proyecto {
  id: number;
  nombre: string;
  slug: string;
  direccion: string;
  descripcion: string;
  destacado: boolean;
  cantidadImagenes: number;

  servicios: ProyectoServicio[];
}

export const proyectos: Proyecto[] = [
  {
    id: 1,
    nombre: "Av. Rivadavia 6105",
    slug: "av-rivadavia-6105",
    direccion: "Av. Rivadavia 6105",
    descripcion: "",
    destacado: true,
    cantidadImagenes: 8,

    servicios: [
      {
        servicio: "herreria-y-carpinteria",
      },
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },
  {
    id: 39,
    nombre: "Avenida Rivadavia 2982",
    slug: "av-rivadavia-2982",
    direccion: "Av. Rivadavia 2982",
    descripcion: "",
    destacado: true,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "medianeras",
      },
    ],
  },
  {
    id: 2,
    nombre: "Cuenca 3140",
    slug: "cuenca-3140",
    direccion: "Cuenca 3140",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },

  {
    id: 3,
    nombre: "Av. Caseros 2478",
    slug: "av-caseros-2478",
    direccion: "Av. Caseros 2478",
    descripcion: "",
    destacado: true,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },

  {
    id: 4,
    nombre: "Av. Directorio 1266",
    slug: "av-directorio-1266",
    direccion: "Av. Directorio 1266",
    descripcion: "",
    destacado: true,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
      {
        servicio: "herreria-y-carpinteria",
      },
    ],
  },

  {
    id: 5,
    nombre: "Av. Medrano 834",
    slug: "av-medrano-834",
    direccion: "Av. Medrano 834",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
      {
        servicio: "ingenieria-edilicia",
        categoria: "contrafrentes",
      },
      {
        servicio: "ingenieria-edilicia",
        categoria: "medianeras",
      },
    ],
  },

  {
    id: 6,
    nombre: "Bolívar 1498",
    slug: "bolivar-1498",
    direccion: "Bolívar 1498",
    descripcion: "",
    destacado: true,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "restauracion-y-conservacion",
      },
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
      {
        servicio: "ingenieria-edilicia",
        categoria: "pozos-aire-y-luz",
      },
    ],
  },

  {
    id: 7,
    nombre: "Junin 1530",
    slug: "junin-1530",
    direccion: "Junin 1530",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
      {
        servicio: "ingenieria-edilicia",
        categoria: "contrafrentes",
      },
      {
        servicio: "impermeabilizaciones",
      },
    ],
  },

  {
    id: 8,
    nombre: "Aguirre 325",
    slug: "aguirre-325",
    direccion: "Aguirre 325",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
      {
        servicio: "ingenieria-edilicia",
        categoria: "contrafrentes",
      },
    ],
  },

  {
    id: 9,
    nombre: "Av. Caseros 2465",
    slug: "av-caseros-2465",
    direccion: "Av. Caseros 2465",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
      {
        servicio: "ingenieria-edilicia",
        categoria: "contrafrentes",
      },
    ],
  },

  {
    id: 10,
    nombre: "Av. Corrientes 4676",
    slug: "av-corrientes-4676",
    direccion: "Av. Corrientes 4676",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },
  {
    id: 11,
    nombre: "Av. del Libertador 2347",
    slug: "av-del-libertador-2347",
    direccion: "Av. del Libertador 2347",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },

  {
    id: 12,
    nombre: "Av. Gaona 2055",
    slug: "av-gaona-2055",
    direccion: "Av. Gaona 2055",
    descripcion: "",
    destacado: true,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },

  {
    id: 13,
    nombre: "Av. Honorio Pueyrredón 669",
    slug: "av-honorio-pueyrredon-669",
    direccion: "Av. Honorio Pueyrredón 669",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },

  {
    id: 14,
    nombre: "Av. Las Heras 2174",
    slug: "av-las-heras-2174",
    direccion: "Av. Las Heras 2174",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },

  {
    id: 15,
    nombre: "Av. Raúl Scalabrini Ortiz 3570",
    slug: "av-raul-scalabrini-ortiz-3570",
    direccion: "Av. Raúl Scalabrini Ortiz 3570",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },

  {
    id: 16,
    nombre: "Av. Rivadavia 6385",
    slug: "av-rivadavia-6385",
    direccion: "Av. Rivadavia 6385",
    descripcion: "",
    destacado: true,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },

  {
    id: 17,
    nombre: "Av. Triunvirato 3705",
    slug: "av-triunvirato-3705",
    direccion: "Av. Triunvirato 3705",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },

  {
    id: 18,
    nombre: "Francisco Acuña de Figueroa 759",
    slug: "francisco-acuna-de-figueroa-759",
    direccion: "Francisco Acuña de Figueroa 759",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },

  {
    id: 19,
    nombre: "Av. Medrano 1650",
    slug: "av-medrano-1650",
    direccion: "Av. Medrano 1650",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },

  {
    id: 20,
    nombre: "Migueletes 2092",
    slug: "migueletes-2092",
    direccion: "Migueletes 2092",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },

  {
    id: 21,
    nombre: "Sánchez de Bustamante 1052",
    slug: "sanchez-de-bustamante-1052",
    direccion: "Sánchez de Bustamante 1052",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
      {
        servicio: "ingenieria-edilicia",
        categoria: "contrafrentes",
      },
      {
        servicio: "ingenieria-edilicia",
        categoria: "medianeras",
      },
    ],
  },

  {
    id: 22,
    nombre: "Av. Triunvirato 4355",
    slug: "av-triunvirato-4355",
    direccion: "Av. Triunvirato 4355",
    descripcion: "",
    destacado: true,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "medianeras",
      },
    ],
  },

  {
    id: 23,
    nombre: "Pedro Lozano 3280",
    slug: "pedro-lozano-3280",
    direccion: "Pedro Lozano 3280",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "medianeras",
      },
    ],
  },

  {
    id: 24,
    nombre: "Arenales 1239",
    slug: "arenales-1239",
    direccion: "Arenales 1239",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "pozos-aire-y-luz",
      },
    ],
  },

  {
    id: 25,
    nombre: "Perón 2759",
    slug: "peron-2759",
    direccion: "Perón 2759",
    descripcion: "",
    destacado: true,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "impermeabilizaciones",
      },
    ],
  },

  {
    id: 26,
    nombre: "Av. Caseros 2565",
    slug: "av-caseros-2565",
    direccion: "Av. Caseros 2565",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "impermeabilizaciones",
      },
    ],
  },
  {
    id: 27,
    nombre: "Av. Corrientes 4258",
    slug: "av-corrientes-4258",
    direccion: "Av. Corrientes 4258",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },
  {
    id: 28,
    nombre: "Av. Estado de Israel 4487",
    slug: "av-estado-de-israel-4487",
    direccion: "av. Estado de Israel 4487",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
      {
        servicio: "ingenieria-edilicia",
        categoria: "contrafrentes",
      },
      {
        servicio: "ingenieria-edilicia",
        categoria: "medianeras",
      },
      {
        servicio: "ingenieria-edilicia",
        categoria: "pozos-aire-y-luz",
      },
    ],
  },
  {
    id: 29,
    nombre: "Tinogasta 3101",
    slug: "tinogasta-3101",
    direccion: "Tinogasta 3101",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },
  {
    id: 30,
    nombre: "Av. Francisco Beiro 3198",
    slug: "av-francisco-beiro-3198",
    direccion: "Av. Francisco Beiro 3198",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },
  {
    id: 31,
    nombre: "Algerich s/n",
    slug: "algerich-sn",
    direccion: "Algerich s/n",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "pozos-aire-y-luz",
      },
    ],
  },
  {
    id: 33,
    nombre: "Av. Cordoba 3111",
    slug: "av-cordoba-3111",
    direccion: "Av. Cordoba 3111",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "medianeras",
      },
    ],
  },
  {
    id: 34,
    nombre: "Av. San Martin 4970",
    slug: "av-san-martin-4970",
    direccion: "Av. San Martin 4970",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "pozos-aire-y-luz",
      },
      {
        servicio: "impermeabilizaciones",
      },
    ],
  },
  {
    id: 35,
    nombre: "Barzana 2057",
    slug: "barzana-2057",
    direccion: "Barzana 2057",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },
  {
    id: 36,
    nombre: "3 de Febrero 1450",
    slug: "3-de-febrero-1450",
    direccion: "3 de Febrero 1450",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },
  {
    id: 37,
    nombre: "Conesa 1980",
    slug: "conesa-1980",
    direccion: "Conesa 1980",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },
  {
    id: 38,
    nombre: "Jeronimo Salguero 677",
    slug: "jeronimo-salguero-677",
    direccion: "Jeronimo Salguero 677",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
    ],
  },
  {
    id: 40,
    nombre: "Lima 645",
    slug: "lima-645",
    direccion: "Lima 645",
    descripcion: "",
    destacado: true,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "impermeabilizaciones",
      },
    ],
  },
  {
    id: 41,
    nombre: "Alsina s/n",
    slug: "alsina-sn",
    direccion: "Alsina s/n",
    descripcion: "",
    destacado: true,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "restauracion-y-conservacion",
      },
    ],
  },
  {
    id: 42,
    nombre: "Federico Lacroze 2978",
    slug: "federico-lacroze-2978",
    direccion: "Federico Lacroze 2978",
    descripcion: "",
    destacado: false,
    cantidadImagenes: 12,

    servicios: [
      {
        servicio: "ingenieria-edilicia",
        categoria: "frentes",
      },
      {
        servicio: "ingenieria-edilicia",
        categoria: "contrafrentes",
      },
    ],
  },
];
