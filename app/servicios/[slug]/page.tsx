import { servicios } from "@/data/servicios";
import { proyectos } from "@/data/proyectos";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProyectoDestacado from "@/components/ui/galeriaDestacados";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ServicioPage({ params }: Props) {
  const { slug } = await params;

  const servicio = servicios.find((servicio) => servicio.slug === slug);

  if (!servicio) {
    notFound();
  }

  const proyectosDestacados = proyectos.filter(
    (proyecto) =>
      proyecto.destacado &&
      proyecto.servicios.some(
        (relacion) => relacion.servicio === servicio.slug,
      ),
  );

  return (
    <>
      <Navbar />

      <section className="bg-[#f5f5f3] min-h-screen" data-navbar-theme="dark">
        {/* HERO */}
        <div className="relative h-[70vh]">
          <Image
            src={servicio.portada}
            alt={servicio.nombre}
            fill
            priority
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/40" />

          {/* VOLVER A SERVICIOS */}
          <Link
            href="/#servicios"
            className="
      absolute
      top-28
      left-6
      md:left-20
      z-20
      inline-flex
      items-center
      gap-3
      text-sm
      uppercase
      tracking-[0.2em]
      text-white
      border
      border-white/50
      px-5
      py-3
      hover:bg-white
      hover:text-black
      transition-all
      duration-300
    "
          >
            <span aria-hidden="true">←</span>
            Volver a servicios
          </Link>

          <div className="absolute bottom-20 left-10 md:left-20 z-10">
            <h1 className="text-white text-5xl md:text-7xl font-light">
              {servicio.nombre}
            </h1>
          </div>
        </div>

        {/* DESCRIPCIÓN */}
        <div className="max-w-5xl mx-auto px-6 py-24" data-navbar-theme="light">
          <p className="text-[#6f7485] text-xl leading-relaxed">
            {servicio.descripcion}
          </p>
        </div>

        {/* PROYECTOS DESTACADOS */}
        {proyectosDestacados.length > 0 && (
          <div
            className="max-w-7xl mx-auto px-6 pb-24"
            data-navbar-theme="light"
          >
            <ProyectoDestacado
              proyectos={proyectosDestacados}
              servicioSlug={servicio.slug}
            />

            <div className="flex justify-center mt-16">
              <Link
                href={`/servicios/${servicio.slug}/proyectos`}
                className="
                  border
                  border-black
                  px-10
                  py-4
                  uppercase
                  tracking-[0.25em]
                  text-sm
                  hover:bg-black
                  hover:text-white
                  transition-all
                "
              >
                Explorar todas las obras
              </Link>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}
