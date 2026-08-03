"use client";

import { motion } from "framer-motion";

export default function Vision() {
  return (
    <section
      className="
        relative
        w-full
        py-24
        bg-white
        overflow-hidden
      "
      data-navbar-theme="light"
    >
      <div
        className="
          w-full
          max-w-6xl
          mx-auto
          px-6
          grid
          grid-cols-1
          md:grid-cols-2
          gap-12
          items-center
        "
      >
        {/* IMAGEN */}
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="
            w-full
            h-[350px]
            md:h-[450px]
            overflow-hidden
            shadow-lg
            rounded-[4px]
          "
        >
          <img
            src="/home/vision.jpg"
            alt="Trabajo en edificio"
            className="
              block
              w-full
              h-full
              object-cover
              object-[100%_center]
            "
          />
        </motion.div>

        {/* TEXTO */}
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 0.7,
            delay: 0.1,
            ease: "easeOut",
          }}
        >
          <p className="text-sm text-gray-500 mb-2 uppercase">
            Nuestra visión
          </p>

          <h2 className="text-4xl md:text-5xl font-light mb-6 text-[var(--primary)]">
            Construyendo confianza a largo plazo
          </h2>

          <p className="text-gray-600 leading-relaxed mb-4">
            Posicionarnos como una empresa líder en el rubro de la restauración
            y mantenimiento edilicio, siendo reconocidos por nuestra
            trayectoria, profesionalismo, cumplimiento y excelencia
            constructiva.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Buscamos crecer de manera sostenida, manteniendo como pilares la
            confianza, la innovación técnica y la calidad en cada obra que
            realizamos.
          </p>
        </motion.div>
      </div>
    </section>
  );
}