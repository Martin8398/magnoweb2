export interface Servicio {
  id: number;
  nombre: string;
  slug: string;
  portada: string;
  descripcion: string;
}

export const servicios: Servicio[] = [
  {
    id: 1,
    nombre: "Herrería y Carpintería",
    slug: "herreria-y-carpinteria",
    portada: "/images/servicios/herreria-y-carpinteria/cover.jpg",
    descripcion: "Diseño, fabricación y reparación de estructuras metálicas y de madera, desarrolladas bajo criterios de resistencia, durabilidad y precisión constructiva. Ejecutamos soluciones personalizadas para obras residenciales, comerciales e industriales, combinando ingeniería, funcionalidad y estética en cada proyecto. Trabajamos con materiales de alta calidad y procesos eficientes que garantizan terminaciones sólidas, seguras y adaptadas a las necesidades específicas de cada cliente, integrando diseño arquitectónico y desempeño estructural en una solución integral.",
  },
  {
    id: 2,
    nombre: "Ingeniería Edilicia",
    slug: "ingenieria-edilicia",
    portada: "/images/servicios/ingenieria-edilicia/cover.jpg",
    descripcion: "Especialistas en recuperación e intervención de fachadas, medianeras, pozos de aire y luz, y reformas en general. Integrando ingeniería, calidad constructiva y terminaciones de excelencia para maximizar la vida útil del edificio.",
  },
  {
    id: 3,
    nombre: "Impermeabilizaciones",
    slug: "impermeabilizaciones",
    portada: "/images/servicios/impermeabilizaciones/cover.jpeg",
    descripcion: "Soluciones integrales de impermeabilización orientadas a eliminar filtraciones, humedad y patologías constructivas, mediante la aplicación de sistemas de alta performance adaptados a las características de cada estructura. Trabajamos sobre cubiertas, terrazas, muros, medianeras y superficies expuestas, utilizando materiales de máxima calidad y técnicas especializadas que garantizan protección, durabilidad y eficiencia a largo plazo. Cada intervención es evaluada de forma técnica para brindar soluciones seguras, definitivas y acordes a las exigencias de cada proyecto.",
  },
  {
    id: 4,
    nombre: "Restauración y Conservación",
    slug: "restauracion-y-conservacion",
    portada: "/images/servicios/restauracion-y-conservacion/cover.jpeg",
    descripcion: "Recuperamos y preservamos el valor arquitectónico de cada obra mediante intervenciones especializadas que respetan su esencia, identidad histórica y materialidad original. Aplicamos técnicas de restauración y conservación orientadas a prolongar la vida útil de las estructuras y elementos constructivos, manteniendo su carácter estético y funcional. Cada proyecto es desarrollado con un enfoque técnico y detallista, combinando criterios de preservación patrimonial, calidad constructiva y soluciones adaptadas a las necesidades actuales.",
  },
];