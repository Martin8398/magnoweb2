import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import GaleriaProyectos from "@/components/ui/GaleriaProyectos";
import { proyectos } from "@/data/proyectos";
import { servicios } from "@/data/servicios";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProyectosPage({ params }: Props) {
  const { slug } = await params;

  const servicio = servicios.find(
    (servicio) => servicio.slug === slug
  );

  if (!servicio) {
    notFound();
  }

  const proyectosDelServicio = proyectos.filter((proyecto) =>
    proyecto.servicios.some(
      (relacion) => relacion.servicio === servicio.slug
    )
  );

  return (
    <>
      <Navbar />

      <section
        className="bg-[#f5f5f3] min-h-screen py-28 px-6 md:px-16"
        data-navbar-theme="light"
      >
        <div className="max-w-7xl mx-auto">
          {/* ENCABEZADO */}
          <div className="mb-16">
            <Link
              href={`/servicios/${servicio.slug}`}
              className="
                text-sm
                uppercase
                tracking-[0.25em]
                text-neutral-500
                hover:text-black
                transition-colors
              "
            >
              ← Volver al servicio
            </Link>

            <h1 className="text-5xl md:text-6xl font-light mt-6 mb-4">
              Obras realizadas
            </h1>

            <p className="text-xl text-[#6f7485] max-w-3xl">
              {servicio.nombre}
            </p>
          </div>

          <GaleriaProyectos
            proyectos={proyectosDelServicio}
            servicioSlug={servicio.slug}
          />
        </div>
      </section>

      <Footer />
    </>
  );
}