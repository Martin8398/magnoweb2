"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Proyecto } from "@/data/proyectos";
import GalleryLightbox from "@/components/GalleryLigthbox";

interface Props {
  proyectos: Proyecto[];
  servicioSlug: string;
}

export default function ProyectoDestacado({ proyectos, servicioSlug }: Props) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [openLightbox, setOpenLightbox] = useState(false);

  const cantidadProyectos = proyectos.length;
  const proyecto = proyectos[index];

  function siguiente() {
    if (cantidadProyectos <= 1) return;

    setDirection(1);

    setIndex((prev) => (prev === cantidadProyectos - 1 ? 0 : prev + 1));
  }

  function anterior() {
    if (cantidadProyectos <= 1) return;

    setDirection(-1);

    setIndex((prev) => (prev === 0 ? cantidadProyectos - 1 : prev - 1));
  }

  useEffect(() => {
    setIndex(0);
    setDirection(1);
    setOpenLightbox(false);
  }, [servicioSlug, proyectos]);

  useEffect(() => {
    if (openLightbox || cantidadProyectos <= 1) return;
    
    const timer = setInterval(() => {
      setDirection(1);

      setIndex((prev) => (prev === cantidadProyectos - 1 ? 0 : prev + 1));
    }, 6000);

    return () => clearInterval(timer);
  }, [openLightbox, cantidadProyectos]);

  if (!proyecto) {
    return null;
  }

  const portada = proyecto.slug
    ? `/images/proyectos/${proyecto.slug}/placeholder.jpg`
    : "/images/placeholder.jpg";

  return (
    <section className="max-w-7xl mx-auto  px-6 pb-24">
      <h2 className="text-4xl font-light text-[#2c2c2c] mb-12">
        Obras destacadas
      </h2>

      <div className="relative group ">
        {cantidadProyectos > 1 && (
          <>
            {/* FLECHA IZQUIERDA */}
            <motion.button
              type="button"
              onClick={anterior}
              aria-label="Ver proyecto anterior"
              whileHover={{
                scale: 1.15,
                x: -5,
              }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
              className="
                absolute
                left-8
                top-1/2
                -translate-y-1/2
                z-40
                opacity-0
                group-hover:opacity-100
                transition-opacity
                duration-500
                cursor-pointer
              "
            >
              <svg
                width="50"
                height="50"
                viewBox="0 0 40 40"
                fill="none"
                stroke="#eb5047"
              >
                <path
                  d="M25 8 L13 20 L25 32"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>

            {/* FLECHA DERECHA */}
            <motion.button
              type="button"
              onClick={siguiente}
              aria-label="Ver proyecto siguiente"
              whileHover={{
                scale: 1.15,
                x: 5,
              }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
              className="
                absolute
                right-8
                top-1/2
                -translate-y-1/2
                z-40
                opacity-0
                group-hover:opacity-100
                transition-opacity
                duration-500
                cursor-pointer
              "
            >
              <svg
                width="50"
                height="50"
                viewBox="0 0 40 40"
                fill="none"
                stroke="#eb5047"
              >
                <path
                  d="M15 8 L27 20 L15 32"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>
          </>
        )}

        {/* SLIDER */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={proyecto.id}
            initial={{
              x: direction > 0 ? 200 : -200,
              opacity: 0,
            }}
            animate={{
              x: 0,
              opacity: 1,
            }}
            exit={{
              x: direction > 0 ? -200 : 200,
              opacity: 0,
            }}
            transition={{
              duration: 0.6,
              ease: "easeInOut",
            }}
            drag={cantidadProyectos > 1 ? "x" : false}
            dragConstraints={{
              left: 0,
              right: 0,
            }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) {
                siguiente();
              }

              if (info.offset.x > 80) {
                anterior();
              }
            }}
            className="
              relative
              h-[450px]
              md:h-[650px]
              overflow-hidden
              rounded-[4px]
            "
          >
            <Link
              href="#"
              onClick={(event) => {
                event.preventDefault();
                setOpenLightbox(true);
              }}
              className="absolute inset-0 z-10 rounded-[4px] overflow-hidden"
            >
              <Image
                src={portada}
                alt={proyecto.nombre || proyecto.direccion}
                fill
                priority={index === 0}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="
                  object-cover
                  transition-transform
                  duration-[1200ms]
                  ease-out
                  group-hover:scale-110
                "
              />
            </Link>

            <div className="absolute inset-0 z-20 rounded-[4px] pointer-events-none" />

            {/* GLASS CARD */}
            <div
              className="
                absolute
                bottom-0
                left-0
                right-0
                z-30
                p-8
                md:p-10
                bg-black/35
                backdrop-blur-md
                border-t
                border-white/20
                text-white
                pointer-events-none
              "
            >
              <h3
                className="
                  text-3xl
                  md:text-4xl
                  font-light
                  tracking-wide
                "
              >
                {proyecto.direccion}
              </h3>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* INDICADORES */}
        {cantidadProyectos > 1 && (
          <div className="flex justify-center gap-3 mt-8">
            {proyectos.map((proyectoIndicador, i) => (
              <button
                type="button"
                key={proyectoIndicador.id}
                aria-label={`Ver proyecto ${i + 1}`}
                onClick={() => {
                  if (i === index) return;

                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={`
                  w-2
                  h-2
                  rounded-full
                  transition
                  ${i === index ? "bg-[#eb5047]" : "bg-black/20"}
                `}
              />
            ))}
          </div>
        )}
      </div>

      <GalleryLightbox
        open={openLightbox}
        image={portada}
        title={proyecto.direccion}
        onClose={() => setOpenLightbox(false)}
        onNext={siguiente}
        onPrev={anterior}
      />
    </section>
  );
}
