"use client";

import { motion } from "framer-motion";
import CarouselTrack from "../components/ui/carousel/Carousel";

export default function Marcas({ marcas }: { marcas: string[] }) {
  return (
    <section className="py-24 bg-white" data-navbar-theme="light">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-150px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-sm text-gray-500 uppercase tracking-widest mb-2">
            Trabajando siempre con marcas lideres
          </p>

        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <CarouselTrack items={marcas} />
        </motion.div>
      </div>
    </section>
  );
}
