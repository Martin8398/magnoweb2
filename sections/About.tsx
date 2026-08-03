"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section
      className="w-full py-24 bg-white overflow-x-clip"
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
          gap-16
          items-center
        "
      >
        {/* TEXTO */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
        >
          <h2 className="text-3xl md:text-4xl font-light mb-6">
            Quiénes somos
          </h2>

          <p className="text-gray-500 mb-4">
            En Magno nos especializamos en el desarrollo de proyectos
            constructivos modernos, combinando diseño, funcionalidad y calidad.
          </p>

          <p className="text-gray-500">
            Nuestro compromiso es brindar soluciones integrales, acompañando
            cada etapa del proceso con profesionalismo y atención al detalle.
          </p>
        </motion.div>

        {/* IMAGEN */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
            scale: 0.97,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="
            relative
            w-full
            h-80
            overflow-hidden
            shadow-lg
            rounded-[4px]
          "
        >
          <Image
            src="/home/about.jpeg"
            alt="Trabajos de construcción"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-[center_20%]"
          />
        </motion.div>
      </div>
    </section>
  );
}