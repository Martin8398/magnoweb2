"use client";

import { motion } from "framer-motion";

export default function Mission() {
  return (
    <section
      className="w-full py-28 bg-white overflow-x-clip"
      data-navbar-theme="light"
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* TEXTO */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-primary tracking-widest text-xs mb-4 uppercase">
            Nuestra misión
          </p>

          <h2 className="text-4xl md:text-5xl font-light mb-6 text-[var(--primary)]">
            Calidad y compromiso en{" "}
            <span className="text-primary">cada proyecto</span>
          </h2>

          <p className="text-gray-600 leading-relaxed mb-6">
            Ofrecer servicios integrales de{" "}
            <span className="text-black font-medium">
              construcción, restauración, pintura e impermeabilización edilicia
            </span>
            , aportando{" "}
            <span className="text-black font-medium">experiencia</span>,{" "}
            <span className="text-black font-medium">respaldo técnico</span> y
            un fuerte compromiso con la{" "}
            <span className="text-black font-medium">calidad</span> en cada
            proyecto.
          </p>

          <p className="text-gray-500 leading-relaxed">
            En Magno, trabajamos para{" "}
            <span className="text-black font-medium">
              preservar, mejorar y revalorizar
            </span>{" "}
            los inmuebles de nuestros clientes, mediante soluciones{" "}
            <span className="text-black font-medium">confiables, seguras</span>{" "}
            y ejecutadas por{" "}
            <span className="text-black font-medium">
              personal altamente calificado
            </span>
            .
          </p>
        </motion.div>

        {/* IMAGEN + DETALLE */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          {/* Imagen */}
          <div className="w-full h-[380px] md:h-[460px] overflow-hidden shadow-xl rounded-[4px]">
            <img
              src="/home/mision.jpeg"
              alt="trabajo en obra"
              className="w-full h-full object-cover transition duration-700"
            />
          </div>

          {/* Card flotante (refuerza lo que ya dice el cliente) */}
          <div className="absolute -bottom-8 -left-8 bg-white p-6 shadow-xl border border-gray-100 max-w-xs hidden md:block rounded-[4px]">
            <p className="text-sm text-gray-500 mb-2 uppercase tracking-widest">
              Nuestro enfoque
            </p>

            <p className="text-gray-700 text-sm leading-relaxed">
              Soluciones confiables, seguras y pensadas para durar en el tiempo.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
