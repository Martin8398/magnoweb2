"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Button from "../components/ui/button";

export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end center"],
  });

  // Parallax activo tanto en desktop como en mobile
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <section
      ref={ref}
      id="inicio"
      className="
        relative
        w-full
        h-[100svh]
        md:h-screen
        flex
        items-center
        justify-center
        text-white
        overflow-hidden
        isolate
      "
      data-navbar-theme="dark"
    >
      {/* VIDEO */}
      <motion.video
        style={{
          y,
          scale: 1.2,
        }}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
        "
      >
        <source src="/home/hero.mp4" type="video/mp4" />
      </motion.video>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/35" />

      {/* CONTENIDO */}
      <div className="relative z-10 text-center space-y-6 px-6">
        {/* LOGO */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          <h1 className="text-5xl md:text-9xl font-light tracking-tight">
            MAGNO
          </h1>

          <p className="text-xl tracking-[0.3em] text-gray-300 uppercase mt-1">
            Constructora
          </p>
        </motion.div>

        {/* LÍNEA */}
        <motion.div
          initial={{
            scaleX: 0,
          }}
          animate={{
            scaleX: 1,
          }}
          transition={{
            duration: 0.6,
            delay: 0.3,
          }}
          className="w-16 h-[2px] bg-[var(--primary)] mx-auto"
        />

        {/* TEXTO */}
        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.5,
          }}
          className="text-gray-200 text-lg max-w-xl mx-auto"
        >
          Construimos soluciones donde otros ven problemas.
        </motion.p>

        {/* BOTÓN */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.7,
          }}
        >
          <Button
            href="#contacto"
            label="SOLICITA TU PRESUPUESTO SIN COSTO"
            variant="light"
          />
        </motion.div>
      </div>

      {/* FLECHA */}
      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
          delay: 1,
        }}
        className="
          absolute
          bottom-10
          left-1/2
          -translate-x-1/2
          z-10
        "
      >
        <motion.div
          animate={{
            y: 12,
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        >
          <svg
            width="40"
            height="24"
            viewBox="0 0 40 24"
            fill="none"
            stroke="#eb5047"
          >
            <path
              d="M5 5 L20 20 L35 5"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}