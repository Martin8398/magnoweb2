import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import GaleriaProyectos from "@/components/ui/GaleriaProyectos";
import { proyectos } from "@/data/proyectos";
import Link from "next/link";

export default function ProyectosPage() {
  return (
    <>
      <Navbar />

      <main
        className="
          min-h-screen
          bg-[#f5f5f3]
          px-6
          pb-28
          pt-36
          md:px-16
        "
        data-navbar-theme="light"
      >
        <div className="mx-auto max-w-7xl">
          {/* ENCABEZADO */}
          <div className="mb-16">
            <Link
              href="/#inicio"
              className="
                text-sm
                uppercase
                tracking-[0.25em]
                text-neutral-500
                transition-colors
                hover:text-black
              "
            >
              ← Volver al inicio
            </Link>

            <h1 className="mt-6 mb-4 text-5xl font-light md:text-6xl">
              Obras realizadas
            </h1>

            <p className="max-w-3xl text-xl text-[#6f7485]">
              Conocé nuestros proyectos y filtralos según el servicio
              realizado.
            </p>
          </div>

          {/* TODOS LOS PROYECTOS */}
          <GaleriaProyectos proyectos={proyectos} />
        </div>
      </main>

      <Footer />
    </>
  );
}