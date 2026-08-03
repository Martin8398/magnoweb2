"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { servicios } from "@/data/servicios";

export default function Servicios() {
  const router = useRouter();

  return (
    <section className="bg-[#f5f5f3] py-28 px-6 md:px-16" id="servicios">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-light text-[#2c2c2c] mb-20">
          Servicios
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {servicios.map((servicio) => (
            <motion.div
              key={servicio.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => router.push(`/servicios/${servicio.slug}`)}
              className="
                relative
                h-[260px]
                md:h-[320px]
                overflow-hidden
                cursor-pointer
                group
                rounded-[4px]
                shadow-[0_30px_60px_rgba(0,0,0,0.18)]
                hover:shadow-[0_40px_80px_rgba(0,0,0,0.28)]
                transition-all
                duration-700
              "
            >
              <Image
                src={servicio.portada}
                alt={servicio.nombre}
                fill
                className="
                  object-cover
                  group-hover:scale-105
                  transition-transform
                  duration-700
                "
              />

              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-all" />

              <div className="absolute inset-0 flex items-center justify-center p-10">
                <h3 className="text-white text-3xl md:text-4xl font-light tracking-wide text-center">
                  {servicio.nombre}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
