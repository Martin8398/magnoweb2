export interface Proyecto {
  id: number;
  nombre: string;
  slug: string;
  direccion: string;
  descripcion: string;
  destacado: boolean;
  cantidadImagenes: number;
}

export interface Servicio {
  id: number;
  nombre: string;
  slug: string;
  portada: string;
  descripcion: string;
  proyectos?: Proyecto[];
  categorias?: CategoriaProyecto[];
}

export interface CategoriaProyecto {
  id: number;
  nombre: string;
  slug: string;
  proyectos: Proyecto[];
}

export const servicios: Servicio[] = [
  {
    id: 1,
    nombre: "Herrería y Carpintería",
    slug: "herreria-y-carpinteria",
    portada: "/images/servicios/herreria-y-carpinteria/cover.jpg",
    descripcion:
      "Diseño, fabricación y reparación de estructuras metálicas y de madera, desarrolladas bajo criterios de resistencia, durabilidad y precisión constructiva. Ejecutamos soluciones personalizadas para obras residenciales, comerciales e industriales, combinando ingeniería, funcionalidad y estética en cada proyecto. Trabajamos con materiales de alta calidad y procesos eficientes que garantizan terminaciones sólidas, seguras y adaptadas a las necesidades específicas de cada cliente, integrando diseño arquitectónico y desempeño estructural en una solución integral.",
    proyectos: [
      {
        id: 1,
        nombre: "Av. Rivadavia 6105",
        slug: "av-rivadavia-6105",
        direccion: "Av. Rivadavia 6105",
        descripcion: "",
        destacado: true,
        cantidadImagenes: 8,
      },
      {
        id: 16,
        nombre: "Cuenca 3140",
        slug: "cuenca-3140",
        direccion: "Cuenca 3140",
        descripcion: "",
        destacado: false,
        cantidadImagenes: 12,
      },
      {
        id: 3,
        nombre: "",
        slug: "",
        direccion: "",
        descripcion: "",
        destacado: false,
        cantidadImagenes: 5,
      },
    ],
  },

  {
    id: 2,
    nombre: "Ingeniería Edilicia",
    slug: "ingenieria-edilicia",
    portada: "/images/servicios/ingenieria-edilicia/cover.jpg",
    descripcion:
      "Especialistas en recuperación e intervención de fachadas, medianeras, pozos de aire y luz, y reformas en general. Integrando ingeniería, calidad constructiva y terminaciones de excelencia para maximizar la vida útil del edificio.",

    categorias: [
      {
        id: 1,
        nombre: "Frentes",
        slug: "frentes",
        proyectos: [
          {
            id: 16,
            nombre: "Cuenca 3140",
            slug: "cuenca-3140",
            direccion: "Cuenca 3140",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 9,
            nombre: "Aguirre 325",
            slug: "aguirre-325",
            direccion: "Aguirre 325",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 10,
            nombre: "Av. Caseros 2465",
            slug: "av-caseros-2465",
            direccion: "Av. Caseros 2465",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 5,
            nombre: "Av. Caseros 2478",
            slug: "av-caseros-2478",
            direccion: "Av. Caseros 2478",
            descripcion: "",
            destacado: true,
            cantidadImagenes: 12,
          },
          {
            id: 11,
            nombre: "Av. Corrientes 4676",
            slug: "av-corrientes-4676",
            direccion: "Av. Corrientes 4676",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 12,
            nombre: "Av. del Libertador 2347",
            slug: "av-del-ibertador-2374",
            direccion: "Av. del Libertador 2347",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 6,
            nombre: "Av. Directorio 1266",
            slug: "av-directorio-1266",
            direccion: "Av. Directorio 1266",
            descripcion: "",
            destacado: true,
            cantidadImagenes: 12,
          },
          {
            id: 8,
            nombre: "Av. Gaona 2055",
            slug: "av-gaona-2055",
            direccion: "Av. Gaona 2055",
            descripcion: "",
            destacado: true,
            cantidadImagenes: 12,
          },
          {
            id: 15,
            nombre: "Av. Honorio Pueyrredon 669",
            slug: "av-honorio-pueyrredon-669",
            direccion: "Av. Honorio Pueyrredon 669",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 14,
            nombre: "Av. Gaona 2055",
            slug: "av-gaona-2055",
            direccion: "Av. Gaona 2055",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 16,
            nombre: "Av. Las Heras 2174",
            slug: "av-las-heras-2174",
            direccion: "Av. Las Heras 2174",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 18,
            nombre: "Av. Raul Scalabrini Ortiz 3570",
            slug: "av-raul-scalabrini-ortiz-3570",
            direccion: "Av. Raul Scalabrini Ortiz 3570",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 19,
            nombre: "Av. Rivadavia 6105",
            slug: "av-rivadavia-6105",
            direccion: "Av. Rivadavia 6105",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 4,
            nombre: "Av. Rivadavia 6385",
            slug: "av-rivadavia-6385",
            direccion: "Av. Rivadavia 6385",
            descripcion: "",
            destacado: true,
            cantidadImagenes: 12,
          },
          {
            id: 20,
            nombre: "Av.Triunvirato 3705",
            slug: "av-triunvirato-3705",
            direccion: "Av.Triunvirato 3705",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 22,
            nombre: "Francisco Acuña de Figueroa 759",
            slug: "francisco-acuna-de-figueroa-759",
            direccion: "Francisto Acuña de Figueroa 759",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 23,
            nombre: "Av. Medrano 1650",
            slug: "av-medrano-1650",
            direccion: "Av. Medrano 1650",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 24,
            nombre: "Migueletes 2092",
            slug: "migueletes-2092",
            direccion: "Migueletes 2092",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 25,
            nombre: "Sanchez de Bustamante 1052",
            slug: "sanchez-de-bustamante-1052",
            direccion: "Sanchez de Bustamante 1052",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },

          {
            id: 26,
            nombre: "",
            slug: "",
            direccion: "",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
        ],
      },
      {
        id: 2,
        nombre: "Contrafrentes",
        slug: "contrafrentes",
        proyectos: [
          {
            id: 25,
            nombre: "Sanchez de Bustamante 1052",
            slug: "sanchez-de-bustamante-1052",
            direccion: "Sanchez de Bustamante 1052",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 9,
            nombre: "Aguirre 325",
            slug: "aguirre-325",
            direccion: "Aguirre 325",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 10,
            nombre: "Av. Caseros 2465",
            slug: "av-caseros-2465",
            direccion: "Av. Caseros 2465",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
        ],
      },
      {
        id: 3,
        nombre: "Medianeras",
        slug: "medianeras",
        proyectos: [
          {
            id: 7,
            nombre: "Av. Triunvirato 4355",
            slug: "av-triunvirato-4355",
            direccion: "Av. Triunvirato 4355",
            descripcion: "",
            destacado: true,
            cantidadImagenes: 12,
          },
          {
            id: 25,
            nombre: "Sanchez de Bustamante 1052",
            slug: "sanchez-de-bustamante-1052",
            direccion: "Sanchez de Bustamante 1052",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
          {
            id: 2,
            nombre: "Pedro Lozano 3280",
            slug: "pedro-lozano-3280",
            direccion: "Pedro Lozano 3280",
            descripcion: "",
            destacado: true,
            cantidadImagenes: 12,
          },
          {
            id: 21,
            nombre: "Belgrano 834",
            slug: "belgrano-834",
            direccion: "Belgrano 834",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
        ],
      },
      {
        id: 4,
        nombre: "Pozos Aire y Luz",
        slug: "pozos-aire-y-luz",
        proyectos: [
          {
            id: 17,
            nombre: "Arenales 1239",
            slug: "arenales-1239",
            direccion: "Arenales 1239",
            descripcion: "",
            destacado: false,
            cantidadImagenes: 12,
          },
        ],
      },
    ],
  },

  {
    id: 3,
    nombre: "Impermeabilizaciones",
    slug: "impermeabilizaciones",
    portada: "/images/servicios/impermeabilizaciones/cover.jpg",
    descripcion:
      "Soluciones integrales de impermeabilización orientadas a eliminar filtraciones, humedad y patologías constructivas, mediante la aplicación de sistemas de alta performance adaptados a las características de cada estructura. Trabajamos sobre cubiertas, terrazas, muros, medianeras y superficies expuestas, utilizando materiales de máxima calidad y técnicas especializadas que garantizan protección, durabilidad y eficiencia a largo plazo. Cada intervención es evaluada de forma técnica para brindar soluciones seguras, definitivas y acordes a las exigencias de cada proyecto.",
    proyectos: [
      {
        id: 2,
        nombre: "Junin 1530",
        slug: "junin-1530",
        direccion: "Junin 1530",
        descripcion: "",
        destacado: true,
        cantidadImagenes: 12,
      },
      {
        id: 3,
        nombre: "Peron 2759",
        slug: "peron-2759",
        direccion: "Peron 2759",
        descripcion: "",
        destacado: true,
        cantidadImagenes: 12,
      },
      {
        id: 10,
        nombre: "Av. Caseros 2565",
        slug: "av-caseros-2565",
        direccion: "Av. Caseros 2565",
        descripcion: "",
        destacado: false,
        cantidadImagenes: 12,
      },
    ],
  },

  {
    id: 4,
    nombre: "Restauración y Conservación",
    slug: "restauracion-y-conservacion",
    portada: "/images/servicios/restauracion-y-conservacion/cover.jpeg",
    descripcion:
      "Recuperamos y preservamos el valor arquitectónico de cada obra mediante intervenciones especializadas que respetan su esencia, identidad histórica y materialidad original. Aplicamos técnicas de restauración y conservación orientadas a prolongar la vida útil de las estructuras y elementos constructivos, manteniendo su carácter estético y funcional. Cada proyecto es desarrollado con un enfoque técnico y detallista, combinando criterios de preservación patrimonial, calidad constructiva y soluciones adaptadas a las necesidades actuales.",
    proyectos: [
      {
        id: 2,
        nombre: "Bolivar 1498",
        slug: "bolivar-1498",
        direccion: "Bolivar 1498",
        descripcion: "",
        destacado: true,
        cantidadImagenes: 12,
      },
      {
        id: 2,
        nombre: "",
        slug: "",
        direccion: "",
        descripcion: "",
        destacado: true,
        cantidadImagenes: 12,
      },
      {
        id: 2,
        nombre: "",
        slug: "",
        direccion: "",
        descripcion: "",
        destacado: true,
        cantidadImagenes: 12,
      },
    ],
  },
];
